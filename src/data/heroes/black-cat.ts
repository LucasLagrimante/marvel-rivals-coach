import type { HeroGuide } from '../../types'

const publicAsset = (path: string) => `${import.meta.env.BASE_URL}${path}`

export const blackCat: HeroGuide = {
  id: 'black-cat',
  name: 'Gata Negra',
  aliases: ['Black Cat', 'Felicia Hardy', 'Felicia Sara Hardy', 'The Master Thief', 'Gata', 'Ladra Mestra'],
  game: 'Marvel Rivals',
  portraitUrl: publicAsset('heroes/banners/black_cat.png'),
  bannerUrl: publicAsset('heroes/banners/black_cat.png'),
  selectionPortraitUrl: publicAsset('heroes/select/black_cat.png'),
  selectionHoverUrl: publicAsset('heroes/select/black_cat_champion.gif'),
  selectionHoverFit: { scale: 1.35, x: 1.8, y: -8.3 },
  theme: {
    primary: '#d8d1c3',
    primaryRgb: '216, 209, 195',
    secondary: '#c99a44',
    secondaryRgb: '201, 154, 68',
    surface: '#11131a',
    surfaceRgb: '17, 19, 26',
  },
  roles: ['duelist'],
  lastVerified: '2026-12-02',
  confidenceSummary:
    'Revisão em 22/11/2026: o balance 20261113 subiu a Fortune máxima do Feline Fury de 50 para 75 por conjuração e, no Team-Up com o Pantera Negra, a vida bônus de 25 para 50 e a Fortune por inimigo de 50 para 100 (teto 200). A ficha oficial confirma Cat’s Cradle com uma carga, 40 de dano e 8s, Turn of Fortune com 30 de dano, +50 de HP bônus e 5s de recarga, e Binding Ties com +45 de dano na marca e 0,5s de imobilização com o Homem-Aranha. Calling Card tem alcance de 40m e eliminações acrescentam 3s (até 10s); Cat’s Cradle causa 40 e volta em 8s; Fortune máxima é 1200. Os custos de relíquias e ganhos de Fortune seguem os balances de junho e julho; Phantom Pursuit e Team-Ups seguem o patch de setembro. A ficha oficial foi relida em 02/12/2026: Calling Card custa 3100 de energia, marca alvos a até 8 m e avança até 40 m, enquanto o Feline Fury é melee de 35 de dano em 3,5 m; Thieving Grace é o double jump e Stealthy Catwalk escala paredes. A Version 20261022 corrigiu um bug de Portal Paws. Dados anteriores são identificados como snapshots.',
  coreRead: [
    'Phantom Pursuit concede 50% de redução de dano e Unstoppable durante o avanço (a invulnerabilidade total foi removida na Temporada 10) e consome 250 de Fortune. Isso muda o uso: não é mais um botão para negar qualquer ultimate — é reposicionamento mais resistente, mas ainda exposto a dano, que exige timing.',
    'Claw Whip acerta dois ou mais inimigos e custa só 50 de Fortune no total (cobra 150, devolve até 100). Isso transforma ele de "gasto" em "fonte de HP bônus barata" em lutas agrupadas — use antes de entrar, não só para fechar.',
    'Calling Card marca todos os inimigos; para o Pounce, ainda é preciso ter linha de visão e estar a até 40m. Eliminações acrescentam 3s ao tempo restante, até o limite de 10s, em vez de renovar a janela inteira. Comece no alvo mais fácil de finalizar para manter a sequência.',
    'Gilded Deal não é menu decorativo: Chernobog\'s Crystal precisa ser comprado antes do controle, Helm of Hades antes do flanco e Ring of Zona antes da parede. Se você espera a ameaça aparecer para abrir loja, já está atrasado.',
  ],
  teamUps: {
    summary:
      'Binding Ties é o padrão de pick (arpão, Fortune e marca); Feline Alliance é o plano defensivo quando você está tomando foco ou quando há Pantera Negra no time. Troque na sala de spawn conforme a composição inimiga.',
    recommended: 'Binding Ties',
    recommendedReason:
      'Nos dados Batru de Season 10.5 (24/10), Binding Ties aparece com 48,80% em 2.742 partidas, contra 47,60% em 897 de Feline Alliance. É uma associação observacional, com amostras desiguais, não prova causal; o padrão ainda se sustenta no potencial de pick do arpão, enquanto Feline responde melhor a foco e dive.',
    options: [
      {
        name: 'Binding Ties',
        partner: 'Homem-Aranha',
        partnerRole: 'Duelista',
        input: 'E',
        baseEffect:
          'Turn of Fortune vira Spider-Web Grapple, com 2 cargas: acertar o arpão rouba Fortune do alvo e aplica um Spider-Tracer. Acertar um alvo marcado com qualquer outra habilidade detona a marca e causa dano bônus de 45.',
        enhancedEffect:
          'Com o Homem-Aranha no time, acertar o arpão em um alvo que já carrega um Spider-Tracer o imobiliza por 0,5s no lugar.',
        bestFor:
          'Padrão de flanco e pick: inicia a luta à distância, rouba Fortune e multiplica o dano da cadeia seguinte. Com o Aranha no time, vira garantia de kill para o time.',
        easySetup:
          'Homem-Aranha aliado (ou qualquer herói que marque alvos). Sem ele, o arpão já rouba Fortune e detona a própria marca.',
        iconUrl: publicAsset('teamups/black-cat-binding-ties-icon.png'),
        partnerPortraitUrl: publicAsset('teamups/black-cat-binding-ties-partner.png'),
      },
      {
        name: 'Feline Alliance',
        partner: 'Pantera Negra',
        partnerRole: 'Duelista',
        input: 'C',
        baseEffect:
          'Dano recebido acumula Vibranium Energy; ao encher o limiar de 50 de dano recebido, libera uma explosão de 45 de dano em 8m que causa knockback, além de +50 de vida bônus e Speed Boost de 3 m/s por 3s. O balance 20261113 subiu a vida bônus para 50 e a Fortune por inimigo atingido para 100, com teto de 200; a recarga é de 12s.',
        enhancedEffect:
          'Com o Pantera Negra no time, a explosão deixa de exigir o limiar de energia e pode ser disparada a qualquer momento.',
        bestFor:
          'Anti-dive e sobrevivência: quando você está sendo focada e precisa de escape, peel e vida bônus. A nova geração de Fortune ajuda a financiar a saída.',
        easySetup:
          'Pantera Negra como segundo Duelista. Sem ele a explosão só sai no limiar — mas tomar foco já é o gatilho natural dela.',
        iconUrl: publicAsset('teamups/black-cat-feline-alliance-icon.png'),
        partnerPortraitUrl: publicAsset('teamups/black-cat-feline-alliance-partner.png'),
      },
    ],
    sourceIds: ['official-teamups', 'gamelevate-teamups', 'batru-black-cat', 'patch-s10-black-cat', 'balance-20261113-black-cat'],
  },
  systems: [
    {
      name: 'Fortune e mobilidade',
      input: 'Recurso',
      heading: 'Economia antes do dive',
      facts: [
        'A Gata Negra acumula até 1200 de Fortune. Feline Fury ([key:LMB]) é um melee de 35 de dano em 3,5 m que gera até +75 por conjuração (o teto subiu de 50 no balance 20261113); Turn of Fortune ([key:E]) rende +300, Phantom Pursuit +125 e o Claw Strike de Calling Card +200.',
        'Claw Whip custa 150, mas devolve +50 por alvo até +100. Em dois alvos, o custo efetivo cai para 50 Fortune e ainda concede até 50 de HP bônus — use esse comportamento para entrar mais saudável em luta agrupada.',
        'Phantom Pursuit custa 250 e devolve 125 se acertar. O erro é tratá-lo como botão gratuito: a redução de dano e o Unstoppable ajudam a atravessar uma janela de controle, mas não anulam o dano recebido.',
        'Thieving Grace ([key:Space]) é o double jump e Stealthy Catwalk (segurar o salto) escala paredes: são as rotas de reposicionamento entre cooldowns, sem gastar Fortune.',
        'Morrer remove 50% da Fortune, com dedução mínima de 200. Entrar sem plano de saída não perde só vida, perde a economia que pagaria a próxima relíquia ou o próximo Phantom Pursuit.',
      ],
      meter: [
        { label: 'Feline Fury', value: '+75 por conjuração' },
        { label: 'Turn of Fortune', value: '+300 e +50 HP' },
        { label: 'Claw Whip', value: '150 custo / até +100 volta' },
        { label: 'Phantom Pursuit', value: '250 custo / +125 volta' },
      ],
    },
    {
      name: 'Gilded Deal e Calling Card',
      input: 'F / Q',
      facts: [
        'Gilded Deal ([key:F]) abre a loja com seis relíquias — Tablet of Destinies (100), Faltine Flame Orb (300), Helm of Hades (200), Chernobog\'s Crystal (300), Ring of Zona (300) e Mento-Fish (300). Tablet paga 0, 50, 200 ou 500 de Fortune; desde julho a chance de pagamento alto aumentou, mas o resultado continua aleatório.',
        'Calling Card ([key:Q]) custa 3100 de energia, dura 10s e marca todos os inimigos: o Pounce exige linha de visão e alvo até 8 m da marcação, com 40 m de avanço e 50% de redução de dano na entrada. Claw Strike causa 30 no primeiro corte e 70 no segundo; cada eliminação acrescenta 3s ao tempo restante, até 10s.',
        'Chernobog\'s Crystal deve ser comprado ANTES do controle esperado, não depois — a relíquia remove efeitos negativos ao usar, mas não salva uma entrada feita sem preparação.',
        'O Claw Strike de Calling Card gera +200 de Fortune. Planeje a ultimate sem contar com o ganho antigo de 300 ao acertar: preserve recurso para a relíquia ou para Fortune’s Favor na saída.',
        'Faltine Flame Orb revela inimigos próximos, mas desde o patch de junho não revela através de objetos. Use para checar ângulos expostos; não conte com ela para localizar alguém atrás de uma parede.',
        'Helm of Hades mantém 60% de velocidade, com duração e decaimento do bônus de 2s para 3s. A trilha é visível e a forma plena é revelada periodicamente: use para mudar de ângulo entre janelas de visão, não como travessia invisível. Ring of Zona cria portal atravessando parede para o time; a Version 20261022 corrigiu a falha que impedia usar portais em paredes logo após Fortune’s Favor - Phantom Pursuit.',
        'Mento-Fish cria campo de hipnose que aplica slow, grounded e desativa habilidades de movimento. Compre contra alvos que só sobrevivem por escape vertical ou dash, não contra brawl parado.',
      ],
    },
  ],
  roleGuides: {
    duelist: {
      key: 'duelist',
      label: 'Duelist',
      nickname: 'Ladra de Fortuna',
      health: '150 HP + 125 de escudo regenerativo',
      difficulty: 'Alta: dive de economia, item e alvo certo',
      job: 'Roubar Fortune, preparar relíquia e executar backline sem ficar presa no meio do time inimigo.',
      verdict:
        'Escolha Gata Negra quando você quer flanquear com autonomia e punir alvos isolados. Ela é forte demais com recurso, mas vira presa fácil se entra sem Fortune ou sem saída.',
      playstyle: [
        'Comece a luta roubando Fortune de fora com Turn of Fortune. Esse gancho é o sinal verde: se errou, você espera; se acertou, compra item ou prepara Fortune’s Favor.',
        'Cat’s Cradle agora tem um uso e 8s de recarga. Não a gaste apenas para chegar: escolha uma rota que termine em cobertura e mantenha Phantom Pursuit ou Helm of Hades disponível para a saída.',
        'Fortune’s Favor é sua conversão: Claw Whip para dano em cone e vida bônus quando há vários alvos; Phantom Pursuit para finalizar alvo móvel com 50% de redução de dano e Unstoppable e volta ao ponto inicial.',
        'No console, a maior dificuldade relatada é abrir loja e escolher relíquia no ritmo da luta. Reduza a decisão antes do engage: entre já sabendo se a próxima compra é Helm, Chernobog, Ring ou Mento-Fish.',
      ],
      priorityKicker: 'Prioridade',
      priorityTitle: 'Ordem de Domínio',
      priorityDescription:
        'O que aprender e priorizar na partida: gerar Fortune, comprar a relíquia certa, executar e sair.',
      upgradePlan: [
        {
          rank: 1,
          input: 'E',
          ability: 'Turn of Fortune',
          label: 'gancho de economia',
          why:
            'Gera +300 de Fortune e +50 de HP bônus em um clique; o gancho causa 30 de dano, alcança 30m a 120 m/s e recarrega em 5s. É o botão que decide se você tem condição de entrar: sem ele, você depende de acertos comuns de +50 para pagar a primeira relíquia.',
          swapWhen:
            'Use no cooldown sempre que possível — 5s de cooldown significa que você pode abrir toda luta com ele. Em alvos difíceis, ganche o tanque para economizar; não arrisque errar em alvo pequeno e perder a janela de entrada.',
          sourceIds: ['wiki-black-cat', 'beebom-black-cat', 'roonby-black-cat'],
        },
        {
          rank: 2,
          input: 'F',
          ability: 'Gilded Deal',
          label: 'loja de relíquias',
          why:
            'A relíquia certa transforma um dive suicida em pick limpo. Compre Chernobog\'s Crystal ANTES de entrar contra controle, não depois de ficar travada. Compre Faltine Flame Orb antes da entrada se precisar checar um ângulo exposto; a revelação não atravessa objetos e não substitui linha de visão.',
          swapWhen:
            'Contra time com muito peel e stuns: Chernobog\'s Crystal. Para flanqueio furtivo: Helm of Hades. Para atravessar parede com o time: Ring of Zona. Para travar mobilidade de heróis que escapam: Mento-Fish. Tablet of Destinies custa 100 e tem chance maior de pagamentos altos desde julho, mas ainda pode pagar 0; escolha apenas se a aleatoriedade não comprometer a próxima ação.',
          sourceIds: [
            'wiki-black-cat',
            'mobalytics-black-cat',
            'dotesports-black-cat',
            'boosting-ground-black-cat',
            'reddit-black-cat-first-impressions',
          ],
        },
        {
          rank: 3,
          input: 'RMB',
          ability: 'Claw Whip',
          label: 'cone de dano e vida bônus',
          why:
            'Acertar dois ou mais inimigos reduz o custo efetivo para 50 de Fortune e gera 25 HP bônus por acerto (até 50). Use antes de entrar em luta agrupada — você sai com mais vida e quase não queima economia.',
          swapWhen:
            'Se há dois alvos ou mais na frente, sempre Claw Whip primeiro. Se o alvo está sozinho e fugindo, pule para Phantom Pursuit.',
          sourceIds: ['wiki-black-cat', 'marvelrivalsgg-black-cat', 'mobalytics-black-cat'],
        },
        {
          rank: 4,
          input: 'RMB/E',
          ability: 'Phantom Pursuit',
          label: 'execução com redução de dano',
          why:
            'Durante o avanço, recebe 50% de redução de dano e Unstoppable — não fica invulnerável nem inalvejável. Custa 250 de Fortune e devolve 125 ao acertar. Retorna ao ponto de partida; veja esse ponto antes de ativar e use a habilidade para concluir o alvo ou atravessar uma janela de controle, não para ignorar dano sem risco.',
          swapWhen:
            'Guarde para um alvo prestes a escapar ou para atravessar controle/burst previsto. O custo líquido de 125 após um acerto ainda é caro para poke; não conte com invulnerabilidade para sobreviver a dano inevitável.',
          sourceIds: ['wiki-black-cat', 'marvelrivalsgg-black-cat', 'beebom-black-cat', 'boosting-ground-black-cat'],
        },
        {
          rank: 5,
          input: 'Shift',
          ability: 'Cat\'s Cradle',
          label: 'dash de entrada e saída',
          why:
            'Uma carga de 15m, 40 de dano no caminho e 8s de recarga. O erro clássico é gastar a carga para entrar e descobrir que ela só volta depois que a luta já acabou.',
          swapWhen:
            'Regra: a carga é a saída, não a entrada. Guarde Cat’s Cradle para o reposicionamento final, depois de Phantom Pursuit voltar; com 8s de recarga e carga única, gastá-la na entrada é ficar presa no meio do time inimigo.',
          sourceIds: ['wiki-black-cat', 'mobalytics-black-cat', 'roonby-black-cat'],
        },
        {
          rank: 6,
          input: 'Q',
          ability: 'Calling Card',
          label: 'ultimate de caça com janela estendida por eliminações',
          why:
            'Alcance de Pounce de 40m e janela máxima de 10s; cada eliminação acrescenta 3s ao tempo restante. Claw Strike causa 30 + 70 de dano fixo e gera 200 Fortune, sem escalar por vida máxima. Comece no alvo finalizável e use o tempo extra para escolher a próxima rota.',
          swapWhen:
            'Não ative sem um alvo frágil finalizável. Confirme linha de visão e distância antes do Pounce; depois da eliminação, use os 3s adicionados para reavaliar a próxima rota, sem contar com renovação completa da ultimate.',
          sourceIds: ['wiki-black-cat', 'marvelrivalsgg-black-cat', 'beebom-black-cat', 'boosting-ground-black-cat'],
        },
        {
          rank: 7,
          input: 'Melee',
          ability: 'Feline Fury',
          label: 'farm e pressão curta',
          why:
            'Cada conjuração rende até +75 de Fortune (teto elevado pelo balance 20261113). É a fonte de renda entre cooldowns. A passiva Malkin Misfortune aplica Jinx nos alvos acertados, dando chance de anular o bônus de dano crítico quando eles acertam crítico em você — especialmente útil contra hitscan de burst.',
          sourceIds: ['wiki-black-cat', 'mobalytics-black-cat', 'roonby-black-cat'],
        },
      ],
      adaptations: [
        'Contra muito CC: jogue por Turn of Fortune + Chernobog’s Crystal, e só depois entre com Cat’s Cradle.',
        'Contra backline escorregadia: economize para Phantom Pursuit e não gaste Fortune em Claw Whip antes da vida do alvo cair.',
        'Contra time agrupado: use Claw Whip e Mento-Fish para criar caos, mas evite ultar se nenhum alvo frágil estiver realmente finalizável.',
        'Contra mapa com paredes finas ou escadas: planeje Ring of Zona antes do engage. A comunidade já aponta tech de portal em rampa/escada; trate como atalho preparado, não improviso no pânico.',
        'Se estiver no controle, pré-decida a relíquia antes de entrar. O consenso inicial do Reddit é que a loja é clunky em luta rápida; não tente resolver seis opções no meio do burst inimigo.',
      ],
      ultimates: [
        {
          stance: 'Ultimate única',
          name: 'Calling Card',
          bestUse:
            'Caçar alvo frágil já marcado e com rota de reset. O melhor primeiro alvo é um Strategist ou Duelist sem escape, não o tanque mais perto.',
          execution:
            'Ative de terreno alto ou ângulo lateral, escolha alvo em linha de visão, Pounce, Claw Strike e só encadeie se o próximo alvo está baixo ou isolado. Use a cor da marca como leitura: alvo vermelho é candidato a eliminação; alvo branco ainda pede dano prévio.',
          upgradeValue:
            'O recurso real é entrar com Fortune suficiente para seguir com Phantom Pursuit ou Claw Whip depois do primeiro slash, e sair da ultimate com economia para relíquia.',
        },
      ],
      dashGuide: {
        ability: 'Cat\'s Cradle + Phantom Pursuit',
        shortRule:
          'A Gata Negra boa nunca usa todos os movimentos para entrar. Uma parte do kit sempre fica reservada para sumir.',
        mechanics: [
          'Cat\'s Cradle avança até 15m e causa 40 de dano; desde o patch de junho, tem um uso e recarga de 8s. Planeje a entrada para terminar em cobertura enquanto recarrega.',
          'Phantom Pursuit não concede invulnerabilidade nem inalvejabilidade: durante a ação, reduz o dano recebido em 50% e concede Unstoppable. Use contra burst ou controle previsto, não como garantia de sobreviver; memorize o ponto de retorno antes de ativar para não voltar exposta.',
          'Wall climb e double jump permitem staging de ângulo alto ou lateral. A rota "parede → climb → double jump por cima" é uma saída útil quando Cat\'s Cradle está em recarga.',
          'Calling Card não é invulnerável no Pounce: o avanço tem 50% de redução de dano. Phantom Pursuit também reduz dano em 50% e concede Unstoppable; use contra controle previsto, sem contar que isso negará dano inevitável.',
        ],
        drills: [
          'Exercício de geração: abra toda luta com [key:E] no tanque inimigo (alvo fácil de acertar, 300 de Fortune garantidos), wall climb para ângulo lateral, [key:RMB] no suporte exposto. Meta: entrar sempre com 400+ de Fortune.',
          'Exercício de escape com Phantom Pursuit: no treino personalizado, use [key:Shift] para aproximar, melee, [key:RMB] para segurar Fortune\'s Favor até o alvo estar baixo, depois Phantom Pursuit. Observe que você retorna ao ponto de entrada — treine identificar esse ponto de retorno antes de ativar.',
          'Exercício de pré-compra: antes de cada luta importante, identifique a ameaça de CC do time inimigo. Se Mantis ou Doctor Strange estão presentes, compre Chernobog\'s Crystal enquanto ainda está fora de perigo. Medir quando comprar fora de combate versus dentro é o diferencial do nível alto.',
          'Exercício de Calling Card: ative somente com um alvo que pode morrer com Pounce + Claw Strike. Pratique conferir linha de visão e o limite de 40m antes do avanço; Faltine Flame Orb não revela através de objetos.',
          'Exercício de relíquia no controle: no modo treino, escolha uma relíquia antes de cada entrada e execute sem trocar a decisão no meio da luta. A meta é reduzir o tempo de loja a memória muscular, não improvisar no menu.',
        ],
      },
      patterns: [
        {
          title: 'Roubo antes do dive',
          steps: [
            'Comece fora do cone principal da luta.',
            'Acerte Turn of Fortune em alvo fácil.',
            'Compre relíquia ou prepare Fortune’s Favor.',
            'Entre só quando o alvo frágil gastar mobilidade.',
          ],
        },
        {
          title: 'Execução limpa',
          steps: [
            'Staging por parede ou double jump.',
            'Use Cat’s Cradle para aproximar apenas se a rota terminar em cobertura durante a recarga.',
            'Claw Whip se houver dois alvos ou Phantom Pursuit se o alvo está baixo.',
            'Saia pela cobertura, use Helm of Hades ou aproveite o retorno do Phantom Pursuit.',
          ],
        },
      ],
      abilityLoop: ['Turn of Fortune', 'Gilded Deal', "Cat's Cradle", 'Claw Whip', 'Phantom Pursuit', 'Calling Card'],
      mistakes: [
        "Gastar Cat’s Cradle para entrar sem cobertura de saída e ficar exposta durante a recarga de 8s.",
        'Comprar relíquia sem olhar a composição inimiga.',
        'Usar Calling Card no alvo mais perto em vez do alvo que pode morrer e acrescentar tempo à janela da ultimate.',
        'Entrar sem Fortune e tentar vencer só no melee de 275 HP.',
      ],
      evidence: [
        'official-black-cat-season',
        'official-balance-20260612',
        'official-balance-20260710',
        'official-patch-20261022',
        'wiki-black-cat',
        'marvelrivalsgg-black-cat',
        'mobalytics-black-cat',
        'beebom-black-cat',
        'reddit-black-cat-first-impressions',
        'reddit-black-cat-controller',
      ],
    },
  },
  sources: [
    {
      id: 'official-black-cat-season',
      kind: 'official',
      title: 'Marvel Rivals Version 20260417 Patch Notes - Season 7.5 Arrives',
      url: 'https://www.marvelrivals.com/gameupdate/20260415/41548_1296163.html',
      author: 'Marvel Rivals / NetEase',
      published: '2026-04-15',
      confidence: 'alta',
      takeaways: [
        'Confirma oficialmente Black Cat como nova heroína da Season 7.5, com chegada em 17 de abril de 2026.',
        'Contextualiza Felicia, Gilded Saint, loja e itens de temporada.',
        'Não detalha todos os valores de habilidade; por isso a parte numérica vem de wiki pública.',
      ],
    },
    {
      id: 'official-black-cat-sheet',
      kind: 'official',
      title: 'Black Cat — ficha oficial atual (heroes/03kacngf2fr99)',
      url: 'https://www.marvelrivals.com/heroes/03kacngf2fr99/index.html',
      author: 'Marvel Rivals / NetEase',
      published: 'consultada em 2026-12-02',
      confidence: 'alta',
      takeaways: [
        'Confirma 150 HP + 125 de escudo regenerativo, Feline Fury com 35 de dano em 3,5 m e Cat\'s Cradle com 15 m, 40 de dano e uma carga de 8s.',
        'Turn of Fortune: gancho a 120 m/s, 30 m de alcance, 30 de dano, +50 de vida bônus e 5s de recarga; Fortune\'s Favor consome 150 no Grapple Swipe e 250 no Phantom Pursuit.',
        'Calling Card: 3100 de energia, 40 m de avanço, 50% de redução de dano na entrada, 10s de duração, marcação a 8 m e cortes de 30/70.',
        'Passivas: Malkin Misfortune aplica Jinx no acerto; Thieving Grace é o double jump e Stealthy Catwalk escala paredes segurando o salto.',
      ],
    },
    {
      id: 'wiki-black-cat',
      kind: 'database',
      title: 'Black Cat - Marvel Rivals Wiki (Fandom)',
      url: 'https://marvelrivals.fandom.com/wiki/Black_Cat',
      published: 'snapshot acessado em 2026-05-15',
      confidence: 'media',
      takeaways: [
        'Snapshot consultado em 15/05/2026: base para role Duelist, 275 HP, Fortune, Gilded Deal e Calling Card; consultar balance posts posteriores para valores atuais.',
        'Esse snapshot registra Phantom Pursuit com +150 Fortune e o Team-Up Lucky Loan/Gift of Gold. São dados históricos: o balance oficial de 11/09 reduziu o ganho para 125 e a reformulação substituiu aquele Team-Up.',
        'Snapshot de maio/2026: registra Cat’s Cradle com 15m, 50 de dano e duas cargas de 10s; o balance oficial 20260612 mudou para 40 de dano e recarga de 8s, sem segunda carga.',
      ],
    },
    {
      id: 'marvelrivalsgg-black-cat',
      kind: 'guide',
      title: 'Marvel Rivals Black Cat Guide',
      url: 'https://marvelrivals.gg/black-cat/',
      author: 'Shodi Madian',
      published: '2026-04',
      confidence: 'media',
      takeaways: [
        'Enfatiza Fortune como sistema central e Phantom Pursuit como ferramenta de finalização.',
        'Recomenda usar a ultimate de ângulo alto, com prioridade em Strategists e Duelists antes de Vanguards.',
        'Registra a leitura visual da marca da ultimate: vermelho indica alvo finalizável; branco indica que ainda falta dano prévio.',
        'Destaca sinergia com Captain America, White Fox, Mantis, Luna Snow e Magneto.',
      ],
    },
    {
      id: 'mobalytics-black-cat',
      kind: 'guide',
      title: 'Marvel Rivals Black Cat Character Guide',
      url: 'https://mobalytics.gg/marvel-rivals/black-cat-guide',
      published: 'acessado em 2026-05-15',
      confidence: 'media',
      takeaways: [
        'Define Gata Negra como dive Duelist de alta mobilidade, economia e teto mecânico alto.',
        'Resume o loop como farmar Fortune, comprar Gilded Deal, mergulhar na backline e sair com mobilidade.',
        'Chama atenção para dificuldade contra lutas muito agrupadas.',
      ],
    },
    {
      id: 'beebom-black-cat',
      kind: 'guide',
      title: 'Marvel Rivals Black Cat Guide: How to Play, Best Tips, Tricks and Counters',
      url: 'https://beebom.com/marvel-rivals-black-cat-guide/',
      published: '2026-04',
      confidence: 'media',
      takeaways: [
        'Reforça que ela precisa acumular Fortune antes de executar combos caros.',
        'Diferencia Claw Whip e Phantom Pursuit por situação: dano consistente versus chase/finalização.',
        'Snapshot de abril/2026: lista custos pré-patch (Tablet/Faltine 100; Helm/Chernobog/Ring/Mento-Fish 200). O balance oficial 20260612 elevou Faltine, Chernobog, Ring e Mento-Fish para 300; não usar esta tabela como atual.',
        'Lista counters práticos como Winter Soldier, Hela, Hawkeye e The Punisher.',
      ],
    },
    {
      id: 'dotesports-black-cat',
      kind: 'guide',
      title: 'Marvel Rivals reveals Black Cat’s abilities and first skin for Season 7',
      url: 'https://dotesports.com/marvel/news/marvel-rivals-black-cat-abilities-duelist-skins',
      author: 'Alexandra W',
      published: '2026-04-14',
      confidence: 'media',
      takeaways: [
        'Registra a revelação de NetEase: Duelist ágil com wall climb, double jump, gancho e roubo de Fortune.',
        'Explica a fantasia da personagem como ladra móvel que troca Fortune por relíquias.',
        'Na revelação de 14/04/2026, registra o Team-Up de lançamento Lucky Loan (Captain America/White Fox); é um snapshot histórico, não uma opção atual.',
      ],
    },
    {
      id: 'roonby-black-cat',
      kind: 'guide',
      title: 'Black Cat Marvel Rivals Skill Explanation, Guide & How to Play Her',
      url: 'https://roonby.com/2026/04/17/black-cat-marvel-rivals-skill-explanation-guide-how-to-play-her/',
      author: 'Roonby',
      published: '2026-04-17',
      confidence: 'media',
      takeaways: [
        'Confirma o loop de geração de Fortune antes do all-in e reforça Gilded Deal como decisão de item, não botão genérico.',
        'Ajuda a separar Turn of Fortune como abertura segura e Cat’s Cradle como entrada/saída.',
        'Usado apenas como fonte secundária de leitura de habilidade; valores continuam apoiados na base pública.',
      ],
    },
    {
      id: 'boosting-ground-black-cat',
      kind: 'guide',
      title: 'Black Cat Marvel Rivals Guide: Abilities, Combos, Counters',
      url: 'https://boosting-ground.com/marvel-rivals/guides/hero-guides/black-cat-abilities-combos-counters',
      author: 'Boosting Ground',
      published: '2026-04',
      confidence: 'media',
      takeaways: [
        'Lista relíquias de Gilded Deal e destaca Ring of Zona como portal de travessia instantânea.',
        'Reforça o uso de Fortune como economia que precisa existir antes do mergulho na backline.',
        'Usado para sustentar decisões de relíquia e leitura de counters, não para substituir fonte oficial.',
      ],
    },
    {
      id: 'reddit-black-cat-first-impressions',
      kind: 'forum',
      title: 'Black Cat is LIVE: Share Your First Impressions',
      url: 'https://www.reddit.com/r/marvelrivals/comments/1so02tj/black_cat_is_live_share_your_first_impressions/',
      published: '2026-04-17',
      confidence: 'media',
      takeaways: [
        'Comunidade inicial aponta que a personagem exige decisão rápida de relíquia e que a loja aumenta muito a carga mental.',
        'Um relato útil cita uso frequente de Tablet of Destinies e Helm of Hades, combo prático com melee, dash, Turn of Fortune e Claw Whip, além de tech de Ring of Zona em escadas/rampas.',
        'Relatos também destacam que Mento-Fish e Chernobog’s Crystal são difíceis de escolher reativamente; por isso o guia recomenda pré-decidir a relíquia antes do dive.',
      ],
    },
    {
      id: 'reddit-black-cat-controller',
      kind: 'forum',
      title: 'Black Cat is atrocious',
      url: 'https://www.reddit.com/r/MarvelRivalsRants/comments/1sothvg/black_cat_is_atrocious/',
      published: '2026-04-18',
      confidence: 'media',
      takeaways: [
        'Fonte de comunidade usada apenas para ergonomia: jogadores de controle reclamam que loja + recurso + múltiplas habilidades ficam clunky em luta rápida.',
        'Sustenta a recomendação de reduzir decisão durante o combate: escolher a relíquia antes de entrar e não abrir Gilded Deal no pânico.',
        'Não foi usada para valores numéricos nem para promover bug/exploit de cancelamento de animação.',
      ],
    },
    {
      id: 'video-black-cat-pending',
      kind: 'video-transcript',
      title: 'Transcrições de guias em vídeo da Gata Negra',
      url: 'https://www.youtube.com/results?search_query=Marvel+Rivals+Black+Cat+guide',
      published: 'pendente',
      confidence: 'pendente',
      takeaways: [
        'Slot reservado para guias em vídeo com timestamps e transcrição auditável.',
        'Não há transcrição validada nesta carga inicial.',
        'Prioridade futura: capturar rota de combo, ordem de relíquias e uso real de Calling Card em ranked.',
      ],
    },
    {
      id: 'official-teamups',
      kind: 'official',
      title: 'Team-Up — Página oficial de Marvel Rivals',
      url: 'https://www.marvelrivals.com/heroes/teamup.html',
      author: 'Marvel Rivals / NetEase',
      published: 'bundle vivo consultado em 2026-10-25',
      confidence: 'alta',
      takeaways: [
        'Confirma os dois Team-Ups ativos da Gata Negra: Feline Alliance (parceiro Pantera Negra) e Binding Ties (parceiro Homem-Aranha).',
        'Regra oficial: o efeito base funciona sem o parceiro; o aprimorado acende automaticamente quando o parceiro entra no time.',
      ],
    },
    {
      id: 'gamelevate-teamups',
      kind: 'guide',
      title: 'Best Team-Ups for Every Hero in Marvel Rivals — Gamelevate',
      url: 'https://gamelevate.com/best-team-ups-for-every-hero-in-marvel-rivals/',
      author: 'Pasha Besharaty',
      published: '2026-08-11',
      confidence: 'media',
      takeaways: [
        'Recomenda Binding Ties (com Homem-Aranha) como o Team-Up mais forte da Gata Negra.',
        'Descreve o arpão com 2 cargas, o roubo de Fortune e a imobilização do alvo marcado.',
      ],
    },
    {
      id: 'batru-black-cat',
      kind: 'database',
      title: 'Black Cat Team-Up Synergy — Batru (Season 10.5)',
      url: 'https://batru.gg/marvel-rivals/meta/synergy/black-cat',
      published: '2026-10-24; Season 10.5; janela móvel de 30 dias',
      confidence: 'media',
      takeaways: [
        'Dados de Season 10.5 atualizados em 24/10: Binding Ties + Homem-Aranha, 48,80% (2.742 partidas); Feline Alliance + Pantera Negra, 47,60% (897).',
        'As duplas medidas misturam a força individual dos heróis no meta; use como sinal de prioridade, não como regra fixa.',
      ],
    },
    {
      id: 'official-balance-20260612',
      kind: 'official',
      title: 'Marvel Rivals Version 20260612 Balance Post',
      url: 'https://www.marvelrivals.com/balancepost/20260609/41667_1303507.html',
      author: 'Marvel Rivals / NetEase',
      published: '2026-06-09; live 2026-06-12',
      confidence: 'alta',
      takeaways: [
        'Cat’s Cradle passou de 50 para 40 de dano, perdeu uma carga e passou a ter 8s de recarga (antes 10s por carga); Phantom Pursuit passou de 75 para 70 de dano.',
        'Chernobog’s Crystal, Ring of Zona e Mento-Fish subiram de 200 para 300 Fortune; Faltine Flame Orb subiu de 100 para 300 e deixou de revelar inimigos atrás de objetos.',
        'Calling Card passou de 60m para 40m de alcance de dash. Eliminações acrescentam 3s ao tempo restante, até 10s, em vez de renovar a duração; Claw Strike passou a causar 30 + 70 de dano fixo e a gerar 200 Fortune, sem dano percentual.',
      ],
    },
    {
      id: 'official-balance-20260710',
      kind: 'official',
      title: 'Marvel Rivals Version 20260710 Balance Post',
      url: 'https://www.marvelrivals.com/balancepost/20260706/41667_1306647.html',
      author: 'Marvel Rivals / NetEase',
      published: '2026-07-06; live 2026-07-10',
      confidence: 'alta',
      takeaways: [
        'Black Cat passou a ter 150 de vida base e 125 de escudo regenerativo, mantendo 275 pontos totais; o teto de Fortune subiu de 1000 para 1200.',
        'Aumentou a chance de pagamentos altos do Tablet of Destinies; os resultados possíveis continuam 0/50/200/500 Fortune, sem probabilidades publicadas nesta fonte.',
        'Removeu o bônus de dano de 5% do Team-Up Anchor na reformulação da Temporada 9.',
      ],
    },
    {
      id: 'patch-s10-black-cat',
      kind: 'official',
      title: 'Marvel Rivals Version 20260911 — Balance Post da Temporada 10',
      url: 'https://www.marvelrivals.com/balancepost/20260908/41667_1313334.html',
      author: 'Marvel Rivals / NetEase',
      published: '2026-09-11',
      confidence: 'alta',
      takeaways: [
        'Feline Alliance ganhou efeito novo: cada inimigo atingido concede 50 de Fortune, até o teto de 100.',
        'Phantom Pursuit trocou invulnerabilidade por 50% de redução de dano + Unstoppable; custo caiu de 300 para 250 e Fortune ganha ao acertar caiu de 150 para 125.',
        'Helm of Hades passou de 2s para 3s de duração e decaimento do bônus de velocidade; a trilha é visível e a forma plena é revelada periodicamente.',
      ],
    },
    {
      id: 'official-patch-20261022',
      kind: 'official',
      title: 'Marvel Rivals Version 20261022 Patch Notes',
      url: 'https://www.marvelrivals.com/gameupdate/20261021/41548_1317253.html',
      author: 'Marvel Rivals / NetEase',
      published: '2026-10-21; live 2026-10-22',
      confidence: 'alta',
      takeaways: [
        'Corrigido um bug que podia impedir Black Cat de usar portais em paredes logo após Fortune’s Favor - Phantom Pursuit; é correção de funcionamento, não mudança de balance.',
      ],
    },
    {
      id: 'balance-20261113-black-cat',
      kind: 'official',
      title: 'Marvel Rivals Version 20261113 Balance Post — Black Cat',
      url: 'https://www.marvelrivals.com/balancepost/20261110/41667_1319209.html',
      author: 'Marvel Rivals / NetEase',
      published: '2026-11-10',
      confidence: 'alta',
      takeaways: [
        'Feline Fury: a Fortune máxima por conjuração subiu de 50 para 75.',
        'Feline Alliance com o Pantera Negra: a vida bônus ao conjurar subiu de 25 para 50, a Fortune por inimigo atingido de 50 para 100 e o teto de 100 para 200.',
      ],
    },
  ],
  sourceCoverage: [
    {
      kind: 'official',
      label: 'Oficial',
      count: 8,
      status: 'Fontes oficiais: patch de lançamento, balances 20260612/20260710/20260911/20261113, bundle vivo de Team-Ups, patch 20261022 e a ficha oficial relida em 02/12/2026. Valores pré-patch foram rotulados como snapshots.',
    },
    {
      kind: 'guide',
      label: 'Guias',
      count: 7,
      status: 'Usados para combos, counters, relíquias, leitura de jogo e escolha de Team-Up.',
    },
    {
      kind: 'database',
      label: 'Database',
      count: 2,
      status: 'Busca direta por wiki.gg não retornou página específica acessível; Fandom público e dados Batru de dupla da Season 10.5 (janela móvel de 30 dias, atualizados em 24/10) usados para mecânicas e contexto de Team-Up.',
    },
    {
      kind: 'forum',
      label: 'Fórum',
      count: 2,
      status: 'Reddit revisado para consenso inicial: kit sobrecarregado, loja difícil no controle, necessidade de pré-decidir relíquia e tech situacional de Ring of Zona.',
    },
    {
      kind: 'video-transcript',
      label: 'Vídeos',
      count: 1,
      status: 'Há um registro de vídeo reservado, mas falta transcrição validada com timestamps.',
    },
  ],
}
