export const BUSINESS = {
  slug: 'kubano-lanches',
  storageKey: 'kubano_lanches_cart_v1',
  name: 'Kubano Lanches',
  shortName: 'Kubano',
  neighborhood: 'Centro · Suzano - SP',
  tagline: 'Lanches clássicos na chapa, hot dogs caprichados e a famosa maionese caseira no coração de Suzano.',
  heroImage: '/images/hero-kubano.webp',
  heroAlt: 'X-Salada na chapa com cheddar, batatas fritas e maionese caseira do Kubano Lanches',
  heroOverlay:
    'linear-gradient(100deg,rgba(17,16,16,0.94)_0%,rgba(17,16,16,0.74)_52%,rgba(17,16,16,0.42)_100%)',
  address: 'R. Quinze de Novembro, 452 — Centro, Suzano - SP (CEP 08674-210)',
  mapsUrl:
    'https://www.google.com/maps/place/Kubano+Lanches/data=!4m7!3m6!1s0x94ce7b4fb2b776b3:0x8f7df82aeb576e53!8m2!3d-23.543356!4d-46.3117935!16s%2Fg%2F11fm4r8_hz',
  hoursText: 'Seg–Qui 17h–23h · Sex 17h–02h · Sáb 19h–02h',
  openLabel: 'Aberto agora',
  closedLabel: 'Abre às 17h',
  rating: '4,4',
  ratingLabel: '4,4 no Google · Centro de Suzano',
  // WhatsApp de demonstração (substituir por 5511986996489 na ativação oficial do Kubano Lanches)
  whatsapp: '5511977044976',
  primaryCta: { label: 'Lanches na Chapa', categoryId: 'lanches' },
  secondaryCta: { label: 'Hot Dogs & Maionese', categoryId: 'hotdogs' },
  searchPlaceholder: 'Buscar x-salada, hot dog, maionese caseira, fritas, combo...',
  emptySearchHint: 'Tente buscar por x-salada, x-bacon, hot dog, maionese, fritas ou bebida.',
  footerSubtext: 'Retirada rápida no balcão da Quinze de Novembro, consumo no local e entrega em Suzano.',
  paymentSummary: 'Pix, Crédito, Débito, NFC e Dinheiro',
  orderTypes: [
    { id: 'retirada', label: 'Retirada' },
    { id: 'mesa', label: 'No balcão' },
    { id: 'delivery', label: 'Entrega' },
  ],
  payments: ['Pix', 'Crédito', 'Débito', 'NFC', 'Dinheiro'],
  highlights: [
    'Maionese caseira temperada — a mais elogiada de Suzano pelos clientes',
    'Lanches altos na chapa e hot dogs perfeitos pro pré ou pós-rolê (sex e sáb até 02h)',
    'Preço justo e pedido mastigado no WhatsApp para agilizar retirada e entrega',
  ],
  upgradeOffer: {
    fromCategory: 'lanches',
    targetItemId: 'combo-classico',
    title: 'Quer acompanhar com fritas + refri?',
    subtitlePrefix: 'Troque pelo Combo Clássico',
    ctaLabel: 'Ver combo',
  },
  tutorialTitle: 'Como este cardápio faz o Kubano vender mais',
  tutorialSteps: [
    {
      id: 'maps',
      iconName: 'smartphone',
      badge: '1 · Link oficial no Google Maps e WhatsApp',
      title: 'Transforma buscas no Centro de Suzano em pedidos na chapa',
      desc: 'Hoje quem busca o Kubano Lanches no Google Maps vê nota 4,4 ★, mas não encontra cardápio nem botão direto para pedir. Este link abre em 2 segundos no celular, sem app, já com foto de capa ao compartilhar no WhatsApp.',
      tip: 'Perfeito para colocar no Google Maps, bio do Instagram e resposta automática do WhatsApp.',
    },
    {
      id: 'ticket',
      iconName: 'trending',
      badge: '2 · Mais combos, extras e maionese caseira',
      title: 'Upsell automático que sobe o ticket sem esforço',
      desc: 'Ao escolher qualquer lanche, o cliente pode virar Combo em 1 clique, adicionar potinho extra da famosa Maionese Caseira, cheddar ou hambúrguer extra — e ainda vê sugestão de bebida gelada na comanda.',
      tip: 'Cada pedido sai mais completo sem precisar perguntar item por item no chat.',
    },
    {
      id: 'whatsapp',
      iconName: 'message',
      badge: '3 · Fim da confusão no WhatsApp e fila de retirada',
      title: 'Pedido chega padronizado, pronto para ir pra chapa',
      desc: 'Chega de trocar 10 áudios para descobrir se é sem cebola, qual lanche é ou se vai retirar. O cliente envia tudo mastigado com nome, retirada/entrega, adicionais e pagamento.',
      sample: [
        '*NOVO PEDIDO - KUBANO LANCHES*',
        '*Cliente:* Rafael · *Modalidade:* Retirada no balcão',
        '- 1x X-Salada da Casa (R$ 25,00)',
        '   > Com Maionese Caseira da Casa',
        '   > + Potinho Extra de Maionese Caseira (+R$ 3,00)',
        '- 1x Dogão Completo Especial (R$ 24,00)',
        '- 1x Refrigerante Lata (R$ 7,00) > Coca-Cola',
        '*Total:* R$ 59,00 · *Pagamento:* Pix',
      ].join('\n'),
    },
    {
      id: 'lucro',
      iconName: 'zap',
      badge: '4 · Zero comissão + atualização rápida',
      title: '100% do lucro fica com o Kubano Lanches',
      desc: 'Sem pagar até 27% para aplicativos de entrega. E sempre que quiser alterar preço, lançar lanche novo ou criar promoção de sexta/sábado, a manutenção mensal atualiza tudo na hora pelo WhatsApp.',
      tip: 'Teste agora montar um pedido com maionese caseira ou gerar o QR Code pro trailer!',
    },
  ],
}

