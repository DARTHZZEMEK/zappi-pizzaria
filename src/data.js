export const BUSINESS = {
  slug: 'zappi-pizzaria',
  storageKey: 'zappi_pizzaria_cart_v1',
  name: 'Zappi Pizzaria',
  shortName: 'Zappi',
  neighborhood: 'Jardim Santa Lúcia · Suzano - SP',
  tagline: 'Esfihas abertas quentinhas, pacotes econômicos de até 30 esfihas e pizzas bem recheadas com entrega rápida em Suzano.',
  heroImage: '/images/hero-zappi.webp',
  heroAlt: 'Pizza artesanal de calabresa e bandeja de esfihas abertas da Zappi Pizzaria em Suzano',
  heroOverlay:
    'linear-gradient(100deg,rgba(13,15,14,0.94)_0%,rgba(13,15,14,0.74)_52%,rgba(13,15,14,0.44)_100%)',
  address: 'R. Caboclos, 309 — Jardim Santa Lúcia, Suzano - SP (CEP 08615-190)',
  mapsUrl:
    'https://www.google.com/maps/place/Zappi/data=!4m7!3m6!1s0x94ce7a3923b1998d:0x57a34753c614b0b8!8m2!3d-23.5500688!4d-46.3007447!16s%2Fg%2F11b8090th5',
  hoursText: 'Ter–Qui e Dom 18h–23h · Sex e Sáb 18h–00h',
  openLabel: 'Aberto agora',
  closedLabel: 'Abre às 18h',
  rating: '4,1',
  ratingLabel: '4,1 no Google (316 avaliações) · Suzano',
  // WhatsApp de demonstração (substituir por 5511951587043 na ativação oficial da Zappi Pizzaria)
  whatsapp: '5511977044976',
  primaryCta: { label: 'Pacotes de Esfihas', categoryId: 'pacotes' },
  secondaryCta: { label: 'Pizzas a partir de R$ 35', categoryId: 'pizzas' },
  searchPlaceholder: 'Buscar esfiha, pacote 20, toscana, calabresa, quatro queijos, doce...',
  emptySearchHint: 'Tente buscar por esfiha, pacote, calabresa, toscana, frango, quatro queijos ou bebida.',
  footerSubtext: 'Delivery rápido e retirada no balcão da Rua Caboclos, Jardim Santa Lúcia — Suzano.',
  paymentSummary: 'Pix, Crédito, Débito, NFC e Dinheiro',
  orderTypes: [
    { id: 'delivery', label: 'Entrega' },
    { id: 'retirada', label: 'Retirada' },
    { id: 'mesa', label: 'No balcão' },
  ],
  payments: ['Pix', 'Crédito', 'Débito', 'NFC', 'Dinheiro'],
  highlights: [
    'Pacotes promocionais de 10, 20 e 30 esfihas abertas com preço imbatível na região',
    'Mais de 50 sabores de pizzas salgadas e doces com borda recheada de Catupiry ou Cheddar (+R$ 5)',
    'Preços sempre atualizados online — chega de confusão com foto antiga de folheto no Google',
  ],
  upgradeOffer: {
    fromCategory: 'esfihas',
    targetItemId: 'pacote-20-esfihas',
    title: 'Vai pedir várias esfihas?',
    subtitlePrefix: 'Economize no Pacote 20 Esfihas',
    ctaLabel: 'Ver pacote',
  },
  tutorialTitle: 'Como este cardápio faz a Zappi vender mais',
  tutorialSteps: [
    {
      id: 'maps',
      iconName: 'smartphone',
      badge: '1 · Fim das fotos antigas com preço desatualizado no Google',
      title: 'Cardápio oficial sempre atualizado no Google Maps e WhatsApp',
      desc: 'Hoje clientes reclamam no Google que o preço da foto antiga no Maps difere do balcão. Com o cardápio digital oficial da Zappi, o preço está sempre 100% atualizado e o cliente já faz o pedido direto sem ligar.',
      tip: 'Ideal para colocar no Google Maps, Instagram e resposta automática do WhatsApp.',
    },
    {
      id: 'ticket',
      iconName: 'trending',
      badge: '2 · Mais pacotes de esfihas, borda recheada e refri 2L',
      title: 'Upsell automático que turbina o faturamento da noite',
      desc: 'Quem abre uma esfiha avulsa vê o upgrade de 1 clique pro Pacote de 20 Esfihas. Nas pizzas, a borda de Catupiry ou Cheddar (+R$ 5) entra com um toque — e na comanda aparece sugestão de Refrigerante 2L.',
      tip: 'Aumenta o ticket médio sem depender da atendente oferecer no telefone.',
    },
    {
      id: 'whatsapp',
      iconName: 'message',
      badge: '3 · Fim da fila no balcão e erro em pedido',
      title: 'Pedido chega pronto, organizado e sem esquecimento',
      desc: 'Como o espaço de espera no balcão é compacto, o cliente pede pelo celular antes de sair de casa (ou pro delivery) e a mensagem chega mastigada com sabores, borda, endereço e troco.',
      sample: [
        '*NOVO PEDIDO - ZAPPI PIZZARIA*',
        '*Cliente:* Lucas · *Modalidade:* Entrega',
        '- 1x Pizza Toscana (R$ 42,00)',
        '   > + Borda Recheada Catupiry (+R$ 5,00)',
        '- 1x Pacote 20 Esfihas (R$ 29,00)',
        '   > Calabresa, Carne e Queijo',
        '- 1x Refrigerante 2 Litros (R$ 14,00) > Coca-Cola',
        '*Total:* R$ 85,00 · *Pagamento:* Pix',
      ].join('\n'),
    },
    {
      id: 'lucro',
      iconName: 'zap',
      badge: '4 · Zero comissão + manutenção mensal',
      title: '100% do lucro do delivery fica com a Zappi',
      desc: 'Sem pagar 25% a 27% para aplicativos. E sempre que ajustar valores de pizzas, esfihas ou criar promoção de terça a quinta, a manutenção mensal atualiza o site inteiro em minutos.',
      tip: 'Teste agora montar uma pizza com borda recheada ou um Pacote de 20 Esfihas!',
    },
  ],
}

