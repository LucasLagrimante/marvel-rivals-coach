import type { HeroGuide } from '../../types'

const publicAsset = (path: string) => `${import.meta.env.BASE_URL}${path}`

export const magneto: HeroGuide = {
  id: 'magneto',
  name: 'Magneto',
  aliases: ['Max Eisenhardt', 'Erik Lehnsherr', 'Mestre do Magnetismo', 'Mag'],
  game: 'Marvel Rivals',
  portraitUrl: publicAsset('heroes/banners/magneto.png'),
  bannerUrl: publicAsset('heroes/banners/magneto.png'),
  selectionPortraitUrl: publicAsset('heroes/select/magneto.png'),
  selectionHoverUrl: publicAsset('heroes/select/magneto_champion.gif'),
  selectionHoverFit: { scale: 1.45, x: 11, y: -11 },
  theme: {
    primary: '#d82f45',
    primaryRgb: '216, 47, 69',
    secondary: '#b9c7d3',
    secondaryRgb: '185, 199, 211',
    surface: '#141822',
    surfaceRgb: '20, 24, 34',
  },
  roles: ['vanguard'],
  lastVerified: '2026-12-10',
  confidenceSummary:
    'Revisão em 22/11/2026: a ficha oficial marca Meteor M em 350 de dano na carga máxima (o guia dizia 300), Metallic Chaos com 45 no acerto direto e 35 no campo em 18s, e a projeção da Magnetic Resonance com 300 de absorção, 50% de devolução, 6s e 15s de recarga. O patch oficial de 11/09 reduziu Magneto a 600 HP, bolhas de 200 e Metallic Chaos (18s; 80 de dano total). Em 06/10, Magnetic Resonance ganhou 50% de dano e duração máxima de 6s; o texto do bundle ainda diz que dura indefinidamente, divergência registrada. A página wiki.gg também marca incorretamente as duas opções atuais como indisponíveis e omite Royal Blade (Gambit), portanto não é fonte de Team-Up vigente. Dados Batru são observacionais, não causais. Revisão de 01/12/2026: a ficha vigente (heroes/0wgpqtfwmiobl) foi relida inteira — Iron Volley tem 10 cargas, 80 m/s e intervalo de 0,8s, Mag-Cannon voa a 120 m/s, Meteor M dura até 5s e expande de 5m para 8m após 4s de carga. O guia também foi consolidado em dois sistemas, porque o layout só renderiza os dois primeiros. Releitura em 10/12/2026: a ficha mede a sobrecarga da Meteor M por dano absorvido — cada ponto soma 0,125 de potência, com teto de 800 de dano de projétil —, e não por contagem de projéteis (~100), como o guia afirmava.',
  coreRead: [
    'Magneto fica bom quando você para de usar bolha como pânico e começa a usá-la como economia: cada 100 de dano absorvido por Metal Bulwark ou Iron Bulwark vira Iron Ring. Bolhar um dive aliado no começo do burst geralmente entrega 2 anéis instantâneos e libera Mag-Cannon cheio na mesma troca.',
    'Iron Volley parece fraco quando você mira só no corpo. O macete é jogar no fim dos 25m: a área cresce de 1m para 3m, pega canto de cover e ainda entra no cancel Iron Volley → melee → Mag-Cannon cheio → Iron Volley para eliminar 275 HP quando todos os impactos conectam.',
    'Metallic Curtain não tem HP; drena energia a 65/s e regenera a 11/s após 1s de delay. Em vez de segurar [key:Shift], use flashes curtos para cruzar ângulo ou negar projétil específico, mantendo energia para uma segunda janela no mesmo fight.',
    'Meteor M não é “segure até ficar gigante”. Ele absorve projéteis em 15m, escala até 350 de dano e quebra se você for ganancioso demais. Contra fogo rápido, solte antes da barra encher; contra ultimate de projétil, posicione entre a fonte e seu time.',
  ],
  teamUps: {
    summary:
      'Metallic Chaos (Feiticeira Escarlate) é a escolha padrão para dano; Magnetic Resonance (Emma Frost) é a alternativa de engano/ângulo, agora com projeção a 50% do dano e até 6s. A leitura Batru anterior favorecia Scarlet Witch, mas é um snapshot da Season 10, não mede o efeito isolado do Team-Up e não prova superioridade após o buff de S10.5.',
    recommended: 'Metallic Chaos',
    recommendedReason:
      'Gamelevate (11/08) e o snapshot Batru de 30/09 favoreciam Metallic Chaos; o segundo comparava duplas completas, não o efeito isolado. A vantagem estatística é pré-buff e não resolve a escolha pós-S10.5: use Metallic Chaos para dano frontal; considere Magnetic Resonance quando o engano/pressão por ângulo tiver mais valor, agora com projeção a 50% do dano por até 6s. Metallic Chaos continua com recarga de 18s após o nerf da S10.',
    options: [
      {
        name: 'Metallic Chaos',
        partner: 'Feiticeira Escarlate',
        partnerRole: 'Duelista',
        input: 'C',
        baseEffect: 'Invoca uma Chaos Greatsword que causa dano aos inimigos à frente: 45 no acerto direto e 35 no campo, com 18s de recarga.',
        enhancedEffect:
          'Com a Feiticeira Escarlate no time, o Mag-Cannon vira habilidade carregada: cada segmento de energia passiva consumido dispara uma Chaos Greatsword (10 no projétil e 25 no campo, um segmento a cada 0,33s) que causa dano e arremessa (Launch) os inimigos.',
        bestFor:
          'Padrão no geral: pressão de médio alcance, finalização de alvos em fuga e punição de grupos no objetivo. Com o cooldown em 18s, use a Greatsword para abrir ou fechar a troca, nunca como spam.',
        easySetup:
          'basta um Duelista aliado de Feiticeira Escarlate — é o par natural de comps de poke. Sem ela, o efeito base já entrega o burst frontal que o kit não tem.',
        iconUrl: publicAsset('teamups/magneto-metallic-chaos-icon.png'),
        partnerPortraitUrl: publicAsset('teamups/magneto-metallic-chaos-partner.png'),
      },
      {
        name: 'Magnetic Resonance',
        partner: 'Emma Frost',
        partnerRole: 'Vanguarda',
        input: 'C',
        baseEffect:
          'Cria uma projeção magnética que replica seus movimentos e conjurações exatamente como o inimigo os vê: absorve até 300 de dano, devolve 50% disso como dano e dura até 6s, com 15s de recarga.',
        enhancedEffect:
          'Com Emma Frost, a projeção recebe bônus de vida: +150 no limite de dano absorvido. O balance post oficial de 06/10/2026 define duração máxima de 6s (antes 5s), substituindo a descrição antiga do bundle que dizia persistir indefinidamente; o patch de 06/10/2026 aumentou dano de 45% para 50% e duração máxima de 5s para 6s, prevalecendo sobre o texto stale.',
        bestFor:
          'Quando o time precisa isolar ângulos e queimar cooldowns inimigos: a projeção puxa ultimates, nega peek de sniper e dá informação falsa. Melhor em comps de controle e defesa do que em engage.',
        easySetup:
          'Emma Frost na vanguarda aliada (dupla de Vanguards). Sem ela a projeção ainda confunde a mira e nega ângulo, mas morre rápido.',
        iconUrl: publicAsset('teamups/magneto-magnetic-resonance-icon.png'),
        partnerPortraitUrl: publicAsset('teamups/magneto-magnetic-resonance-partner.png'),
      },
    ],
    sourceIds: ['official-teamups', 'official-hero-sheet-20261122', 'gamelevate-teamups', 'batru-magneto', 'patch-s10-magneto', 'official-oct09-magneto'],
  },
  systems: [
    {
      name: 'Iron Ring, Bulwarks e Iron Volley',
      input: 'Recurso / LMB / E / F',
      heading: 'Bolha vira pressão',
      facts: [
        'Magneto ganha uma carga de Iron Ring para cada 100 de dano absorvido por Metal Bulwark ou Iron Bulwark. Uma única bolha de 200 de escudo completamente absorvida entrega 2 anéis instantaneamente, e o timer passivo dá 1 anel a cada 3s.',
        'Mag-Cannon consome os anéis: 40 de dano com 1 carga, 65 com 2 e 90 com 3; em carga cheia também causa knockback de 6m — suficiente para kills em beira de mapa como Tokyo 2099. O projétil voa a 120m/s e a habilidade não tem cooldown próprio: só exige pelo menos um anel.',
        'Iron Volley (LMB) tem 10 cargas, 80m/s e 25m de alcance, com intervalo de 0,8s: o projétil dá 40 e o campo de impacto dá 40 no centro, caindo a 50% dentro dos 3m. É o poke barato que carrega anéis sem gastar cooldown.',
        'Desde o balance post de 2025-11-14, Metal Bulwark e Iron Bulwark não compartilham cooldown: Metal Bulwark protege um aliado a 20m com 200 de escudo por 2,5s e 15s de recarga; Iron Bulwark protege o próprio Magneto com 200 de escudo por 2,5s e 10s de recarga.',
        'Técnica de stagger: use primeiro a bolha que resolve a ameaça atual e segure a outra para a próxima entrada — dá para bolhar um Duelist agressivo e ainda ter Iron Bulwark disponível para o melee que vier punir você.',
        'Loop ofensivo: Mag-Cannon com 3 anéis → ativar Iron Bulwark → o dano absorvido recarrega anéis para um segundo Mag-Cannon sem esperar o timer passivo. Mag-Cannon também cancela a recovery do Iron Volley: Iron Volley → Mag-Cannon → Iron Volley é a base do combo de eliminação de 275 HP.',
      ],
      meter: [
        { label: '1 anel', value: '40 de dano' },
        { label: '2 anéis', value: '65 de dano' },
        { label: '3 anéis', value: '90 + knockback' },
      ],
    },
    {
      name: 'Meteor M e Team-Ups',
      input: 'Q / C',
      facts: [
        'Meteor M absorve projéteis inimigos em raio de 15m e a sobrecarga é medida por dano absorvido, não por contagem de projéteis: cada ponto absorvido soma 0,125 de potência e o teto é 800 de dano de projétil. Punisher com shotgun chega ao teto em poucos segundos — solte cedo contra ele.',
        'Escala de dano: 100 base no centro até 350 a carga máxima (teto de 800 de dano absorvido, a 0,125 de potência por ponto; 3400 de energia para carregar). Raio de explosão: 5m base, até 8m depois de 4s de carga, e o campo dura até 5s. A versão atual arremessa a 45m/s, buff do balance post de 2026-03-20.',
        'Ordem de prioridade como counter-ult: 1º Iron Man (Invincible Pulse), 2º Hela (barrage), 3º Punisher (fogo sustentado), 4º Star-Lord (Galactic Barrage). Solte em ~70-80% de absorção para garantir o arremesso sem risco de overload.',
        'Depois de ultar, use Magnetic Descent (descida a 3,5m/s) imediatamente para reposicionar em cobertura. Cair no aberto sem cooldowns disponíveis é eliminação certa.',
        'Metallic Chaos (C, com a Feiticeira Escarlate) invoca a Chaos Greatsword: 45 no acerto direto e 35 no campo, com 18s de recarga. Com ela no time, o Mag-Cannon vira carregado e cada segmento de energia passiva dispara uma Greatsword (10 no projétil e 25 no campo).',
        'Magnetic Resonance (C, com Emma Frost) cria uma projeção que replica seus movimentos sob a perspectiva inimiga: absorve até 300 de dano, devolve 50% como dano, dura até 6s e recarrega em 15s; o limite de absorção sobe 150 com Emma no time.',
        'O patch oficial de 06/10/2026 elevou a devolução da projeção de 45% para 50% e a duração máxima de 5s para 6s. O bundle oficial ainda diz que ela persiste indefinidamente, mas prevalece o limite pós-patch de 6s.',
      ],
    },
  ],
  roleGuides: {
    vanguard: {
      key: 'vanguard',
      label: 'Vanguard',
      nickname: 'Rei da bolha econômica',
      health: '600 HP',
      difficulty: 'Média: fácil sobreviver, difícil gastar cooldown no alvo certo',
      job: 'Controlar o midrange, converter foco inimigo em Iron Ring e negar ultimates de projétil.',
      verdict:
        'Escolha Magneto quando seu time precisa de front estável, proteção para dive/Strategist e resposta direta a ultimates de projétil. Evite quando o lobby inimigo é puro melee rápido e seu time não quer jogar perto de cobertura.',
      playstyle: [
        'Abra a luta no midrange, não colado. Iron Volley tem explosão maior no fim do alcance, então atire em chão, parede e canto de cover para forçar movimento sem se expor.',
        'Metal Bulwark é melhor no aliado que está prestes a receber dano, não no aliado que já saiu vivo. Bolhar Magik, Wolverine, Venom ou um Strategist sendo diveado transforma foco inimigo em Mag-Cannon para você.',
        'Use Iron Bulwark quando o melee entrou em você ou quando precisa completar o terceiro anel. Se gastar [key:F] cedo só por medo, você perde o botão que impede Wolverine/Thor/Iron Fist de te atravessar.',
      ],
      priorityKicker: 'Economia',
      priorityTitle: 'Ordem de decisão',
      priorityDescription:
        'Magneto não tem árvore de upgrade: a prioridade é decidir qual cooldown vira espaço, qual bolha vira anel e quando [key:Q] fica guardado.',
      upgradePlan: [
        {
          rank: 1,
          input: 'E',
          ability: 'Metal Bulwark',
          label: 'bolha no alvo focado',
          why:
            'É o botão que ganha a próxima troca: salva o aliado que está criando espaço e converte o dano que ele tomaria em Iron Rings para seu Mag-Cannon.',
          swapWhen:
            'Se o dive inimigo entrou primeiro na sua cara, use Iron Bulwark antes e guarde [key:E] para o Strategist que será o próximo alvo.',
          sourceIds: ['official-magneto', 'official-magneto-s5', 'gamesgg-magneto', 'mobalytics-magneto', 'video-magneto-brilliant-20260415'],
        },
        {
          rank: 2,
          input: 'RMB',
          ability: 'Mag-Cannon',
          label: 'gasto dos anéis',
          why:
            'Com 3 anéis, o knockback interrompe avanço, empurra melee para fora e cria tiro grátis de Iron Volley. O dano não tem cooldown; o limite é sua economia.',
          swapWhen:
            'Com 1 anel, segure se nenhum alvo está finalizável. Com 3 anéis, gaste rápido antes de desperdiçar nova absorção.',
          sourceIds: ['official-magneto', 'gamesgg-magneto', 'reddit-magneto-guide'],
        },
        {
          rank: 3,
          input: 'Shift',
          ability: 'Metallic Curtain',
          label: 'avanço e negação de projétil',
          why:
            'A cortina deixa você atravessar dano de projétil por tempo curto e sem vida de escudo para quebrar. Use para cruzar ângulo e negar burst visível, não para ficar parado fingindo ser parede.',
          swapWhen:
            'Contra melee ou beam, a cortina perde valor. Troque para jogo de cover, Iron Bulwark e Mag-Cannon de afastamento.',
          sourceIds: ['official-magneto', 'mobalytics-magneto', 'reddit-magneto-guide'],
        },
        {
          rank: 4,
          input: 'LMB',
          ability: 'Iron Volley',
          label: 'controle de espaço',
          why:
            'O tiro lento parece fraco quando você mira só no corpo. Ele vira ferramenta de lane quando explode perto de cover e obriga suporte/DPS a sair do canto.',
          swapWhen:
            'Contra alvo voador ou pequeno, mire onde ele vai estar no fim dos 25m, não onde ele está agora.',
          sourceIds: ['official-magneto', 'gamesgg-magneto', 'dexerto-magneto', 'video-magneto-brilliant-20260415'],
        },
        {
          rank: 5,
          input: 'Q',
          ability: 'Meteor M',
          label: 'counter-ult',
          why:
            'Negar Iron Man, Hela, Punisher ou Star-Lord costuma ganhar mais luta do que abrir com [key:Q] no começo. A ultimate pune o inimigo por continuar atirando.',
          swapWhen:
            'Se nenhuma ultimate de projétil está disponível, use como engage acima do objetivo e solte antes de sobrecarregar.',
          sourceIds: ['official-magneto', 'official-magneto-s7', 'official-hero-sheet-20261122', 'gamesgg-magneto', 'reddit-magneto-guide', 'video-magneto-brilliant-20260415'],
        },
        {
          rank: 6,
          input: 'C',
          ability: 'Magnetic Resonance',
          label: 'projeção com Emma Frost',
          why:
            'A projeção copia seus movimentos e conjurações na perspectiva inimiga; use-a para disputar um segundo ângulo e dividir atenção. Com Emma, o patch mais recente aumenta seu dano para 50% e limita a duração máxima a 6s.',
          swapWhen:
            'Prefira Metallic Chaos com Feiticeira Escarlate quando o time precisa de dano frontal; Magnetic Resonance é a opção de espaço/engano quando Emma está disponível.',
          sourceIds: ['official-teamups', 'official-oct09-magneto'],
        },
      ],
      adaptations: [
        'Contra Wolverine, Thor e Iron Fist: não confie na Metallic Curtain. Guarde Iron Bulwark para o contato e use Mag-Cannon cheio para quebrar o avanço.',
        'Contra Iron Man, Hela, Punisher e Star-Lord: segure Meteor M até a ultimate deles aparecer; soltar [key:Q] primeiro remove sua resposta mais valiosa.',
        'Com dive aliado: Metal Bulwark no aliado que entrou fundo antes do burst inimigo, depois Mag-Cannon no alvo que ele está tentando finalizar.',
        'Contra poke longo: jogue em cover e use Iron Volley no chão/canto; Magneto perde valor quando tenta duelo de mira longa no aberto.',
      ],
      ultimates: [
        {
          stance: 'Counter-ult',
          name: 'Meteor M',
          bestUse:
            'Responder ultimates de projétil ou fogo sustentado. Iron Man, Hela, Punisher e Star-Lord alimentam o meteoro se você posiciona o raio de absorção na frente da ameaça.',
          execution:
            'Ative entre a fonte de projéteis e seu time, observe a carga e solte antes de sobrecarregar. Depois use Magnetic Descent para cair em cobertura, não no centro do objetivo.',
          upgradeValue:
            'O patch de 2026-03-20 aumentou a velocidade do projétil para 45m/s, então o arremesso pune melhor quem demora a sair da área.',
        },
        {
          stance: 'Engage situacional',
          name: 'Meteor M',
          bestUse:
            'Iniciar quando o inimigo precisa escolher entre parar de atirar e deixar seu time andar, ou atirar e carregar seu dano.',
          execution:
            'Suba sobre o objetivo com seu time pronto para avançar. Solte com carga segura em vez de tentar o máximo e perder tudo por overload.',
          upgradeValue:
            'Vale menos que o counter-ult se o inimigo ainda tem ultimates de projétil disponíveis.',
        },
      ],
      dashGuide: {
        ability: 'Bolha -> anel -> Mag-Cannon',
        shortRule:
          'A coisa que Magneto precisa dominar é prever quem vai tomar dano nos próximos 2 segundos.',
        mechanics: [
          'Metal Bulwark protege aliado a 20m por 2.5s; Iron Bulwark protege você por 2.5s.',
          'Cada 100 de dano absorvido vira um Iron Ring. Tente terminar a troca com 2 ou 3 anéis, não com bolha gasta e cannon vazio.',
          'Mag-Cannon cheio empurra 6m. Use o empurrão para cancelar pressão melee, jogar alvo para fora de cura ou garantir Iron Volley logo depois.',
        ],
        drills: [
          'Antes de cada fight, rastreie mentalmente: “quem tem ultimate de projétil e quando foi a última vez que usaram?”. Iron Man/Hela recarregam em ~2min. Esse dado decide se [key:Q] fica guardado ou pode ser usado como engage.',
          'Treine o toggle do Metallic Curtain: press → release imediato. Cronometre 1.5s de bloqueio máximo vs segurar sem parar. O objetivo é dois usos por fight, não um uso longo.',
          'Pratique o combo Iron Volley → [key:Melee] → Mag-Cannon (3 anéis) → Iron Volley no treino livre. Esse é o único combo que elimina 275 HP sem depender de aliados.',
          'Contra melee: espere o leap/entrada conectar, [key:F] em você, passo para trás, Mag-Cannon para quebrar distância. Depois ative [key:F] imediatamente se o melee insistir — o Mag-Cannon gera anéis rápido via Iron Bulwark.',
          'Nas configurações, ajuste Targeting Sensitivity do Metal Bulwark até conseguir selecionar o alvo sob foco e ative Allied Health Bars. Essas duas configurações eliminam erros de bolhar o alvo errado em fights caóticos.',
        ],
      },
      patterns: [
        {
          title: 'Entrada de midrange',
          steps: [
            'Iron Volley no chão perto do cover inimigo (explosão maior a 20-25m).',
            'Metallic Curtain em toggle rápido para cruzar o ângulo — não segure, ative e desative para economizar energia.',
            'Metal Bulwark no aliado que avançou com você antes do burst inimigo, não depois.',
            'Mag-Cannon com 3 anéis no alvo que gastou mobilidade. Se mapa tem borda (Tokyo 2099), posicione o knockback de 6m para jogar fora da plataforma.',
          ],
        },
        {
          title: 'Combo de eliminação (275 HP)',
          steps: [
            'Iron Volley direto no alvo.',
            '[key:Melee] imediato — a maioria dos jogadores ignora esse dano extra.',
            'Mag-Cannon com 3 anéis (cancela a recovery do Iron Volley).',
            'Iron Volley final para concluir. Total: suficiente para heróis de 275 HP.',
          ],
        },
        {
          title: 'Peel de backline',
          steps: [
            'Deixe o diver gastar entrada no seu Strategist.',
            'Metal Bulwark no Strategist, não em você — o dano absorvido gera anéis.',
            'Iron Volley no chão para forçar desvio do diver.',
            'Mag-Cannon cheio para empurrar o diver para fora da execução. Se chegou ao Mag-Cannon → Iron Bulwark em você, você gera segundo Mag-Cannon rápido se ele insistir.',
          ],
        },
        {
          title: 'Counter-ult limpo',
          steps: [
            'Guarde Meteor M quando o inimigo tem ultimate de projétil. Rastrear cooldowns (~2min de recarga para Iron Man/Hela).',
            'Ative posicionado entre a fonte de projéteis e seu time, não atrás dos aliados.',
            'Contra Punisher, solte em 2-3s. Contra Iron Man ou Hela, pode esperar 70-80% de carga.',
            'Use Magnetic Descent imediatamente após o arremesso para slow-fall em cobertura.',
          ],
        },
      ],
      abilityLoop: ['Metal Bulwark', { ability: 'Iron Bulwark', input: 'F' }, 'Mag-Cannon', 'Metallic Curtain', 'Meteor M', 'Team-Up disponível'],
      mistakes: [
        'Usar Metal Bulwark tarde, quando o aliado já saiu do foco e ninguém vai carregar seus anéis.',
        'Gastar Mag-Cannon com 1 anel em tanque cheio enquanto um Duelist está prestes a entrar na sua backline.',
        'Segurar Metallic Curtain pressionada — ela drena 65 energy/s independente de quantos projéteis entram. Aprender o modo toggle rápido dobra o número de usos no mesmo fight.',
        'Abrir Meteor M sem rastrear se Iron Man, Hela, Punisher ou Star-Lord ainda guardam ultimate. A janela de recharge é ~2min; em plat+ vale comunicar via ping quando [key:Q] inimigo sumiu.',
        'Cair depois do [key:Q] no aberto. Usar Magnetic Descent para slow-fall em 3.5m/s é obrigatório. Cair sem cooldowns no meio do time inimigo é eliminação automática.',
        'Não usar melee entre Iron Volleys. O dano de melee ignorado por maioria dos jogadores é diferença entre 275 HP e 250 HP em duelos apertados.',
        'Bolhar aliado de HP cheio em posição segura "por precaução". Cada bolha desperdiçada é 12-15s de cooldown sem possibilidade de reação no próximo engage real.',
      ],
      evidence: [
        'official-magneto',
        'official-magneto-s5',
        'official-magneto-s7',
        'gamesgg-magneto',
        'mobalytics-magneto',
        'reddit-magneto-guide',
        'video-magneto-brilliant-20260415',
      ],
    },
  },
  sources: [
    {
      id: 'official-magneto',
      kind: 'official',
      title: 'MAGNETO - Marvel Rivals Hero Page',
      url: 'https://www.marvelrivals.com/20241123/41360_1195655.html',
      author: 'Marvel Rivals / NetEase',
      published: '2024-11-23',
      confidence: 'alta',
      takeaways: [
        'Fonte para o kit base; o bloco antigo de Royal Blade não define o Team-Up atual. Priorize o bundle oficial e os balance posts pós-patch para as opções ativas.',
        'Confirma Iron Ring: bolhas concedem 1 carga para cada 100 de dano absorvido.',
        'Valores atuais exibidos: 600 HP, Metal Bulwark 200 de escudo/15s, Iron Bulwark 200 de escudo/10s e Meteor M a 45m/s.',
      ],
    },
    {
      id: 'official-magneto-s5',
      kind: 'official',
      title: 'Marvel Rivals Version 20251114 Balance Post',
      url: 'https://www.marvelrivals.com/balancepost/20251112/41667_1270634.html',
      author: 'Marvel Rivals / NetEase',
      published: '2025-11-12',
      confidence: 'alta',
      takeaways: [
        'Separou os cooldowns de Metal Bulwark e Iron Bulwark, mudando o ritmo defensivo do Magneto.',
        'Reduziu o valor das duas bolhas para 200, tornando timing mais importante que spam.',
        'Registro histórico: em 2025, Explosive Entanglement concedia Royal Blade via Gambit; esse não é o conjunto de Team-Ups ativo no bundle de outubro de 2026.',
      ],
    },
    {
      id: 'official-magneto-s7',
      kind: 'official',
      title: 'Marvel Rivals Version 20260320 Balance Post',
      url: 'https://www.marvelrivals.com/balancepost/20260316/41667_1291227.html',
      author: 'Marvel Rivals / NetEase',
      published: '2026-03-17',
      confidence: 'alta',
      takeaways: [
        'Ajustou cooldowns atuais: Metal Bulwark 15s e Iron Bulwark 10s.',
        'Aumentou a velocidade do projétil de Meteor M de 30m/s para 45m/s.',
        'Contextualiza Magneto como personagem de lane pressure e ultimate mais letal.',
      ],
    },
    {
      id: 'wiki-magneto',
      kind: 'database',
      title: 'Magneto - The Marvel Rivals Wiki (wiki.gg)',
      url: 'https://marvelrivals.wiki.gg/wiki/Magneto',
      published: '2026-10-13',
      confidence: 'media',
      takeaways: [
        'Consulta atual em 13/10: confirma melee, Iron Rings e identidade de habilidades; cooldowns e ultimate têm detalhes stale. Metallic Fusion/Magnetic Resonance são marcados indisponíveis e Royal Blade é legado; use bundle/patch oficiais para Team-Ups atuais.',
        'A lista de Team-Ups dessa revisão de maio de 2026 ficou obsoleta; não use o trecho sobre Royal Blade/Gambit para inferir as opções de outubro de 2026.',
        'A página ainda exibe alguns valores históricos de cooldown em texto corrido; a página oficial e balance posts foram priorizados para números atuais.',
      ],
    },
    {
      id: 'gamesgg-magneto',
      kind: 'guide',
      title: 'Magneto Marvel Rivals Guide: Master the Master of Magnetism',
      url: 'https://games.gg/marvel-rivals/guides/magneto-marvel-rivals-guide/',
      author: 'Mostafa Salem',
      published: '2026-03-25',
      confidence: 'media',
      takeaways: [
        'Define o personagem por bubble economy, counter-ult timing e controle de midrange.',
        'Recomenda tratar Meteor M como counter-ult primeiro, engage segundo.',
        'Destaca Wolverine como matchup ruim e orienta usar bolha própria, knockback e kite para o time.',
      ],
    },
    {
      id: 'mobalytics-magneto',
      kind: 'guide',
      title: 'Marvel Rivals Magneto Character Guide',
      url: 'https://mobalytics.gg/marvel-rivals/magneto-guide',
      published: '2026-05',
      confidence: 'media',
      takeaways: [
        'Enfatiza rotação por cover e midrange como distância ideal do Magneto.',
        'Recomenda combinar [key:Shift], [key:E], [key:F] e cover para frontlinar, com decisões seletivas por causa dos gaps entre escudos.',
        'Observa que bolhar divers/flankers pode habilitar jogadas de alto valor.',
        'Documenta cancel de animação do Iron Volley com melee, Team-Up sword e Mag-Cannon, além do combo Iron Volley → melee → Mag-Cannon cheio → Iron Volley para eliminar 275 HP.',
        'A seção de Team-Up é histórica e ficou desatualizada: o bundle oficial atual lista Magnetic Resonance com Emma Frost, e o patch de 06/10/2026 reajustou a projeção.',
      ],
    },
    {
      id: 'dexerto-magneto',
      kind: 'guide',
      title: 'Marvel Rivals Magneto guide: Abilities, ultimate, tips, more',
      url: 'https://www.dexerto.com/gaming/marvel-rivals-magneto-guide-2837818/',
      author: 'Jeremy Gan',
      published: '2025-02-21',
      confidence: 'em disputa',
      takeaways: [
        'Ajuda a explicar Magneto como Vanguard que define tempo e controla espaço.',
        'Reforça uso de Mag-Cannon cheio para knockback e burst.',
        'Números, cooldowns e Team-Up de Scarlet Witch estão defasados por patches posteriores; fonte usada apenas para macro, não para valores atuais.',
      ],
    },
    {
      id: 'reddit-magneto-guide',
      kind: 'forum',
      title: 'The Idiots Guide to Magneto',
      url: 'https://www.reddit.com/r/marvelrivals/comments/1itf760/the_idiots_guide_to_magneto/',
      author: 'Noninstagramnormie',
      published: '2025-02',
      confidence: 'em disputa',
      takeaways: [
        'Relato de jogador detalha Mag-Cannon como ferramenta ofensiva e defensiva contra melee, além do combo com Iron Volley.',
        'Reforça Meteor M como resposta a ultimates de projétil e alerta para overcharge contra fogo rápido.',
        'Alguns valores e team-ups estão antigos; usei apenas padrões mecânicos que seguem válidos.',
      ],
    },
    {
      id: 'boosting-ground-magneto',
      kind: 'guide',
      title: 'Marvel Rivals: Magneto Guide - Master of Metal',
      url: 'https://boosting-ground.com/marvel-rivals/guides/hero-guides/magneto-guide',
      author: 'Joy',
      published: '2025-06-05',
      confidence: 'em disputa',
      takeaways: [
        'Confirma Metallic Curtain como energia (65/s de dreno, 11/s de regeneração após 1s delay), não HP.',
        'Reforça o uso de Metallic Curtain em toggle/flash curto, Magnetic Descent após Meteor M e mira de Iron Volley no sweet spot de 20-25m.',
        'Alguns trechos estão defasados: ainda citam cooldown compartilhado de 12s e Team-Up com Emma Frost. Esses dados foram ignorados em favor das fontes oficiais atuais. A duração de 2,5s permanece; aplique a bolha quando o burst estiver prestes a entrar.',
        'Confirma a mecânica de Meteor M (100 de dano base, teto de 800 de dano absorvido, raio de 5m a 8m) com o valor de 300 da época; a ficha oficial de 22/11/2026 marca 350 na carga máxima.',
      ],
    },
    {
      id: 'video-magneto-brilliant-20260415',
      kind: 'video-transcript',
      title: "The ONLY Magneto Guide You'll Ever Need | Marvel Rivals 2026",
      url: 'https://www.youtube.com/watch?v=RhXD55_Idv4',
      author: 'Brilliant',
      published: '2026-04-15',
      confidence: 'media',
      takeaways: [
        'Transcrição revisada: em 1:43–2:18 o criador demonstra cancelamento da animação do Iron Volley e o combo Iron Volley → Mag-Cannon → Iron Volley; usado como referência de execução, não de valores atuais.',
        'Em 3:34–4:21 recomenda poke na backline, Mag-Cannon cheio para peel, bolha apenas em perigo iminente/CC de alto impacto e Metallic Curtain para bloquear burst de projétil.',
        'Em 4:22–5:09 descreve Meteor M para counter-ult ou engage situacional e posicionamento por sightline, altura e off-angle.',
        'Publicado antes da Season 10: números e recomendações de composição do vídeo foram descartados; os takeaways preservam somente decisões táticas observáveis na transcrição.',
      ],
    },
    {
      id: 'official-oct09-magneto',
      kind: 'official',
      title: 'Marvel Rivals Version 20261009 Balance Post',
      url: 'https://www.marvelrivals.com/balancepost/20261006/41667_1315864.html',
      author: 'Marvel Rivals / NetEase',
      published: '2026-10-06',
      confidence: 'alta',
      takeaways: [
        'Ao selecionar o Team-Up com Emma Frost, aumenta o dano da projeção magnética de 45% para 50% e a duração máxima de 5s para 6s.',
        'A página oficial do herói e o bundle ainda descrevem persistência indefinida para o efeito aprimorado; o limite de 6s deste balance post é a regra pós-patch e prevalece sobre essa descrição stale.',
        'Este é o balance post mais recente conferido para Magneto; o texto mais antigo do bundle que afirma duração indefinida foi superado pelo limite explícito de 6s.',
      ],
    },
    {
      id: 'official-teamups',
      kind: 'official',
      title: 'Team-Up — Página oficial de Marvel Rivals',
      url: 'https://www.marvelrivals.com/heroes/teamup.html',
      author: 'Marvel Rivals / NetEase',
      published: '2026-09',
      confidence: 'alta',
      takeaways: [
        'Bundle oficial ao vivo consultado em 18/10/2026: lista Metallic Chaos (Feiticeira Escarlate) e Magnetic Resonance (Emma Frost) para Magneto; ambos usam [key:C].',
        'Descrição literal do aprimorado de Magnetic Resonance diz que a projeção ganha muita vida e persiste indefinidamente até ser destruída ou recolhida manualmente. Essa informação contradiz o balance post de 06/10/2026, que fixa duração máxima em 6s; para duração/dano atuais, prevalece o balance post.',
        'Regra oficial: o efeito base funciona sem o parceiro; o aprimorado acende automaticamente quando o parceiro entra no time, e a troca é livre na sala de spawn.',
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
        'Recomenda Metallic Chaos (com Feiticeira Escarlate) como o Team-Up mais forte do Magneto.',
        'Descreve o aprimorado como o Mag-Cannon transformado em arma carregada que dispara Chaos Greatswords e arremessa inimigos.',
      ],
    },
    {
      id: 'batru-magneto',
      kind: 'database',
      title: 'Magneto Team-Up Synergy — Batru (Temporada 10)',
      url: 'https://batru.gg/marvel-rivals/meta/synergy/magneto',
      published: '2026-09',
      confidence: 'media',
      takeaways: [
        'Medição Batru consultada em 30/09/2026: Metallic Chaos + Feiticeira Escarlate com 56,91% em 44.498 partidas, contra 53,31% de Magnetic Resonance + Emma Frost em 29.393 partidas; o agregado não isola o efeito do Team-Up.',
        'Os números refletem a dupla completa (força dos dois heróis no meta), não apenas o efeito do Team-Up — use como sinal de prioridade, não como regra fixa.',
      ],
    },
    {
      id: 'patch-s10-magneto',
      kind: 'official',
      title: 'Marvel Rivals Version 20260911 — Balance Post da Temporada 10',
      url: 'https://www.marvelrivals.com/balancepost/20260908/41667_1313334.html',
      author: 'Marvel Rivals / NetEase',
      published: '2026-09-08',
      confidence: 'alta',
      takeaways: [
        'Patch S10: vida 650 → 600; escudos 250 → 200; Metallic Chaos: recarga 12s → 18s, dano total da Greatsword 85 → 80 e Mag-Cannon aprimorado 45 → 35 (projétil 20 → 10).',
        'Com a capacidade dos escudos reduzida de 250 para 200, timing da bolha ganha importância; evite gastá-la durante aproximações sem ameaça iminente.',
      ],
    },
    {
      id: 'official-oct18-magneto-hero',
      kind: 'official',
      title: 'Magneto — página oficial de herói (estado consultado em 18/10/2026)',
      url: 'https://www.marvelrivals.com/heroes/index.html?id=2dffcc89-3280-4d43-907a-646eea9d3a74',
      author: 'Marvel Rivals / NetEase',
      published: '2026-10-18',
      confidence: 'alta',
      takeaways: [
        'Confirma role Vanguard, 600 de vida, habilidades e a tecla C de Metallic Chaos na ficha oficial atual.',
        'A ficha oficial ainda mostra o antigo aprimorado de Magnetic Resonance como persistência indefinida, e lista apenas Metallic Chaos na seção Team-Up; não use esse bloco legado para duração pós-patch ou roster completo de Team-Ups.',
      ],
    },
    {
      id: 'wiki-magneto-live-oct18',
      kind: 'database',
      title: 'Magneto — Marvel Rivals Wiki (wiki.gg), consultada em 18/10/2026',
      url: 'https://marvelrivals.wiki.gg/wiki/Magneto',
      published: '2026-10-18',
      confidence: 'em disputa',
      takeaways: [
        'Detalha Iron Volley, melee, Mag-Cannon e Meteor M; várias seções de Team-Up estão explicitamente desatualizadas: Metallic Chaos e Magnetic Resonance são marcadas indisponíveis, e Royal Blade/Gambit aparece como ativa.',
        'A página lista Magnetic Resonance como 150 de vida, −70% de dano e recarga 30s; valores não confirmados em fonte oficial atual e deixados fora das recomendações.',
        'Usada apenas para referência mecânica; contradita pelo bundle oficial vivo de Team-Up e pelo balance post oficial de S10.5.',
      ],
    },
    {
      id: 'official-oct09-season10-5-mirror',
      kind: 'official',
      title: 'Marvel Rivals Season 10.5 Balance Patch Notes — MarvelRivals.gg',
      url: 'https://marvelrivals.gg/marvel-rivals-season-10-5-balance-patch-notes/',
      published: '2026-10-09',
      confidence: 'alta',
      takeaways: [
        'Reproduz o delta oficial de Magnetic Resonance: dano da projeção 45% → 50% e duração máxima 5s → 6s; usado como conferência secundária, com a NetEase como fonte normativa.',
      ],
    },
    {
      id: 'counterwatch-magneto-oct18',
      kind: 'database',
      title: 'Magneto Counters, Stats & Synergies — Counterwatch',
      url: 'https://www.counterwatch.gg/stats/marvel-rivals/heroes/magneto',
      published: '2026-10-18',
      confidence: 'media',
      takeaways: [
        'Snapshot consultado em 18/10: 49,5% de vitória em 145.492 partidas; inclina para poke com flexibilidade para rush, e aponta Wolverine, Emma Frost e The Thing entre os matchups difíceis.',
        'A página aponta Storm, Ultron e Magik entre as duplas mais fortes; dados agregados de partidas comunitárias não isolam causalidade nem o efeito do buff de S10.5.',
      ],
    },
    {
      id: 'reddit-magneto-teamups-oct18',
      kind: 'forum',
      title: 'Strategists new team ups — r/marvelrivals',
      url: 'https://www.reddit.com/r/marvelrivals/comments/1usxaoc/strategists_new_team_ups/',
      published: '2026',
      confidence: 'em disputa',
      takeaways: [
        'Snippet da discussão menciona que o Team-Up de Magneto é forte; busca não retornou discussão tática detalhada nem comparação pós-S10.5. Evidência comunitária fraca, sem inferir consenso.',
      ],
    },
    {
      id: 'official-hero-sheet-20261122',
      kind: 'official',
      title: 'MAGNETO — ficha oficial de heróis (__HERO_DATA__, heroes/0wgpqtfwmiobl)',
      url: 'https://www.marvelrivals.com/heroes/0wgpqtfwmiobl/index.html',
      author: 'Marvel Rivals / NetEase',
      published: '2026-12-10 (releitura)',
      confidence: 'alta',
      takeaways: [
        'Ficha relida em 01/12/2026: 600 HP, 6 m/s e Iron Ring a 3s por carga.',
        'Iron Volley: 10 cargas, 80 m/s, 25m, intervalo de 0,8s, 40 no projétil e 40 no campo caindo a 50% em 3m. Mag-Cannon: 120 m/s, 40/65/90 por anel e 6m de knockback na carga cheia. Metal Bulwark 200/2,5s/20m/15s e Iron Bulwark 200/2,5s/10s.',
        'Meteor M: 100 de dano base no centro subindo para 350 na carga máxima, teto de 800 de dano absorvido a 0,125 de potência por ponto absorvido, custo de 3400 de energia, 45 m/s, explosão de 5m que vai a 8m após 4s de carga e campo de até 5s.',
        'Metallic Chaos: 18s, 45 no acerto direto e 35 no campo; aprimorado com 10 no projétil e 25 no campo a cada 0,33s. Magnetic Resonance: 300 de absorção, 50% de devolução, 6s, 15s; +150 de absorção com Emma Frost.',
      ],
    },
  ],
  sourceCoverage: [
    {
      kind: 'official',
      label: 'Oficial',
      count: 9,
      status: 'Nove fontes oficiais registradas (inclui balance post, página de herói e a ficha oficial relida em 01/12/2026 na URL do herói); balance S10.5 define 50%/6s e prevalece sobre o texto stale do bundle; a ficha de 22/11 fixa Meteor M em 350 de carga máxima e os números das duas opções de Team-Up.',
    },
    {
      kind: 'database',
      label: 'Wiki/Database',
      count: 4,
      status: 'Quatro bases registradas: wiki.gg traz detalhe mecânico, mas Team-Ups stale; Batru é snapshot de S10; Counterwatch fornece matchups consultados em 18/10.',
    },
    {
      kind: 'guide',
      label: 'Guias',
      count: 5,
      status: 'Cinco guias: Games.gg, Mobalytics, Dexerto, Boosting Ground e Gamelevate dão macetes/comparativo; MarvelRivals.gg confirma secundariamente o patch, mas não é guia tático.',
    },
    {
      kind: 'forum',
      label: 'Fórum',
      count: 2,
      status: 'Dois resultados comunitários; o tópico recente só oferece sinal fraco em snippet, sem consenso tático pós-S10.5. Não se infere consenso.',
    },
    {
      kind: 'video-transcript',
      label: 'Vídeos',
      count: 1,
      status: 'Transcrição de vídeo de 15:24 processada; táticas registradas com timestamps e separadas dos números pré-Season 10.',
    },
  ],
}
