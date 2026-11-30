const modules = [
  {
    "id": 1,
    "name": "Conjuntos, Relações e Funções",
    "icon": "∈",
    "short": "Playlists, Biblioteca, velocidade de reprodução e histórico permitem organizar vídeos e relacionar duração ao tempo de exibição.",
    "situation": "Playlists e velocidade de reprodução",
    "situationDesc": "Playlists, Biblioteca, velocidade de reprodução e histórico permitem organizar vídeos e relacionar duração ao tempo de exibição.",
    "keywords": "Playlists, Biblioteca, velocidade de reprodução e histórico permitem organizar vídeos e relacionar duração ao tempo de exibição. Playlists e velocidade de reprodução Histórico de vídeos",
    "scope": "Conteúdo apresentado em aula",
    "definition": "",
    "formula": "",
    "note": "",
    "vars": [],
    "sections": [
      {
        "title": "Playlists e velocidade de reprodução",
        "text": "Um conjunto reúne elementos distintos; uma relação associa elementos e uma função atribui uma única saída a cada entrada. A união é uma representação matemática, não uma afirmação de que a interface elimina duplicatas.",
        "items": [
          "U = {v1,v2,v3,v4,v5,v6}; A (Estudar) = {v1,v2,v3,v4}; B (Música) = {v3,v4,v5}.",
          "Interseção A ∩ B = {v3,v4}: 2 vídeos comuns.",
          "União A ∪ B = {v1,v2,v3,v4,v5}: 4 + 3 − 2 = 5.",
          "Complementar Aᶜ = {v5,v6}: 6 − 4 = 2.",
          "A 2x, f(d)=d/2 é função afim crescente, com a=½ e b=0.",
          "Domínio {10,20,30} minutos; f(10)=5, f(20)=10, f(30)=15; imagem {5,10,15}."
        ]
      },
      {
        "title": "Histórico de vídeos",
        "text": "Situação: Um sistema mantém o histórico dos conteúdos assistidos por um usuário. Esse histórico pode ser dividido por dia, permitindo identificar conteúdos repetidos e conteúdos visualizados em datas diferentes. Imagine que o histórico de uma pessoa registre:",
        "items": [
          "Segunda-feira: vídeos A, B, C e D.",
          "Terça-feira: vídeos C, D, E e F.",
          "Podemos representar: A = {A,B,C,D} e B = {C,D,E,F}.",
          "Interseção: identifica os conteúdos assistidos nos dois dias. A ∩ B = {C,D}. Portanto, os vídeos C e D foram assistidos tanto na segunda quanto na terça-feira.",
          "União: reúne todos os conteúdos assistidos, sem repetir os elementos. A ∪ B = {A,B,C,D,E,F}.",
          "Diferença: identifica os conteúdos presentes em um conjunto e ausentes no outro. A − B = {A,B}; B − A = {E,F}.",
          "Diferença simétrica: reúne os conteúdos exclusivos de cada dia. A △ B = {A,B,E,F}.",
          "Aplicação no sistema: As operações de conjuntos permitem organizar o histórico, encontrar conteúdos repetidos, identificar o que foi assistido em cada dia e evitar que um mesmo conteúdo seja contabilizado mais de uma vez.",
          "Assim, é possível identificar vídeos repetidos no histórico e reunir todos os vídeos assistidos sem duplicações."
        ]
      }
    ],
    "exampleTitle": "",
    "exampleSteps": [],
    "application": "Playlists, Biblioteca, velocidade de reprodução e histórico permitem organizar vídeos e relacionar duração ao tempo de exibição.",
    "problem": "Organizar coleções sem duplicidade e calcular tempos de reprodução.",
    "caution": "O histórico por dia é um modelo didático; os registros reais podem ser incompletos.",
    "exercise": {
      "question": "Confira os resultados no laboratório interativo.",
      "answer": "Compare com os cálculos apresentados acima."
    },
    "sources": [],
    "test": "playlists",
    "labs": [
      [
        "playlists",
        "Operações com playlists"
      ],
      [
        "history",
        "Operações com histórico"
      ],
      [
        "speed",
        "Velocidade de reprodução"
      ]
    ],
    "available": true
  },
  {
    "id": 2,
    "name": "Lógica Matemática",
    "icon": "∧",
    "short": "No YouTube Studio, o criador informa se o vídeo é destinado a crianças; essa classificação restringe funcionalidades como comentários.",
    "situation": "Configuração de público-alvo",
    "situationDesc": "No YouTube Studio, o criador informa se o vídeo é destinado a crianças; essa classificação restringe funcionalidades como comentários.",
    "keywords": "No YouTube Studio, o criador informa se o vídeo é destinado a crianças; essa classificação restringe funcionalidades como comentários. Configuração de público-alvo",
    "scope": "Conteúdo apresentado em aula",
    "definition": "",
    "formula": "",
    "note": "",
    "vars": [],
    "sections": [
      {
        "title": "Configuração de público-alvo",
        "text": "Proposições assumem valores verdadeiro (1) ou falso (0). A conjunção exige ambas verdadeiras; a disjunção exige ao menos uma; a negação inverte o valor. A implicação só é falsa quando antecedente verdadeiro e consequente falso.",
        "items": [
          "V: verificações concluídas; K: destinado a crianças; C: comentários ativados.",
          "S = V ∧ (K → ¬C) ≡ V ∧ (¬K ∨ ¬C). A equivalência decorre de P → Q ≡ ¬P ∨ Q.",
          "V,K,C = 1,1,1: 1 ∧ (0 ∨ 0)=0.",
          "1,1,0: 1 ∧ (0 ∨ 1)=1.",
          "1,0,1: 1 ∧ (1 ∨ 0)=1.",
          "Três proposições: 2³=8 linhas na tabela-verdade."
        ]
      }
    ],
    "exampleTitle": "",
    "exampleSteps": [],
    "application": "No YouTube Studio, o criador informa se o vídeo é destinado a crianças; essa classificação restringe funcionalidades como comentários.",
    "problem": "Formalizar e testar condições de validação.",
    "caution": "S é uma regra didática, não o mecanismo real de publicação.",
    "exercise": {
      "question": "Confira os resultados no laboratório interativo.",
      "answer": "Compare com os cálculos apresentados acima."
    },
    "sources": [],
    "test": "audience",
    "labs": [
      [
        "audience",
        "Validação de público-alvo"
      ]
    ],
    "available": true
  },
  {
    "id": 3,
    "name": "Álgebra Booleana",
    "icon": "01",
    "short": "O botão CC e as configurações de legendas controlam sua exibição; o modo restrito ajuda a filtrar conteúdo potencialmente adulto.",
    "situation": "Ativação de legendas",
    "situationDesc": "O botão CC e as configurações de legendas controlam sua exibição; o modo restrito ajuda a filtrar conteúdo potencialmente adulto.",
    "keywords": "O botão CC e as configurações de legendas controlam sua exibição; o modo restrito ajuda a filtrar conteúdo potencialmente adulto. Ativação de legendas Modo restrito",
    "scope": "Conteúdo apresentado em aula",
    "definition": "",
    "formula": "",
    "note": "",
    "vars": [],
    "sections": [
      {
        "title": "Ativação de legendas",
        "text": "Na álgebra booleana, 0 e 1 representam estados; + significa OR e · significa AND. A distributividade permite expressões equivalentes.",
        "items": [
          "D: legendas disponíveis; S: exibição sempre ativada; B: solicitação pelo botão CC.",
          "L=D·(S+B)=D·S+D·B.",
          "D,S,B=1,0,1: L=1·(0+1)=1.",
          "1,0,0: L=0; 0,1,1: L=0·1=0.",
          "2³=8 linhas; uma porta OR alimenta uma AND."
        ]
      },
      {
        "title": "Modo restrito",
        "text": "O filtro pode considerar título, descrição, tags e restrições de idade; não é infalível. A lei de De Morgan transforma a negação de um produto em soma das negações.",
        "items": [
          "M: sinalizado como potencialmente adulto; R: modo restrito ativo; V: visível.",
          "V=¬(M·R)=M̅+R̅.",
          "M,R=1,1: V=¬1=0; 0+0=0.",
          "1,0: V=¬0=1; 0+1=1.",
          "2²=4 linhas; somente (1,1) produz 0. Circuito NAND."
        ]
      }
    ],
    "exampleTitle": "",
    "exampleSteps": [],
    "application": "O botão CC e as configurações de legendas controlam sua exibição; o modo restrito ajuda a filtrar conteúdo potencialmente adulto.",
    "problem": "Representar condições binárias e verificar equivalências.",
    "caution": "Os circuitos são representações abstratas, não circuitos internos do YouTube; o botão CC também pode desativar legendas na interface real.",
    "exercise": {
      "question": "Confira os resultados no laboratório interativo.",
      "answer": "Compare com os cálculos apresentados acima."
    },
    "sources": [],
    "test": "captions",
    "labs": [
      [
        "captions",
        "Legendas: OR e AND"
      ],
      [
        "restricted",
        "Modo restrito: NAND"
      ]
    ],
    "available": true
  },
  {
    "id": 4,
    "name": "Análise Combinatória",
    "icon": "n!",
    "short": "Qualidade, velocidade, filas e playlists permitem estudar escolhas e ordenações.",
    "situation": "Configurações e organização de vídeos",
    "situationDesc": "Qualidade, velocidade, filas e playlists permitem estudar escolhas e ordenações.",
    "keywords": "Qualidade, velocidade, filas e playlists permitem estudar escolhas e ordenações. Configurações e organização de vídeos",
    "scope": "Conteúdo apresentado em aula",
    "definition": "",
    "formula": "",
    "note": "",
    "vars": [],
    "sections": [
      {
        "title": "Configurações e organização de vídeos",
        "text": "O princípio multiplicativo conta escolhas sucessivas. Arranjo considera ordem de uma seleção; combinação ignora ordem; permutação ordena todos os elementos.",
        "items": [
          "PFC: 3 qualidades (360p,720p,1080p) × 4 velocidades (0,5x,1x,1,5x,2x) = 12.",
          "Arranjo de 3 entre 5 vídeos: A(5,3)=5!/2!=5·4·3=60.",
          "Combinação para Assistir mais tarde: C(5,3)=60/3!=10.",
          "Permutação de 5 vídeos: P(5)=5!=120.",
          "Fórmulas: A(n,p)=n!/(n−p)!; C(n,p)=n!/[p!(n−p)!]; P(n)=n!."
        ]
      }
    ],
    "exampleTitle": "",
    "exampleSteps": [],
    "application": "Qualidade, velocidade, filas e playlists permitem estudar escolhas e ordenações.",
    "problem": "Dimensionar o espaço de configurações e sequências.",
    "caution": "Supõe opções independentes e vídeos distintos, sem repetição; opções reais variam.",
    "exercise": {
      "question": "Confira os resultados no laboratório interativo.",
      "answer": "Compare com os cálculos apresentados acima."
    },
    "sources": [],
    "test": "count",
    "labs": [
      [
        "count",
        "Contagem de possibilidades"
      ]
    ],
    "available": true
  },
  {
    "id": 5,
    "name": "Probabilidade",
    "icon": "％",
    "short": "A reprodução aleatória de playlists e a taxa de cliques de impressões no Studio permitem comparar probabilidade e frequência observada.",
    "situation": "Reprodução aleatória e taxa de cliques",
    "situationDesc": "A reprodução aleatória de playlists e a taxa de cliques de impressões no Studio permitem comparar probabilidade e frequência observada.",
    "keywords": "A reprodução aleatória de playlists e a taxa de cliques de impressões no Studio permitem comparar probabilidade e frequência observada. Reprodução aleatória e taxa de cliques",
    "scope": "Conteúdo apresentado em aula",
    "definition": "",
    "formula": "",
    "note": "",
    "vars": [],
    "sections": [
      {
        "title": "Reprodução aleatória e taxa de cliques",
        "text": "Em espaço amostral equiprovável, P(E)=|E|/|Ω|. Eventos podem se sobrepor; a união desconta a interseção.",
        "items": [
          "10 vídeos: 3 tutoriais (T), 4 curtos (C), 1 em ambas as categorias.",
          "P(T)=3/10=30%; P(Tᶜ)=1−0,3=70%.",
          "P(T ∪ C)=3/10+4/10−1/10=6/10=60%.",
          "200 impressões e 30 cliques atribuídos a elas: frequência=30/200=15%.",
          "A frequência observada não garante resultados futuros."
        ]
      }
    ],
    "exampleTitle": "",
    "exampleSteps": [],
    "application": "A reprodução aleatória de playlists e a taxa de cliques de impressões no Studio permitem comparar probabilidade e frequência observada.",
    "problem": "Quantificar eventos e interpretar indicadores.",
    "caution": "Equiprobabilidade é hipótese didática; a taxa considera impressões contabilizadas e visualizações provenientes delas.",
    "exercise": {
      "question": "Confira os resultados no laboratório interativo.",
      "answer": "Compare com os cálculos apresentados acima."
    },
    "sources": [],
    "test": "prob",
    "labs": [
      [
        "prob",
        "Probabilidade e taxa de cliques"
      ]
    ],
    "available": true
  },
  {
    "id": 6,
    "name": "Álgebra Linear: Matrizes e Determinantes",
    "icon": "▦",
    "short": "O YouTube Studio permite analisar visualizações por período e formato de conteúdo.",
    "situation": "Análise de visualizações",
    "situationDesc": "O YouTube Studio permite analisar visualizações por período e formato de conteúdo.",
    "keywords": "O YouTube Studio permite analisar visualizações por período e formato de conteúdo. Análise de visualizações",
    "scope": "Conteúdo apresentado em aula",
    "definition": "",
    "formula": "",
    "note": "",
    "vars": [],
    "sections": [
      {
        "title": "Análise de visualizações",
        "text": "Matrizes organizam valores em linhas e colunas; a soma é elemento a elemento. Determinante não nulo de uma matriz quadrada de coeficientes garante solução única do sistema.",
        "items": [
          "Linhas: vídeos; colunas: posições correspondentes de dias em cada semana; unidade: milhares.",
          "A=[[10,20],[30,40]]; B=[[5,15],[10,20]].",
          "A+B=[[15,35],[40,60]].",
          "x: visualizações por Short; y: por vídeo longo, em milhares.",
          "2x+y=7; x+3y=11. Determinante=2·3−1·1=5.",
          "Da primeira equação, y=7−2x. Substituindo: x+3(7−2x)=11; −5x=−10; x=2; y=3.",
          "Validação: 2·2+3=7; 2+3·3=11."
        ]
      }
    ],
    "exampleTitle": "",
    "exampleSteps": [],
    "application": "O YouTube Studio permite analisar visualizações por período e formato de conteúdo.",
    "problem": "Organizar dados e resolver relações quantitativas.",
    "caution": "Dados fictícios; pressupõe visualizações constantes por formato no sistema.",
    "exercise": {
      "question": "Confira os resultados no laboratório interativo.",
      "answer": "Compare com os cálculos apresentados acima."
    },
    "sources": [],
    "test": "matrix",
    "labs": [
      [
        "matrix",
        "Soma de matrizes"
      ],
      [
        "system",
        "Sistema linear 2 × 2"
      ]
    ],
    "available": true
  },
  {
    "id": 7,
    "name": "Teoria de Grafos",
    "icon": "⌘",
    "short": "Telas finais e cartões podem direcionar espectadores para outros vídeos.",
    "situation": "Conexões entre vídeos",
    "situationDesc": "Telas finais e cartões podem direcionar espectadores para outros vídeos.",
    "keywords": "Telas finais e cartões podem direcionar espectadores para outros vídeos. Conexões entre vídeos",
    "scope": "Conteúdo apresentado em aula",
    "definition": "",
    "formula": "",
    "note": "",
    "vars": [],
    "sections": [
      {
        "title": "Conexões entre vídeos",
        "text": "Um grafo contém vértices e arestas. O grau conta arestas incidentes; um caminho simples não repete vértices. O menor caminho minimiza o número de arestas neste grafo sem pesos.",
        "items": [
          "V={A,B,C,D}; E={AB,AC,AD,CD}.",
          "Graus: A=3, B=1, C=2, D=2. Soma=8=2·4 arestas.",
          "A é o vídeo mais conectado.",
          "Caminhos B–A–D (2 arestas) e B–A–C–D (3 arestas).",
          "Menor caminho: 2 arestas, equivalentes a dois cliques no modelo."
        ]
      }
    ],
    "exampleTitle": "",
    "exampleSteps": [],
    "application": "Telas finais e cartões podem direcionar espectadores para outros vídeos.",
    "problem": "Modelar conectividade e identificar trajetos mínimos.",
    "caution": "Links reais têm direção; o grafo não direcionado supõe conexões navegáveis nos dois sentidos.",
    "exercise": {
      "question": "Confira os resultados no laboratório interativo.",
      "answer": "Compare com os cálculos apresentados acima."
    },
    "sources": [],
    "test": "paths",
    "labs": [
      [
        "paths",
        "Caminhos entre vídeos"
      ]
    ],
    "available": true
  },
  {
    "id": 8,
    "name": "Indução Matemática e Recorrência",
    "icon": "↻",
    "short": "O contador de inscritos do canal no YouTube Studio permite contextualizar a evolução de uma contagem ao longo do tempo.",
    "situation": "Crescimento do número de inscritos",
    "situationDesc": "O contador de inscritos do canal no YouTube Studio permite contextualizar a evolução de uma contagem ao longo do tempo.",
    "keywords": "O contador de inscritos do canal no YouTube Studio permite contextualizar a evolução de uma contagem ao longo do tempo. Crescimento do número de inscritos",
    "scope": "Aprofundamento complementar",
    "definition": "",
    "formula": "",
    "note": "",
    "vars": [],
    "sections": [
      {
        "title": "Crescimento do número de inscritos",
        "text": "Uma recorrência define termos a partir dos anteriores. A indução demonstra uma propriedade para todos os naturais mediante caso base e passo indutivo.",
        "items": [
          "I₀=100; Iₙ=Iₙ₋₁+25, n≥1.",
          "I₁=125; I₂=150; I₃=175; I₄=200.",
          "Fórmula explícita: Iₙ=100+25n.",
          "Marco de 1.000: 100+25n=1000; n=900/25=36 semanas.",
          "Caso base n=0: 100=100+25·0.",
          "Hipótese: Iₖ=100+25k para k≥0.",
          "Passo: Iₖ₊₁=Iₖ+25=100+25k+25=100+25(k+1).",
          "Logo, a fórmula vale para todo natural n≥0 sob as hipóteses."
        ]
      }
    ],
    "exampleTitle": "",
    "exampleSteps": [],
    "application": "O contador de inscritos do canal no YouTube Studio permite contextualizar a evolução de uma contagem ao longo do tempo.",
    "problem": "Modelar processos repetitivos e demonstrar a validade de fórmulas.",
    "caution": "Crescimento líquido constante é hipótese, não previsão real.",
    "exercise": {
      "question": "Confira os resultados no laboratório interativo.",
      "answer": "Compare com os cálculos apresentados acima."
    },
    "sources": [],
    "test": "growth",
    "labs": [
      [
        "growth",
        "Evolução de inscritos"
      ]
    ],
    "available": true
  }
];
const situations = modules.map(m=>({name:m.situation,desc:m.situationDesc,module:m.id,icon:m.icon}));