export const CATEGORIES = [
  { id: 'pacotes', name: 'Pacotes de Esfihas', subtitle: 'Os campeões de custo-benefício da Zappi para dividir com a família' },
  { id: 'esfihas', name: 'Esfihas Abertas', subtitle: 'Massa macia assada na hora · tradicionais a R$ 2,00 e especiais a R$ 4,00' },
  { id: 'pizzas', name: 'Pizzas Salgadas', subtitle: 'Massa elogiada, bem recheadas · Borda de Catupiry ou Cheddar por +R$ 5,00' },
  { id: 'pizzas_doces', name: 'Pizzas Doces', subtitle: 'Pizzas doces quentinhas por R$ 32,00 para fechar a noite' },
  { id: 'bebidas', name: 'Bebidas', subtitle: 'Refrigerante 2L, lata, cerveja e água bem gelada' },
]

export const FEATURED_IDS = ['pacote-20-esfihas', 'pizza-toscana', 'pizza-zappi', 'esfiha-carne']
export const CROSS_SELL_DRINK_IDS = ['refri-2l', 'refri-lata', 'cerveja-zappi', 'agua-zappi']

const BORDA_PIZZA = {
  id: 'borda',
  label: 'Borda recheada',
  hint: 'Opcional · Pago',
  type: 'single',
  defaults: [0],
  choices: [
    { label: 'Borda tradicional', delta: 0 },
    { label: 'Borda de Catupiry', delta: 5 },
    { label: 'Borda de Cheddar', delta: 5 },
  ],
}

const PIZZA_OBS = {
  id: 'obs-pizza',
  label: 'Preferências',
  hint: 'Grátis',
  type: 'multi',
  defaults: [],
  choices: ['Sem cebola', 'Sem azeitona', 'Massa bem assada', 'Cortar em 8 fatias (padrão)'],
}

