/**
 * BR Mariners — backend sem Shopify (Cloudflare Worker)
 *
 * Duas rotas:
 *  - POST /criar-pagamento   -> gera um link de pagamento real no Mercado Pago
 *                               (Checkout Pro) pra um pedido específico
 *  - POST /criar-pedido-cj   -> repassa o pedido pro fornecedor via API da
 *                               CJ Dropshipping (fica "não configurado" até
 *                               você mandar a API Key e o catálogo real com
 *                               o ID de cada produto na CJ)
 *
 * Nenhuma chave fica no código: tudo vem de "secrets" configurados no
 * próprio Cloudflare (wrangler secret put, ou pelo dashboard). Isso evita
 * expor token de pagamento/fornecedor no site público.
 *
 * Variáveis de ambiente esperadas (Settings > Variables and Secrets no
 * dashboard do Worker, ou `wrangler secret put <NOME>`):
 *   MP_ACCESS_TOKEN   -> Access Token de produção da sua conta Mercado Pago
 *   CJ_API_KEY        -> API Key da CJ Dropshipping (você já tem)
 *   SITE_ORIGIN       -> https://mauriciosant-ia-go.github.io  (pra liberar CORS)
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

async function criarPedidoCJ(request, env) {
  if (!env.CJ_API_KEY) {
    return new Response(
      JSON.stringify({
        erro: "Automação com a CJ Dropshipping ainda não configurada: falta a CJ_API_KEY e o mapeamento dos produtos reais (catálogo) pro ID de cada item na CJ.",
      }),
      { status: 501, headers: { "Content-Type": "application/json" } }
    );
  }

  // TODO assim que o catálogo real (44 produtos) e a API Key chegarem:
  // 1. Mapear cada produto do site pro "vid"/SKU correspondente na CJ.
  // 2. Chamar o endpoint de criação de pedido da CJ
  //    (https://developers.cjdropshipping.com/) passando endereço do
  //    cliente, item(ns) e quantidade.
  // 3. Guardar o número do pedido da CJ pra rastrear o envio.
  return new Response(
    JSON.stringify({ aviso: "Endpoint pronto, aguardando catálogo + API Key da CJ para ligar de verdade." }),
    { status: 501, headers: { "Content-Type": "application/json" } }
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
