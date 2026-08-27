# Organização do CSS — Leo Café

O CSS foi separado para evitar um único arquivo grande.

- `base.css`: variáveis, reset, container, títulos, botões e utilitários globais.
- `header.css`: cabeçalho, logo, navegação e ícones.
- `home.css`: hero, diferenciais e cards da Home.
- `page-hero.css`: topo interno compartilhado por Sobre, Cafés e Cardápio.
- `sobre.css`: página Sobre Nós.
- `cafes.css`: página Cafés Especiais.
- `cardapio.css`: unidades e downloads dos cardápios.
- `loja.css`: loja, produtos e elementos visuais.
- `footer.css`: rodapé.
- `overlays.css`: modal de login e carrinho lateral.
- `metricas.css`: página de métricas.
- `responsive.css`: adaptações para tablet e celular.
- `styles.css`: mantido apenas como arquivo legado; não é mais usado pelas páginas.

Cada HTML carrega apenas o CSS global e o CSS necessário para aquela página.
