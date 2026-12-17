export type PriceRange = 'Econômico' | 'Moderado' | 'Especial';

export type CitySlug =
  | 'sao-paulo'
  | 'rio-de-janeiro'
  | 'belo-horizonte'
  | 'curitiba';

export type IdeaKind = 'Restaurante' | 'Bar' | 'Passeio';

export type DateIdea = {
  id: string;
  name: string;
  kind: IdeaKind;
  neighborhood: string;
  description: string;
  price: PriceRange;
  priceDetail: string;
  duration: string;
  bestTime: string;
  tip: string;
  tags: string[];
};

export type CityGuide = {
  slug: CitySlug;
  name: string;
  state: string;
  shortName: string;
  eyebrow: string;
  title: string;
  description: string;
  intro: string;
  color: string;
  meetingPoint: string;
  ideas: DateIdea[];
  note: string;
};

export type ArticleSection = {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
};

export type Article = {
  slug: string;
  title: string;
  description: string;
  category: string;
  readTime: string;
  publishedAt: '2026-12-16';
  intro: string;
  sections: ArticleSection[];
};

export type QuizProfileKey = 'leve' | 'cultural' | 'sabores' | 'natureza';

export type QuizOption = {
  label: string;
  profile: QuizProfileKey;
};

export type QuizQuestion = {
  id: string;
  question: string;
  options: QuizOption[];
};

export type QuizProfile = {
  name: string;
  shortName: string;
  title: string;
  description: string;
  suggestions: string[];
  cityLinks: CitySlug[];
};