export const CATEGORIES = [
  { id: 'lanches', name: 'Lanches na Chapa', subtitle: 'Feitos na hora na chapa bem quente · acompanham a famosa maionese caseira' },
  { id: 'hotdogs', name: 'Hot Dogs', subtitle: 'Clássicos de rua caprichados no pão macio com batata palha crocante' },
  { id: 'porcoes', name: 'Porções & Maionese', subtitle: 'A maionese caseira mais famosa da região e acompanhamentos crocantes' },
  { id: 'bebidas', name: 'Bebidas Geladas', subtitle: 'Refrigerantes, limonada, cerveja long neck e água trincando' },
]

export const FEATURED_IDS = ['x-salada-casa', 'dogao-especial', 'maionese-caseira', 'combo-classico']
export const CROSS_SELL_DRINK_IDS = ['refri-lata', 'limonada-casa', 'cerveja-long', 'agua-mineral']

const LANCHE_PREFS = {
  id: 'prefs',
  label: 'Preferências do lanche',
  hint: 'Grátis',
  type: 'multi',
  defaults: [0],
  choices: ['Com Maionese Caseira', 'Sem cebola', 'Sem tomate', 'Sem alface', 'Pão bem prensado'],
}

const LANCHE_ADICIONAIS = {
  id: 'extras',
  label: 'Turbinar seu lanche',
  hint: 'Opcional · Pago',
  type: 'multi',
  defaults: [],
  choices: [
    { label: 'Potinho extra de Maionese Caseira', delta: 3 },
    { label: 'Cheddar cremoso extra', delta: 4 },
    { label: 'Bacon crocante', delta: 5 },
    { label: 'Ovo na chapa', delta: 3 },
    { label: 'Hambúrguer extra', delta: 8 },
  ],
}

const DOG_PREFS = {
  id: 'dog-prefs',
  label: 'Preferências do Hot Dog',
  hint: 'Grátis',
  type: 'multi',
  defaults: [0],
  choices: ['Com Maionese Caseira', 'Com purê', 'Sem milho', 'Sem vinagrete', 'Caprichar na batata palha'],
}

const DOG_ADICIONAIS = {
  id: 'dog-extras',
  label: 'Adicionais',
  hint: 'Opcional · Pago',
  type: 'multi',
  defaults: [],
  choices: [
    { label: 'Potinho extra de Maionese Caseira', delta: 3 },
    { label: 'Salsicha extra', delta: 4 },
    { label: 'Cheddar cremoso', delta: 4 },
    { label: 'Bacon em cubos', delta: 5 },
  ],
}

