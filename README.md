# Leo Café - site do projeto

Versão inicial do site criada para a atividade de site real + SEO + métricas.

## Páginas
- `index.html` - Home
- `sobre-nos.html` - Sobre nós
- `cafes-especiais.html` - Cafés Noite, Sol e Claro
- `cardapio.html` - Unidades + PDFs personalizados
- `loja.html` - Cafés, bonés e ecobags + carrinho
- `metricas-demo.html` - painel local para demonstrar eventos durante o desenvolvimento

## O que já está alinhado ao trabalho
- Site responsivo para computador e celular.
- Nome do negócio, descrição, produtos/serviços e imagens.
- Chamadas para ação.
- SEO: titles específicos, meta descriptions, H1/H2, nomes de arquivo amigáveis, conteúdo local de Caxias do Sul, alt text e dados estruturados na home.
- Footer com Instagram, TikTok e telefones das unidades.
- Login oculto: só abre quando o usuário clica no ícone de perfil.
- Sem lupa de pesquisa e sem página separada de contato.
- Cardápios em PDF por unidade.
- Métricas locais de cliques, downloads, mapas, carrinho e page views; estrutura pronta para enviar os mesmos eventos ao GA4 quando configurado.

## Antes de publicar
1. Troque endereços, horários e telefones demonstrativos pelos dados reais.
2. Em `js/main.js`, ajuste `CONFIG.instagram`, `CONFIG.tiktok`, `CONFIG.whatsapp` e telefones.
3. Edite itens/preços dos PDFs em `cardapios/` se necessário.
4. Troque `https://seu-dominio.com.br` no `sitemap.xml` e `robots.txt` pelo domínio publicado.
5. Adicione o ID do Google Analytics 4 à versão publicada se a turma escolher GA4 para medir resultados.
6. Faça a pesquisa real de pelo menos 3 concorrentes e registre os resultados no relatório do projeto.
7. Teste todos os links, botões, PDFs e o layout no celular antes da entrega.

## Rodar no computador
A forma mais simples é abrir a pasta no VS Code e usar a extensão Live Server em `index.html`.

Também funciona com um servidor local, por exemplo: `python -m http.server 8000`.