export const cities: CityGuide[] = [
  {
    slug: 'sao-paulo',
    name: 'São Paulo',
    state: 'SP',
    shortName: 'SP',
    eyebrow: 'Um encontro com a cidade inteira',
    title: 'Primeiro encontro em São Paulo, sem roteiro engessado',
    description:
      'Restaurantes acolhedores, bares para conversar e passeios que deixam o encontro fluir no seu ritmo.',
    intro:
      'São Paulo oferece encontros para quase todo orçamento e disposição. Escolher uma região com boas opções de transporte e um plano que permita encurtar ou estender o programa ajuda os dois a aproveitarem com mais tranquilidade.',
    color: '#C65D3B',
    meetingPoint:
      'O vão livre do MASP, na Avenida Paulista, é um ponto de encontro conhecido e movimentado durante o dia.',
    ideas: [
      {
        id: 'sp-casa-do-porco',
        name: 'A Casa do Porco',
        kind: 'Restaurante',
        neighborhood: 'República',
        description:
          'O ambiente animado e o menu centrado na cozinha brasileira dão assunto sem exigir um jantar formal. É uma boa escolha para dividir preparações e descobrir os gostos um do outro.',
        price: 'Moderado',
        priceDetail: 'R$ 90 a150 por pessoa',
        duration: '1h30 a 2h30',
        bestTime: 'Almoço ou começo da noite',
        tip: 'Consulte a política de reservas e filas e chegue a um ponto público próximo antes do horário combinado.',
        tags: ['Cozinha brasileira', 'Para dividir', 'Ambiente animado'],
      },
      {
        id: 'sp-mani',
        name: 'Maní',
        kind: 'Restaurante',
        neighborhood: 'Jardim Paulistano',
        description:
          'A proposta contemporânea e o serviço cuidadoso combinam com uma ocasião planejada com calma. O ritmo mais pausado favorece conversa longa e atenção ao menu.',
        price: 'Especial',
        priceDetail: 'R$ 220 a350 por pessoa',
        duration: '2h a 3h',
        bestTime: 'Jantar durante a semana',
        tip: 'Combine expectativas de orçamento antes e verifique reserva, dress code e opções para restrições alimentares.',
        tags: ['Ocasião especial', 'Contemporâneo', 'Conversa calma'],
      },
      {
        id: 'sp-subastor',
        name: 'SubAstor',
        kind: 'Bar',
        neighborhood: 'Vila Madalena',
        description:
          'Os coquetéis e o balcão criam um cenário descontraído para quem quer conversar sem compromisso de uma refeição completa. Há como experimentar diferentes sabores e observar as preferências de cada um.',
        price: 'Moderado',
        priceDetail: 'R$ 55 a100 por pessoa',
        duration: '1h a 2h',
        bestTime: 'Início da noite',
        tip: 'Escolha uma mesa em área menos ruidosa e confirme as opções sem álcool se isso deixar o encontro mais confortável.',
        tags: ['Coquetéis', 'Descontraído', 'Sem álcool também'],
      },
      {
        id: 'sp-dona-onca',
        name: 'Bar da Dona Onça',
        kind: 'Bar',
        neighborhood: 'República',
        description:
          'No térreo do Edifício Copan, o bar mistura petiscos, drinques e arquitetura paulistana em uma conversa só. O movimento do centro no fim da tarde deixa o encontro informal e com bastante estímulo visual.',
        price: 'Moderado',
        priceDetail: 'R$ 55 a100 por pessoa',
        duration: '1h30 a 2h',
        bestTime: 'Fim de tarde',
        tip: 'Planeje o deslocamento enquanto a região ainda está movimentada e combine com antecedência a forma de voltar.',
        tags: ['Petiscos', 'Arquitetura', 'Fim de tarde'],
      },
      {
        id: 'sp-ibirapuera',
        name: 'Parque Ibirapuera',
        kind: 'Passeio',
        neighborhood: 'Vila Mariana',
        description:
          'Uma caminhada pelas áreas arborizadas permite conversar sem a pressão de sustentar contato visual o tempo inteiro. Bancos, quiosques e espaços culturais ajudam a adaptar o passeio à energia do momento.',
        price: 'Econômico',
        priceDetail: 'R$ 0 a30 por pessoa',
        duration: '1h a 2h',
        bestTime: 'Manhã ou fim de tarde',
        tip: 'Marque um portão específico, use calçado confortável e leve água sem depender de comprar algo no parque.',
        tags: ['Ao ar livre', 'Caminhada', 'Baixo custo'],
      },
      {
        id: 'sp-masp',
        name: 'Museu de Arte de São Paulo',
        kind: 'Passeio',
        neighborhood: 'Bela Vista',
        description:
          'As obras do MASP funcionam como gatilhos naturais de conversa, inclusive para quem não entende muito de arte. O acervo pode ser percorrido no próprio ritmo e seguido por um café na região da Paulista.',
        price: 'Econômico',
        priceDetail: 'R$ 0 a75 por pessoa',
        duration: '1h30 a 2h30',
        bestTime: 'Tarde',
        tip: 'Confira ingressos, gratuidades e horários antes e escolha uma galeria para começar sem tentar ver tudo.',
        tags: ['Arte', 'Avenida Paulista', 'Café depois'],
      },
    ],
    note: 'Sugestões editoriais. Confirme endereço, funcionamento e preços antes de sair; valores são estimativas por pessoa.',
  },
  {
    slug: 'rio-de-janeiro',
    name: 'Rio de Janeiro',
    state: 'RJ',
    shortName: 'Rio',
    eyebrow: 'Conversa boa entre paisagem e mesa',
    title: 'Primeiro encontro no Rio com leveza e espaço para conversar',
    description:
      'Da tranquilidade de um parque aos bares tradicionais, ideias cariocas para conhecer alguém com calma.',
    intro:
      'No Rio, o cenário pode participar do encontro sem tomar conta dele. Prefira horários claros para passeios ao ar livre, combine um ponto de chegada simples e deixe uma extensão opcional para quando a companhia estiver boa.',
    color: '#247BA0',
    meetingPoint:
      'A entrada do Parque Lage, no Jardim Botânico, funciona como referência pública para um encontro diurno.',
    ideas: [
      {
        id: 'rio-aprazivel',
        name: 'Aprazível',
        kind: 'Restaurante',
        neighborhood: 'Santa Teresa',
        description:
          'O restaurante reúne cozinha brasileira e uma atmosfera ligada à paisagem de Santa Teresa. É indicado para um encontro especial, com tempo para apreciar a refeição e conversar sem pressa.',
        price: 'Especial',
        priceDetail: 'R$ 150 a250 por pessoa',
        duration: '2h a 3h',
        bestTime: 'Fim de tarde ou almoço',
        tip: 'Reserve com antecedência e organize a ida e a volta de carro ou transporte por aplicativo, especialmente após escurecer.',
        tags: ['Vista e paisagem', 'Brasileira', 'Ocasião especial'],
      },
      {
        id: 'rio-bar-do-mineiro',
        name: 'Bar do Mineiro',
        kind: 'Restaurante',
        neighborhood: 'Santa Teresa',
        description:
          'Os pratos generosos e o clima de bar tradicional tornam a refeição pouco cerimoniosa. Dividir porções facilita a interação e evita que o encontro pareça uma entrevista à mesa.',
        price: 'Moderado',
        priceDetail: 'R$ 50 a90 por pessoa',
        duration: '1h30 a 2h',
        bestTime: 'Almoço de fim de semana',
        tip: 'Considere chegar cedo para reduzir espera e aproveite para passear pelas ruas mais movimentadas antes de anoitecer.',
        tags: ['Tradicional', 'Porções', 'Informal'],
      },
      {
        id: 'rio-bar-urca',
        name: 'Bar Urca',
        kind: 'Bar',
        neighborhood: 'Urca',
        description:
          'O bar oferece uma parada simples para petiscar e conversar antes de uma volta pela Urca. A combinação de balcão, rua e paisagem cria um encontro flexível, sem obrigação de permanecer por horas.',
        price: 'Econômico',
        priceDetail: 'R$ 35 a70 por pessoa',
        duration: '1h a 1h30',
        bestTime: 'Fim de tarde ainda claro',
        tip: 'Combine um ponto específico no bar e mantenha seus pertences por perto nas áreas movimentadas.',
        tags: ['Petiscos', 'Paisagem', 'Encontro flexível'],
      },
      {
        id: 'rio-armazem-sao-thiago',
        name: 'Armazém São Thiago',
        kind: 'Bar',
        neighborhood: 'Santa Teresa',
        description:
          'Conhecido também como Bar do Gomes, o espaço preserva o espírito de boteco de bairro. Mesas próximas e petiscos clássicos favorecem uma conversa animada, sem exigir programação elaborada.',
        price: 'Econômico',
        priceDetail: 'R$ 35 a70 por pessoa',
        duration: '1h a 2h',
        bestTime: 'Final da tarde',
        tip: 'Vá com tempo para localizar o endereço e escolha uma mesa interna se o movimento da rua estiver intenso.',
        tags: ['Boteco', 'Bairro', 'Clássico'],
      },
      {
        id: 'rio-parque-lage',
        name: 'Parque Lage',
        kind: 'Passeio',
        neighborhood: 'Jardim Botânico',
        description:
          'Jardins, arquitetura e áreas sombreadas oferecem diferentes cenários para uma caminhada curta. O encontro pode continuar em um café ou terminar ali com facilidade, conforme a vontade dos dois.',
        price: 'Econômico',
        priceDetail: 'R$ 0 a45 por pessoa',
        duration: '1h a 2h',
        bestTime: 'Manhã',
        tip: 'Encontre-se na entrada principal durante o horário de funcionamento e não dependa de trilhas ou áreas isoladas.',
        tags: ['Jardins', 'Diurno', 'Café opcional'],
      },
      {
        id: 'rio-mar',
        name: 'Museu de Arte do Rio',
        kind: 'Passeio',
        neighborhood: 'Centro',
        description:
          'As exposições do MAR dão assunto imediato e permitem alternar momentos de conversa e observação. A visita combina com um encontro de tarde e pode ser ajustada ao interesse de cada pessoa.',
        price: 'Econômico',
        priceDetail: 'R$ 0 a50 por pessoa',
        duration: '1h30 a 2h',
        bestTime: 'Tarde, em dia de maior movimento',
        tip: 'Verifique exposições, ingressos e acesso antes e prefira deslocamentos por vias movimentadas enquanto estiver claro.',
        tags: ['Exposições', 'Centro', 'Plano diurno'],
      },
    ],
    note: 'Sugestões editoriais. Confirme endereço, funcionamento e preços antes de sair; valores são estimativas por pessoa.',
  },
  {
    slug: 'belo-horizonte',
    name: 'Belo Horizonte',
    state: 'MG',
    shortName: 'BH',
    eyebrow: 'Acolhimento à mesa e no caminho',
    title: 'Primeiro encontro em Belo Horizonte do seu jeito',
    description:
      'Comida mineira, bares de bairro e passeios culturais para um encontro sem fórmula pronta.',
    intro:
      'Belo Horizonte tem no bar e na comida uma linguagem de encontro, mas você não precisa seguir o roteiro mais óbvio. Um lugar com mesa confortável, horário previsível e fácil saída deixa espaço para o que importa: conhecer a outra pessoa.',
    color: '#7A5C9E',
    meetingPoint:
      'A entrada principal do Parque Municipal, no Centro, é uma referência simples para começar um passeio durante o dia.',
    ideas: [
      {
        id: 'bh-xapuri',
        name: 'Xapuri',
        kind: 'Restaurante',
        neighborhood: 'Pampulha',
        description:
          'A comida mineira e o ambiente rústico criam um clima acolhedor para dividir pratos e histórias. O formato informal ajuda quem prefere que a refeição seja parte da experiência, não um compromisso rígido.',
        price: 'Moderado',
        priceDetail: 'R$ 65 a110 por pessoa',
        duration: '1h30 a 2h30',
        bestTime: 'Almoço',
        tip: 'Pergunte sobre porções antes de pedir e combine o deslocamento, pois a localização pode exigir um trajeto mais longo.',
        tags: ['Comida mineira', 'Rústico', 'Para dividir'],
      },
      {
        id: 'bh-glouton',
        name: 'Glouton',
        kind: 'Restaurante',
        neighborhood: 'Lourdes',
        description:
          'O menu autoral e o ambiente cuidadoso fazem do jantar um programa para saborear com atenção. A experiência funciona melhor quando os dois têm interesse em cozinha contemporânea e disponibilidade para uma noite longa.',
        price: 'Especial',
        priceDetail: 'R$ 160 a280 por pessoa',
        duration: '2h a 3h',
        bestTime: 'Jantar',
        tip: 'Converse antes sobre preço e restrições alimentares para que a escolha especial seja confortável para ambos.',
        tags: ['Autoral', 'Jantar longo', 'Contemporâneo'],
      },
      {
        id: 'bh-bar-do-lopes',
        name: 'Bar do Lopes',
        kind: 'Bar',
        neighborhood: 'Serra',
        description:
          'O clima de bar tradicional deixa espaço para uma conversa despretensiosa acompanhada de petiscos. É uma alternativa para quem quer experimentar o cotidiano de BH sem transformar o encontro em uma grande produção.',
        price: 'Econômico',
        priceDetail: 'R$ 35 a70 por pessoa',
        duration: '1h a 2h',
        bestTime: 'Fim de tarde',
        tip: 'Chegue cedo se quiser escolher uma mesa mais tranquila e confirme se o volume do ambiente combina com vocês.',
        tags: ['Tradicional', 'Petiscos', 'Sem formalidade'],
      },
      {
        id: 'bh-cafe-com-letras',
        name: 'Café com Letras',
        kind: 'Bar',
        neighborhood: 'Savassi',
        description:
          'Café, livros e drinques oferecem diferentes maneiras de conduzir o encontro ao longo do dia. O repertório cultural do espaço facilita puxar assunto e trocar referências sem forçar intimidade.',
        price: 'Moderado',
        priceDetail: 'R$ 40 a80 por pessoa',
        duration: '1h a 2h',
        bestTime: 'Fim de tarde',
        tip: 'Escolha uma mesa afastada das áreas mais barulhentas e verifique se haverá programação com música ao vivo.',
        tags: ['Livros', 'Café e drinques', 'Cultural'],
      },
      {
        id: 'bh-parque-municipal',
        name: 'Parque Municipal',
        kind: 'Passeio',
        neighborhood: 'Centro',
        description:
          'As alamedas arborizadas permitem uma caminhada tranquila com pausas para sentar e conversar. Por estar no Centro, o passeio combina bem com um café antes ou depois, mantendo o orçamento flexível.',
        price: 'Econômico',
        priceDetail: 'R$ 0 a25 por pessoa',
        duration: '1h a 1h30',
        bestTime: 'Manhã ou tarde',
        tip: 'Marque um portão e um horário enquanto o parque estiver aberto e prefira os caminhos mais frequentados.',
        tags: ['Arborizado', 'Caminhada', 'Orçamento flexível'],
      },
      {
        id: 'bh-praca-da-liberdade',
        name: 'Circuito Cultural Praça da Liberdade',
        kind: 'Passeio',
        neighborhood: 'Lourdes',
        description:
          'Museus e centros culturais ao redor da praça permitem escolher uma exposição sem montar um itinerário cansativo. A caminhada entre os espaços cria pausas naturais para comentar o que cada um achou interessante.',
        price: 'Econômico',
        priceDetail: 'R$ 0 a60 por pessoa',
        duration: '2h a 3h',
        bestTime: 'Tarde',
        tip: 'Escolha apenas uma atração como programa principal e confira dias de abertura, gratuidade e necessidade de agendamento.',
        tags: ['Museus', 'Arquitetura', 'Roteiro flexível'],
      },
    ],
    note: 'Sugestões editoriais. Confirme endereço, funcionamento e preços antes de sair; valores são estimativas por pessoa.',
  },
  {
    slug: 'curitiba',
    name: 'Curitiba',
    state: 'PR',
    shortName: 'Curitiba',
    eyebrow: 'Planos simples, verde e boa conversa',
    title: 'Primeiro encontro em Curitiba para aproveitar sem pressa',
    description:
      'Parques, museus, restaurantes e bares curitibanos para montar um encontro confortável.',
    intro:
      'Curitiba convida a encontros com começo, meio e fim bem definidos, o que pode aliviar a ansiedade. Em dias de temperatura instável, ter uma alternativa coberta por perto ajuda a manter o passeio agradável para os dois.',
    color: '#3E7C59',
    meetingPoint:
      'A entrada principal do Museu Oscar Niemeyer, no Centro Cívico, é um ponto público fácil de identificar durante o dia.',
    ideas: [
      {
        id: 'curitiba-manu',
        name: 'Manu',
        kind: 'Restaurante',
        neighborhood: 'Batel',
        description:
          'A cozinha contemporânea e o ambiente sofisticado sem excesso de formalidade favorecem um encontro especial. A refeição pode ser o centro da noite, com escolhas feitas em conjunto e tempo para conversar.',
        price: 'Especial',
        priceDetail: 'R$ 180 a300 por pessoa',
        duration: '2h a 3h',
        bestTime: 'Jantar',
        tip: 'Faça reserva e alinhe orçamento e formato do menu antes, especialmente se houver restrições alimentares.',
        tags: ['Contemporâneo', 'Especial', 'Jantar'],
      },
      {
        id: 'curitiba-barolo',
        name: 'Barolo Trattoria',
        kind: 'Restaurante',
        neighborhood: 'Batel',
        description:
          'Massas e pratos italianos oferecem escolhas familiares para quem prefere concentrar-se na conversa. O ambiente de trattoria combina com uma refeição tranquila e um encontro de duração previsível.',
        price: 'Moderado',
        priceDetail: 'R$ 70 a120 por pessoa',
        duration: '1h30 a 2h',
        bestTime: 'Almoço ou jantar',
        tip: 'Consulte reservas nos horários mais procurados e veja o menu com antecedência para evitar decisões apressadas.',
        tags: ['Italiano', 'Trattoria', 'Conversa tranquila'],
      },
      {
        id: 'curitiba-bar-do-alemao',
        name: 'Bar do Alemão',
        kind: 'Bar',
        neighborhood: 'São Francisco',
        description:
          'O bar tradicional reúne chope e petiscos em um ambiente informal, adequado a um primeiro encontro sem cerimônia. A localização no setor histórico permite combinar o programa com uma caminhada diurna nas proximidades.',
        price: 'Moderado',
        priceDetail: 'R$ 45 a85 por pessoa',
        duration: '1h a 2h',
        bestTime: 'Fim de tarde',
        tip: 'Considere chegar antes do horário de pico e planeje a volta enquanto a região ainda tem movimento.',
        tags: ['Tradicional', 'Chope e petiscos', 'Informal'],
      },
      {
        id: 'curitiba-bar-stuart',
        name: 'Bar Stuart',
        kind: 'Bar',
        neighborhood: 'Batel',
        description:
          'A proposta de pub oferece drinques e comida em um cenário acolhedor para conversar. O encontro pode ficar só no primeiro drink ou avançar para petiscos, sem parecer que alguém precisa mudar de plano.',
        price: 'Moderado',
        priceDetail: 'R$ 45 a85 por pessoa',
        duration: '1h a 2h',
        bestTime: 'Início da noite',
        tip: 'Pergunte pela mesa mais silenciosa disponível e mantenha a possibilidade de pedir opções não alcoólicas.',
        tags: ['Pub', 'Drinques', 'Plano flexível'],
      },
      {
        id: 'curitiba-jardim-botanico',
        name: 'Jardim Botânico',
        kind: 'Passeio',
        neighborhood: 'Jardim Botânico',
        description:
          'Os jardins e a estufa criam um percurso visualmente interessante para conversar caminhando. O programa é curto o bastante para um primeiro encontro e pode ganhar um café depois se houver vontade dos dois.',
        price: 'Econômico',
        priceDetail: 'R$ 0 a30 por pessoa',
        duration: '1h a 1h30',
        bestTime: 'Manhã ou fim de tarde',
        tip: 'Leve uma camada extra de roupa e marque a entrada principal para evitar que cada um espere em um ponto diferente.',
        tags: ['Jardins', 'Estufa', 'Passeio curto'],
      },
      {
        id: 'curitiba-mon',
        name: 'Museu Oscar Niemeyer',
        kind: 'Passeio',
        neighborhood: 'Centro Cívico',
        description:
          'As exposições e a arquitetura do MON oferecem assunto mesmo antes de começar a visita. Percorrer as galerias lado a lado deixa a conversa surgir com naturalidade e reduz a sensação de interrogatório.',
        price: 'Econômico',
        priceDetail: 'R$ 0 a60 por pessoa',
        duration: '1h30 a 2h30',
        bestTime: 'Tarde',
        tip: 'Confira ingressos e exposições abertas e escolha uma ala inicial para não transformar o encontro em maratona.',
        tags: ['Arte', 'Arquitetura', 'Alternativa coberta'],
      },
    ],
    note: 'Sugestões editoriais. Confirme endereço, funcionamento e preços antes de sair; valores são estimativas por pessoa.',
  },
];

