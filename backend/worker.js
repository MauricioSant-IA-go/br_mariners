/**
 * BR Mariners — backend sem Shopify (Cloudflare Worker)
 *
 * Duas rotas:
 *  - POST /criar-pagamento   -> gera um link de pagamento real no Mercado Pago
 *                               (Checkout Pro) pra um pedido específico
 *  - POST /criar-pedido-cj   -> cria o pedido de verdade na CJ Dropshipping
 *                               (só funciona pra produtos cujo SKU começa
 *                               com "CJ"; cria o pedido como CREATED, sem
 *                               pagar sozinho — você confere e paga no
 *                               painel da CJ antes do envio)
 *
 * Nenhuma chave fica no código: tudo vem de "secrets" configurados no
 * próprio Cloudflare (wrangler secret put, ou pelo dashboard). Isso evita
 * expor token de pagamento/fornecedor no site público.
 *
 * Variáveis de ambiente esperadas (Settings > Variables and Secrets no
 * dashboard do Worker, ou `wrangler secret put <NOME>`):
 *   MP_ACCESS_TOKEN   -> Access Token de produção da sua conta Mercado Pago
 *   CJ_API_KEY        -> API Key da CJ Dropshipping (My CJ > Authorization > API)
 *   SITE_ORIGIN       -> https://mauriciosant-ia-go.github.io  (pra liberar CORS)
 *
 * IMPORTANTE sobre a CJ: só os produtos cujo SKU no catálogo (products.js)
 * começa com "CJ" vieram de fato da CJ Dropshipping. Os produtos com SKU no
 * formato "14:xxx#..." são do AliExpress (via DSers) e esta rota NÃO serve
 * pra eles — a CJ não tem como processar pedido de um produto que não está
 * no catálogo dela. Pra esses, o fluxo continua manual (WhatsApp) até o
 * AliExpress/DSers ser automatizado num projeto separado.
 */

function corsHeaders(origin) {
  return {
    "Access-Control-Allow-Origin": origin || "*",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
  };
}

async function criarPagamento(request, env) {
  const { descricao, valor, pedidoId } = await request.json();

  if (!descricao || !valor) {
    return new Response(
      JSON.stringify({ erro: "Envie 'descricao' e 'valor' do pedido." }),
      { status: 400, headers: { "Content-Type": "application/json" } }
    );
  }

  if (!env.MP_ACCESS_TOKEN) {
    return new Response(
      JSON.stringify({
        erro: "Mercado Pago ainda não configurado neste Worker. Adicione o secret MP_ACCESS_TOKEN.",
      }),
      { status: 501, headers: { "Content-Type": "application/json" } }
    );
  }

  const preference = {
    items: [
      {
        title: descricao,
        quantity: 1,
        currency_id: "BRL",
        unit_price: Number(valor),
      },
    ],
    external_reference: pedidoId || `br-mariners-${Date.now()}`,
    back_urls: {
      success: "https://mauriciosant-ia-go.github.io/br_mariners/?pagamento=sucesso",
      pending: "https://mauriciosant-ia-go.github.io/br_mariners/?pagamento=pendente",
      failure: "https://mauriciosant-ia-go.github.io/br_mariners/?pagamento=falha",
    },
    auto_return: "approved",
  };

  const resp = await fetch("https://api.mercadopago.com/checkout/preferences", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${env.MP_ACCESS_TOKEN}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(preference),
  });

  const data = await resp.json();

  if (!resp.ok) {
    return new Response(
      JSON.stringify({ erro: "Mercado Pago recusou a preferência.", detalhe: data }),
      { status: 502, headers: { "Content-Type": "application/json" } }
    );
  }

  return new Response(
    JSON.stringify({ link: data.init_point, preferenceId: data.id }),
    { status: 200, headers: { "Content-Type": "application/json" } }
  );
}

const CJ_BASE = "https://developers.cjdropshipping.com/api2.0/v1";

// Pega um Access Token novo da CJ a partir da API Key (secret CJ_API_KEY).
// A CJ cacheia o token internamente por até 24h, então não tem problema
// chamar isso a cada pedido.
async function getCJAccessToken(env) {
  const resp = await fetch(`${CJ_BASE}/authentication/getAccessToken`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ apiKey: env.CJ_API_KEY }),
  });
  const data = await resp.json();
  if (!resp.ok || !data?.data?.accessToken) {
    throw new Error(
      "CJ recusou a autenticação: " + (data?.message || JSON.stringify(data))
    );
  }
  return data.data.accessToken;
}