export const ITEMS = [
  // LANCHES NA CHAPA
  {
    id: 'x-salada-casa',
    category: 'lanches',
    name: 'X-Salada do Kubano',
    price: 22.0,
    tag: 'Mais pedido',
    image: '/images/x-salada.webp',
    desc: 'O clássico da Quinze de Novembro: hambúrguer suculento na chapa, queijo derretido, alface crespa, tomate fresco e nossa famosa maionese caseira.',
    options: [LANCHE_PREFS, LANCHE_ADICIONAIS],
  },
  {
    id: 'x-burger-classico',
    category: 'lanches',
    name: 'X-Burger Clássico',
    price: 19.0,
    image: '/images/x-burger.webp',
    desc: 'Pão macio selado na chapa, hambúrguer suculento, queijo derretido no ponto certo e maionese caseira.',
    options: [LANCHE_PREFS, LANCHE_ADICIONAIS],
  },
  {
    id: 'x-bacon-chapa',
    category: 'lanches',
    name: 'X-Bacon Caprichado',
    price: 26.0,
    tag: 'Favorito',
    image: '/images/x-bacon.webp',
    desc: 'Hambúrguer na chapa, fatias generosas de bacon crocante, queijo derretido, alface, tomate e maionese caseira.',
    options: [LANCHE_PREFS, LANCHE_ADICIONAIS],
  },
  {
    id: 'x-egg-cheddar',
    category: 'lanches',
    name: 'X-Egg Cheddar na Chapa',
    price: 27.0,
    tag: 'Foto real no Maps',
    image: '/images/bravo-smash.webp',
    desc: 'Lanche alto no pão tradicional com hambúrguer suculento, cheddar cremoso, ovo feito na hora, queijo, alface crespa e maionese da casa.',
    options: [LANCHE_PREFS, LANCHE_ADICIONAIS],
  },
  {
    id: 'duplo-cheddar',
    category: 'lanches',
    name: 'Duplo Cheddar da Casa',
    price: 31.0,
    image: '/images/cheese-duplo.webp',
    desc: 'Dois hambúrgueres suculentos na chapa com dupla camada de queijo cheddar cremoso derretendo e maionese temperada.',
    options: [LANCHE_PREFS, LANCHE_ADICIONAIS],
  },
  {
    id: 'x-frango-crispy',
    category: 'lanches',
    name: 'X-Frango Crocante',
    price: 25.0,
    image: '/images/crispy.webp',
    desc: 'Filé de frango empanado bem crocante, queijo derretido, alface fresquinha, tomate e maionese caseira.',
    options: [LANCHE_PREFS, LANCHE_ADICIONAIS],
  },
  {
    id: 'kubano-monstro',
    category: 'lanches',
    name: 'Kubano Especial Tudo',
    price: 34.0,
    tag: 'Pós-rolê',
    image: '/images/bacon-bomb.webp',
    desc: 'Para matar a fome de verdade: dois hambúrgueres, bacon crocante, ovo, queijo, cheddar, salada completa e dose generosa de maionese caseira.',
    options: [LANCHE_PREFS, LANCHE_ADICIONAIS],
  },
  {
    id: 'combo-classico',
    category: 'lanches',
    name: 'Combo Clássico c/ Fritas',
    price: 33.0,
    tag: 'Economia',
    image: '/images/combo.webp',
    desc: 'Seu lanche favorito na chapa + porção individual de batata frita crocante + potinho da nossa maionese caseira.',
    options: [
      {
        id: 'combo-lanche',
        label: 'Escolha o lanche do combo',
        hint: 'Incluso · Escolha 1',
        type: 'single',
        defaults: [0],
        choices: ['X-Salada do Kubano', 'X-Burger Clássico', 'X-Bacon Caprichado (+R$ 4)', 'X-Egg Cheddar (+R$ 4)'],
      },
      LANCHE_PREFS,
      LANCHE_ADICIONAIS,
    ],
  },

  // HOT DOGS
  {
    id: 'hotdog-simples',
    category: 'hotdogs',
    name: 'Hot Dog Simples Clássico',
    price: 15.0,
    tag: 'Clássico',
    image: '/images/hotdog-simples.webp',
    desc: 'Pão macio de hot dog, salsicha bem preparada no molho caseiro, milho, vinagrete fresco, batata palha crocante e maionese da casa.',
    options: [DOG_PREFS, DOG_ADICIONAIS],
  },
  {
    id: 'dogao-especial',
    category: 'hotdogs',
    name: 'Dogão Completo Especial',
    price: 23.0,
    tag: 'Caprichado',
    image: '/images/dogao-especial.webp',
    desc: 'Duas salsichas no molho, purê cremoso, cheddar derretido, cubos de bacon crocante, vinagrete, batata palha e maionese caseira.',
    options: [DOG_PREFS, DOG_ADICIONAIS],
  },

  // PORÇÕES & MAIONESE
  {
    id: 'maionese-caseira',
    category: 'porcoes',
    name: 'Maionese Caseira do Kubano',
    price: 4.0,
    tag: 'Famosa na cidade',
    image: '/images/maionese-caseira.webp',
    desc: 'A receita secreta que todo cliente elogia: cremosa, temperada na medida certa com ervas frescas. Peça potinhos extras pro seu lanche e fritas!',
    options: [
      {
        id: 'qtd-pote',
        label: 'Tamanho do pote',
        hint: 'Escolha 1',
        type: 'single',
        defaults: [0],
        choices: [
          { label: 'Potinho individual (50ml)', delta: 0 },
          { label: 'Pote médio (150ml)', delta: 6 },
          { label: 'Pote família (250ml)', delta: 10 },
        ],
      },
    ],
  },
  {
    id: 'batata-frita',
    category: 'porcoes',
    name: 'Batata Frita Crocante',
    price: 16.0,
    image: '/images/fritas.webp',
    desc: 'Porção sequinha e dourada na hora, ideal para dividir ou acompanhar o lanche com nossa maionese caseira.',
    options: [
      {
        id: 'tam-fritas',
        label: 'Tamanho',
        hint: 'Escolha 1',
        type: 'single',
        defaults: [0],
        choices: [
          { label: 'Individual', delta: 0 },
          { label: 'Grande (para dividir)', delta: 10 },
        ],
      },
    ],
  },
  {
    id: 'fritas-cheddar-bacon',
    category: 'porcoes',
    name: 'Fritas c/ Cheddar e Bacon',
    price: 26.0,
    tag: 'Para dividir',
    image: '/images/fritas-cheddar.webp',
    desc: 'Batata frita crocante coberta com bastante cheddar cremoso e cubos de bacon douradinho.',
    options: [
      {
        id: 'extra-maio',
        label: 'Adicional',
        hint: 'Opcional · Pago',
        type: 'multi',
        defaults: [],
        choices: [{ label: 'Potinho extra de Maionese Caseira', delta: 3 }],
      },
    ],
  },
  {
    id: 'onion-rings',
    category: 'porcoes',
    name: 'Anéis de Cebola Empanados',
    price: 22.0,
    image: '/images/onion.webp',
    desc: 'Anéis de cebola crocantes por fora e macios por dentro, servidos quentinhos com molho da casa.',
  },

  // BEBIDAS
  {
    id: 'refri-lata',
    category: 'bebidas',
    name: 'Refrigerante Lata 350ml',
    price: 7.0,
    image: '/images/refri-lata.webp',
    desc: 'Bem gelado para acompanhar seu lanche ou hot dog.',
    options: [
      {
        id: 'sabor-refri',
        label: 'Escolha o sabor',
        hint: 'Escolha 1',
        type: 'single',
        defaults: [0],
        choices: ['Coca-Cola', 'Coca-Cola Zero', 'Guaraná Antarctica', 'Fanta Laranja', 'Sprite'],
      },
    ],
  },
  {
    id: 'limonada-casa',
    category: 'bebidas',
    name: 'Suco / Limonada Gelada',
    price: 9.0,
    image: '/images/limonada.webp',
    desc: 'Refrescante e gelado na hora.',
    options: [
      {
        id: 'sabor-suco',
        label: 'Escolha o sabor',
        hint: 'Escolha 1',
        type: 'single',
        defaults: [0],
        choices: ['Limonada Suíça', 'Laranja', 'Maracujá'],
      },
    ],
  },
  {
    id: 'cerveja-long',
    category: 'bebidas',
    name: 'Cerveja Long Neck',
    price: 11.0,
    image: '/images/cerveja.webp',
    desc: 'Cerveja trincando para curtir a noite no balcão ou em casa.',
    options: [
      {
        id: 'marca-cerv',
        label: 'Escolha a marca',
        hint: 'Escolha 1',
        type: 'single',
        defaults: [0],
        choices: ['Heineken', 'Budweiser', 'Corona'],
      },
    ],
  },
  {
    id: 'agua-mineral',
    category: 'bebidas',
    name: 'Água Mineral 500ml',
    price: 4.5,
    image: '/images/agua.webp',
    desc: 'Água mineral geladinha.',
    options: [
      {
        id: 'tipo-agua',
        label: 'Tipo',
        hint: 'Escolha 1',
        type: 'single',
        defaults: [0],
        choices: ['Sem gás', 'Com gás'],
      },
    ],
  },
]

export function formatBRL(value) {
  return Number(value).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
}

export function isOpenNow() {
  const now = new Date()
  const day = now.getDay() // 0 = domingo
  const h = now.getHours()
  if (day === 0) return false
  if (day === 5) return h >= 17 || h < 2
  if (day === 6) return h >= 19 || h < 2
  return h >= 17 && h < 23
}