export const articles: Article[] = [
  {
    slug: 'como-puxar-conversa',
    title: 'Como puxar conversa no primeiro encontro sem parecer uma entrevista',
    description:
      'Perguntas abertas, escuta presente e exemplos para construir uma conversa natural, inclusive quando bater aquele silêncio.',
    category: 'Conversa',
    readTime: '8 min',
    publishedAt: '2026-12-16',
    intro:
      'Uma boa conversa não depende de frases perfeitas nem de um repertório impressionante. Ela nasce quando duas pessoas conseguem alternar curiosidade, atenção e espaço para falar, sem transformar interesse em interrogatório ou desempenho.',
    sections: [
      {
        heading: 'Comece pelo que vocês já compartilham',
        paragraphs: [
          'O lugar, o caminho até ali e a escolha do programa são assuntos disponíveis para os dois. Em vez de buscar uma pergunta genial, observe algo concreto: “Você já conhecia este bairro?” ou “Como foi decidir vir para cá hoje?”. A resposta pode levar a rotina, deslocamento, comida ou memórias da cidade.',
          'Comentários simples também funcionam, desde que deixem uma porta aberta. “Eu gostei da ideia de vir a um museu porque sempre descubro alguma coisa inesperada; e você?” é mais convidativo do que apenas avaliar a exposição.',
        ],
        bullets: [
          '“O que te animou a escolher este lugar?”',
          '“Você costuma vir a esta região ou hoje é novidade?”',
          '“Seu dia até aqui foi mais corrido ou mais tranquilo?”',
        ],
      },
      {
        heading: 'Faça perguntas que permitam escolher o rumo',
        paragraphs: [
          'Perguntas abertas não precisam ser profundas. “O que você tem gostado de fazer no seu tempo livre?” permite falar de cinema, família, esporte ou descanso, enquanto “Quantas vezes por semana você treina?” fecha a conversa em um único tema.',
          'Prefira curiosidade real a uma sequência decorada. Se a pessoa disser que gosta de cozinhar, pergunte o que ela faz quando quer algo reconfortante; se disser que está sem tempo, acolha isso em vez de insistir no hobby.',
        ],
        bullets: [
          '“Que tipo de programa costuma recarregar suas energias?”',
          '“Tem algum filme, livro ou artista que você recomenda sem hesitar?”',
          '“Qual foi uma pequena coisa boa da sua semana?”',
          '“Você gosta mais de planejar um passeio ou decidir no caminho?”',
        ],
      },
      {
        heading: 'Escute a resposta e participe da troca',
        paragraphs: [
          'Demonstrar escuta não é repetir cada palavra nem concordar com tudo. Você pode dizer “Nunca tinha pensado por esse lado” ou “Faz sentido que isso seja importante para você” e perguntar um detalhe que realmente despertou interesse.',
          'A reciprocidade evita que a conversa vire entrevista. Depois de ouvir, compartilhe uma experiência sua de tamanho parecido: se a pessoa contou uma viagem de fim de semana, não precisa responder com a história completa de um ano sabático.',
          'Discordâncias leves podem coexistir com gentileza. Fale sobre sua preferência sem tentar vencer o debate: “Eu gosto mais de praia vazia, mas entendi o que te atrai no movimento”.',
        ],
      },
      {
        heading: 'O que evitar, especialmente no começo',
        paragraphs: [
          'Evite perguntas sobre salário, peso, aparência, intenção de casar ou ter filhos e detalhes de relacionamentos anteriores quando ainda não existe abertura. Também não é preciso investigar endereço exato, rotina ou situação financeira para demonstrar interesse.',
          'Comentários que avaliam o corpo, comparações com ex-parceiros e piadas à custa da outra pessoa tendem a criar desconforto, não intimidade. Elogios respeitosos são bem-vindos; cobrança de retribuição não.',
          'Se um assunto sensível surgir espontaneamente, deixe a outra pessoa decidir quanto quer contar. “Você prefere falar de outra coisa?” é uma pergunta cuidadosa, não um sinal de fraqueza na conversa.',
        ],
        bullets: [
          'Não transforme silêncio em teste de interesse.',
          'Não presuma disponibilidade emocional ou sexual.',
          'Não interrompa para mostrar que você tem uma história melhor.',
        ],
      },
      {
        heading: 'Quando a conversa travar',
        paragraphs: [
          'Um silêncio breve não estraga o encontro. Use-o para olhar o cardápio, observar o ambiente ou simplesmente respirar antes de mudar de assunto; nervosismo costuma diminuir quando ninguém precisa preencher cada segundo.',
          'Você pode nomear a situação com leveza: “Fiquei sem assunto por um segundo, mas estou gostando de estar aqui”. Outra saída é voltar a algo dito antes: “Você mencionou que mudou de bairro; o que mais sentiu falta no antigo?”.',
          'Se as respostas continuarem curtas e não houver perguntas de volta, não force uma conexão. Encerrar com cordialidade é melhor do que insistir para obter uma reação.',
        ],
      },
    ],
  },
  {
    slug: 'seguranca-no-primeiro-encontro',
    title: 'Segurança no primeiro encontro: cuidados simples, liberdade para ir embora',
    description:
      'Um guia sem alarmismo sobre lugar público, deslocamento, bebida, consentimento e maneiras diretas de encerrar um encontro.',
    category: 'Segurança',
    readTime: '9 min',
    publishedAt: '2026-12-16',
    intro:
      'Cuidar da segurança não significa presumir que algo ruim vai acontecer. Significa montar um encontro em que você consiga chegar, permanecer e sair por decisão própria, mantendo contato com pessoas de confiança e respeitando seus limites e os da outra pessoa.',
    sections: [
      {
        heading: 'Escolha um lugar público e preserve informações pessoais',
        paragraphs: [
          'Para um primeiro encontro com alguém que você ainda não conhece bem, prefira um estabelecimento ou espaço público com outras pessoas e funcionários por perto. Casa, hotel ou um local isolado podem esperar até que exista confiança construída.',
          'Você não precisa informar endereço residencial, local de trabalho exato ou detalhes da rotina para combinar o programa. Compartilhe apenas o necessário e desconfie de pressa para mudar o encontro para um lugar privado.',
        ],
        bullets: [
          'Confirme o endereço e os horários do local.',
          'Mantenha celular carregado e uma forma de pagamento acessível.',
          'Não entregue documentos, senhas ou códigos recebidos por mensagem.',
        ],
      },
      {
        heading: 'Avise alguém e organize seu próprio caminho',
        paragraphs: [
          'Conte a uma pessoa de confiança onde você vai, com quem e a que horas pretende voltar. Se quiser, compartilhe localização durante o programa e combine uma mensagem ao chegar em casa, sem transformar isso em motivo de vergonha.',
          'Sempre que possível, organize chegada e volta de forma independente. Ter transporte próprio, dinheiro para uma corrida ou uma rota de retorno planejada permite voltar sozinho quando preferir, sem depender da pessoa que acabou de conhecer.',
          'Aceitar carona não é obrigação, mesmo que oferecida com gentileza. Uma recusa simples basta: “Obrigado, já organizei meu retorno”.',
        ],
      },
      {
        heading: 'Bebida, comida e limites',
        paragraphs: [
          'Beber álcool é uma escolha, não uma prova de interesse ou descontração. Você pode pedir água, refrigerante ou uma opção sem álcool e mudar de ideia a qualquer momento; a outra pessoa também merece essa liberdade.',
          'Quando possível, faça seu pedido e acompanhe o preparo ou recebimento da bebida. Não deixe copo ou comida sem atenção por longos períodos e, se algo parecer estranho, pare de consumir e peça ajuda a um funcionário ou pessoa de confiança.',
          'Se você se sentir mal, tonto ou mais alterado do que esperava, não tente “aguentar” para preservar o encontro. Avise alguém de confiança, busque um local seguro e procure atendimento se necessário.',
        ],
      },
      {
        heading: 'Consentimento vale durante todo o encontro',
        paragraphs: [
          'Consentimento é uma conversa contínua, não uma conclusão tirada de roupas, mensagens, beijo anterior ou pagamento da conta. Pergunte antes de avançar, observe conforto e entusiasmo e aceite uma negativa sem insistência ou ironia.',
          'Silêncio, hesitação, imobilidade ou incapacidade causada por álcool e outras substâncias não são consentimento. Qualquer pessoa pode interromper um contato que antes desejava, e cabe aos dois respeitar essa mudança imediatamente.',
          'Frases como “Posso te beijar?” e “Você está confortável?” não precisam quebrar o clima. Elas tornam o momento mais claro e dão espaço para uma resposta sincera.',
        ],
      },
      {
        heading: 'Perceba pressão sem discutir com seu desconforto',
        paragraphs: [
          'Pressão para beber, insistência em mudar de local, toques não desejados, perguntas invasivas ou tentativas de controlar seu transporte merecem atenção. Você não precisa provar que houve má intenção para decidir se afastar.',
          'Também é possível encerrar um encontro que apenas não está agradável. Não há dívida de tempo porque a outra pessoa viajou, pagou algo ou demonstrou interesse.',
        ],
        bullets: [
          'Afastar-se de alguém que não respeita um “não”.',
          'Procurar um funcionário se precisar de apoio discreto.',
          'Ligar para uma pessoa de confiança antes de sair.',
          'Em risco imediato, buscar um lugar seguro e acionar a emergência local.',
        ],
      },
      {
        heading: 'Como sair sem preparar um discurso longo',
        paragraphs: [
          'Tenha uma frase pronta para reduzir a decisão a algo simples: “Vou embora agora. Obrigado pelo encontro”. Se preferir não dar detalhes, não dê; sua saída não depende de convencer a outra pessoa.',
          'Vá até a saída, peça apoio à equipe do estabelecimento ou encontre sua carona em uma área pública. Se alguém tentar impedir sua saída ou seguir você, priorize um local movimentado e peça ajuda imediatamente.',
          'Depois, avise quem estava acompanhando seu plano. Se algo inadequado aconteceu, procure apoio de pessoas e serviços em que confie; a responsabilidade por desrespeito nunca é de quem o sofreu.',
        ],
      },
    ],
  },
  {
    slug: 'o-que-vestir-e-quem-paga',
    title: 'O que vestir e quem paga: combinados sem regras de gênero',
    description:
      'Como escolher a roupa, conversar sobre a conta e recusar um segundo encontro com clareza e gentileza.',
    category: 'Etiqueta',
    readTime: '8 min',
    publishedAt: '2026-12-16',
    intro:
      'Roupa e conta costumam ganhar mais regras do que precisam. Um bom primeiro encontro não exige papel tradicional, leitura de intenções ou teste de generosidade: exige conforto, informação suficiente e respeito pelas escolhas de cada pessoa.',
    sections: [
      {
        heading: 'Vista-se para o programa e para você',
        paragraphs: [
          'Considere temperatura, deslocamento, tempo sentado e possibilidade de caminhar. Uma roupa adequada a um museu pode não funcionar em um parque, e um sapato desconfortável pode roubar atenção que você gostaria de dedicar à conversa.',
          'Use algo em que se reconheça, sem precisar parecer outra pessoa. Conforto não significa descuido; significa escolher peças limpas, ajustadas ao clima e ao local, com espaço para seu estilo e suas necessidades de acessibilidade.',
          'Se houver dúvida sobre o ambiente, uma pergunta resolve melhor do que adivinhação: “O lugar costuma ser mais informal ou tem alguma recomendação de roupa?”.',
        ],
      },
      {
        heading: 'Fale de orçamento sem constrangimento',
        paragraphs: [
          'Antes de escolher um restaurante caro ou uma atividade com ingresso, vale dizer o que funciona para você. “Eu prefiro algo até tal valor; podemos procurar uma opção nessa faixa?” é prático e evita desconforto na hora de pedir.',
          'Nenhum dos dois precisa justificar renda ou hábitos financeiros. Se a proposta não cabe no bolso, sugira um café, passeio gratuito ou horário alternativo; interesse genuíno não se mede pelo valor do programa.',
        ],
        bullets: [
          'Consultar preços antes de confirmar o local.',
          'Oferecer uma alternativa quando o plano não couber no orçamento.',
          'Não usar presentes ou gastos para criar obrigação de retribuição.',
        ],
      },
      {
        heading: 'Quem paga não depende de gênero',
        paragraphs: [
          'Não existe regra universal de que um homem, uma mulher, quem convidou ou quem tem mais renda deva pagar. Quem convida pode oferecer cortesia, mas a oferta precisa deixar espaço para dividir e não gera direito a beijo, carona ou segundo encontro.',
          'Uma conversa curta evita encenação no caixa: “Vamos dividir?” ou “Eu faço questão desta vez, tudo bem para você?”. Se a pessoa preferir pagar a própria parte, aceite sem insistir nem interpretar como rejeição.',
          'Em encontros entre pessoas de qualquer gênero ou orientação, o princípio é o mesmo: combinado claro vale mais do que expectativa silenciosa.',
        ],
      },
      {
        heading: 'Dividir a conta pode ser simples',
        paragraphs: [
          'Dividir em partes iguais é prático quando os consumos foram parecidos. Se uma pessoa pediu itens muito mais caros ou bebeu enquanto a outra não bebeu, separar proporcionalmente pode ser mais justo; o melhor critério é aquele que ambos aceitam sem pressão.',
          'Combinações alternadas também funcionam quando há intenção de se encontrar de novo: uma pessoa paga o café, outra o ingresso. Isso deve ser acordado, não usado para presumir um próximo encontro.',
        ],
        bullets: [
          '“Podemos dividir meio a meio?”',
          '“Cada um paga o que consumiu, pode ser?”',
          '“Você paga aqui e eu compro nosso café, se você quiser continuar o passeio.”',
        ],
      },
      {
        heading: 'Como recusar outro encontro com gentileza',
        paragraphs: [
          'Você pode agradecer e ser direto sem apontar defeitos: “Gostei de conversar com você, mas não senti a conexão que procuro. Não quero seguir para outro encontro. Desejo tudo de bom”. Clareza evita criar expectativa por educação.',
          'Se souber durante o encontro, não precisa fazer a conversa inteira sobre rejeição nem anunciar antes da hora da saída. Termine com cordialidade e envie uma mensagem depois, caso se sinta mais confortável.',
          'Não prometa “a gente se fala” apenas para escapar do momento. E, se a negativa não for respeitada, repita uma vez de forma firme, encerre o contato e use os recursos de bloqueio disponíveis.',
        ],
      },
    ],
  },
  {
    slug: 'depois-do-primeiro-encontro',
    title: 'Depois do primeiro encontro: mensagem, interesse e próximo passo',
    description:
      'Quando mandar mensagem, como reconhecer reciprocidade sem jogos e exemplos para convidar ou encerrar com respeito.',
    category: 'Depois do encontro',
    readTime: '7 min',
    publishedAt: '2026-12-16',
    intro:
      'O período depois do encontro pode parecer cheio de códigos, mas não precisa ser. Uma mensagem clara, enviada quando você tem algo sincero a dizer, costuma ser mais útil do que calcular horas para parecer ocupado ou esperar que a outra pessoa adivinhe seu interesse.',
    sections: [
      {
        heading: 'Quando mandar mensagem',
        paragraphs: [
          'Não existe prazo obrigatório. Se vocês se separaram à noite, uma mensagem breve ao chegar em casa pode confirmar que está tudo bem; no dia seguinte, agradecer e comentar algo do encontro também é natural.',
          'Escolha um momento em que possa ler a resposta sem ansiedade, não uma estratégia para provocar perseguição. Responder quando puder e manter uma rotina real transmite mais confiança do que desaparecer de propósito.',
        ],
        bullets: [
          '“Cheguei bem. Gostei do nosso papo hoje.”',
          '“Obrigado pela companhia ontem; aquele assunto sobre viagens ainda me fez sorrir.”',
          '“Hoje foi corrido, mas queria dizer que gostei de conhecer você.”',
        ],
      },
      {
        heading: 'Escreva sobre algo que realmente aconteceu',
        paragraphs: [
          'Mensagens específicas parecem pessoais porque são. Retome uma recomendação, uma história ou um momento engraçado, sem exagerar a intimidade nem declarar sentimentos que ainda não existem.',
          'Se quiser continuar o contato, diga isso. “Gostei de te conhecer e gostaria de conversar de novo” é caloroso sem pressionar por uma resposta imediata ou transformar uma tarde agradável em grande promessa.',
        ],
        bullets: [
          '“Você me convenceu a ouvir aquele disco. Vou começar hoje.”',
          '“Passei por uma livraria e lembrei da nossa conversa sobre ficção.”',
          '“Ainda acho que minha escolha no jogo foi melhor, mas aceito uma revanche.”',
        ],
      },
      {
        heading: 'Sinais de interesse sem jogos de interpretação',
        paragraphs: [
          'Interesse costuma aparecer como reciprocidade: a pessoa responde dentro de suas possibilidades, faz perguntas, propõe assuntos e ajuda a manter o contato. Consistência importa mais do que uma mensagem longa isolada ou velocidade de resposta.',
          'Trabalho, descanso, acessibilidade e estilos de comunicação afetam a frequência. Em vez de tratar cada intervalo como sinal oculto, observe se existe disposição real para combinar algo e, quando necessário, converse sobre o ritmo.',
          'Curtidas e visualizações não substituem diálogo. Se apenas você inicia todas as conversas e as propostas nunca avançam, é válido parar de investir sem tentar obter uma explicação a qualquer custo.',
        ],
      },
      {
        heading: 'Como propor o segundo encontro',
        paragraphs: [
          'Faça um convite concreto, mas fácil de recusar. Sugira atividade e faixa de dia, deixando a data aberta para ajuste: “Quer tomar um café no sábado de tarde? Se outro dia for melhor, podemos ver”.',
          'Retomar algo que os dois gostaram torna o convite natural. Se a pessoa disser que está ocupada e oferecer outra data, há participação no plano; se recusar repetidamente sem alternativa, aceite a provável falta de interesse.',
        ],
        bullets: [
          '“Gostei do encontro. Quer visitar aquela exposição comigo no próximo fim de semana?”',
          '“Você falou daquele café; podemos conhecer juntos na quinta à noite?”',
          '“Sem pressão, mas eu gostaria de te ver de novo. Isso faz sentido para você?”',
        ],
      },
      {
        heading: 'Quando o interesse não é recíproco',
        paragraphs: [
          'Se você não quiser continuar, prefira uma mensagem gentil e definitiva a sumir depois de um encontro tranquilo: “Obrigado pelo tempo e pela conversa. Não senti vontade de seguir romanticamente, mas te desejo o melhor”. Não é necessário listar falhas ou oferecer amizade por culpa.',
          'Se você recebeu uma negativa, agradeça e respeite. Perguntar um feedback pode parecer razoável para você, mas a outra pessoa não tem obrigação de justificar a decisão nem de continuar disponível para processar sua frustração.',
          'Depois de uma mensagem sem resposta, evite sequências de cobrança ou mudanças de tom para provocar reação. Silêncio também informa, e encerrar com dignidade preserva o seu tempo.',
        ],
      },
    ],
  },
  {
    slug: '50-ideias-de-primeiro-encontro',
    title: '50 ideias de primeiro encontro para sair do automático',
    description:
      'Cinquenta programas curtos e acessíveis, divididos por estilo, para escolher um primeiro encontro com conversa e liberdade.',
    category: 'Inspiração',
    readTime: '10 min',
    publishedAt: '2026-12-16',
    intro:
      'O melhor programa não é o mais impressionante, e sim aquele em que os dois conseguem participar com conforto. Use estas ideias como ponto de partida, ajuste duração, acessibilidade e orçamento e deixe qualquer extensão depender da vontade dos dois.',
    sections: [
      {
        heading: 'Clássicos que deixam espaço para conversar',
        paragraphs: [
          'Programas simples reduzem a pressão e facilitam perceber se existe sintonia. Eles também permitem começar com uma hora reservada e prolongar apenas quando a companhia estiver boa.',
          'Escolha um local público, combine um ponto de encontro e evite empilhar compromissos. Um único plano bem escolhido costuma render mais presença do que um roteiro cheio.',
        ],
        bullets: [
          'Tomar café em uma cafeteria com mesas tranquilas.',
          'Comer uma fatia de bolo e comparar as escolhas.',
          'Tomar sorvete e fazer uma caminhada curta.',
          'Provar um chá diferente em uma casa de chá.',
          'Escolher um suco ou lanche em uma feira de bairro.',
          'Conversar em uma livraria com espaço para café.',
          'Fazer um piquenique simples em área movimentada.',
          'Jogar uma partida rápida em um café de jogos.',
          'Escolher juntos uma sobremesa para dividir.',
          'Fazer uma pausa em uma praça com bancos e movimento.',
        ],
      },
      {
        heading: 'Cultura para descobrir referências juntos',
        paragraphs: [
          'Exposições e apresentações oferecem assunto sem exigir que alguém sustente a conversa sozinho. Reserve tempo antes ou depois para trocar impressões, pois nem toda atividade permite falar durante a experiência.',
          'Não é preciso conhecer o tema para participar. Perguntar o que chamou atenção costuma ser mais interessante do que tentar demonstrar erudição ou testar o repertório da outra pessoa.',
        ],
        bullets: [
          'Visitar uma exposição pequena em um museu.',
          'Percorrer uma feira de arte ou artesanato.',
          'Assistir a uma sessão de cinema e conversar depois.',
          'Procurar discos ou livros em um sebo.',
          'Conhecer uma mostra gratuita em centro cultural.',
          'Assistir a uma apresentação musical de curta duração.',
          'Visitar uma exposição de fotografia.',
          'Explorar uma biblioteca pública e indicar leituras.',
          'Participar de uma visita guiada a um prédio histórico.',
          'Ver um espetáculo de teatro curto e comentar no café.',
        ],
      },
      {
        heading: 'Ar livre com começo e fim bem definidos',
        paragraphs: [
          'Caminhar lado a lado pode deixar a conversa mais solta, mas considere calor, chuva, mobilidade e disposição de ambos. Prefira percursos frequentados, com possibilidade de sentar e uma saída fácil.',
          'Confirme os horários dos espaços e leve água, proteção solar ou uma camada extra conforme necessário. A ideia é aproveitar o entorno, não transformar o encontro em prova de resistência.',
        ],
        bullets: [
          'Caminhar em um parque urbano movimentado.',
          'Visitar um jardim botânico durante o dia.',
          'Observar o pôr do sol em um mirante público acessível.',
          'Fazer um percurso curto em uma orla movimentada.',
          'Conhecer uma feira ao ar livre pela manhã.',
          'Fotografar detalhes da arquitetura em uma região central.',
          'Alimentar a criatividade com um desenho ao ar livre.',
          'Visitar um viveiro e escolher uma planta pequena.',
          'Andar de bicicleta em trecho calmo e previamente conhecido.',
          'Explorar um mercado público antes do horário de pico.',
        ],
      },
      {
        heading: 'Sabores sem precisar de um jantar longo',
        paragraphs: [
          'Comida pode ser uma atividade compartilhada, não apenas o cenário do encontro. Escolher, provar e comparar sabores cria pequenas decisões em conjunto e revela preferências de forma espontânea.',
          'Antes de marcar, pergunte sobre restrições alimentares e conforto com o tipo de ambiente. Ter alternativas sem álcool e opções compatíveis com a dieta de cada pessoa torna o convite mais cuidadoso.',
        ],
        bullets: [
          'Montar uma tábua de lanches em um café.',
          'Provar dois sabores em uma empada ou pastelaria.',
          'Fazer uma degustação informal de pães e cafés.',
          'Escolher ingredientes em um mercado para um lanche futuro.',
          'Comparar receitas em uma feira gastronômica.',
          'Almoçar em um restaurante com pratos para compartilhar.',
          'Participar de uma oficina curta de culinária.',
          'Provar frutas ou produtos regionais em um mercado.',
          'Escolher cada um um prato e trocar impressões.',
          'Tomar chocolate quente em uma noite fria.',
        ],
      },
      {
        heading: 'Atividades para rir e quebrar o gelo',
        paragraphs: [
          'Uma atividade leve ajuda quando sentar frente a frente parece intimidante. O objetivo é encontrar algo que os dois possam experimentar sem competitividade excessiva nem exigência de habilidade.',
          'Combine duração e custo antes, respeite quem não quiser participar de uma etapa e tenha um plano de conversa depois. Rir junto é ótimo; rir da outra pessoa não faz parte do programa.',
        ],
        bullets: [
          'Jogar boliche em uma única partida.',
          'Montar um quebra-cabeça em um café adequado.',
          'Fazer uma aula experimental de dança para iniciantes.',
          'Criar peças simples em uma oficina de cerâmica.',
          'Jogar uma partida de minigolfe.',
          'Participar de um quiz público em equipe.',
          'Fazer uma aula curta de desenho para iniciantes.',
          'Resolver juntos um jogo de tabuleiro cooperativo.',
          'Escolher músicas em uma jukebox e conversar sobre elas.',
          'Visitar uma feira de adoção apenas para conhecer o trabalho, sem assumir compromisso.',
        ],
      },
    ],
  },
];

