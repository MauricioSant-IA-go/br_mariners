// Catálogo real da BR Mariners (exportado da Shopify / CJ Dropshipping em 29/12/2026)
// 44 produtos reais: nome, preço, categoria (selva/agua/trilha/inteligencia), imagem e SKU do fornecedor
const PRODUTOS = [
  { nome: 'Kit de Iscas Artificiais para Pesca com Caixa Organizadora', preco: 189.90, categoria: 'agua', imagem: 'https://cdn.shopify.com/s/files/1/0786/7203/5995/files/1618624482314.jpg?v=1795629719', sku: 'CJYE108385401AZ' },
  { nome: 'Canudo com Filtro de Água Portátil para Trilha e Sobrevivência', preco: 159.90, categoria: 'trilha', imagem: 'https://cdn.shopify.com/s/files/1/0786/7203/5995/files/e2845afa-ce53-4dab-9ac6-a4923d210d1a.jpg?v=1795629665', sku: 'CJYDYDYD00265-default' },
  { nome: 'Kit de Sobrevivência SOS Multifuncional com Primeiros Socorros e Pesca', preco: 199.90, categoria: 'selva', imagem: 'https://cdn.shopify.com/s/files/1/0786/7203/5995/files/23346115660.jpg?v=1795629592', sku: 'CJJZGJGJ00126-Black' },
  { nome: 'Luvas Táticas Meio Dedo com Proteção nos Dedos', preco: 149.90, categoria: 'selva', imagem: 'https://cdn.shopify.com/s/files/1/0786/7203/5995/files/73a1c41b-7861-4fe1-95b3-3a72622f712c.jpg?v=1795629540', sku: 'CJNSFJST00060-Army green-L-A' },
  { nome: 'Bolsa Tática de Primeiros Socorros de Cintura à Prova d\'Água', preco: 139.90, categoria: 'selva', imagem: 'https://cdn.shopify.com/s/files/1/0786/7203/5995/files/9a84b1a6-e15b-4e93-8b7e-81a23e68f339.jpg?v=1795629463', sku: 'CJYDYDYD00205-ACU camouflage-21×15×11cm' },
  { nome: 'Kit de Sobrevivência EDC com Paracord e Kit de Pesca', preco: 119.90, categoria: 'selva', imagem: 'https://cdn.shopify.com/s/files/1/0786/7203/5995/files/241337405205.jpg?v=1795629390', sku: 'CJYDQTHX00016-Army green camouflage' },
  { nome: 'Mini Lanterna Tática 3 em 1 Com Led E Zoom Recarregável Usb Lanterna De Mão 535', preco: 69.90, categoria: 'selva', imagem: 'https://cdn.shopify.com/s/files/1/0786/7203/5995/files/e304e754c9c59a68ff72e705732489f4_800x800x47828.jpg?v=1795623791', sku: '14:175#Mini Tactical Flashlight 3 in 1' },
  { nome: 'Lanterna X900 Tática Militar com Bateria Recarregável Zoom Longe Alcance Função', preco: 119.90, categoria: 'selva', imagem: 'https://cdn.shopify.com/s/files/1/0786/7203/5995/files/a60c5e9d58e5bcc607bc9b9f28f449d2_1000x1000x111797.jpg?v=1795623787', sku: '6b070b3eca2e7' },
  { nome: 'Lanterna Tática Led Swat. 608 Profissional Recarregável com 1ou 2 pilhas', preco: 129.90, categoria: 'selva', imagem: 'https://cdn.shopify.com/s/files/1/0786/7203/5995/files/51b63041f0f4d7cfd9db8771babc9903_438x424x18718.jpg?v=1795623784', sku: '200000531:193#Swat' },
  { nome: 'Faca para pesca 5 Sahara F-102 Aço 420 SS + PP Acompanha Bainha 27 cm Cor: Preto', preco: 64.90, categoria: 'agua', imagem: 'https://cdn.shopify.com/s/files/1/0786/7203/5995/files/produto-177263474969a8427dae3ef.png?v=1795620123', sku: 'FACA-F-102' },
  { nome: 'Lanterna de Cabeça 02 Luz baixa, Luz alta e Strobo 3 Pilhas AAA', preco: 64.90, categoria: 'trilha', imagem: 'https://cdn.shopify.com/s/files/1/0786/7203/5995/files/produto-177263564969a84601445a3.png?v=1795620074', sku: 'LANTERNA-CAB-2' },
  { nome: 'Lanterna De Cabeça 3 Recarregável Luz Branca Esportes Radicais Led', preco: 109.90, categoria: 'trilha', imagem: 'https://cdn.shopify.com/s/files/1/0786/7203/5995/files/produto-177263565269a8460499587.png?v=1795619895', sku: 'KHP5AM4T2' },
  { nome: 'Kit 50 Sino Duplo Alarme Para Vara De Pesca Guizo Sonoro Sahara Cor Verde', preco: 159.90, categoria: 'agua', imagem: 'https://cdn.shopify.com/s/files/1/0786/7203/5995/files/produto-177263562969a845ed20ada.png?v=1795619826', sku: 'SINO-PESCA' },
  { nome: 'Estojo Organizador Para Iscas Artificiais Anzol Chumbo Pesca Multiuso Modelo XC-', preco: 89.90, categoria: 'agua', imagem: 'https://cdn.shopify.com/s/files/1/0786/7203/5995/files/produto-177263472969a84269966b1_630x611x48224.jpg?v=1795619793', sku: 'XC-002-CX-PESCA' },
  { nome: 'Alicate Multi-função de Pesca 3 em 1 Fita métrica 1 metro Balança 15 kg Corpo em', preco: 149.90, categoria: 'agua', imagem: 'https://cdn.shopify.com/s/files/1/0786/7203/5995/files/produto-177263408169a83fe138834.png?v=1795619704', sku: 'ALICATE-MULTI-BALANCAMETRO' },
  { nome: 'Barraca Naturehike Jiling 1 a 3 Pessoas 4 Estações', preco: 1804.90, categoria: 'trilha', imagem: 'https://cdn.shopify.com/s/files/1/0786/7203/5995/files/S177a3c128dee4422a69879389f1d5d26c_17009603-105e-4f76-9370-036a8f38572a.webp?v=1790286909', sku: '14:200003699#PRO-1 Person;200007763:201336100' },
  { nome: 'Barraca Dobrável Instantânea Individual', preco: 1298.90, categoria: 'trilha', imagem: 'https://cdn.shopify.com/s/files/1/0786/7203/5995/files/Safbc8a8425a942d9802744b540e437f6O_7b0bfcc7-07ab-4fe5-b06f-f50fdd608fd0.webp?v=1790286907', sku: '14:350686#White' },
  { nome: 'Isolante Inflável Ultraleve com Travesseiro e Bomba', preco: 354.90, categoria: 'trilha', imagem: 'https://cdn.shopify.com/s/files/1/0786/7203/5995/files/Sb65bab62014f453eb710589bf3ada951g_4e648746-6bcc-40e8-a4e2-fc479e4830a5.webp?v=1790286907', sku: '14:175#Green' },
  { nome: 'Barraca Pirâmide Ultraleve 2 a 4 Pessoas Nylon 40D', preco: 695.90, categoria: 'trilha', imagem: 'https://cdn.shopify.com/s/files/1/0786/7203/5995/files/S610e993594e241e29001c9292c0a48fbH_8305e3c0-0ee5-4123-b8dd-a4d34003e774.webp?v=1790286906', sku: '14:200003699#2 person 3 season' },
  { nome: 'Corda de Espiar 6 mm com Tensor de Alumínio', preco: 45.90, categoria: 'trilha', imagem: 'https://cdn.shopify.com/s/files/1/0786/7203/5995/files/S0e44960f686444ffba6e71724eac532as_7d337cdd-c0cb-4387-9515-330dda9d663a.webp?v=1790286906', sku: '14:366#Black;200085263:201795807#1pc 4m' },
  { nome: 'Cama de Campanha Dobrável Compacta', preco: 1087.90, categoria: 'trilha', imagem: 'https://cdn.shopify.com/s/files/1/0786/7203/5995/files/Sebb49ebf050644c0b7565143b5776209U_15474036-3cb3-445a-8240-4db7f0fbc82b.webp?v=1790286905', sku: '14:175' },
  { nome: 'Barraca para Cama de Campanha 2 Pessoas (Cama Não Inclusa)', preco: 896.90, categoria: 'trilha', imagem: 'https://cdn.shopify.com/s/files/1/0786/7203/5995/files/Sfc30e05170574be9a4ed848be1692f3ew_1e3bed0d-5860-42d0-8666-9ab0814e6b32.webp?v=1790286907', sku: '14:200000195' },
  { nome: 'Barraca Mosquiteiro Individual Ultraleve', preco: 659.90, categoria: 'trilha', imagem: 'https://cdn.shopify.com/s/files/1/0786/7203/5995/files/barraca_mosquiteiro.jpg?v=1795626777', sku: '14:365458#mesh tent with poles' },
  { nome: 'Lona Tarp Ultraleve Impermeável 3x3, 3x4 ou 3x5 m', preco: 567.90, categoria: 'trilha', imagem: 'https://cdn.shopify.com/s/files/1/0786/7203/5995/files/S38125eeaf7dd4ad38558a8c35e245e52y_b47d87fb-fb4b-4133-8c48-ed532a473455.webp?v=1790286904', sku: '14:366#Khaki;200007763:201336100#China;5:202520840#3x4m no accessory' },
  { nome: 'Barraca Naturehike Cloud-Up Base 1 a 2 Pessoas', preco: 1390.90, categoria: 'trilha', imagem: 'https://cdn.shopify.com/s/files/1/0786/7203/5995/files/S1704e2beb51e4bb9aa479a8db5e43e50L_4f8486d4-085f-4e3b-b3a8-e24c8ddf61a3.webp?v=1790286903', sku: '14:366#2 Person - Orange' },
  { nome: 'Barraca Ultraleve 1 a 2 Pessoas com Montagem por Bastão', preco: 1280.90, categoria: 'trilha', imagem: 'https://cdn.shopify.com/s/files/1/0786/7203/5995/files/S68306355718a4f4190ec4febbb2335c1W_2edadd44-5ee2-4aa4-aad4-c7f9d5b2e1ca.webp?v=1790286903', sku: '14:365458#with hiking pole' },
  { nome: 'Cama de Campanha Dobrável Ultraleve Estilo Militar', preco: 762.90, categoria: 'trilha', imagem: 'https://cdn.shopify.com/s/files/1/0786/7203/5995/files/S7eb9d316b4024892a20633d2a4267112j_a89cbfbe-5024-4b64-bc3e-f4895ccafdda.webp?v=1790286902', sku: '14:350850#Yellow' },
  { nome: 'Barraca Ultraleve 2 Pessoas Dupla Camada', preco: 442.90, categoria: 'trilha', imagem: 'https://cdn.shopify.com/s/files/1/0786/7203/5995/files/S8b24140f6b4c4d709758932897d66ff2B_83c9a0fc-67df-47b7-992d-c7524d6eeb33.webp?v=1790286902', sku: '14:193#green' },
  { nome: 'Barraca Naturehike Cloud Up UL 2 Pessoas', preco: 1396.90, categoria: 'trilha', imagem: 'https://cdn.shopify.com/s/files/1/0786/7203/5995/files/Sb56171d097774e6ca633d1e4025e8d8cO_02b2c634-cf9f-4eb2-948d-951d701dbf8f.webp?v=1790286902', sku: '14:200003699#Gray' },
  { nome: 'Lanterna de Camping Solar Recarregável', preco: 100.90, categoria: 'trilha', imagem: 'https://cdn.shopify.com/s/files/1/0786/7203/5995/files/S49b5ff796fd34b50aa9a6aa1adebd766X_efcfd8c3-effd-4a53-abda-a5229d6ff6c7.webp?v=1790286899', sku: '14:29#1pc' },
  { nome: 'Kit 10 Estacas de Alumínio 18 cm', preco: 81.90, categoria: 'trilha', imagem: 'https://cdn.shopify.com/s/files/1/0786/7203/5995/files/Saa37cd103bb04f11b47473f938525fd6v.webp?v=1790275226', sku: '14:365458#Golden' },
  { nome: 'Barraca Ultraleve Individual 2 Portas Ripstop', preco: 549.90, categoria: 'trilha', imagem: 'https://cdn.shopify.com/s/files/1/0786/7203/5995/files/S77c5da3c5cc34bd3b53ac17fc76a6734Y.webp?v=1790275226', sku: '14:365458#Browrn color' },
  { nome: 'Barraca Ultraleve Camada Única UPF 30+ (1 ou 2 Pessoas)', preco: 377.90, categoria: 'trilha', imagem: 'https://cdn.shopify.com/s/files/1/0786/7203/5995/files/S9ffb5ad7c7cc49bbb31fe57d1ebac1301.webp?v=1790275223', sku: '14:365458#For 1 person' },
  { nome: 'Multiferramenta Tática 24 em 1', preco: 135.90, categoria: 'inteligencia', imagem: 'https://cdn.shopify.com/s/files/1/0786/7203/5995/files/S03450ee603bf4a4fb2bcbd6c7205e8a4p.webp?v=1790270776', sku: '14:350852#black' },
  { nome: 'Canivete EDC Compacto em Aço Inox', preco: 83.90, categoria: 'inteligencia', imagem: 'https://cdn.shopify.com/s/files/1/0786/7203/5995/files/Scb5e022a250e4bdb862c2203216655c48.webp?v=1790270776', sku: '14:193' },
  { nome: 'Pochete Tática MOLLE Compacta', preco: 137.90, categoria: 'inteligencia', imagem: 'https://cdn.shopify.com/s/files/1/0786/7203/5995/files/Sca36985a13a44ee8859cc88eb8ca5d35u.webp?v=1790270776', sku: '14:200004891#EDC Pouch C-Tan' },
  { nome: 'Colete de Hidratação Leve para Trilha', preco: 153.90, categoria: 'trilha', imagem: 'https://cdn.shopify.com/s/files/1/0786/7203/5995/files/S6eec39faddaf49e6bea786ba98f182570.webp?v=1790270775', sku: '14:173#Black N1' },
  { nome: 'Lanterna de Cabeça 9 LEDs Recarregável com Sensor', preco: 144.90, categoria: 'trilha', imagem: 'https://cdn.shopify.com/s/files/1/0786/7203/5995/files/S41db62834dbd43d5854f310a07d9bbfe3.webp?v=1790270774', sku: '136:366#1000mah Rechageable' },
  { nome: 'Caixa de Pesca Dupla Face 14 Divisórias', preco: 62.90, categoria: 'agua', imagem: 'https://cdn.shopify.com/s/files/1/0786/7203/5995/files/S28e492f2a35d4eda86da1dfff605478b5.webp?v=1790270773', sku: '14:1063#large black' },
  { nome: 'Molinete DEUKIO Carretel de Metal 2000 a 7000', preco: 164.90, categoria: 'agua', imagem: 'https://cdn.shopify.com/s/files/1/0786/7203/5995/files/S5fc678251b094a49a12cb886456ce276j.webp?v=1790270773', sku: '14:10#FS;200001609:5436' },
  { nome: 'Kit Primeiros Socorros de Emergência 12 ou 22 Peças', preco: 135.90, categoria: 'selva', imagem: 'https://cdn.shopify.com/s/files/1/0786/7203/5995/files/Sdeae4146904746a997e94b49a2915551n.webp?v=1790270773', sku: '14:200004890#22 piece set' },
  { nome: 'Saco de Dormir de Emergência Térmico Mylar', preco: 80.90, categoria: 'trilha', imagem: 'https://cdn.shopify.com/s/files/1/0786/7203/5995/files/S6af63287e2bd4d1ab549c38672226ac7r.webp?v=1790270772', sku: '14:350853#Orange in a storage' },
  { nome: 'Kit 8 Jigs de Metal Afundamento Lento 7g a 30g', preco: 96.90, categoria: 'agua', imagem: 'https://cdn.shopify.com/s/files/1/0786/7203/5995/files/Scf551e52ee90404a88f8cd7c81305b50q.webp?v=1790270771', sku: '14:29#7g' },
  { nome: 'Kit Iscas Soft de Silicone com Jig Head (10 ou 30 peças)', preco: 96.90, categoria: 'agua', imagem: 'https://cdn.shopify.com/s/files/1/0786/7203/5995/files/S18f8dda3427145c48a1083f21f91215cO.webp?v=1790270771', sku: '14:351923969#441-30 lure 10 hook' },
];