async function criarPedidoCJ(request, env) {
  if (!env.CJ_API_KEY) {
    return new Response(
      JSON.stringify({
        erro: "Automação com a CJ Dropshipping ainda não configurada: falta o secret CJ_API_KEY.",
      }),
      { status: 501, headers: { "Content-Type": "application/json" } }
    );
  }

  const { sku, quantidade, pedidoId, cliente } = await request.json();

  if (!sku || !cliente?.nome || !cliente?.endereco || !cliente?.cidade || !cliente?.pais) {
    return new Response(
      JSON.stringify({
        erro: "Envie 'sku' e 'cliente' com pelo menos nome, endereco, cidade e pais (código de 2 letras, ex: BR).",
      }),
      { status: 400, headers: { "Content-Type": "application/json" } }
    );
  }

  if (!sku.startsWith("CJ")) {
    return new Response(
      JSON.stringify({
        erro:
          "Esse SKU não é da CJ Dropshipping (só SKUs que começam com 'CJ' são suportados aqui). Esse produto provavelmente é do AliExpress/DSers — faça o pedido manualmente por enquanto.",
      }),
      { status: 422, headers: { "Content-Type": "application/json" } }
    );
  }

  let accessToken;
  try {
    accessToken = await getCJAccessToken(env);
  } catch (erro) {
    return new Response(
      JSON.stringify({ erro: "Falha ao autenticar na CJ.", detalhe: String(erro.message || erro) }),
      { status: 502, headers: { "Content-Type": "application/json" } }
    );
  }

  const corpoPedido = {
    orderNumber: pedidoId || `br-mariners-${Date.now()}`,
    shippingCountryCode: cliente.pais,
    shippingCountry: cliente.paisNome || cliente.pais,
    shippingCity: cliente.cidade,
    shippingCustomerName: cliente.nome,
    shippingAddress: cliente.endereco,
    shippingAddress2: cliente.endereco2 || undefined,
    shippingProvince: cliente.estado || undefined,
    shippingZip: cliente.cep || undefined,
    shippingPhone: cliente.telefone || undefined,
    email: cliente.email || undefined,
    // Pedido só fica "CREATED" (não paga sozinho) — Mauricio confere e paga
    // manualmente no painel da CJ antes do fornecedor enviar o produto.
    payType: 3,
    // CJ cuida da logística; ela escolhe entre as opções habilitadas na conta.
    // Se a CJ recusar por causa do nome do método de envio, ajuste aqui
    // depois de ver no painel dela quais estão disponíveis pra esse produto.
    shopLogisticsType: 2,
    logisticName: "CJPacket Ordinary",
    fromCountryCode: "CN",
    products: [{ sku, quantity: Number(quantidade) || 1 }],
  };

  const resp = await fetch(`${CJ_BASE}/shopping/order/createOrderV2`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "CJ-Access-Token": accessToken,
    },
    body: JSON.stringify(corpoPedido),
  });

  const data = await resp.json();

  if (!resp.ok || data?.result === false) {
    return new Response(
      JSON.stringify({ erro: "CJ recusou a criação do pedido.", detalhe: data }),
      { status: 502, headers: { "Content-Type": "application/json" } }
    );
  }

  return new Response(
    JSON.stringify({
      ok: true,
      aviso: "Pedido CRIADO na CJ (ainda não pago). Entre no painel da CJ pra conferir e pagar.",
      cjOrderId: data?.data?.orderId,
      cjOrderNumber: data?.data?.orderNumber,
    }),
    { status: 200, headers: { "Content-Type": "application/json" } }
  );
}

export default {
  async fetch(request, env) {
    const origin = env.SITE_ORIGIN || "*";

    if (request.method === "OPTIONS") {
      return new Response(null, { headers: corsHeaders(origin) });
    }

    const url = new URL(request.url);
    let response;

    if (request.method === "POST" && url.pathname === "/criar-pagamento") {
      response = await criarPagamento(request, env);
    } else if (request.method === "POST" && url.pathname === "/criar-pedido-cj") {
      response = await criarPedidoCJ(request, env);
    } else {
      response = new Response(JSON.stringify({ erro: "Rota não encontrada." }), {
        status: 404,
        headers: { "Content-Type": "application/json" },
      });
    }

    const headers = new Headers(response.headers);
    Object.entries(corsHeaders(origin)).forEach(([k, v]) => headers.set(k, v));
    return new Response(response.body, { status: response.status, headers });
  },
};
