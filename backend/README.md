# BR Mariners — backend sem Shopify

Worker da Cloudflare com 2 rotas, pensado pra tirar a loja de vez da Shopify:

- `POST /criar-pagamento` — gera um link de pagamento de verdade no Mercado
  Pago (Checkout Pro) pra um pedido.
- `POST /criar-pedido-cj` — vai repassar o pedido pra CJ Dropshipping
  automaticamente assim que tivermos a API Key e o catálogo real. Por
  enquanto responde "não configurado" de propósito, pra não fingir que já
  automatiza.

## Como colocar no ar (melhor feito no Claude Code, pela sua própria
preferência de manter trabalho com API Key em projeto de Código, não no chat)

1. `npm create cloudflare@latest br-mariners-backend -- --type=hello-world`
   e troque o `src/index.js` gerado pelo `worker.js` deste pacote.
2. `wrangler secret put MP_ACCESS_TOKEN` → cole o Access Token de produção
   da sua conta Mercado Pago (gerado em
   https://www.mercadopago.com.br/developers/panel).
3. Quando tiver a API Key da CJ: `wrangler secret put CJ_API_KEY`.
4. `wrangler deploy` → vai te dar uma URL tipo
   `https://br-mariners-backend.SEU-SUBDOMINIO.workers.dev`.
5. No `products.js` do site, troque o botão "Pedir no WhatsApp" (ou
   adicione ao lado) por uma chamada:

   ```js
   fetch("https://br-mariners-backend.SEU-SUBDOMINIO.workers.dev/criar-pagamento", {
     method: "POST",
     headers: { "Content-Type": "application/json" },
     body: JSON.stringify({ descricao: produto.nome, valor: produto.preco }),
   })
     .then((r) => r.json())
     .then((d) => window.open(d.link, "_blank"));
   ```

## Por que não configurei as chaves eu mesmo

Token do Mercado Pago e API Key da CJ são credenciais financeiras/de
fornecedor — não devem trafegar pelo chat nem ser digitadas por mim em
formulário nenhum. Você mesmo cola elas direto como "secret" do Worker
(dashboard da Cloudflare ou `wrangler secret put`), que fica fora do
código e fora desta conversa.

## O que falta pra ligar de verdade

- Catálogo real (44 produtos com preço) — sem isso, o botão de pagamento
  mostraria "Consulte" pra tudo.
- Pra automação da CJ: mapear cada produto do site pro ID/SKU dele lá na
  CJ (isso também depende do catálogo).
