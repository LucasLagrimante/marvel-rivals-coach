import type { HeroGuide } from '../../types'

const publicAsset = (path: string) => `${import.meta.env.BASE_URL}${path}`

export const whiteFox: HeroGuide = {
  id: 'white-fox',
  name: 'White Fox',
  aliases: ['Ami Han', 'Kumiho', 'Raposa Branca'],
  game: 'Marvel Rivals',
  portraitUrl: publicAsset('heroes/banners/white_fox.png'),
  bannerUrl: publicAsset('heroes/banners/white_fox.png'),
  selectionPortraitUrl: publicAsset('heroes/select/white_fox.png'),
  selectionHoverUrl: publicAsset('heroes/select/white_fox_champion.gif'),
  selectionHoverFit: { scale: 1.2, x: 0, y: 10 },
  theme: {
    primary: '#f0e6d3',
    primaryRgb: '240, 230, 211',
    secondary: '#c9a96e',
    secondaryRgb: '201, 169, 110',
    surface: '#0f0e0c',
    surfaceRgb: '15, 14, 12',
  },
  roles: ['strategist'],
  lastVerified: '2026-12-09',
  confidenceSummary:
    'White Fox é um Strategist de 275 de vida, o mais baixo da categoria, e o kit inteiro gira em torno de um único recurso: Spirit Tail. Os números vêm da página oficial de habilidades e dos balance posts que tocaram o herói em 2026, com o patch mais recente (Version 20261113, Temporada 11, publicado em 10/11/2026) prevalecendo: o Spectral Surge PERDEU a invulnerabilidade de 0,4s que dava aos aliados e teve o raio de Charm reduzido de 0,6 para 0,4 metros; o escudo do Spirit Sanctuary caiu de 200 para 100 de vida; a Fox Form Awakening passou a durar 8s base com +2s por cauda (máximo 12s, era 9s), o Claw Strike subiu de 35 para 40 de dano e o Predatory Pounce caiu de 6s para 4s; e a Kumiho Unleashed agora PODE receber cura dos aliados, com 1000 de vida (era 1200). Divergências históricas registradas: a wiki.gg traz 10s de cooldown no Spirit Sanctuary contra os 15s do balance post de 10/07/2026, a ficha oficial foi relida em 26/11/2026 e confirma 1000 de vida na Kumiho Form (o 900 vinha do snapshot de março e já está superado), agora com os números da ultimate publicados: 4300 de energia, cura contínua de 85/s num raio de 10 m e Blessed by the Nine aplicado aos aliados por 3 s no cast. Releitura em 05/12/2026 corrigiu o bloco do LMB: os 65 de dano e cura, o cooldown de 6s e os 60 m/s que estavam atribuídos ao Yeowoo Guseul eram do Spectral Surge — a ficha imprime 40 de dano direto e 25 no quique, cura de 55 e 40, 120 m/s (80 no quique), 35 m de alcance e 0,45 s por rodada. Releitura em 09/12/2026: a Fox Form Awakening baixou a cura por golpe de 40 para 25 e subiu o campo contínuo de 25/s para 40/s, mudança que hoje aparece só na ficha (o balance 20261211 não cita cura). O post Version 20261211 (publicado em 08/12/2026, ainda não vigente e não refletido na ficha) anuncia cooldown da Fox Form de 15 s para 12 s, alcance máximo do Yeowoo Guseul de 35 m para 40 m, velocidade do quique de 80 para 100 m/s e Claw Strike de 4 m para 5 m. Nenhuma taxa de vitória nem taxa de escolha foi registrada.',
  coreRead: [
    'Spirit Tail é o recurso que alimenta todo o kit: o LMB gera, o Spectral Surge gasta 1 carga por uso e a Fox Form Awakening drena continuamente. Ficar sem Spirit Tail é ficar sem kit.',
    'O Spectral Surge deixou de dar invulnerabilidade no patch 20261113: hoje ele cura, fere e aplica Charm de 0,4s em raio de 0,4m (era 0,6m). Sem imunidade, salvar um aliado de ultimate depende de cura antecipada, do Charm ou do escudo do Spirit Sanctuary.',
    'O Charm do Spectral Surge FORÇA o inimigo a andar na direção da White Fox. Contra um dive, isso puxa o inimigo para dentro do seu time, não para longe.',
    'Na Kumiho Form você AGORA recebe cura dos aliados (patch 20261113), mas com 1000 de vida em vez de 1200. Ative com cobertura do time: o suporte consegue te sustentar, mas a forma continua sendo alvo grande e lento.',
    'Spirit Sanctuary teleporta para um aliado, cura 50 na chegada e mantém 20/s enquanto o escudo durar — mas o escudo caiu de 200 para 100 de vida no patch 20261113. É mobilidade e sustento na mesma tecla, não uma parede.',
  ],
  teamUps: {
    summary:
      'Lucky Loan entrega à White Fox um Orbe da Vida da Gata Negra que vira a Nine-Tailed Aura (cura e Velocidade aos aliados, dano e Lentidão aos inimigos) e, com a Gata Negra, libera o Spirit Tail por um período. Psionic Fox remove o custo de Spirit Tail do Fox Form Awakening e garante a duração máxima, e com a Psylocke reduz drasticamente o cooldown. Lucky Loan é a opção de suporte em área; Psionic Fox é a de uptime do próprio recurso.',
    recommended: 'Psionic Fox',
    recommendedReason:
      'O gargalo da White Fox é o Spirit Tail, não a cura bruta: o Spectral Surge e o Fox Form Awakening dependem dele. Psionic Fox ataca exatamente esse gargalo — o Fox Form Awakening deixa de consumir Spirit Tail e já entra com a duração máxima, e com a Psylocke o cooldown despenca. Lucky Loan amplia o suporte em área, mas não resolve a limitação de recurso. Nenhuma taxa de vitória por dupla foi medida nesta sessão.',
    options: [
      {
        name: 'Lucky Loan',
        partner: 'Black Cat',
        partnerRole: 'Duelista',
        input: 'C',
        baseEffect:
          'A White Fox recebe um Orbe da Vida da Gata Negra. Ao usar, converte energia vital em Nine-Tailed Aura, que dispara em todas as direções, perseguindo automaticamente aliados e inimigos próximos: concede Velocidade e Cura aos aliados e fere e deixa lentos os inimigos.',
        enhancedEffect:
          'Ao fazer dupla com a Gata Negra, usar o Orbe ativa um estado em que a energia Spirit Tail deixa de ser consumida por um período, permitindo o uso livre do Spectral Surge e do Fox Form Awakening.',
        bestFor:
          'Suporte em área e pressão simultânea: a Nine-Tailed Aura cura e acelera o time enquanto atrasa os inimigos. O estado sem custo de Spirit Tail é o que a torna sustentável em fight longa.',
        easySetup:
          'O efeito base (o Orbe e a Nine-Tailed Aura) já funciona sozinho. Com a Gata Negra no time, o Orbe também libera o Spirit Tail por um período.',
        iconUrl: publicAsset('teamups/white-fox-lucky-loan-icon.png'),
        partnerPortraitUrl: publicAsset('teamups/white-fox-lucky-loan-partner.png'),
      },
      {
        name: 'Psionic Fox',
        partner: 'Psylocke',
        partnerRole: 'Duelista',
        input: 'E',
        baseEffect:
          'Ativar o Fox Form Awakening deixa de consumir energia Spirit Tail e concede a duração máxima possível imediatamente ao usar.',
        enhancedEffect:
          'Ao fazer dupla com a Psylocke, o cooldown do Fox Form Awakening é drasticamente reduzido.',
        bestFor:
          'Maximizar o uptime da forma Awakened sem queimar o Spirit Tail: você entra na forma com duração cheia e sem custo, sobrando recurso para o Spectral Surge.',
        easySetup:
          'O efeito base já vale sem a Psylocke (duração máxima, sem custo de Spirit Tail). Com ela no time, o cooldown do Fox Form Awakening cai muito.',
        iconUrl: publicAsset('teamups/white-fox-psionic-fox-icon.png'),
        partnerPortraitUrl: publicAsset('teamups/white-fox-psionic-fox-partner.png'),
      },
    ],
    sourceIds: ['official-teamups', 'official-abilities', 'balance-20260710'],
  },
  systems: [
    {
      name: 'Yeowoo Guseul + Spirit Tail',
      input: 'LMB',
      heading: 'O projétil que alimenta o kit inteiro',
      facts: [
        'Yeowoo Guseul lança uma Fox Marble que quica no terreno ou em heróis e depois persegue o herói mais próximo. Fere inimigos, cura aliados e restaura Spirit Tail. A ficha imprime 120 m/s de velocidade (80 m/s em cada quique), alcance máximo de 35 m com 6 m por quique, dano de 40 no acerto direto e 25 no quique, cura de 55 no direto e 40 no quique, e cadência de 0,45 s por rodada.',
        'O balance da Season 10 aumentou a cura no acerto direto de 50 para 55 e no quique de 35 para 40. É o único patch recente que tocou o dano ou a cura do LMB, e a direção foi de buff.',
        'Spirit Tail é o recurso central: gerado pelo LMB, consumido pelo Spectral Surge (1 carga por 120 de uso) e drenado continuamente pela Fox Form Awakening. Ficar sem Spirit Tail é ficar sem metade do kit.',
      ],
      meter: [
        { label: 'Dano', value: '40 direto / 25 quique' },
        { label: 'Cura', value: '55 direto / 40 quique' },
        { label: 'Cadência', value: '0,45s' },
        { label: 'Alcance', value: '35m (6m por quique)' },
      ],
    },
    {
      name: 'Spectral Surge + Fox Form Awakening',
      input: 'RMB / E',
      heading: 'Cura, Charm e a forma que drena recurso',
      facts: [
        'Spectral Surge consome 1 Spirit Tail e envia uma raposa espectral adiante. Cura os aliados que atravessa, fere os inimigos e aplica Charm de 0,4 segundos, forçando-os a andar na direção da White Fox. Desde o patch 20261113 não concede mais invulnerabilidade, e o raio de Charm caiu de 0,6 para 0,4 metros.',
        'Fox Form Awakening entra no estado Awakened, transforma as Spirit Tails em caudas físicas, drena Spirit Tail e cura aliados próximos. Cooldown 15 segundos (o balance 20261211 anuncia 12 s, ainda não vigente). Cura no golpe 25 por acerto (era 40) e campo ao redor 40 por segundo (era 25/s), valores da ficha de 09/12/2026. Duração: 8 segundos base com +2s por cauda, até 12 segundos (patch 20261113; antes 7s base, +1s por cauda, máximo 9s). Nessa forma o Claw Strike causa 40 de dano (era 35) e o Predatory Pounce tem 4s de recarga (era 6s).',
        'Tail Sweep no estado Awakened varre as caudas para frente e lança inimigos para cima. Cooldown 3 segundos, alcance 5 metros, 50 de dano. É a única ferramenta de CC do estado Awakened.',
      ],
      meter: [
        { label: 'Charm (raio)', value: '0,4m' },
        { label: 'Duração da forma', value: '8-12s' },
        { label: 'Charm', value: '0,4s' },
        { label: 'Cura no golpe', value: '25' },
        { label: 'Campo', value: '40/s' },
      ],
    },
  ],
  roleGuides: {
    strategist: {
      key: 'strategist',
      label: 'Strategist',
      nickname: 'a Curandeira de Dive',
      health: '275',
      difficulty: 'Média',
      job: 'Curandeira de dive próximo que mistura Charm, cura em área e mobilidade por teleporte, com o recurso Spirit Tail governando tudo.',
      verdict:
        'White Fox é o Strategist de 275 de vida, o mais baixo da categoria, e o kit inteiro depende de Spirit Tail. Ela não fica atrás da linha: o Spectral Surge e o Spirit Sanctuary empurram ela para dentro do time, e a Fox Form Awakening transforma as caudas em arma de CC e cura. A curva de aprendizado é média: o kit é simples de entender, mas o recurso Spirit Tail exige disciplina — gastar sem recarregar é a forma mais rápida de perder o jogo.',
      playstyle: [
        'Recarregue Spirit Tail com o LMB antes de gastar. O Yeowoo Guseul dispara a cada 0,45 s e gera recurso a cada acerto, então cycles de LMB seguidos de Spectral Surge são o ritmo natural do herói.',
        'Use Spectral Surge preventivamente: desde o patch 20261113 ele não concede mais invulnerabilidade, então não cancela ultimate inimiga. O valor agora é cura antecipada mais o Charm de 0,4s (raio de 0,4m), que empurra o dive para dentro do seu time.',
        'Ative Fox Form Awakening quando o time estiver junto e com cobertura. A forma drena Spirit Tail e sem aliados para curar você fica sem recurso e sem propósito.',
        'Na Kumiho Form você recebe cura dos aliados desde o patch 20261113, mas a vida caiu de 1200 para 1000. Use o Ninefold Slam para curar atacando e deixe o suporte te sustentar enquanto a forma durar.',
      ],
      priorityKicker: 'Onde o time trava',
      priorityTitle: 'Spirit Tail é o recurso, não o dano',
      priorityDescription:
        'O ciclo de Spirit Tail é a decisão mais importante da partida. O LMB gera, o Spectral Surge gasta 1 carga por 120 de uso, e a Fox Form Awakening drena continuamente. Se você gasta sem recarregar, fica sem Charm, sem cura e sem forma Awakened. Se você recarrega sem gasta, fica sem impacto. O equilíbrio é o jogo.',
      upgradePlan: [
        {
          rank: 3,
          ability: 'Yeowoo Guseul',
          label: 'Recarga do LMB',
          baseEffect: 'Cadência de 0,45 s por rodada, 35 m de alcance e 6 m por quique.',
          upgradeEffect: 'Reduz o cooldown do Yeowoo Guseul.',
          why: 'É a habilidade que gera Spirit Tail, então reduzir o cooldown é aumentar a frequência de recarga do recurso.',
          swapWhen: 'Troque quando o time precisar de mais cura contínua e menos controle de Charm.',
          sourceIds: ['official-abilities', 'balance-20260710'],
        },
        {
          rank: 3,
          spellNumber: 2,
          ability: 'Spectral Surge',
          label: 'Cura, Charm e controle',
          baseEffect: 'Cura os aliados atravessados e aplica Charm de 0,4 segundos em raio de 0,4m nos inimigos atingidos. Não concede mais invulnerabilidade (removida no patch 20261113).',
          upgradeEffect: 'Aumenta a cura ou a duração do Charm.',
          why: 'É a única ferramenta de controle de multidão do kit e a cura que não depende do escudo do Spirit Sanctuary. Sem a invulnerabilidade o timing pesa mais: entrar antes do burst, não durante.',
          swapWhen: 'Troque quando o time já tem CC suficiente e o gargalo for dano.',
          sourceIds: ['official-abilities', 'balance-20260612'],
        },
        {
          rank: 3,
          spellNumber: 2,
          ability: 'Spirit Sanctuary',
          label: 'Cura contínua do escudo',
          baseEffect: 'Escudo com 100 de vida (era 200 antes do patch 20261113) que cura 50 instantaneamente e 20 por segundo enquanto ativo.',
          upgradeEffect: 'Aumenta a cura instantânea ou a cura contínua.',
          why: 'O escudo é a única fonte de cura contínua que não gasta Spirit Tail, então melhorar a cura aumenta o sustain sem tocar no recurso.',
          swapWhen: 'Troque quando o time precisar de mobilidade e não de sustain.',
          sourceIds: ['official-abilities', 'balance-20260710'],
        },
        {
          rank: 3,
          spellNumber: 2,
          ability: 'Kumiho Unleashed',
          label: 'Vida total da ultimate',
          baseEffect: '1000 de vida ao ativar (era 1200), 4300 de energia e cura contínua de 85/s num raio de 10 m; desde o patch 20261113 a forma também recebe cura dos aliados.',
          upgradeEffect: 'Aumenta a vida total da Kumiho Form.',
          why: 'A ultimate é a única forma de cura contínua em área que não depende de Spirit Tail; desde o patch 20261113 ela recebe cura dos aliados, o que compensa a queda de 1200 para 1000 de vida.',
          swapWhen: 'Troque quando o time precisar de dano e não de cura em área.',
          sourceIds: ['official-abilities', 'balance-20260710'],
        },
      ],
      adaptations: [
        'Se o time tem dois Strategists, a White Fox perde valor porque o Spirit Sanctuary e a Fox Form Awakening competem pelas mesmas curas. Nesse caso, priorize o Spectral Surge e o Lucky Loan para pressão.',
        'Se o inimigo tem muito burst, jogue atrás de cobertura e use o Spirit Sanctuary como escudo de 100: sem a invulnerabilidade do Spectral Surge, a White Fox morre em dois tiros e não tem botão de imunidade.',
        'Se o mapa é aberto e sem cobertura, o Spirit Sanctuary perde valor porque não há aliado para teleporte. Fique perto do Vanguard e use o LMB para curar à distância.',
        'Se você está contra uma ult que mata em área, a Kumiho Unleashed continua arriscada: com 1000 de vida e sem imunidade, ative com Blessed by the Nine em um aliado para garantir Unstoppable e com o suporte pronto para te curar.',
      ],
      ultimates: [
        {
          stance: 'Kumiho Unleashed',
          name: 'Kumiho Unleashed',
          bestUse:
            'Quando o time está junto e com cobertura, não quando você está fugindo. Na Kumiho Form você recebe cura dos aliados (patch 20261113), mas com 1000 de vida e sem mobilidade; ativar sozinho continua sendo má ideia.',
          execution:
            'Ative quando o time estiver agrupado e o inimigo estiver avançando: a cura é 85 por segundo num raio de 10 m, então quem está fora do raio não recebe nada. Use o Ninefold Slam para curar atacando — o golpe no chão fere inimigos e cura a você e a aliados próximos. Escolha um aliado com Blessed by the Nine para conceder cura contínua, Unstoppable e Lifesteal por 2 segundos de cooldown durante a ult.',
          upgradeValue:
            'A vida da forma subiu de 900 para 1200 em julho e voltou para 1000 no patch 20261113, agora com cura dos aliados permitida: o que sustenta a ultimate é vida alta somada ao suporte te curando. A cura contínua em área é a única fonte de sustain que não depende de Spirit Tail. A ficha oficial imprime 4300 de energia e 85 de cura por segundo num raio de 10 m, e o Blessed by the Nine aplicado no cast dura 3 s.',
        },
      ],
      dashGuide: {
        ability: 'Spirit Sanctuary',
        shortRule: 'Teleporta para um aliado a até 30 metros, cura 50 instantaneamente e gera um escudo que cura 20 por segundo.',
        mechanics: [
          'O teleporte é instantâneo e escolhe o aliado mais próximo do crosshair. A distância máxima é 30 metros.',
          'O escudo tem 100 de vida (era 200) e dura no máximo 5 segundos. Enquanto ativo, cura 20 por segundo a aliados no raio de 5 metros, incluindo a White Fox.',
          'O cooldown é de 15 segundos (era 12, balance 10 de julho de 2026). A cura instantânea é 50 (era 70).',
        ],
        drills: [
          'Pratique teleportar para o aliado mais ferido, não o mais próximo. O crosshair no aliado certo decide quem vive.',
          'Use o Spirit Sanctuary para fugir de um dive, não para iniciar. O escudo cura 20 por segundo, então o tempo sob escudo é cura gratuita.',
        ],
      },
      patterns: [
        {
          title: 'Ciclo de Spirit Tail',
          steps: [
            'Comece o LMB para gerar Spirit Tail antes de qualquer outra ação.',
            'Use Spectral Surge para Charm e cura antecipada, não como reação tardia.',
            'Recarregue com o LMB enquanto o Spectral Surge está em cooldown.',
            'Ative Fox Form Awakening quando o time estiver junto e com cobertura.',
          ],
        },
        {
          title: 'Salvamento com Spectral Surge',
          steps: [
            'Identifique a ultimate inimiga que vai matar um aliado.',
            'Ative Spectral Surge antes do impacto, atravessando o aliado.',
            'Sem invulnerabilidade desde o patch 20261113, o salvamento depende de cura antecipada e do escudo do Spirit Sanctuary.',
            'Recarregue com o LMB para o próximo salvamento.',
          ],
        },
        {
          title: 'Kumiho Form com cobertura',
          steps: [
            'Ative Kumiho Unleashed quando o time estiver agrupado.',
            'Use Blessed by the Nine em um aliado para Unstoppable e Lifesteal.',
            'Use Ninefold Slam para curar atacando; a cura externa agora entra na forma, mas não substitui o slam.',
            'Saia da forma quando o Spirit Tail acabar ou o time se dispersar.',
          ],
        },
      ],
      mistakes: [
        'Guardar o Spectral Surge esperando a invulnerabilidade que ele não dá mais. Desde o patch 20261113 o botão é cura + Charm: entrar antes do burst é o uso correto.',
        'Ativar Fox Form Awakening sozinho no meio do mapa. A forma drena Spirit Tail e sem aliados para cura você fica sem recurso e sem propósito.',
        'Ativar Kumiho Unleashed fugindo. A forma recebe cura desde o patch 20261113, mas com 1000 de vida e sem mobilidade ativar sem cobertura ainda é morrer.',
        'Contar só com a cura externa na Kumiho Form. Ela agora existe, mas o Ninefold Slam cura atacando e é o que mantém a forma viva.',
        'Ignorar o recurso Spirit Tail e gastar tudo no início da fight. O LMB tem cooldown de 6 segundos, então o ciclo de recarga é mais importante que o burst inicial.',
      ],
      evidence: [
        'Snapshot histórico da página oficial de habilidades (20 de março de 2026), superado em parte pelo patch 20261113: Yeowoo Guseul com 65 de dano, 65 de cura, cooldown de 6 segundos, alcance de 35 metros. Spectral Surge com raio de 0,6 metros, Charm de 0,4 segundos, invulnerabilidade de 0,4 segundos. Fox Form Awakening com cooldown de 15 segundos, duração de 9, 8 ou 7 segundos por número de caudas. Spirit Sanctuary com cooldown de 15 segundos, cura instantânea de 50, escudo de 200 de vida, cura contínua de 20 por segundo. Kumiho Unleashed com 1200 de vida.',
        'Balance post de 10 de julho de 2026: Spirit Sanctuary cooldown subiu de 12 para 15 segundos, cura instantânea caiu de 70 para 50, vida total da Kumiho Unleashed subiu de 900 para 1200.',
        'Balance post de 12 de junho de 2026: raio do Spectral Surge reduzido de 0,8 para 0,6 metros.',
        'Balance post da Temporada 11 (Version 20261113, 10/11/2026): Spectral Surge perde a invulnerabilidade e tem o raio de Charm reduzido de 0,6 para 0,4m; Spirit Sanctuary cai de 200 para 100 de escudo; Fox Form Awakening dura 8s base com +2s por cauda (máx. 12s), Claw Strike 35 para 40 de dano e Predatory Pounce de 6s para 4s; Kumiho Unleashed passa a receber cura e cai de 1200 para 1000 de vida.',
        'Balance da Season 10: cura do Yeowoo Guseul no acerto direto subiu de 50 para 55, no quique de 35 para 40. Campo da Fox Form Awakening ao redor subiu de 35 para 40 por segundo.',
      ],
    },
  },
  sources: [
    {
      id: 'official-white-fox-sheet',
      kind: 'official',
      title: 'White Fox — ficha oficial da temporada (window.__HERO_DATA__)',
      url: 'https://www.marvelrivals.com/heroes/0jhzg2kej6tzh/index.html',
      published: '2026-12-09',
      confidence: 'alta',
      takeaways: [
        'Ficha relida em 09/12/2026: 275 de vida, Yeowoo Guseul com 120 m/s (80 m/s no quique), 35 m de alcance, 6 m por quique, 40 de dano e 55 de cura no acerto direto (25/40 no quique) e cadência de 0,45 s por rodada; Spectral Surge 65/65 com Charm de 0,4 s em raio de 0,4 m e sem invulnerabilidade; Fox Form Awakening com cura de 25 por golpe e campo de 40/s (antes 40 e 25/s).',
        'Kumiho Unleashed: 4300 de energia, 1000 de vida na forma, cura contínua de 85/s num raio de 10 m e Blessed by the Nine por 3 s após o cast.',
        'Spirit Sanctuary mantém o escudo de 100 de vida, cura instantânea de 50, 5 s de duração do summon e 15 s de recarga.',
      ],
    },
    {
      id: 'balance-20261211',
      kind: 'official',
      title: 'Marvel Rivals Version 20261211 Balance Post — NetEase',
      url: 'https://www.marvelrivals.com/balancepost/20261208/41667_1322307.html',
      published: '2026-12-08',
      confidence: 'alta',
      takeaways: [
        'Anunciado para a versão 20261211, ainda não vigente em 09/12/2026: Yeowoo Guseul com alcance máximo de 35 m para 40 m e velocidade do quique de 80 m/s para 100 m/s, Fox Form Awakening de 15 s para 12 s de cooldown e Claw Strike de 4 m para 5 m de alcance.',
        'O post não altera cura nem dano da White Fox; a queda da cura por golpe para 25 e o campo de 40/s vêm da ficha oficial de 09/12/2026, não deste balance.',
        'A ficha de 09/12/2026 ainda imprime 35 m, 80 m/s, 15 s e 4 m nos quatro campos citados: publicar os valores do post antes da entrada em vigor deixaria o guia à frente do jogo.',
      ],
    },
    {
      id: 'official-teamups',
      kind: 'official',
      title: 'Marvel Rivals — Página Oficial de Team-Up',
      url: 'https://www.marvelrivals.com/heroes/teamup.html',
      published: '2026-09',
      confidence: 'alta',
      takeaways: [
        'Fonte canônica dos dois Team-Ups da temporada e dos textos de efeito base e aprimorado.',
        'Os textos do painel de Team-Up são tradução fiel deste bundle.',
      ],
    },
    {
      id: 'official-abilities',
      kind: 'official',
      title: 'Marvel Rivals — White Fox Habilidades Oficiais (snapshot histórico de março/2026)',
      url: 'https://www.marvelrivals.com/20260320/41360_1292187.html',
      published: '2026-03-20',
      confidence: 'alta',
      takeaways: [
        'Yeowoo Guseul: 65 de dano, 65 de cura, cooldown 6s, alcance 35m, velocidade 60 m/s, raio 3m, auto-cura 50.',
        'Spectral Surge: consome 1 Spirit Tail, raio 0,6m (era 0,8), Charm 0,4s, invulnerabilidade 0,4s — snapshot de março/2026; o patch 20261113 removeu a invulnerabilidade e levou o raio para 0,4m.',
        'Fox Form Awakening: cooldown 15s, cura no golpe 40, campo 25/s (S10: 40/s), duração 9s/8s/7s por caudas — snapshot; desde o patch 20261113 são 8s base com +2s por cauda, até 12s.',
        'Spirit Sanctuary: cooldown 15s (era 12), cura instantânea 50 (era 70), escudo 200 vida, cura contínua 20/s, alcance 30m, raio 5m.',
        'Kumiho Unleashed: 1200 vida (era 900), cura contínua em área, não recebe cura externa — snapshot; o patch 20261113 baixou para 1000 de vida e passou a permitir cura dos aliados.',
        'Blessed by the Nine: cura contínua, Unstoppable, Lifesteal, cooldown 2s durante a ult.',
      ],
    },
    {
      id: 'balance-20260710',
      kind: 'official',
      title: 'Marvel Rivals Version 20260710 Balance Post',
      url: 'https://www.marvelrivals.com/balancepost/20260706/41667_1306647.html',
      published: '2026-07-06',
      confidence: 'alta',
      takeaways: [
        'Spirit Sanctuary: cooldown subiu de 12 para 15 segundos.',
        'Spirit Sanctuary: cura instantânea caiu de 70 para 50.',
        'Kumiho Unleashed: vida total subiu de 900 para 1200.',
        'Novo efeito no Spirit Sanctuary: escudo ativo dá 20/s de cura contínua a aliados no raio.',
      ],
    },
    {
      id: 'balance-20260612',
      kind: 'official',
      title: 'Marvel Rivals Version 20260612 Balance Post',
      url: 'https://www.marvelrivals.com/20260610/41525_1303507.html',
      published: '2026-06-10',
      confidence: 'alta',
      takeaways: [
        'Spectral Surge: raio de Charm e invulnerabilidade reduzido de 0,8 para 0,6 metros.',
      ],
    },
    {
      id: 's10-patch-notes',
      kind: 'guide',
      title: 'Marvel Rivals Season 10 Patch Notes — Insider Gaming',
      url: 'https://insider-gaming.com/marvel-rivals-season-10-patch-notes-buffs-nerfs',
      published: '2026-09-11',
      confidence: 'media',
      takeaways: [
        'Yeowoo Guseul: cura no acerto direto subiu de 50 para 55, no quique de 35 para 40.',
        'Fox Form Awakening: campo ao redor subiu de 35 para 40 por segundo.',
      ],
    },
    {
      id: 'marvelrivals-gg',
      kind: 'guide',
      title: 'White Fox Guide — marvelrivals.gg',
      url: 'https://marvelrivals.gg/white-fox',
      published: '2026-08-15',
      confidence: 'media',
      takeaways: [
        'Guia tático que confirma o ciclo de Spirit Tail como o núcleo do kit.',
        'Recomenda Spectral Surge para invulnerabilidade contra ultimate inimiga — recomendação de agosto/2026, anterior ao patch 20261113 que removeu a invulnerabilidade.',
        'Confirma que Charm puxa o inimigo para o time, não para longe.',
      ],
    },
    {
      id: 'boosting-ground',
      kind: 'guide',
      title: 'White Fox Abilities & Team Comps — Boosting Ground',
      url: 'https://boosting-ground.com/marvel-rivals/guides/hero-guides/white-fox-abilities-team-comps',
      published: '2026-07-20',
      confidence: 'media',
      takeaways: [
        'Guia de composições que recomenda Psionic Fox para sustentabilidade.',
        'Confirma que Kumiho Form sem cobertura é arriscada (leitura de julho/2026, antes de o patch 20261113 permitir cura externa na forma).',
      ],
    },
    {
      id: 'balance-20261113',
      kind: 'official',
      title: 'Marvel Rivals Version 20261113 Balance Post (Temporada 11)',
      url: 'https://www.marvelrivals.com/balancepost/20261110/41667_1319209.html',
      author: 'Marvel Rivals / NetEase',
      published: '2026-11-10',
      confidence: 'alta',
      takeaways: [
        'Spirit Sanctuary: escudo cai de 200 para 100 de vida.',
        'Spectral Surge: perde a invulnerabilidade concedida aos aliados e o raio de Charm cai de 0,6 para 0,4 metros.',
        'Fox Form Awakening: duração base de 7s para 8s, bônus por Spirit Tail de 1s para 2s e máximo de 9s para 12s; Claw Strike de 35 para 40 de dano e Predatory Pounce de 6s para 4s.',
        'Kumiho Unleashed: a White Fox passa a poder receber cura dos aliados e a vida no estado cai de 1200 para 1000.',
        'Publicado em 10/11/2026 e entra no ar com a Temporada 11 em 13/11/2026.',
      ],
    },
  ],
  sourceCoverage: [
    {
      kind: 'official',
      label: 'Oficiais (habilidades, balance posts e Team-Up)',
      count: 7,
      status: 'Ficha vigente relida em 09/12/2026 (Fox Form Awakening com 25 de cura por golpe e campo de 40/s), página legada de habilidades mantida como snapshot, página de Team-Up e balance posts 20260612, 20260710, 20261113 e 20261211 lidos; o patch 20261113 (Temporada 11) define invulnerabilidade, escudo, duração da forma e vida da Kumiho, e o 20261211 anuncia cooldown e alcances ainda não refletidos na ficha.',
    },
    {
      kind: 'database',
      label: 'Bases de dados',
      count: 0,
      status: 'Nenhuma base de dados primária lida nesta sessão.',
    },
    {
      kind: 'guide',
      label: 'Guias escritos',
      count: 3,
      status: 'marvelrivals.gg e Boosting Ground para tática e composições, e Insider Gaming para o balance da Season 10. Nenhum número vem de guia escrito.',
    },
    {
      kind: 'forum',
      label: 'Fórum e comunidade',
      count: 0,
      status: 'Nenhum fórum lido nesta sessão.',
    },
    {
      kind: 'video-transcript',
      label: 'Vídeo',
      count: 0,
      status: 'Nenhum vídeo usado nesta sessão.',
    },
  ],
}