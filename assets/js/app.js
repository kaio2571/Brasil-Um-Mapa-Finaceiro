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

  "cenario-2027":{
    title:"Guia 2027: riscos e oportunidades",
    eyebrow:"MAPA DE RESILIÊNCIA · CORTE EM 18/12/2026",
    heading:"2027: aproveitar oportunidades sem ficar financeiramente exposto",
    intro:"Um guia prático para ler o cenário brasileiro com realismo: o que pode melhorar, o que tende a pressionar famílias e negócios, como proteger a renda e como preservar a saúde emocional durante um ano de crescimento econômico baixo e mudanças importantes.",
    tag:"Cenários, proteção e ação",
    sections:[
      {
        title:"Painel de cenário: os números que merecem atenção",
        body:"Os dados abaixo combinam projeções para 2027 com os últimos resultados observados disponíveis até 18 de dezembro de 2026. Não são previsões individuais nem garantias de resultado.",
        stats:[
          {value:"+0,7%",label:"PIB em 2027 · Banco Central",note:"projeção de dezembro de 2026"},
          {value:"+0,5%",label:"PIB em 2027 · CNI",note:"cenário institucional distinto"},
          {value:"5,1%",label:"IPCA em 2027",note:"cenário de referência do Copom"},
          {value:"13,75%",label:"Selic vigente",note:"decisão de dezembro de 2026"},
          {value:"5,1%",label:"Desocupação",note:"ago–out/2026 · IBGE"},
          {value:"R$ 3.812",label:"Rendimento real médio",note:"+3,5% em 12 meses · IBGE"},
          {value:"50,1% / 29%",label:"Dívida / renda comprometida",note:"indicadores do BC, ago./set. 2026"}
        ]
      },
      {
        title:"Como interpretar 2027 sem cair no alarmismo",
        body:"O cenário central consultado não descreve uma contração anual inevitável nem comprova que o país esteja em insolvência. As projeções de PIB ainda são positivas, porém baixas: 0,7% no Banco Central e 0,5% na CNI. Isso sugere uma economia com pouco impulso, crédito restritivo e diferenças fortes entre setores, regiões e famílias.",
        items:[
          "Desaceleração econômica não é sinônimo de colapso do Estado ou de todas as empresas.",
          "Médias nacionais não descrevem a realidade de cada município, profissão ou faixa de renda.",
          "Projeções dependem de premissas e mudam quando inflação, juros, clima, atividade externa e política fiscal mudam.",
          "A melhor resposta individual não é pânico nem otimismo automático: é reduzir fragilidades e manter capacidade de adaptação."
        ]
      },
      {
        title:"O que pode jogar a favor de quem quer crescer",
        groups:[
          {
            title:"Mercado de trabalho ainda resiliente",
            body:"No trimestre ago.–out. de 2026, a desocupação ficou em 5,1%. O rendimento médio real habitual chegou a R$ 3.812, 3,5% acima do mesmo trimestre de 2025. O Orçamento de 2027 aprovado pelo Congresso usa R$ 1.741 como referência para o salário mínimo, enquanto os cálculos divulgados em 17/12 apontavam R$ 1.743; o valor definitivo depende de decreto. Isso é um ponto de partida melhor do que um mercado de trabalho em deterioração generalizada, embora a média não represente todos os trabalhadores e o piso não garanta sozinho um orçamento confortável."
          },
          {
            title:"Alívio no Imposto de Renda para parte dos trabalhadores",
            body:"A regra mensal vigente desde janeiro de 2026 zera o IR devido para rendimentos tributáveis de até R$ 5 mil e reduz gradualmente o imposto até R$ 7.350. No ajuste anual do exercício de 2027, há redução para rendimentos tributáveis anuais até R$ 60 mil, com redução gradual até R$ 88.200. A aplicação depende da situação tributária completa; não confunda salário bruto com base de cálculo."
          },
          {
            title:"Devolução de tributos e cesta básica",
            body:"A reforma do consumo prevê cashback para famílias elegíveis de baixa renda e alíquota zero para itens da cesta básica nacional. Em contas domiciliares de energia, água, esgoto e gás canalizado, o desconto da CBS depende da validação do CPF, da unidade familiar e dos demais critérios da Receita. Não é um crédito automático para toda pessoa de baixa renda."
          },
          {
            title:"Demanda por atualização profissional",
            body:"O SENAI estima necessidade de qualificar 20,3 milhões de trabalhadores entre 2027 e 2030; 17,3 milhões já estão empregados e precisam de atualização. Logística e transporte, construção, operação industrial, metalmecânica e alimentos e bebidas concentram grande parte da demanda por formação. Isso não significa 20,3 milhões de vagas abertas."
          },
          {
            title:"Oportunidades setoriais, mesmo com PIB fraco",
            body:"As projeções da CNI apontam bolsões de atividade em eletricidade, gás, água e saneamento (+3%), indústria extrativa (+2,9%) e construção (+0,8%) em 2027. São estimativas setoriais, não garantia de contratação nem de lucro; servem para orientar pesquisa de mercado e escolha de qualificação."
          }
        ]
      },
      {
        title:"O que pode pressionar famílias, trabalhadores e empresas",
        items:[
          "Crescimento baixo: o Banco Central revisou a projeção do PIB de 2027 de 1,4% para 0,7%, citando juros restritivos, menor impulso fiscal e de crédito, contribuição menor de setores exportadores e ambiente externo mais adverso.",
          "Inflação ainda incômoda: o IPCA acumulou 4,82% em 12 meses até novembro de 2026; alimentação e bebidas subiram 1,70% no mês. O Copom projetou 5,1% para o IPCA de 2027 no cenário de referência.",
          "Crédito caro: a Selic estava em 13,75% ao ano na decisão de dezembro de 2026. Isso encarece financiamento, capital de giro e dívidas renegociadas.",
          "Endividamento elevado: o BC registrou endividamento das famílias equivalente a 50,1% da renda anual disponível em agosto e comprometimento de 29% da renda com serviço da dívida em setembro. A inadimplência do crédito no sistema financeiro alcançou 5,1% da carteira em outubro; esse número não é a porcentagem de famílias inadimplentes.",
          "Clima e alimentos: a previsão do INPE/INMET aponta El Niño muito forte no período dez/2026–fev/2027 e padrões de chuva diferentes por região. Isso pode afetar safra, preços, energia e infraestrutura, mas não determina sozinho o resultado de todo o ano.",
          "Incerteza fiscal e externa: mudanças nas expectativas sobre orçamento, dívida, câmbio e conflitos internacionais podem alterar juros, preços e decisões de investimento."
        ]
      },
      {
        title:"Contas públicas: diferencie orçamento, dívida e dinheiro disponível",
        body:"O Congresso aprovou o Orçamento de 2027 com um total reportado de R$ 7,5 trilhões; cerca de R$ 2,186 trilhões são destinados ao refinanciamento da dívida pública. O total não é uma quantia livre para novas políticas ou investimentos: inclui operações de rolagem e outras despesas. A leitura responsável acompanha resultado primário, dívida, juros, execução e qualidade do gasto — e não conclui insolvência a partir de um número isolado.",
        items:[
          "Uma meta fiscal aprovada é um objetivo e uma estimativa; a execução pode divergir.",
          "Compare dívida bruta, resultado primário, custo dos juros e crescimento nominal do PIB ao longo do tempo.",
          "Para decisões domésticas, acompanhe os efeitos concretos: inflação, juros, emprego, serviços e impostos."
        ],
        links:[
          ["Senado — Orçamento de 2027 e refinanciamento da dívida","https://www12.senado.leg.br/radio/1/noticia/2026/12/17/orcamento-de-2027-preve-receita-de-r-7-5-trilhoes-e-salario-minimo-de-r-1.743"]
        ]
      },
      {
        title:"Reforma tributária: o que muda em 2027",
        body:"2027 é uma etapa operacional relevante da transição, não a conclusão de toda a reforma. A CBS entra em vigor e PIS/Cofins são extintos; o IBS começa com a alíquota de transição prevista; o Imposto Seletivo passa a valer para categorias definidas em lei; e o IPI tem alíquotas reduzidas a zero para a maioria dos produtos, com exceção ligada à Zona Franca de Manaus. ICMS e ISS seguem em transição gradual entre 2029 e 2032, com extinção prevista para 2033.",
        items:[
          "Para famílias elegíveis, confira as regras do cashback e mantenha CPF, CadÚnico e titularidade das contas consistentes. O desconto nas contas residenciais de serviços alcançados depende de validação pela Receita e do cumprimento dos requisitos.",
          "Para empresas e profissionais autônomos, converse com a contabilidade e o fornecedor do sistema fiscal sobre leiautes, emissão de documentos, classificação de produtos/serviços, créditos e formação de preço.",
          "Não altere preços ou regime tributário com base em vídeos ou mensagens genéricas. O efeito depende da atividade, regime tributário, cadeia de fornecedores e direito a créditos.",
          "A Receita informa que o MEI permanece com o recolhimento fixo mensal pelo DAS no modelo atual; confirme sempre a regra aplicável ao seu enquadramento."
        ]
      },
      {
        title:"Trabalho e renda: como transformar a mudança em vantagem",
        body:"Num ano de crescimento baixo, uma habilidade só gera vantagem quando resolve um problema pelo qual alguém paga. Evite acumular cursos sem aplicação e procure evidência de demanda local ou remota.",
        steps:[
          {title:"Escolha uma trilha com demanda verificável",body:"Compare vagas reais na sua região e em plataformas confiáveis. Investigue logística, manutenção, construção, operação industrial, saneamento, energia, atendimento especializado, dados, automação e tecnologia aplicada ao negócio."},
          {title:"Construa prova de capacidade",body:"Faça um projeto, portfólio, certificação reconhecida ou serviço piloto. Registre o problema, o resultado e a referência de quem recebeu o trabalho."},
          {title:"Aprenda ferramentas que aumentem produtividade",body:"Automação, planilhas, análise de dados, IA aplicada, gestão de processos e comunicação podem complementar uma profissão. A ferramenta não substitui domínio do problema, qualidade e responsabilidade."},
          {title:"Teste renda adicional sem destruir a renda principal",body:"Valide clientes e preço em pequena escala antes de pedir demissão, comprar equipamentos caros ou assumir parcelas. Calcule custos, impostos, deslocamento, tempo e risco de não receber."}
        ]
      },
      {
        title:"Proteção financeira: a ordem das decisões importa",
        body:"A meta inicial não é enriquecer rapidamente; é impedir que um imprevisto vire uma dívida cara e que uma decisão apressada destrua anos de esforço.",
        steps:[
          {title:"Faça um mapa de caixa de 90 dias",body:"Anote renda líquida, despesas essenciais, parcelas, datas de vencimento e compromissos anuais. Separe o que é indispensável, importante e adiável."},
          {title:"Ataque primeiro o crédito mais caro",body:"Levante saldo, taxa, CET, atraso e garantia de cada dívida. Compare propostas de renegociação e priorize cartão rotativo, cheque especial e empréstimos de custo elevado; não troque uma dívida por outra sem comparar o custo total."},
          {title:"Monte uma reserva em degraus",body:"Comece com uma pequena reserva que cubra um imprevisto imediato. Depois avance para um mês de despesas essenciais e, conforme a renda permitir, construa uma meta de três a seis meses. Mantenha essa reserva em instrumento líquido e de baixo risco compatível com seu prazo."},
          {title:"Proteja a capacidade de ganhar",body:"Atualize currículo, contatos e portfólio. Preserve ferramentas de trabalho, documentos, saúde e transporte essenciais. Se trabalha por conta própria, mantenha caixa separado do dinheiro pessoal."},
          {title:"Invista depois de entender prazo e risco",body:"Não use reserva ou dinheiro de aluguel para especular. Diversifique, verifique custos, liquidez, tributação e instituição. Nenhum retorno alto é garantido sem risco."}
        ]
      },
      {
        title:"Pequenos negócios, MEI e trabalho por conta própria",
        items:[
          "Projete o caixa semanalmente: vendas recebidas não são lucro. Desconte mercadoria, impostos, taxas, aluguel, energia, entregas, manutenção e inadimplência.",
          "Calcule margem por produto/serviço e identifique clientes que concentram risco. Evite depender de um único comprador ou contrato quando isso puder ser reduzido.",
          "Antes de contratar, financiar equipamento ou ampliar estoque, simule cenário conservador de vendas e capital de giro.",
          "Prepare sistemas fiscais e emissão de documentos para a transição de 2027, com orientação contábil específica para o seu regime.",
          "Não confunda faturamento com renda pessoal; defina pró-labore e separe contas do negócio e da família."
        ]
      },
      {
        title:"Como reconhecer pirâmides, golpes e falsas oportunidades",
        body:"Períodos de ansiedade econômica favorecem ofertas que prometem atalhos. A CVM descreve pirâmides como estruturas em que os pagamentos dependem da entrada de novos participantes, e alerta para promessas de retorno alto, rápido e com pouco risco.",
        items:[
          "Sinal vermelho: retorno alto ou fixo garantido, urgência para transferir dinheiro ou pressão para recrutar amigos e familiares.",
          "Sinal vermelho: taxa de adesão elevada, produto sem demanda real ou explicação vaga sobre como o negócio gera receita.",
          "Sinal vermelho: empresa, profissional ou oferta sem registro/autorização quando a atividade exige supervisão da CVM ou de outro regulador.",
          "Antes de pagar, pesquise CNPJ, contrato, fluxo de receita, riscos, regras de saque e autorização do ofertante. Não peça empréstimo para entrar em investimento, aposta ou esquema de indicação.",
          "Marketing multinível legítimo depende de vendas reais a consumidores; recrutamento de novos participantes não pode ser a fonte principal dos pagamentos prometidos."
        ]
      },
      {
        title:"Proteção emocional: não transforme o cenário econômico em sentença pessoal",
        body:"Incerteza prolongada pode consumir atenção e energia. A meta não é ignorar problemas, mas reduzir a exposição contínua ao medo e preservar a capacidade de decidir.",
        items:[
          "Defina horários para acompanhar notícias e finanças; evite atualizar indicadores e redes sociais durante todo o dia.",
          "Faça uma revisão financeira semanal curta. Fora desse horário, registre preocupações e volte ao plano em vez de ruminar sem ação.",
          "Separe o que você controla — orçamento, qualificação, contatos, sono, rotina e decisões — do que não controla, como câmbio, juros ou decisões nacionais.",
          "Mantenha vínculos, descanso, alimentação, atividade física possível e atividades sem objetivo financeiro. Não use a renda ou o patrimônio de outras pessoas como medida do seu valor.",
          "Procure uma UBS ou CAPS quando ansiedade, tristeza, insônia ou perda de funcionamento persistirem e atrapalharem sua vida. Em situação de crise, UPA/SAMU 192; o CVV atende pelo 188, gratuitamente, 24 horas."
        ]
      },
      {
        title:"Plano de ação: primeiros 30 dias",
        steps:[
          {title:"Semana 1 — diagnóstico",body:"Liste renda, despesas essenciais, dívidas, vencimentos, dependentes e riscos imediatos. Calcule quanto custa manter a casa por mês."},
          {title:"Semana 2 — estabilização",body:"Cancele gastos que não entregam valor, procure credores das dívidas caras, revise contratos e escolha um primeiro valor de reserva."},
          {title:"Semana 3 — renda",body:"Escolha uma habilidade ou serviço com demanda demonstrável. Converse com três pessoas da área ou potenciais clientes e compare requisitos de vagas reais."},
          {title:"Semana 4 — proteção",body:"Verifique documentos, benefícios e elegibilidade tributária; atualize currículo/portfólio; organize uma rotina semanal de notícias, finanças e descanso."}
        ]
      },
      {
        title:"Plano de 90 dias e horizonte de 12 meses",
        items:[
          "Até 30 dias: conhecer o caixa, interromper novas dívidas caras e estabelecer um plano negociável.",
          "Até 60 dias: concluir um pequeno projeto de qualificação, buscar entrevistas/clientes e consolidar a primeira reserva.",
          "Até 90 dias: testar uma fonte de renda adicional de baixo custo ou buscar uma transição profissional com dados, não apenas expectativa.",
          "Até 12 meses: aumentar a reserva, reduzir o saldo das dívidas mais caras, atualizar competências e formar patrimônio sem comprometer a segurança básica."
        ]
      },
      {
        title:"Painel mensal: o que acompanhar sem viver em estado de alerta",
        items:[
          "Inflação: IPCA geral e alimentação; compare com seus próprios gastos essenciais.",
          "Juros e crédito: Selic, taxas do rotativo, CET e custo de empréstimos.",
          "Trabalho: desocupação, subutilização, rendimento real, admissões e demissões na sua ocupação/região.",
          "Famílias: endividamento, comprometimento de renda e inadimplência; confira a definição de cada indicador antes de comparar.",
          "Atividade: PIB e desempenho dos setores ligados à sua profissão, clientes ou negócio.",
          "Tributação: calendário e orientações oficiais de CBS/IBS, cashback e imposto de renda.",
          "Clima local: alertas INMET/Defesa Civil e impactos sobre transporte, moradia, agricultura e serviços."
        ]
      },
      {
        title:"Fontes para conferir e atualizar",
        body:"Priorize publicações primárias. A data abaixo é o corte desta edição; atualize os indicadores quando houver novas divulgações e preserve o histórico para comparar revisões.",
        links:[
          ["Banco Central — Relatório de Política Monetária, dezembro de 2026","https://www.bcb.gov.br/content/ri/relatorioinflacao/202612/rpm202612p.pdf"],
          ["Banco Central — Atas do Copom e taxa Selic","https://www.bcb.gov.br/publicacoes/atascopom"],
          ["IBGE — PNAD Contínua, trimestre ago.–out. de 2026","https://ftp.ibge.gov.br/Trabalho_e_Rendimento/Pesquisa_Nacional_por_Amostra_de_Domicilios_continua/Mensal/Fasciculos_Indicadores_IBGE/pnadc_202610_Publicacao.pdf"],
          ["IBGE — IPCA/INPC, novembro de 2026","https://ftp.ibge.gov.br/Precos_Indices_de_Precos_ao_Consumidor/INPC/Fasciculo_Indicadores_IBGE/ipca-inpc_202611caderno.pdf"],
          ["CNI — Projeções da economia brasileira 2027","https://imprensa.portaldaindustria.com.br/posicionamentos/economia-brasileira-2027/"],
          ["SENAI/CNI — Mapa do Trabalho Industrial 2027–2030","https://noticias.portaldaindustria.com.br/noticias/mercado-de-trabalho/industria-precisa-qualificar-203-milhoes-de-trabalhadores-ate-2030-no-brasil-aponta-senai/"],
          ["Receita Federal — Tabelas do Imposto de Renda 2026 e ajuste anual de 2027","https://www.gov.br/receitafederal/pt-br/assuntos/meu-imposto-de-renda/tabelas/2026"],
          ["Receita Federal — Reforma Tributária do Consumo","https://www.gov.br/receitafederal/pt-br/acesso-a-informacao/acoes-e-programas/reforma-tributaria-do-consumo/entenda"],
          ["Ministério da Fazenda — regras operacionais do cashback CBS","https://www.gov.br/fazenda/pt-br/assuntos/noticias/2026/dezembro/receita-federal-divulga-comunicado-sobre-cashback-desconto-da-contribuicao-sobre-bens-e-servicos-cbs"],
          ["INPE — Painel El Niño 2026–2027","https://www.gov.br/inpe/pt-br/assuntos/ultimas-noticias/painel-el-nino-2026-2027-sexto-boletim-sobre-o-monitoramento-do-fenomeno-no-brasil-e-publicado/"],
          ["CVM — Pirâmides financeiras e esquemas Ponzi","https://www.gov.br/investidor/pt-br/investir/cuidados-ao-investir/evitando-problemas/principais-fraudes-e-esquemas-irregulares/piramides-financeiras-e-esquemas-ponzi"],
          ["Ministério da Saúde — CAPS e atendimento pelo SUS","https://www.gov.br/saude/pt-br/composicao/saes/desmad/raps/caps"],
          ["CVV — apoio emocional pelo telefone 188","https://cvv.org.br/ligue-188-3/"]
        ]
      }
    ]
  },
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
  const body = section.body ? `<p>${escapeHtml(section.body)}</p>` : "";
  const stats = section.stats ? `<div class="stat-grid">${section.stats.map(stat=>`<div class="stat"><strong>${escapeHtml(stat.value)}</strong><span>${escapeHtml(stat.label)}</span><small>${escapeHtml(stat.note||"")}</small></div>`).join("")}</div>` : "";
  const groups = section.groups ? `<div class="scenario-grid">${section.groups.map(group=>`<article class="scenario-box"><h3>${escapeHtml(group.title)}</h3><p>${escapeHtml(group.body)}</p>${group.items? `<ul>${group.items.map(item=>`<li>${escapeHtml(item)}</li>`).join("")}</ul>`:""}</article>`).join("")}</div>` : "";
  const steps = section.steps ? `<ol class="plan-steps">${section.steps.map(step=>`<li><strong>${escapeHtml(step.title)}</strong><p>${escapeHtml(step.body)}</p></li>`).join("")}</ol>` : "";
  const items = section.items ? `<ul>${section.items.map(item=>`<li>${escapeHtml(item)}</li>`).join("")}</ul>` : "";
  const links = section.links ? `<ul class="source-links">${section.links.map(([label,url])=>`<li><a href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(label)} ↗</a></li>`).join("")}</ul>` : "";
  return `<section class="content-card"><h2>${escapeHtml(section.title)}</h2>${body}${stats}${groups}${steps}${items}${links}</section>`;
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
  const matches=Object.entries(pages).filter(([id,p])=>(p.title+" "+p.heading+" "+p.intro+" "+p.sections.map(s=>[s.title,s.body||"",(s.items||[]).join(" "),(s.stats||[]).map(x=>x.value+" "+x.label+" "+x.note).join(" "),(s.groups||[]).map(x=>x.title+" "+x.body+" "+(x.items||[]).join(" ")).join(" "),(s.steps||[]).map(x=>x.title+" "+x.body).join(" "),(s.links||[]).map(x=>x[0]).join(" ")].join(" ")).join(" ")).toLocaleLowerCase("pt-BR").includes(q));
  currentSection.textContent="Busca";
  content.innerHTML=matches.length? `<section class="content-card"><h2>Resultados para “${escapeHtml(q)}”</h2><div class="feed-list">${matches.map(([id,p])=>`<div class="feed-item"><strong><a href="#${id}" data-result-page="${id}">${escapeHtml(p.title)}</a></strong><p>${escapeHtml(p.intro)}</p></div>`).join("")}</div></section>`:`<section class="content-card empty-state">Nenhuma página encontrada para “${escapeHtml(q)}”.</section>`;
  content.querySelectorAll("[data-result-page]").forEach(el=>el.addEventListener("click",e=>{e.preventDefault();searchInput.value="";renderPage(el.dataset.resultPage)}));
});
window.addEventListener("hashchange",()=>{const id=location.hash.slice(1);if(pages[id])renderPage(id)});
renderPage(pages[location.hash.slice(1)]?location.hash.slice(1):"inicio");