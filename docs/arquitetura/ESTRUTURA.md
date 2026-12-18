# Arquitetura de informação

## Princípio central

Um único shell de aplicação (index.html) renderiza páginas temáticas independentes. A navegação muda o conteúdo central sem replicar cabeçalho, menu, coluna lateral ou estilos.

## Camadas

- Apresentação: `index.html` e `assets/css/main.css`.
- Navegação e renderização: `assets/js/app.js`.
- Conteúdo editorial: documentos Markdown em `dados/`.
- Referências e metodologia: `fontes/` e `docs/metodologia/`.

## Áreas temáticas

1. Panorama do Brasil
2. Economia
3. Trabalho e renda
4. Custo de vida
5. Finanças pessoais
6. Investimentos
7. Empreendedorismo
8. Desigualdade
9. Políticas públicas
10. Brasil por regiões
11. Dados e fontes

## Evolução

O catálogo atual em JavaScript estabelece a navegação inicial. Na evolução, o conteúdo Markdown deverá ser convertido/empacotado em dados estáticos JSON ou HTML sanitizado durante o build. Não executar HTML arbitrário vindo de conteúdo externo. Manter URLs relativas e compatibilidade com GitHub Pages.
