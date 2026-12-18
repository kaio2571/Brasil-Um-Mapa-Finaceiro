const pages = {
  inicio: {
    title:"Início",
    eyebrow:"O BRASIL EM PERSPECTIVA",
    heading:"Entenda o país. Planeje seus próximos passos.",
    intro:"Um mapa organizado de informações sobre a economia brasileira, o mercado de trabalho, o custo de vida e as possibilidades de construir uma vida financeira melhor.",
    tag:"Visão geral",
    sections:[
      {title:"Explore por assunto",type:"topics",items:[
        ["Panorama do Brasil","Indicadores para entender o momento econômico e social.","panorama"],
        ["Economia","Inflação, juros, PIB, contas públicas e atividade econômica.","economia"],
        ["Trabalho e renda","Emprego, salários, qualificação e novas oportunidades.","trabalho"],
        ["Custo de vida","Moradia, alimentação, transporte e poder de compra.","custo-de-vida"],
        ["Finanças pessoais","Orçamento, dívidas, reserva de emergência e planejamento.","financas-pessoais"],
        ["Investimentos","Poupança, renda fixa, renda variável e patrimônio.","investimentos"],
        ["Empreendedorismo","Pequenos negócios, formalização, crédito e produtividade.","empreendedorismo"],
        ["Desigualdade","Distribuição de renda, pobreza e mobilidade social.","desigualdade"],
        ["Políticas públicas","Tributos, benefícios, serviços e políticas econômicas.","politicas-publicas"],
        ["Brasil por regiões","Diferenças territoriais e oportunidades locais.","regioes"]
      ]},
      {title:"Como usar este mapa",body:"Cada área reúne páginas temáticas, conceitos, indicadores, análises e referências. Os conteúdos devem diferenciar fatos observados, estimativas e cenários futuros. Use a seção Dados e fontes para rastrear a origem das informações."}
    ]
  },
  panorama:{title:"Panorama do Brasil",eyebrow:"LEITURA DO CENÁRIO",heading:"O retrato econômico e social do país",intro:"Uma visão integrada dos principais indicadores brasileiros, com atenção ao período de referência, às diferenças regionais e ao impacto na vida cotidiana.",tag:"Indicadores",sections:[
    {title:"Eixos de acompanhamento",items:["Atividade econômica e crescimento","Inflação e poder de compra","Mercado de trabalho e rendimento","Endividamento e inadimplência","Pobreza, desigualdade e mobilidade social","Contas públicas e capacidade de investimento"]},
    {title:"Painel de indicadores",body:"Esta área será alimentada com séries oficiais. Cada indicador deverá apresentar valor, unidade, período, comparação histórica, fonte primária e data de atualização."},
    {title:"Perguntas centrais",items:["A renda está crescendo acima do custo de vida?","Quais grupos e regiões estão ficando para trás?","O crescimento econômico está gerando empregos de qualidade?","Quais riscos podem afetar 2027 e os anos seguintes?"]}
  ]},
  economia:{title:"Economia",eyebrow:"MACROECONOMIA",heading:"Como funciona a economia brasileira",intro:"Acompanhe produção, preços, juros, crédito, setor público, comércio exterior e os fatores que influenciam empresas e famílias.",tag:"Fundamentos",sections:[
    {title:"Temas",items:["Produto Interno Bruto (PIB) e produtividade","Inflação: IPCA, INPC e preços ao produtor","Taxa Selic, política monetária e crédito","Câmbio, exportações e importações","Dívida pública, resultado primário e orçamento","Indústria, serviços, agropecuária e construção","Investimento, consumo e confiança"]},
    {title:"Indicadores e fontes prioritárias",body:"IBGE (Contas Nacionais, IPCA e pesquisas setoriais); Banco Central (SGS, Relatório de Inflação e Focus); Tesouro Nacional; Ipea; Comex Stat; CNI."}
  ]},
  trabalho:{title:"Trabalho e renda",eyebrow:"MERCADO DE TRABALHO",heading:"O valor do trabalho e as oportunidades de renda",intro:"Entenda emprego, remuneração, informalidade, qualificação e transformações tecnológicas que mudam a demanda por profissionais.",tag:"Carreira e renda",sections:[
    {title:"Temas",items:["Desemprego, subocupação e participação","Salário mínimo e rendimento médio real","Emprego formal, informalidade e trabalho por conta própria","Qualificação profissional e demanda por ocupações","Trabalho remoto, plataformas e economia digital","Automação, tecnologia e produtividade","Diferenças salariais por setor e região"]},
    {title:"Caminhos de desenvolvimento",body:"Mapear competências demandadas, identificar problemas que empresas pagam para resolver, construir portfólio demonstrável e acompanhar a remuneração efetiva por ocupação."}
  ]},
  "custo-de-vida":{title:"Custo de vida",eyebrow:"ORÇAMENTO DAS FAMÍLIAS",heading:"Quanto custa viver no Brasil?",intro:"Uma leitura prática das despesas que consomem a renda: moradia, alimentação, energia, transporte, saúde, educação e serviços.",tag:"Poder de compra",sections:[
    {title:"Despesas essenciais",items:["Moradia: aluguel, financiamento, condomínio e manutenção","Alimentação dentro e fora de casa","Energia elétrica, água, gás e internet","Transporte público, combustível e manutenção","Saúde, medicamentos e seguros","Educação, creche e qualificação","Impostos, tarifas e serviços"]},
    {title:"Método de comparação",body:"Comparar preços exige mesma unidade, localidade, período e qualidade do produto ou serviço. Separar inflação nacional de variação de preços percebida em cada município."}
  ]},
  "financas-pessoais":{title:"Finanças pessoais",eyebrow:"GESTÃO DO DINHEIRO",heading:"Organizar a vida financeira para ganhar liberdade",intro:"Ferramentas e conceitos para controlar o orçamento, reduzir dívidas, proteger a renda e criar condições para formar patrimônio.",tag:"Planejamento",sections:[
    {title:"Trilhas",items:["Diagnóstico financeiro e fluxo de caixa","Orçamento mensal e despesas essenciais","Dívidas, juros, renegociação e custo efetivo total","Reserva de emergência e liquidez","Proteção financeira e seguros","Metas de curto, médio e longo prazo","Planejamento familiar e grandes aquisições"]},
    {title:"Princípio orientador",body:"A ordem importa: conhecer o fluxo de caixa, conter dívidas caras, formar liquidez adequada e só então ampliar o risco financeiro de forma compatível com objetivos e capacidade de perda."}
  ]},
  investimentos:{title:"Investimentos",eyebrow:"FORMAÇÃO DE PATRIMÔNIO",heading:"Investir com método, risco compreendido e horizonte definido",intro:"Um guia educacional para entender produtos financeiros, custos, tributação, liquidez e relação entre risco e retorno.",tag:"Patrimônio",sections:[
    {title:"Classes e instrumentos",items:["Poupança e produtos bancários","Tesouro Direto e títulos públicos","CDB, LCI, LCA e crédito privado","Fundos de investimento e ETFs","Ações, FIIs e renda variável","Previdência e planejamento de longo prazo","Diversificação, liquidez e risco de mercado"]},
    {title:"Cuidados",body:"Rentabilidade passada não garante retorno futuro. Avaliar garantias, emissor, liquidez, taxas, tributação, inflação e possibilidade de perda antes de qualquer decisão."}
  ]},
  empreendedorismo:{title:"Empreendedorismo",eyebrow:"NEGÓCIOS E PRODUTIVIDADE",heading:"Transformar capacidade em valor econômico",intro:"Informações para avaliar oportunidades, validar demanda, formalizar atividades e desenvolver negócios sustentáveis.",tag:"Negócios",sections:[
    {title:"Temas",items:["MEI, microempresa e regimes tributários","Pesquisa de mercado e validação de demanda","Precificação, margem e fluxo de caixa","Vendas, marketing e relacionamento com clientes","Crédito, capital de giro e investimentos","Produtividade, tecnologia e automação","Sobrevivência, crescimento e sucessão empresarial"]},
    {title:"Método de análise",body:"Começar pelo problema do cliente, verificar disposição real de pagamento, estimar custos e margem, testar em pequena escala e acompanhar indicadores antes de expandir."}
  ]},
  desigualdade:{title:"Desigualdade",eyebrow:"ESTRUTURA SOCIAL",heading:"Renda, oportunidades e mobilidade social",intro:"Investigue como renda, patrimônio, educação, gênero, raça, território e acesso a serviços se relacionam com as oportunidades econômicas.",tag:"Sociedade",sections:[
    {title:"Dimensões",items:["Distribuição de renda e patrimônio","Pobreza, extrema pobreza e vulnerabilidade","Mobilidade intergeracional","Desigualdades regionais e urbanas","Educação, saúde e acesso digital","Gênero, raça e inserção no mercado de trabalho"]},
    {title:"Leitura responsável",body:"Usar definições estatísticas claras, séries comparáveis e recortes explícitos. Não confundir correlação com causalidade nem médias nacionais com experiências de todos os grupos."}
  ]},
  "politicas-publicas":{title:"Políticas públicas",eyebrow:"ESTADO E SOCIEDADE",heading:"Como decisões públicas afetam a vida econômica",intro:"Acompanhe orçamento, tributação, transferências de renda, infraestrutura, educação, saúde e regulação.",tag:"Instituições",sections:[
    {title:"Temas",items:["Orçamento público e execução fiscal","Tributação sobre renda, consumo e patrimônio","Transferências de renda e proteção social","Educação, saúde e assistência","Infraestrutura, habitação e saneamento","Política industrial, inovação e desenvolvimento regional","Regulação e ambiente de negócios"]},
    {title:"Fontes",body:"Portal da Transparência, Tesouro Nacional, Receita Federal, Ipea, IBGE, ministérios setoriais, Câmara dos Deputados e Senado Federal."}
  ]},
  regioes:{title:"Brasil por regiões",eyebrow:"GEOGRAFIA ECONÔMICA",heading:"O Brasil não é uma única realidade econômica",intro:"Compare estados, regiões metropolitanas e municípios por renda, emprego, atividade produtiva, custo de vida e infraestrutura.",tag:"Território",sections:[
    {title:"Recortes",items:["Norte: atividades produtivas, logística e serviços","Nordeste: mercado de trabalho, energia e desenvolvimento regional","Centro-Oeste: agropecuária, indústria e logística","Sudeste: indústria, serviços, finanças e tecnologia","Sul: indústria, cooperativismo, agro e serviços","Estados, capitais, regiões metropolitanas e municípios"]},
    {title:"Comparações",body:"Sempre informar a escala geográfica, o tamanho da população, a data de referência e o método de ajuste de preços. Valores nominais podem esconder diferenças no custo de vida."}
  ]},
  fontes:{title:"Dados e fontes",eyebrow:"TRANSPARÊNCIA E RASTREABILIDADE",heading:"Toda informação precisa ter origem verificável",intro:"Catálogo de fontes primárias, bases estatísticas, relatórios, metodologia e histórico de atualização do projeto.",tag:"Referências",sections:[
    {title:"Fontes oficiais prioritárias",links:[
      ["IBGE — Estatísticas","https://www.ibge.gov.br/"],
      ["Banco Central — Dados e indicadores","https://www.bcb.gov.br/"],
      ["Ipea — Dados e publicações","https://www.ipea.gov.br/"],
      ["Tesouro Nacional — Dados abertos","https://www.tesourotransparente.gov.br/"],
      ["Novo Caged — Trabalho formal","https://pdet.mte.gov.br/"],
      ["Comex Stat — Comércio exterior","https://comexstat.mdic.gov.br/"],
      ["DIEESE — Estudos e pesquisas","https://www.dieese.org.br/"],
      ["SENAI — Observatório Nacional da Indústria","https://www.portaldaindustria.com.br/senai/"]
    ]},
    {title:"Padrão obrigatório de publicação",items:["Nome do indicador e definição","Valor, unidade e período de referência","Localidade e população coberta","Fonte primária e link direto para a tabela ou publicação","Data de acesso e atualização","Metodologia, limitações e revisões","Identificação clara de dado observado, estimativa ou projeção"]},
    {title:"Política editorial",body:"Não publicar números sem fonte rastreável. Registrar revisões, corrigir inconsistências e manter histórico de atualização. Conteúdo educacional não substitui aconselhamento profissional."}
  ]},
  sobre:{title:"Sobre o projeto",eyebrow:"PROPÓSITO",heading:"Um mapa público para compreender a realidade financeira brasileira",intro:"O projeto organiza informações confiáveis por temas e níveis de profundidade para tornar a economia mais compreensível e apoiar decisões informadas.",tag:"Sobre",sections:[
    {title:"Objetivos",items:["Organizar conhecimento econômico e financeiro em uma navegação simples","Priorizar dados públicos e fontes verificáveis","Conectar indicadores macroeconômicos à realidade das famílias e negócios","Apresentar oportunidades, limitações e riscos sem promessas de enriquecimento","Manter conteúdo revisável e atualizado"]},
    {title:"Como contribuir",body:"Sugestões de temas, correções com fonte primária e melhorias de organização podem ser registradas nas discussões do repositório GitHub."}
  ]}
};

