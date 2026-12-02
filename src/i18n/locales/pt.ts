import type { Messages } from '../schema'

const pt: Messages = {
  meta: {
    title: 'Cities: Skylines',
    description:
      'Um guia feito por fãs de Cities: Skylines (2015): o que é o jogo, onde comprá-lo e onde ficam os mods e as trapaças.',
  },
  cover: {
    kicker: 'Um guia feito por fãs',
    credit: 'Desenvolvido pela Colossal Order. Publicado pela Paradox Interactive.',
    disclaimer:
      'Um guia feito por fãs. Este site não é afiliado à Colossal Order nem à Paradox Interactive.',
    lede: 'Um guia para o primeiro contato com o jogo e uma referência para quem já joga.',
  },
  nav: {
    contents: 'Conteúdo',
    skip: 'Pular para o primeiro capítulo',
    progress: 'Progresso da leitura',
  },
  ui: {
    chapter: 'Capítulo {n}',
    checked: 'Verificado em {date}',
    opinion: 'Opinião',
    storePage: 'Página da loja',
    modPage: 'Página do mod',
    furtherReading: 'Para ler depois',
    editionDated: 'Esta edição do livro está datada de {date}.',
  },
  chapters: {
    cover: 'Capa e sumário',
    whatItIs: 'O que é Cities: Skylines',
    firstHour: 'Sua primeira hora',
    howACityWorks: 'Como uma cidade funciona',
    editions: 'Edições e expansões',
    download: 'Download e lojas',
    mods: 'Mods',
    cheats: 'Trapaças e comandos',
    tips: 'Dicas quando a cidade começa a falhar',
    colophon: 'Colofão',
  },
  whatItIs: {
    p0: 'Cities: Skylines (2015) é um construtor de cidades. Você decide o que é construído, como as pessoas se movem e se a cidade consegue se pagar. Uma zona é o tipo de construção permitido num lote: casas, lojas ou locais de trabalho. Um serviço é algo que a cidade oferece aos moradores, como energia, água, uma escola ou um corpo de bombeiros. O orçamento é o dinheiro que entra e o dinheiro que você gasta.',
    p1: 'Você começa com um terreno. Traça ruas, zona casas e empregos, mantém as pessoas em movimento e vê um horizonte surgir. Essa é a fantasia do jogo.',
    p2: 'Na primeira hora você coloca ruas e pinta zonas. A primeira noite pode parecer tranquila. Por baixo disso, é uma simulação profunda, e pede tempo, paciência e interesse em como os sistemas se encaixam.',
    p3: 'As pessoas ficam pelo trânsito, pelos mods, pela cara de uma cidade que é claramente delas e pelo hábito longo de abrir mais um bairro. Trânsito é o quebra-cabeça de como pessoas e cargas se movem nas ruas que você construiu. Um mod é um acréscimo feito por fãs, como uma rua nova, um prédio ou uma ferramenta. Uma expansão é um complemento oficial que traz um novo conjunto de sistemas. No PC, a Workshop é a biblioteca da Steam desses mods.',
    p4: 'Este livro fica nesse jogo: como uma cidade funciona, onde comprá-lo e os mods e comandos que os jogadores procuram.',
  },
  firstHour: {
    label: 'Primeira hora',
    intro:
      'Este passo a passo é de Cities: Skylines (2015). Escolha um passo. Eles seguem a ordem da primeira hora.',
    steps: {
      start: {
        title: 'Começo',
        text: 'Você começa uma cidade num mapa vazio. O mapa é o terreno que a cidade vai ocupar, e ainda não há nada construído.',
      },
      roads: {
        title: 'Ruas',
        text: 'Você coloca uma rua. Uma rua é a linha que os prédios enfrentam e por onde pessoas e cargas circulam.',
      },
      zones: {
        title: 'Zonas',
        text: 'Você zona casas e empregos ao lado dessa rua. Uma zona é o tipo de construção permitido num lote, então casas podem crescer num trecho e locais de trabalho noutro.',
      },
      services: {
        title: 'Serviços',
        text: 'Você adiciona os primeiros serviços. Um serviço é algo que a cidade oferece e paga. Energia e água vêm primeiro, porque os prédios ficam vazios sem eles.',
      },
      arrival: {
        title: 'Chegada',
        text: 'Você observa as pessoas chegarem e o trânsito começar. Trânsito são esses moradores e entregas usando as ruas que você colocou.',
      },
      steady: {
        title: 'Estável',
        text: 'Você está indo bem no fim dessa hora quando as famílias se mudaram, o orçamento — a receita e o gasto da cidade — ainda se sustenta, e as ruas estão movimentadas em vez de completamente entupidas. Dá para pausar ali e escolher onde fica o próximo bairro.',
      },
    },
  },
  systems: {
    label: 'Sistemas da cidade',
    intro:
      'Cities: Skylines (2015) gira em torno de cinco sistemas que você mexe numa noite comum. Escolha um. A nota diz o que você faz com ele.',
    items: {
      roads: {
        title: 'Ruas',
        text: 'Você desenha as ruas primeiro. Uma rua é a linha que os prédios enfrentam e o caminho de pessoas e cargas. Uma rua curta com um cruzamento basta para começar. As ruas seguintes decidem se a cidade parece fácil de atravessar ou congestionada.',
      },
      zones: {
        title: 'Zonas',
        text: 'Uma zona é o tipo de construção permitido num lote: casas, lojas ou locais de trabalho. Você pinta zonas ao longo da rua, e os prédios crescem sozinhos quando as pessoas os querem. Você não coloca cada casa.',
      },
      services: {
        title: 'Serviços',
        text: 'Um serviço é algo que a cidade oferece, como energia, água, uma escola ou um corpo de bombeiros. Você coloca o prédio e paga por ele. Se a cobertura para antes de um bairro, esses prédios reclamam.',
      },
      budget: {
        title: 'Orçamento',
        text: 'O orçamento é o dinheiro que entra e o dinheiro que sai. Os impostos vêm das zonas que você pintou. Os serviços gastam esse dinheiro todo mês. Uma cidade que constrói serviços mais rápido do que ganha famílias fica sem caixa.',
      },
      traffic: {
        title: 'Tráfego',
        text: 'Tráfego é o quebra-cabeça de como pessoas e cargas se movem nas ruas que você construiu. Um engarrafamento significa viagens demais no mesmo cruzamento. A resposta é outro caminho, outra rua, ou zonas que não despejem tudo no mesmo ponto.',
      },
    },
  },
  editions: {
    intro:
      'Cada item é uma edição ou expansão oficial de Cities: Skylines. Este livro descreve. A compra acontece na página da loja. As expansões principais entram aqui depois que a página da loja é conferida. Os preços ficam de fora de propósito.',
    base: {
      summary:
        'O jogo base de 2015: um mapa vazio, ruas, zonas, serviços, um orçamento e tráfego.',
      audience: 'Quem está comprando o jogo pela primeira vez.',
    },
  },
  download: {
    n0: 'No PC você pode adicionar mods, mudanças feitas por fãs que carregam com a sua cidade. No console você joga a edição que aquela plataforma vende, e a Workshop não faz parte dessa edição.',
    n1: 'A Workshop é a biblioteca de mods da Steam para Cities: Skylines no PC. Você se inscreve num mod ali e ele fica disponível no jogo.',
    opinion:
      'Compre a edição de PC se quiser a Workshop. É a versão à qual os jogadores continuam acrescentando por anos. Uma edição de console é o jogo publicado naquela plataforma, sem essa biblioteca.',
  },
  mods: {
    label: 'Tipos de mod',
    p0: 'Um mod é uma mudança feita por fãs em Cities: Skylines: uma rua extra, um prédio, uma ferramenta de mapa ou uma alteração na simulação. Este capítulo é uma lista curta para uma sentada. A página da Workshop é a biblioteca completa.',
    p1: 'Os mods deste jogo ficam na Steam Workshop.',
    howTo: 'Como instalar um mod',
    s0: 'Abra a Steam Workshop de Cities: Skylines e inscreva-se no mod.',
    s1: 'Abra o jogo e ative o mod.',
    s2: 'Se essas telas tiverem mudado, a página da Workshop ligada acima é o guia.',
    empty: 'Esta edição ainda não tem uma escolha.',
    purposes: { traffic: 'Tráfego', graphics: 'Gráficos', gameplay: 'Jogabilidade' },
  },
  cheats: {
    label: 'Trapaças e comandos',
    warning:
      'Comandos e mods de trapaça podem afetar conquistas e saves. Leia essa nota em cada item antes de usar.',
    commandWarning:
      'Os itens deste grupo citam comandos que o jogador digita. Eles podem afetar conquistas e saves.',
    empty: 'Cities: Skylines ainda não tem itens neste grupo.',
    modNote:
      'Mods que mudam dinheiro, desbloqueios ou a simulação entram no capítulo de mods depois que uma escolha é conferida. Até lá, este grupo fica vazio.',
    saveNote: 'Isso pode afetar conquistas e saves.',
    kinds: {
      builtIn: 'Opções e marcos do jogo',
      command: 'Comandos de desenvolvedor e do console',
      mod: 'Mods',
    },
  },
  tips: {
    label: 'Quando a cidade começa a falhar',
    budget: {
      title: 'Orçamento',
      failure:
        'A cidade fica sem dinheiro quando os serviços que você colocou custam, por mês, mais do que os impostos trazem.',
      tryThis:
        'Pause obras novas e procure um serviço maior do que o número de pessoas que o usam.',
    },
    traffic: {
      title: 'Tráfego',
      failure: 'Os engarrafamentos se acumulam onde viagens demais passam pelo mesmo cruzamento.',
      tryThis: 'Dê a esse tráfego um segundo caminho, em vez de alargar a mesma rua de novo.',
    },
    services: {
      title: 'Serviços',
      failure: 'As casas reclamam quando energia, água ou um serviço próximo não chega até elas.',
      tryThis: 'Siga os prédios insatisfeitos até o buraco na cobertura e estenda o serviço por ele.',
    },
  },
  reading: {
    wiki: 'Wiki de Cities: Skylines',
    patches: 'Notas de atualização de Cities: Skylines',
  },
  figures: {
    credit: 'Captura oficial da loja. Colossal Order / Paradox Interactive.',
    shore: 'Casas e árvores em primeiro plano, e um horizonte de arranha-céus do outro lado da água.',
    skyline: 'Torres iluminadas numa rua à beira da água, à noite.',
    walkway: 'Uma passagem elevada entre árvores e prédios de altura média.',
    young: 'Uma cidade nova, de prédios baixos, estradas de terra e árvores.',
    bus: 'Um ônibus e carros num ponto, numa avenida larga.',
    routes: 'O mapa da cidade com linhas coloridas de rotas sobre as ruas.',
    roads: 'Rodovias, uma rotatória e quarteirões vistos de cima.',
    station: 'Uma estação de trem com um trem vermelho, ônibus e passarelas.',
    traffic: 'A vista de tráfego, com ruas do verde ao amarelo e ao vermelho.',
    nightRoad: 'Carros numa via elevada à noite, com torres iluminadas ao fundo.',
  },
  colophon: {
    disclaimer:
      'Este site é feito por fãs. Não é afiliado, endossado nem fala pela Colossal Order ou pela Paradox Interactive.',
    imageRule:
      'As imagens deste livro se limitam a capturas de tela do projeto, material de imprensa usado dentro dos termos, ou links para páginas oficiais.',
    imageCredit: 'As imagens desta edição são capturas oficiais da loja de Cities: Skylines.',
  },
}

export default pt
