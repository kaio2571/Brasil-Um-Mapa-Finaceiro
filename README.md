# Brasil — Um Mapa Financeiro

Projeto de organização e publicação de conhecimento sobre a realidade econômica e financeira do Brasil.

## Objetivo

Reunir informações por áreas temáticas, conectando indicadores nacionais à realidade das pessoas, trabalhadores, famílias, empresas e diferentes regiões do país.

## Estrutura

```text
.
├── index.html                   # Único HTML principal da aplicação
├── assets/
│   ├── css/
│   │   └── main.css             # Identidade visual e layout responsivo
│   └── js/
│       └── app.js               # Navegação, abas, busca e renderização
├── dados/
│   ├── economia/
│   ├── trabalho-e-renda/
│   ├── custo-de-vida/
│   ├── financas-pessoais/
│   ├── investimentos/
│   ├── empreendedorismo/
│   ├── desigualdade/
│   ├── politicas-publicas/
│   └── regioes/
├── fontes/
│   ├── oficiais/
│   ├── pesquisas/
│   └── metodologia/
└── docs/
    ├── arquitetura/
    ├── metodologia/
    └── contribuicao/
```

As páginas temáticas são documentos Markdown independentes em `dados/`. O `index.html` é o único HTML principal; ele mantém o layout e carrega a página selecionada a partir de um catálogo JavaScript. Não criar um segundo HTML principal por área.

## Guia 2027

A página `Guia 2027` organiza projeções, oportunidades, riscos, proteção financeira e saúde emocional. O conteúdo identifica dados observados, projeções e regras em transição, com corte em 18/12/2026 e referências primárias para atualização. O catálogo de conteúdo da interface fica em `assets/js/app.js`; a pasta `dados/cenarios-2027/` registra metodologia, proveniência e histórico de atualização.

## Navegação

A interface possui navegação lateral, abas superiores, busca e uma coluna de contexto. Cada área pode crescer de forma independente, preservando uma experiência unificada.

## Padrão de qualidade dos dados

Todo indicador publicado deve apresentar:
- Definição e unidade;
- Período de referência;
- Recorte geográfico e população coberta;
- Fonte primária e link verificável;
- Data de acesso/atualização;
- Metodologia, limitações e revisões;
- Identificação explícita de dado observado, estimativa ou projeção.

Não misturar projeção com resultado observado. Não publicar estatísticas sem rastreabilidade.

## Publicação no GitHub Pages

O projeto é um site estático: não exige compilação nem servidor backend. Para publicar:

1. Abra **Settings → Pages** no repositório.
2. Em **Build and deployment → Source**, selecione **Deploy from a branch**.
3. Em **Branch**, selecione `main` e a pasta `/(root)`.
4. Clique em **Save**.

A URL esperada do site é https://kaio2571.github.io/Brasil-Um-Mapa-Finaceiro/. O GitHub pode levar alguns minutos para concluir a primeira publicação. Alterações posteriores enviadas à `main` serão publicadas automaticamente.

## Execução local

Abra `index.html` diretamente no navegador. Para desenvolvimento, também pode usar um servidor estático:

```bash
python -m http.server 8000
```

Acesse `http://localhost:8000`.

## Licença

GPL-3.0. Consulte `LICENSE`.