const content = document.getElementById("page-content");
const nav = document.getElementById("main-nav");
const tabs = document.getElementById("page-tabs");
const currentSection = document.getElementById("current-section");
const searchInput = document.getElementById("search-input");

function escapeHtml(value=""){
  return String(value).replace(/[&<>"']/g, char => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));
}
function renderSection(section){
  if(section.type==="topics"){
    return `<section class="content-card"><div class="section-heading"><h2>${escapeHtml(section.title)}</h2><span>Explore as áreas</span></div><div class="topic-grid">${section.items.map(([title,desc,id])=>`<button class="topic-tile" data-page="${id}"><b>${escapeHtml(title)}</b><span>${escapeHtml(desc)}</span><i>Explorar área →</i></button>`).join("")}</div></section>`;
  }
  let body = section.body ? `<p>${escapeHtml(section.body)}</p>` : "";
  let items = section.items ? `<ul>${section.items.map(item=>`<li>${escapeHtml(item)}</li>`).join("")}</ul>` : "";
  let links = section.links ? `<ul>${section.links.map(([label,url])=>`<li><a href="${url}" target="_blank" rel="noopener noreferrer">${escapeHtml(label)} ↗</a></li>`).join("")}</ul>` : "";
  return `<section class="content-card"><h2>${escapeHtml(section.title)}</h2>${body}${items}${links}</section>`;
}
function renderPage(id){
  const page = pages[id] || pages.inicio;
  currentSection.textContent = page.title;
  document.title = page.title + " — Brasil: Um Mapa Financeiro";
  content.innerHTML = `<article class="hero-card"><div class="eyebrow">${escapeHtml(page.eyebrow)}</div><h1>${escapeHtml(page.heading)}</h1><p>${escapeHtml(page.intro)}</p><div class="hero-meta"><span class="pill">${escapeHtml(page.tag)}</span><span class="pill">Conteúdo organizado por tema</span></div></article>${page.sections.map(renderSection).join("")}`;
  document.querySelectorAll("[data-page].nav-item,[data-page].tab").forEach(el=>{
    const active=el.dataset.page===id;
    el.classList.toggle("active",active);
    if(el.getAttribute("role")==="tab") el.setAttribute("aria-selected",String(active));
  });
  document.querySelectorAll(".nav-item[data-page]").forEach(el=>el.classList.toggle("active",el.dataset.page===id));
  history.replaceState(null,"","#"+id);
  content.querySelectorAll("[data-page]").forEach(el=>el.addEventListener("click",()=>renderPage(el.dataset.page)));
}
function handleNavigation(event){
  const target=event.target.closest("[data-page]");
  if(!target)return;
  event.preventDefault();
  renderPage(target.dataset.page);
  document.querySelector(".sidebar")?.classList.remove("open");
}
nav.addEventListener("click",handleNavigation);
tabs.addEventListener("click",handleNavigation);
document.querySelector(".right-rail").addEventListener("click",handleNavigation);
document.querySelector(".brand").addEventListener("click",event=>{event.preventDefault();renderPage("inicio")});
document.getElementById("menu-toggle").addEventListener("click",()=>nav.closest(".sidebar").classList.toggle("open"));
searchInput.addEventListener("input",()=>{
  const q=searchInput.value.trim().toLocaleLowerCase("pt-BR");
  if(!q){renderPage(location.hash.slice(1)||"inicio");return}
  const matches=Object.entries(pages).filter(([id,p])=>(p.title+" "+p.heading+" "+p.intro+" "+p.sections.map(s=>s.title+" "+(s.body||"")+" "+(s.items||[]).join(" ")).join(" ")).toLocaleLowerCase("pt-BR").includes(q));
  currentSection.textContent="Busca";
  content.innerHTML=matches.length? `<section class="content-card"><h2>Resultados para “${escapeHtml(q)}”</h2><div class="feed-list">${matches.map(([id,p])=>`<div class="feed-item"><strong><a href="#${id}" data-result-page="${id}">${escapeHtml(p.title)}</a></strong><p>${escapeHtml(p.intro)}</p></div>`).join("")}</div></section>`:`<section class="content-card empty-state">Nenhuma página encontrada para “${escapeHtml(q)}”.</section>`;
  content.querySelectorAll("[data-result-page]").forEach(el=>el.addEventListener("click",e=>{e.preventDefault();searchInput.value="";renderPage(el.dataset.resultPage)}));
});
window.addEventListener("hashchange",()=>{const id=location.hash.slice(1);if(pages[id])renderPage(id)});
renderPage(pages[location.hash.slice(1)]?location.hash.slice(1):"inicio");