export const quizQuestions: QuizQuestion[] = [
  {
    id: 'ritmo',
    question: 'Que sensação você quer ter na primeira meia hora do encontro?',
    options: [
      { label: 'Aquela de que o tempo pode passar sem pressa', profile: 'leve' },
      { label: 'A curiosidade de quem acabou de abrir uma porta nova', profile: 'cultural' },
      { label: 'O prazer de provar algo e comparar impressões', profile: 'sabores' },
      { label: 'A calma de respirar fundo e olhar em volta', profile: 'natureza' },
    ],
  },
  {
    id: 'conversa',
    question: 'Qual assunto costuma deixar você mais à vontade para conversar?',
    options: [
      { label: 'Histórias engraçadas e pequenas cenas do cotidiano', profile: 'leve' },
      { label: 'Um filme, uma exposição ou uma ideia que ficou na cabeça', profile: 'cultural' },
      { label: 'Uma comida afetiva ou um lugar que vale conhecer', profile: 'sabores' },
      { label: 'Um passeio, uma paisagem ou algo que aconteceu ao ar livre', profile: 'natureza' },
    ],
  },
  {
    id: 'plano-b',
    question: 'O tempo muda de repente. O que parece um bom plano B?',
    options: [
      { label: 'Encontrar uma mesa gostosa e deixar a conversa conduzir', profile: 'leve' },
      { label: 'Entrar em uma galeria que ainda não estava no roteiro', profile: 'cultural' },
      { label: 'Procurar um balcão acolhedor e pedir algo para dividir', profile: 'sabores' },
      { label: 'Caminhar por uma estufa ou estação com jardim coberto', profile: 'natureza' },
    ],
  },
  {
    id: 'lembranca',
    question: 'Que lembrança faria você achar que o encontro valeu a pena?',
    options: [
      { label: 'Ter rido de uma coisa boba que só surgiu na hora', profile: 'leve' },
      { label: 'Ter descoberto uma maneira diferente de ver alguma coisa', profile: 'cultural' },
      { label: 'Ter encontrado um sabor novo para recomendar', profile: 'sabores' },
      { label: 'Ter feito um percurso bonito sem olhar o relógio', profile: 'natureza' },
    ],
  },
  {
    id: 'convite',
    question: 'Qual convite você teria mais vontade de receber?',
    options: [
      { label: '“Vamos tomar algo e ver onde a conversa leva?”', profile: 'leve' },
      { label: '“Tem uma mostra pequena; quer escolher uma obra favorita comigo?”', profile: 'cultural' },
      { label: '“Conheço um lugar com ótimas opções para provarmos juntos”', profile: 'sabores' },
      { label: '“Que tal uma volta no parque antes de um café?”', profile: 'natureza' },
    ],
  },
];