const WHATSAPP_NUMERO = "5513997469317";
const BACKEND_URL = "https://br-mariners-backend.santiago-mauricio81.workers.dev";

function formatarPreco(valor) {
  return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function linkWhatsApp(produto) {
  const texto = `Olá! Tenho interesse no produto: ${produto.nome} (${formatarPreco(produto.preco)}). Pode me ajudar a fechar o pedido?`;
  return `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(texto)}`;
}

function cardProduto(produto, indice) {
  const imagemHtml = produto.imagem
    ? `<img src="${produto.imagem}" alt="${produto.nome}" loading="lazy">`
    : `<div class="produto-sem-foto">BR MARINERS</div>`;
  return `
    <div class="produto-card">
      <div class="produto-foto">${imagemHtml}</div>
      <div class="produto-info">
        <h3>${produto.nome}</h3>
        <p class="produto-preco">${formatarPreco(produto.preco)}</p>
        <button class="produto-btn produto-btn-pagar" data-indice="${indice}">Pagar com Mercado Pago</button>
        <a class="produto-btn produto-btn-whats" href="${linkWhatsApp(produto)}" target="_blank" rel="noopener">Pedir no WhatsApp</a>
      </div>
    </div>
  `;
}

function renderProdutos() {
  document.querySelectorAll(".produtos-grid").forEach((grid) => {
    const categoria = grid.dataset.categoria;
    const lista =
      categoria === "todos" ? PRODUTOS : PRODUTOS.filter((p) => p.categoria === categoria);
    grid.innerHTML = lista
      .map((produto) => cardProduto(produto, PRODUTOS.indexOf(produto)))
      .join("");
  });
}

async function pagarComMercadoPago(produto, botao) {
  const textoOriginal = botao.textContent;
  botao.disabled = true;
  botao.textContent = "Gerando link...";
  try {
    const resp = await fetch(`${BACKEND_URL}/criar-pagamento`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ descricao: produto.nome, valor: produto.preco }),
    });
    const dados = await resp.json();
    if (!resp.ok || !dados.link) {
      throw new Error(dados.erro || "Não foi possível gerar o link de pagamento.");
    }
    window.open(dados.link, "_blank", "noopener");
  } catch (erro) {
    alert(
      "Não deu pra gerar o pagamento agora. Pode pedir pelo WhatsApp que a gente fecha com você: " +
        erro.message
    );
  } finally {
    botao.disabled = false;
    botao.textContent = textoOriginal;
  }
}

document.addEventListener("click", (evento) => {
  const botao = evento.target.closest(".produto-btn-pagar");
  if (!botao) return;
  const produto = PRODUTOS[Number(botao.dataset.indice)];
  if (produto) pagarComMercadoPago(produto, botao);
});

document.addEventListener("DOMContentLoaded", renderProdutos);