export const ITEMS = [
  // PACOTES DE ESFIHAS
  {
    id: 'pacote-20-esfihas',
    category: 'pacotes',
    name: 'Pacote 2 — 20 Esfihas Abertas',
    price: 29.0,
    tag: 'Mais vendido',
    image: '/images/pacote-esfihas.webp',
    desc: '20 esfihas abertas quentinhas nos sabores tradicionais (Calabresa, Carne e Queijo). Melhor custo-benefício da região!',
    options: [
      {
        id: 'mix-20',
        label: 'Distribuição dos sabores',
        hint: 'Escolha 1',
        type: 'single',
        defaults: [0],
        choices: [
          'Mistas (Calabresa, Carne e Queijo)',
          'Só Carne e Queijo',
          'Só Calabresa e Queijo',
          'Informar quantidades na observação',
        ],
      },
    ],
  },
  {
    id: 'pacote-10-esfihas',
    category: 'pacotes',
    name: 'Pacote 1 — 10 Esfihas Abertas',
    price: 26.0,
    image: '/images/esfiha-carne.webp',
    desc: '10 esfihas abertas nos sabores Calabresa, Carne, Queijo e Frango — ideal para 1 ou 2 pessoas.',
    options: [
      {
        id: 'mix-10',
        label: 'Distribuição dos sabores',
        hint: 'Escolha 1',
        type: 'single',
        defaults: [0],
        choices: ['Mistas (Calabresa, Carne, Queijo e Frango)', 'Informar quantidades na observação'],
      },
    ],
  },
  {
    id: 'pacote-30-esfihas',
    category: 'pacotes',
    name: 'Pacote 3 — 30 Esfihas Família',
    price: 44.0,
    tag: 'Para a família',
    image: '/images/esfiha-queijo.webp',
    desc: '30 esfihas abertas variadas (Calabresa, Carne, Queijo e Frango) recém-saídas do forno.',
    options: [
      {
        id: 'mix-30',
        label: 'Distribuição dos sabores',
        hint: 'Escolha 1',
        type: 'single',
        defaults: [0],
        choices: ['Mistas (Calabresa, Carne, Queijo e Frango)', 'Informar quantidades na observação'],
      },
    ],
  },

  // ESFIHAS AVULSAS
  {
    id: 'esfiha-carne',
    category: 'esfihas',
    name: 'Esfihas Tradicionais (Unid.)',
    price: 2.0,
    tag: 'R$ 2,00 cada',
    image: '/images/esfiha-carne-unid.webp',
    desc: 'Esfiha aberta tradicional assada na hora. Escolha o sabor e a quantidade desejada.',
    options: [
      {
        id: 'sabor-esf-trad',
        label: 'Escolha o sabor',
        hint: 'Escolha 1',
        type: 'single',
        defaults: [0],
        choices: ['Carne', 'Queijo', 'Calabresa', 'Calabresa c/ Queijo', 'Carne c/ Queijo'],
      },
    ],
  },
  {
    id: 'esfiha-especial',
    category: 'esfihas',
    name: 'Esfihas Especiais & Doces (Unid.)',
    price: 4.0,
    tag: 'R$ 4,00 cada',
    image: '/images/esfiha-queijo-unid.webp',
    desc: 'Sabores especiais salgados e doces assados na hora com recheio caprichado.',
    options: [
      {
        id: 'sabor-esf-esp',
        label: 'Escolha o sabor',
        hint: 'Escolha 1',
        type: 'single',
        defaults: [0],
        choices: [
          'Frango c/ Catupiry',
          'Bacon',
          'Atum c/ Queijo',
          'Palmito',
          'Catumilho',
          'Escarola c/ Queijo',
          'Napolitana',
          'Brigadeiro (Doce)',
          'Chocolate c/ M&M (Doce)',
          'Prestígio (Doce)',
          'Romeu e Julieta (Doce)',
        ],
      },
    ],
  },

  // PIZZAS SALGADAS (valores oficiais da tabela jan/2024)
  {
    id: 'pizza-toscana',
    category: 'pizzas',
    name: '32 · Pizza Toscana',
    price: 37.0,
    tag: 'Destaque da Zappi',
    image: '/images/calabresa.webp',
    desc: 'Calabresa fatiada de qualidade coberta com camada generosa de muçarela derretida e orégano.',
    options: [BORDA_PIZZA, PIZZA_OBS],
  },
  {
    id: 'pizza-mussarela',
    category: 'pizzas',
    name: '21 · Pizza Mussarela',
    price: 35.0,
    image: '/images/mussarela.webp',
    desc: 'Clássica muçarela derretida sobre molho de tomate da casa, rodelas de tomate e orégano.',
    options: [BORDA_PIZZA, PIZZA_OBS],
  },
  {
    id: 'pizza-calabresa',
    category: 'pizzas',
    name: '09 · Pizza Calabresa',
    price: 35.0,
    tag: 'Clássica',
    image: '/images/pepperoni.webp',
    desc: 'Calabresa fatiada douradinha com cebola em rodelas finas e azeitonas.',
    options: [BORDA_PIZZA, PIZZA_OBS],
  },
  {
    id: 'pizza-marguerita',
    category: 'pizzas',
    name: '45 · Pizza Marguerita',
    price: 35.0,
    image: '/images/margherita.webp',
    desc: 'Muçarela derretida, rodelas de tomate fresco, folhas de manjericão e orégano.',
    options: [BORDA_PIZZA, PIZZA_OBS],
  },
  {
    id: 'pizza-brocolis',
    category: 'pizzas',
    name: '50 · Pizza Brócolis',
    price: 35.0,
    image: '/images/vegetariana.webp',
    desc: 'Brócolis refogado no alho coberto com muçarela e catupiry cremoso.',
    options: [BORDA_PIZZA, PIZZA_OBS],
  },
  {
    id: 'pizza-atum',
    category: 'pizzas',
    name: '01 · Pizza Atum Especial',
    price: 37.0,
    image: '/images/atum.webp',
    desc: 'Atum ralado selecionado com palmito, cebola e muçarela (ou opção Atum + Catupiry).',
    options: [BORDA_PIZZA, PIZZA_OBS],
  },
  {
    id: 'pizza-frango-catupiry',
    category: 'pizzas',
    name: '18 · Pizza Frango c/ Catupiry',
    price: 40.0,
    tag: 'Muito pedida',
    image: '/images/frango.webp',
    desc: 'Peito de frango desfiado bem temperado coberto com catupiry cremoso ou muçarela.',
    options: [BORDA_PIZZA, PIZZA_OBS],
  },
  {
    id: 'pizza-portuguesa',
    category: 'pizzas',
    name: '29 · Pizza Portuguesa',
    price: 41.0,
    image: '/images/portuguesa.webp',
    desc: 'Presunto, ervilha, ovos cozidos, cebola e muçarela derretida.',
    options: [BORDA_PIZZA, PIZZA_OBS],
  },
  {
    id: 'pizza-quatro-queijos',
    category: 'pizzas',
    name: '30 · Pizza Quatro Queijos',
    price: 42.0,
    tag: 'Elogiada',
    image: '/images/quatro-queijos.webp',
    desc: 'Muçarela, catupiry, provolone e parmesão gratinados até dourar (Cinco Queijos c/ gorgonzola +R$ 3).',
    options: [
      {
        id: 'versao-queijos',
        label: 'Versão',
        hint: 'Escolha 1',
        type: 'single',
        defaults: [0],
        choices: [
          { label: 'Quatro Queijos', delta: 0 },
          { label: 'Cinco Queijos (+ Gorgonzola)', delta: 3 },
        ],
      },
      BORDA_PIZZA,
      PIZZA_OBS,
    ],
  },
  {
    id: 'pizza-zappi',
    category: 'pizzas',
    name: '35 · Pizza Zappi Especial',
    price: 42.0,
    tag: 'Assinatura',
    image: '/images/bellavista.webp',
    desc: 'A especial da casa: frango desfiado, champignon, bacon crocante, palmito, ervilha, ovos e catupiry.',
    options: [BORDA_PIZZA, PIZZA_OBS],
  },

  // PIZZAS DOCES (R$ 32,00)
  {
    id: 'pizza-chocolate',
    category: 'pizzas_doces',
    name: '96 · Pizza Chocolate / Brigadeiro',
    price: 32.0,
    tag: 'R$ 32,00',
    image: '/images/pizza-doce.webp',
    desc: 'Chocolate cremoso assado sobre massa fininha e crocante.',
    options: [
      {
        id: 'sabor-choco',
        label: 'Escolha o sabor',
        hint: 'Escolha 1',
        type: 'single',
        defaults: [0],
        choices: ['Brigadeiro', 'Chocolate', 'Chocolate c/ M&M', 'Prestígio'],
      },
    ],
  },
  {
    id: 'pizza-banana',
    category: 'pizzas_doces',
    name: '058 · Pizza Banana',
    price: 32.0,
    image: '/images/banana-canela.webp',
    desc: 'Banana fatiada com leite condensado e canela quentinha do forno.',
  },
  {
    id: 'pizza-romeu-julieta',
    category: 'pizzas_doces',
    name: '59 · Pizza Romeu e Julieta',
    price: 32.0,
    image: '/images/romeu-julieta.webp',
    desc: 'Goiabada cremosa derretida com muçarela sobre massa crocante.',
  },

  // BEBIDAS
  {
    id: 'refri-2l',
    category: 'bebidas',
    name: 'Refrigerante 2 Litros',
    price: 14.0,
    tag: 'Ideal p/ pizza',
    image: '/images/refri-2l.webp',
    desc: 'Refrigerante 2L bem gelado para acompanhar sua pizza e esfihas.',
    options: [
      {
        id: 'sabor-2l',
        label: 'Escolha o sabor',
        hint: 'Escolha 1',
        type: 'single',
        defaults: [0],
        choices: ['Coca-Cola 2L', 'Guaraná Antarctica 2L', 'Fanta Laranja 2L', 'Dolly 2L (-R$ 4)'],
      },
    ],
  },
  {
    id: 'refri-lata',
    category: 'bebidas',
    name: 'Refrigerante Lata 350ml',
    price: 6.5,
    image: '/images/refri-lata.webp',
    desc: 'Lata trincando de gelada.',
    options: [
      {
        id: 'sabor-lata',
        label: 'Escolha o sabor',
        hint: 'Escolha 1',
        type: 'single',
        defaults: [0],
        choices: ['Coca-Cola', 'Coca-Cola Zero', 'Guaraná Antarctica', 'Sprite'],
      },
    ],
  },
  {
    id: 'cerveja-zappi',
    category: 'bebidas',
    name: 'Cerveja Lata / Long Neck',
    price: 9.0,
    image: '/images/cerveja.webp',
    desc: 'Cerveja gelada para curtir sua pizza em casa.',
    options: [
      {
        id: 'marca-cerv',
        label: 'Marca',
        hint: 'Escolha 1',
        type: 'single',
        defaults: [0],
        choices: ['Heineken Long Neck', 'Budweiser Long Neck', 'Skol / Brahma Lata'],
      },
    ],
  },
  {
    id: 'agua-zappi',
    category: 'bebidas',
    name: 'Água Mineral 500ml',
    price: 4.0,
    image: '/images/agua.webp',
    desc: 'Água mineral gelada com ou sem gás.',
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
  const day = now.getDay()
  const h = now.getHours()
  if (day === 1) return false
  if (day === 5 || day === 6) return h >= 18 || h < 1
  return h >= 18 && h < 23
}