export const quizProfiles: Record<QuizProfileKey, QuizProfile> = {
  leve: {
    name: 'Encontro leve',
    shortName: 'Leve',
    title: 'Você combina com planos simples e espaço para improviso',
    description:
      'Você não precisa de um grande cenário para se interessar por alguém. Um café gostoso, um bar confortável ou uma conversa que possa durar exatamente o quanto os dois quiserem costuma ser o melhor começo.',
    suggestions: [
      'Café da tarde com possibilidade de uma caminhada curta depois.',
      'Bar tranquilo no início da noite, com opções com e sem álcool.',
      'Café de jogos com uma única partida para quebrar o gelo.',
    ],
    cityLinks: ['sao-paulo', 'rio-de-janeiro', 'belo-horizonte', 'curitiba'],
  },
  cultural: {
    name: 'Encontro cultural',
    shortName: 'Cultural',
    title: 'Você gosta quando o programa também alimenta a conversa',
    description:
      'Arte, livros, arquitetura e música ajudam você a conhecer o olhar da outra pessoa. Prefira uma atração de duração moderada e deixe um café para o fim, quando poderão trocar impressões com calma.',
    suggestions: [
      'Uma exposição pequena seguida de café para comentar as favoritas.',
      'Sebo ou livraria com desafio de indicar um título um ao outro.',
      'Centro cultural com mostra gratuita e área externa para conversar.',
    ],
    cityLinks: ['sao-paulo', 'rio-de-janeiro', 'belo-horizonte', 'curitiba'],
  },
  sabores: {
    name: 'Encontro de sabores',
    shortName: 'Sabores',
    title: 'Você se conecta por descobertas que chegam à mesa',
    description:
      'Provar, dividir e comparar escolhas é uma forma natural de conversar para você. Vale combinar orçamento e restrições alimentares antes para que a curiosidade gastronômica seja confortável para os dois.',
    suggestions: [
      'Restaurante com porções para compartilhar e ambiente pouco formal.',
      'Mercado público para escolher petiscos e produtos regionais.',
      'Cafeteria para comparar duas bebidas ou sobremesas diferentes.',
    ],
    cityLinks: ['sao-paulo', 'rio-de-janeiro', 'belo-horizonte', 'curitiba'],
  },
  natureza: {
    name: 'Encontro ao ar livre',
    shortName: 'Natureza',
    title: 'Você conversa melhor com espaço, movimento e ar livre',
    description:
      'Caminhar ao lado de alguém pode deixar o primeiro encontro mais natural. Escolha áreas públicas e movimentadas, considere clima e acessibilidade e mantenha um ponto de chegada e saída bem claro.',
    suggestions: [
      'Parque urbano com percurso curto e bancos para uma pausa.',
      'Jardim botânico pela manhã, seguido de um café opcional.',
      'Praça ou orla movimentada no fim da tarde ainda claro.',
    ],
    cityLinks: ['sao-paulo', 'rio-de-janeiro', 'belo-horizonte', 'curitiba'],
  },
};
