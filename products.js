// products.js — catálogo da BR Mariners
//
// ATENÇÃO MAURÍCIO: estes são produtos de EXEMPLO (placeholder), só pra deixar
// o layout funcionando. Troque pelos 44 produtos reais (exportados da Shopify
// em CSV) assim que tiver os dados/fotos em mãos. Cada produto vira um card
// com botão "Pedir no WhatsApp" que já abre a conversa com o nome do produto.
//
// Campos: nome, preco (string, ex. "R$ 189,90" ou "Consulte"), categoria
// ("selva" | "agua" | "trilha" | também aparece em "todos" automaticamente)

const PRODUTOS = [
  { nome: "Faca Tática de Sobrevivência", preco: "Consulte", categoria: "selva" },
  { nome: "Camuflagem Ghillie Mata Fechada", preco: "Consulte", categoria: "selva" },
  { nome: "Binóculo Tático 10x42", preco: "Consulte", categoria: "selva" },
  { nome: "Mochila Tática de Caça 40L", preco: "Consulte", categoria: "selva" },

  { nome: "Kit Iscas Artificiais Rio/Mar", preco: "Consulte", categoria: "agua" },
  { nome: "Vara de Pesca Telescópica", preco: "Consulte", categoria: "agua" },
  { nome: "Molinete de Pesca Alta Rotação", preco: "Consulte", categoria: "agua" },
  { nome: "Caixa Organizadora de Iscas", preco: "Consulte", categoria: "agua" },

  { nome: "Barraca de Camping 2 Pessoas", preco: "Consulte", categoria: "trilha" },
  { nome: "Kit Sobrevivência Multiuso", preco: "Consulte", categoria: "trilha" },
  { nome: "Lanterna Tática Recarregável", preco: "Consulte", categoria: "trilha" },
  { nome: "Saco de Dormir Impermeável", preco: "Consulte", categoria: "trilha" },
];

const WHATSAPP_NUMERO = "5513997469317";

function linkWhatsApp(produto) {
  const texto = `Olá! Vim pelo site da BR Mariners e quero pedir: ${produto.nome}`;
  return `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(texto)}`;
}

function renderProdutos() {
  const grids = document.querySelectorAll(".produtos-grid");
  grids.forEach((grid) => {
    const categoria = grid.dataset.categoria;
    const lista = categoria === "todos"
      ? PRODUTOS
      : PRODUTOS.filter((p) => p.categoria === categoria);

    grid.innerHTML = lista.map((p) => `
      <div class="produto-card">
        <span class="produto-nome">${p.nome}</span>
        <span class="produto-preco">${p.preco}</span>
        <a class="produto-btn" href="${linkWhatsApp(p)}" target="_blank" rel="noopener">Pedir no WhatsApp</a>
      </div>
    `).join("");
  });
}

document.addEventListener("DOMContentLoaded", renderProdutos);
