import type { HeroGuide } from '../../types'

const publicAsset = (path: string) => `${import.meta.env.BASE_URL}${path}`

export const dracula: HeroGuide = {
  id: 'dracula',
  name: 'Dracula',
  aliases: ['Vlad Tepes', 'Vlad Tepes Dracula', 'Conde Dracula', 'Vampiro', 'Lord of the Vampires'],
  game: 'Marvel Rivals',
  portraitUrl: publicAsset('heroes/banners/dracula.png'),
  bannerUrl: publicAsset('heroes/banners/dracula.png'),
  selectionPortraitUrl: publicAsset('heroes/select/dracula.png'),
  selectionHoverUrl: publicAsset('heroes/select/dracula_champion.gif'),
  selectionHoverFit: { scale: 1.2, x: 0, y: 0 },
  theme: {
    primary: '#b3122c',
    primaryRgb: '179, 18, 44',
    secondary: '#d8b06a',
    secondaryRgb: '216, 176, 106',
    surface: '#0b0608',
    surfaceRgb: '11, 6, 8',
  },
  roles: ['vanguard'],
  lastVerified: '2026-12-12',
  confidenceSummary:
    'Dracula estreou em 11/12/2026 como o 56º herói e o Vanguard da Season 11.5 (Version 20261211). Todos os números deste guia vêm da ficha oficial do herói no marvelrivals.com, lida em 12/12/2026: 600 de vida, 6 m/s, seis habilidades mais o passivo e a ultimate de 3400 de energia. O balance post de 20261111 não traz seção do Dracula porque ele é lançamento, não ajuste — a única fonte de número é a ficha. A dificuldade de 3/5 vem do perfil do herói exibido nas streams de acesso antecipado de 09/12/2026, não da ficha. Os dois Team-Ups (Vampiric Verses com Doutor Estranho e Feast of Fangs com Wolverine) foram conferidos na ficha e no bundle oficial de Team-Up. Duas lacunas explícitas: a ficha não publica o custo em Cristais de Sangue do Crimson Surge, do Phantom Cloud nem do Scarlet Sacrament (só o Blood Shield declara 2 cristais), e não existe balance post medindo win rate ou pick rate do herói no lançamento.',
  coreRead: [
    'Dracula é um Vanguard de 600 de vida que se cura batendo: dano vira lifesteal de 25%, parte da cura vira Sangue e 125 de Sangue viram 1 Cristal de Sangue, num teto de 5 cristais.',
    'O Cristal de Sangue é o recurso que decide tudo: mantém 1 cristal para o [key:LMB] ganhar alcance e dano, e gaste o resto nas extensões do [key:Shift] e do [key:E] em vez de deixar o tanque cheio.',
    'A entrada é o [key:RMB] (Crimson Surge): 70 de dano, 80 m/s, duas cargas de 8s, puxa o alvo para 3 metros à sua frente e aplica Corrosão de 20/s por 2s — é ela que traz o alvo para o alcance da espada.',
    'O [key:E] (Scarlet Sacrament) é a zona de dano que segura o ponto: 20/s em 8 metros de raio, parede de 200 e Lentidão de 25% na borda, e cada cristal gasto na expiração estende 2 segundos e dispara um Crimson Vortex.',
    'A ultimate transforma os aliados em Thralls por 10 segundos, dá 40% de velocidade e 15% de lifesteal a mais, e revive com 50% de vida quem caiu — desde que Dracula sobreviva até o fim.',
  ],
  teamUps: {
    summary:
      'As duas opções são complementares e nenhuma delas adiciona botão no meio da fight além do [key:C]. Vampiric Verses, com o Doutor Estranho, dá um botão de sangramento à distância: cinco espadas que atravessam, param e giram no chão aplicando Corrosão, e com o Estranho no time o segundo uso puxa todas de volta pelo mesmo caminho. Feast of Fangs, com o Wolverine, é passivo e cobre o pior momento do Dracula: abaixo de 50% de vida ele gera Sangue continuamente, e com o Wolverine o teto de cristais sobe de 5 para 6.',
    recommended: 'Feast of Fangs',
    recommendedReason:
      'Feast of Fangs não custa botão, não custa cooldown de dano e ataca exatamente a janela em que o Dracula morre: abaixo de 50% de vida ele passa a gerar 125 de Sangue por segundo por 5 segundos, a cada 45 segundos. Com o Wolverine no time o teto sobe para 6 cristais e a geração dura 6 segundos, o que financia o [key:F] (Blood Shield) e as extensões do [key:E] durante o dive. Vampiric Verses é mais dano e mais controle em área, mas concorre com o [key:E] e o [key:Shift] pelo mesmo recurso, que é Sangue — e no lançamento o custo em cristais do [key:RMB] nem é publicado na ficha. Em time sem Wolverine, Feast of Fangs continua sendo o passivo que segura a frontline.',
    options: [
      {
        name: 'Vampiric Verses',
        partner: 'Doutor Estranho',
        partnerRole: 'Vanguarda',
        input: 'C',
        baseEffect:
          'Dracula lança cinco espadas de sangue perfurantes que ferem e aplicam Corrosão nos inimigos no caminho. As espadas param e giram no lugar ao atingir a distância máxima de 20 metros ou ao bater em terreno, causando 22,5 de dano por segundo em 1,5 metro de raio por 2 segundos.',
        enhancedEffect:
          'Com o Doutor Estranho no time, o segundo uso puxa as espadas de volta: cada uma causa 35 de dano de novo no caminho de retorno e aplica Corrosão em todos os inimigos que atravessar.',
        bestFor:
          'Times que já têm frontline fechada e precisam de dano em corredor: as espadas plantadas giram em cima do objetivo e o retorno com o Estranho transforma o corredor em dois sangramentos.',
        easySetup:
          'O efeito base já sai sem o Estranho: 5 espadas, 15 segundos de recarga e 35 de dano por espada. Com ele no time, o [key:C] ganha o segundo uso de recall, então o melhor é plantar as espadas ANTES de entrar com o [key:E], para o retorno pegar quem estiver preso na arena.',
        iconUrl: publicAsset('teamups/dracula-vampiric-verses-icon.png'),
        partnerPortraitUrl: publicAsset('teamups/dracula-vampiric-verses-partner.png'),
      },
      {
        name: 'Feast of Fangs',
        partner: 'Wolverine',
        partnerRole: 'Duelista',
        input: 'Passivo',
        baseEffect:
          'Quando a vida do Dracula cai abaixo de 50%, ele gera Sangue continuamente por um período: 125 de Sangue por segundo durante 5 segundos, com 45 segundos de recarga.',
        enhancedEffect:
          'Com o Wolverine no time, o teto de Cristais de Sangue sobe de 5 para 6 e a geração contínua passa a durar 6 segundos — 750 de Sangue, ou 6 cristais considerando que cada cristal custa 125.',
        bestFor:
          'Toda composição em que o Dracula é a frontline principal: o gatilho de 50% é exatamente o momento em que o tanque precisa do escudo e das extensões para sair da fight.',
        easySetup:
          'O passivo já dispara sem o Wolverine. Com ele no time, o teto de cristais sobe para 6 e a janela dura 6 segundos, então vale segurar o [key:F] até o gatilho de 50% estourar em vez de gastar cristal antes.',
        iconUrl: publicAsset('teamups/dracula-feast-of-fangs-icon.png'),
        partnerPortraitUrl: publicAsset('teamups/dracula-feast-of-fangs-partner.png'),
      },
    ],
    sourceIds: ['official-hero', 'official-teamups'],
  },
  systems: [
    {
      name: 'Vampiric Thirst + Alchemical Cleave',
      input: 'Passivo / LMB',
      heading: 'O ciclo de sangue que financia todo o kit',
      facts: [
        'Vampiric Thirst converte 25% do dano causado em cura, e 10,75% dessa cura vira Sangue quando o dano é de Corrosão. Cada 125 de Sangue viram 1 Cristal de Sangue, com teto de 5 cristais — por isso bater na frontline, e não acertar um alvo por fight, é o que mantém o tanque de recursos cheio.',
        'Alchemical Cleave é uma espada curta de 8 metros (10 com cristais): com 0 a 3 cristais o combo é 20×2 no primeiro golpe, 42 no segundo e 42 no terceiro; com 4 cristais ou mais sobe para 24×2, 52 e 52, com intervalos de 0,6s, 0,6s e 0,7s. O falloff começa em 6 metros e cai para 75% em 10 metros.',
        'Manter pelo menos 1 cristal no tanque é decisão de dano: a ficha condiciona o alcance estendido e o dano maior do LMB a estar com cristal em mãos. Gastar o último cristal no [key:F] troca 20% de dano de espada por 125 de escudo — a conta é de sobrevivência, não de DPS.',
        'O teto de 5 cristais é baixo de propósito: o kit espera que você gaste. Guardar cristal cheio sem usar a arena e o escudo é desperdiçar Sangue que continuaria entrando a cada golpe.',
      ],
      meter: [
        { label: 'Lifesteal', value: '25%' },
        { label: 'Sangue -> cristal', value: '125' },
        { label: 'Teto de cristais', value: '5' },
        { label: 'LMB (0-3 cristais)', value: '20x2 / 42 / 42' },
        { label: 'LMB (4+)', value: '24x2 / 52 / 52' },
      ],
    },
    {
      name: 'Crimson Surge + Phantom Cloud + Blood Shield',
      input: 'RMB / Shift / F',
      heading: 'Como entrar, sair e segurar o burst',
      facts: [
        'Crimson Surge ([key:RMB]) tem 2 cargas de 8 segundos cada, intervalo de 2 segundos entre usos, 70 de dano, projétil a 80 m/s: dentro de 8 metros ele puxa o alvo para 3 metros à sua frente; além disso, puxa 5 metros na sua direção. Todo alvo atingido leva Corrosão de 20/s por 2s, o dano que mais gera Sangue pelo passivo.',
        'Phantom Cloud ([key:Shift]) tem 15 segundos de recarga, dura 2 segundos e vira enxame de morcegos com 40% de redução de dano, causando 45/s em 5 metros de raio. Se não for cancelada, cada cristal consumido na expiração estende 1 segundo e aumenta a velocidade: base, +40% com 1 cristal, +55% com 2 e +70% com 3 ou mais.',
        'Blood Shield ([key:F]) custa 2 Cristais de Sangue, tem 2 segundos de recarga, dá 125 de escudo e dura até 2 segundos, decaindo a 150/s depois do primeiro segundo. É o único botão do kit com custo em cristal publicado na ficha.',
        'A ficha não publica custo em cristais do [key:RMB], do [key:Shift] nem do [key:E]: as duas últimas declaram apenas o consumo na expiração, para estender. Trate o escudo como o gasto garantido e o resto como extensão opcional.',
      ],
      meter: [
        { label: 'RMB', value: '70 / 2 cargas 8s' },
        { label: 'Pull', value: '3m (<=8m)' },
        { label: 'Shift', value: '45/s + 40% DR' },
        { label: 'Escudo (F)', value: '125 / 2 cristais' },
      ],
    },
  ],
  roleGuides: {
    vanguard: {
      key: 'vanguard',
      label: 'Vanguarda',
      nickname: 'o Lorde do Sangue',
      health: '600',
      difficulty: 'Média',
      job: 'Vanguard de frontline que transforma dano em cura e cura em recurso: puxa o alvo com o [key:RMB], prende a área com o [key:E], segura o burst com o [key:F] e devolve o time à vida com a ultimate.',
      verdict:
        'Dracula é um tanque de sustain, não de escudo de time: os 600 de vida e o lifesteal de 25% fazem dele o Vanguard que fica mais tempo na frente, mas o único botão defensivo coletivo é a ultimate. O kit cobra recurso — 5 cristais, 125 de Sangue cada — então a diferença entre um Dracula que domina e um que morre é a ordem em que ele gasta cristal: [key:RMB] para trazer o alvo, [key:E] para plantar a arena, [key:F] só quando o burst vem. É o tanque mais próximo de um duelista de frontline do roster, e por isso o mais fácil de ficar sem saída se o jogador entrar sem cristal.',
      playstyle: [
        'Abra com o [key:RMB] a até 8 metros: o puxão traz o alvo para 3 metros à sua frente, dentro do alcance da espada, e a Corrosão de 20/s por 2s é o dano que mais devolve Sangue pelo passivo.',
        'Plante o [key:E] onde o inimigo é obrigado a passar (porta, payload, alto de escada) e não onde ele já está: a arena causa 20/s e a borda aplica Lentidão de 25% mais Corrosão, então o valor está em fechar a rota, não em acertar o centro.',
        'Guarde o [key:F] para o burst que você já viu vir (ultimate, combo de Duelista). São 125 de escudo por 2 cristais e 2 segundos de duração: apertar antes do dano chegar desperdiça metade do valor.',
        'Use o [key:Shift] como saída, não como engage: 40% de redução de dano por 2 segundos atravessando o foco, e cada cristal gasto na expiração estende 1 segundo e acelera até +70%. Com 3 cristais, são 5 segundos de enxame.',
        'Não deixe o tanque de cristais cheio: com 5 cristais você para de converter Sangue novo. Gaste em extensão do [key:E], no escudo ou na fuga, mas sempre com pelo menos 1 cristal reservado para o LMB.',
      ],
      priorityKicker: 'Onde o time trava',
      priorityTitle: 'O Cristal de Sangue é o relógio da fight',
      priorityDescription:
        'O Dracula não tem cooldown de sobrevivência: tem estoque. Cada 125 de Sangue viram 1 cristal, o teto é 5, e o escudo custa 2. Quem entra com o tanque cheio sobrevive a duas rotações de escudo; quem entra zerado morre no primeiro burst, porque o [key:Shift] reduz 40% do dano mas não impede o foco. O erro que mais custa é gastar cristal em extensão de arena quando o time ainda não está comprometido — a arena dura 3 segundos de base, e alongá-la sem alvo dentro só queima o recurso que o escudo precisaria.',
      upgradePlan: [
        {
          rank: 1,
          ability: 'Scarlet Sacrament',
          input: 'E',
          label: 'A arena que decide o objetivo',
          baseEffect:
            'Conjura um arranjo de lâminas que causa 20/s em 8 metros de raio e 4 metros de altura, com parede de 200 de vida na borda que aplica 25% de Lentidão por 1 segundo e Corrosão de 20/s por 2s. Dura 3 segundos e, se não for cancelada, consome cristais na expiração: 2 segundos por cristal e um Crimson Vortex teleguiado por cristal.',
          why: 'É o único controle de área real do kit e a ferramenta que converte frontline em ponto negado. A borda com Lentidão e Corrosão segura o inimigo dentro do dano contínuo, e o Crimson Vortex (40/45/50 de dano por segundo em 5/6/7 metros) é o que pune quem tenta sair.',
          swapWhen: 'Troque quando o mapa for aberto e o time precisar de mobilidade em vez de área — em campo aberto a arena é fácil de contornar.',
          sourceIds: ['official-hero'],
        },
        {
          rank: 2,
          ability: 'Crimson Surge',
          input: 'RMB',
          label: 'O puxão que inicia tudo',
          baseEffect:
            'Dispara uma torrente de sangue a 80 m/s que causa 70 de dano, aplica Corrosão de 20/s por 2s e puxa o alvo: para 3 metros à sua frente se estiver a até 8 metros, ou 5 metros na sua direção se estiver mais longe. Tem 2 cargas de 8 segundos e 2 segundos de intervalo entre usos.',
          why: 'Sem o puxão, o Dracula só acerta quem entra no alcance dele. É a habilidade que converte posição em kill e que garante o recurso: 70 de dano com Corrosão em área é a maior fonte de Sangue por botão do kit.',
          swapWhen: 'Troque quando o time inimigo tiver Vanguard com resistência a deslocamento e o puxão não estiver convertendo em kill.',
          sourceIds: ['official-hero'],
        },
        {
          rank: 3,
          ability: 'Blood Shield',
          input: 'F',
          label: 'O botão que compra 2 segundos',
          baseEffect:
            'Consome 2 Cristais de Sangue para formar um escudo de 125 que bloqueia dano, com duração de até 2 segundos e decaimento de 150/s depois do primeiro segundo; 2 segundos de recarga.',
          why: 'É a única defesa ativa do kit e custa recurso, então o timing vale mais que o reflexo: 125 de escudo aplicado no instante do burst anula a ultimate que ia matar, e 125 aplicado 2 segundos antes já decaíram.',
          swapWhen: 'Nunca troque: sem escudo, o Dracula depende só do lifesteal e do [key:Shift] para sobreviver ao foco.',
          sourceIds: ['official-hero'],
        },
        {
          rank: 4,
          ability: 'Phantom Cloud',
          input: 'Shift',
          label: 'Saída e reposicionamento',
          baseEffect:
            'Vira enxame de morcegos por 2 segundos, com 40% de redução de dano e 45/s de dano em 5 metros de raio; cada cristal consumido na expiração estende 1 segundo e sobe a velocidade em +40%/+55%/+70% para 1/2/3+ cristais. Recarga de 15 segundos.',
          why: 'É o que permite jogar na frente sem morrer: atravessa o foco com 40% de redução e ainda fere quem estiver colado. A velocidade crescente é o que transforma a fuga em reentrada.',
          swapWhen: 'Troque quando o time já tiver dois Vanguards e o Dracula for a segunda linha, que precisa de dano e não de fuga.',
          sourceIds: ['official-hero'],
        },
        {
          rank: 5,
          ability: 'Eternal Night',
          input: 'Q',
          label: 'A ultimate que devolve o time',
          baseEffect:
            'Custa 3400 de energia e dura 10 segundos: converte aliados em 15 metros em Thralls, dá 40% de velocidade e +15% de lifesteal ao Dracula, converte 15% do dano e 15% da cura dos Thralls em cura para ele, e revive os Thralls derrotados com 50% da vida ao final — desde que o Dracula esteja vivo.',
          why: 'É a única ferramenta de ressurreição em massa do jogo e o motivo para o Dracula ser o tanque que o time protege. Reviver 50% de vida em quem caiu durante a fight decide objetivo melhor que qualquer dano.',
          swapWhen: 'Troque quando o time não tiver composição para ficar agrupada nos 15 metros — Thrall espalhado não volta para nada.',
          sourceIds: ['official-hero'],
        },
      ],
      adaptations: [
        'Contra composição de poke, use o [key:Shift] para atravessar a linha de tiro em vez de esperar o dano chegar: 40% de redução por 2 segundos é a janela para chegar no alcance do [key:RMB].',
        'Com dois Vanguards, o Dracula vira o tanque de dano e a arena passa a ser usada atrás da linha inimiga, não na sua: o [key:E] no meio do time inimigo isola os Duelistas do suporte.',
        'Sem Wolverine, guarde 2 cristais para o [key:F] o tempo todo. Sem o teto de 6 do Feast of Fangs, a economia de Sangue é mais apertada e o escudo fica mais caro.',
        'Contra time com muito controle de grupo, não abra com o [key:E]: entrar na arena do próprio Dracula e ser preso nela é a pior troca do kit.',
        'Se o time não tiver segunda linha, jogue o [key:Shift] como fuga imediata após o [key:RMB]: o puxão compromete sua posição, e sem tanque atrás de você a saída precisa estar pronta.',
        'Com Vampiric Verses, plante as espadas antes de entrar. O retorno com o Doutor Estranho no time pega exatamente quem foi preso pelo [key:E].',
      ],
      ultimates: [
        {
          stance: 'Eternal Night',
          name: 'Eternal Night',
          bestUse:
            'Quando o time já está comprometido na fight e o objetivo está sendo disputado — nunca como abertura de engage. Os 10 segundos de Thrall só valem se alguém morrer dentro deles, porque a ultimate revive com 50% de vida quem caiu durante a janela; usada antes do primeiro contato, ela expira sem cadáver para levantar.',
          execution:
            'Ative com os aliados dentro dos 15 metros: os Thralls recebem os buffs e o Dracula ganha 40% de velocidade e +15% de lifesteal, então o melhor é usar em cima do objetivo, quando todo mundo já está colado. Durante os 10 segundos, jogue para sobreviver e para manter o time vivo: 15% do dano e 15% da cura dos Thralls viram cura para o Dracula, e a sua morte cancela o revival. Se o time estiver perdendo a fight, é melhor recuar com os Thralls do que trocar o Dracula no meio.',
          upgradeValue:
            'A ultimate não é dano: é seguro de vida coletivo com 10 segundos de prazo. O valor está na combinação de 40% de velocidade para reposicionar o grupo, 15% de lifesteal extra, 15% de conversão de dano e cura dos Thralls e o revival de 50% ao final — desde que o Dracula esteja vivo.',
        },
      ],
      dashGuide: {
        ability: 'Phantom Cloud',
        shortRule: 'Vira enxame por 2 segundos com 40% de redução, fere em 5 metros e cada cristal gasto na expiração estende 1s e acelera até +70%.',
        mechanics: [
          'Duração base de 2 segundos, 15 segundos de recarga e 45/s de dano em 5 metros de raio: é mobilidade ofensiva, não só fuga.',
          'A extensão é por expiração, não por ativação: os cristais são consumidos um a um quando o tempo acaba, então sair do enxame antes do fim não estende nada.',
          'A velocidade é progressiva por cristal gasto: base, +40% com 1, +55% com 2 e +70% com 3 ou mais — a diferença entre escapar e morrer está no estoque de cristais, não no timing.',
        ],
        drills: [
          'Treine entrar com o [key:RMB], dar um golpe e sair com o [key:Shift] no mesmo lugar: o puxão compromete a posição e o enxame é a única saída rápida.',
          'Antes de usar a ultimate, confira quantos cristais você tem: o [key:Shift] durante a Eternal Night é o que mantém o Dracula vivo até o revival.',
        ],
      },
      patterns: [
        {
          title: 'Entrada com puxão e arena',
          steps: [
            'Abra o [key:RMB] de até 8 metros para trazer o alvo para 3 metros à sua frente.',
            'Ande para cima do alvo com a espada e mantenha 1 cristal para o alcance estendido de 10 metros.',
            'Plante o [key:E] na rota de fuga dele, não no centro do time inimigo.',
            'Se o burst vier, use o [key:F] com 2 cristais e saia com o [key:Shift] quando o escudo acabar.',
          ],
        },
        {
          title: 'Arena de objetivo',
          steps: [
            'Espere o inimigo se comprometer no ponto antes de plantar o [key:E].',
            'Deixe a arena fechar a porta e use o [key:RMB] para puxar de volta quem tentar sair.',
            'Gaste cristal na extensão da arena só se houver alvo dentro dos 8 metros.',
            'Saia da arena antes do fim: ficar dentro dela quando o time recua é entrega.',
          ],
        },
        {
          title: 'Ultimate com time colado',
          steps: [
            'Entre na fight primeiro: a ultimate é para quando o time já está comprometido.',
            'Confirme que os aliados estão nos 15 metros antes de apertar o [key:Q].',
            'Durante os 10 segundos, jogue para sobreviver: a sua morte cancela o revival dos Thralls.',
            'Ao fim, os Thralls caídos voltam com 50% de vida ao seu lado — use o [key:E] para proteger a volta.',
          ],
        },
      ],
      mistakes: [
        'Gastar cristal em extensão de arena sem ninguém dentro. O [key:E] custa 2 segundos de duração por cristal e o escudo precisa dos mesmos cristais.',
        'Deixar o tanque de cristais cheio em 5 e continuar batendo: o Sangue que passa do teto é desperdiçado e o passivo deixa de converter.',
        'Usar o [key:F] antes do burst chegar. O escudo dura 2 segundos e decai a 150/s depois do primeiro segundo — antecipar corta o valor pela metade.',
        'Apertar a ultimate no início do engage. Os Thralls duram 10 segundos e o revival só acontece ao final: sem fight, não há cadáver para levantar.',
        'Entrar com o [key:Shift] e morrer sem fuga: o enxame tem 40% de redução, não invulnerabilidade, e 2 segundos de base passam rápido sob foco de três jogadores.',
        'Puxar com o [key:RMB] um alvo longe do seu time: o puxão de 5 metros traz o inimigo, mas ele pode trazer o time inteiro dele junto.',
      ],
      evidence: [
        'Ficha oficial do herói no marvelrivals.com (lida em 12/12/2026, primeiro dia completo após o patch 20261211): 600 de vida, 6 m/s, jobType Vanguard, 56º herói do roster. Alchemical Cleave com 20×2/42/42 de dano com 0-3 cristais e 24×2/52/52 com 4+, falloff em 6 metros até 75% em 10 metros, alcance de 8 metros (10 com cristais), intervalos de 0,6s/0,6s/0,7s. Crimson Surge com 2 cargas de 8s, intervalo de 2s, 70 de dano, 80 m/s, puxão para 3 metros dentro de 8 metros ou 5 metros além disso, Corrosão de 20/s por 2s. Phantom Cloud com 15s de recarga, 2s de duração, 45/s em 5 metros, 40% de redução de dano, +1s por cristal na expiração e +40%/+55%/+70% de velocidade para 1/2/3+ cristais. Scarlet Sacrament com 15s, 3s de duração, 20/s em 8 metros de raio e 4 metros de altura, parede de 200, Lentidão de 25% por 1s com Corrosão na borda, +2s por cristal, Crimson Vortex de 40/45/50/s em 5/6/7 metros, 1s de duração e 10 m/s de velocidade (12,4 metros de rastreio). Blood Shield com 2s de recarga, custo de 2 cristais, 125 de escudo, até 2s e decaimento de 150/s após 1s. Vampiric Thirst com 25% de lifesteal, 10,75x de conversão de cura em Sangue na Corrosão, 125 de Sangue por cristal e teto de 5. Eternal Night com 3400 de energia, 10s, raio de 15 metros, 40% de velocidade, +15% de lifesteal, 15% de dano e cura dos Thralls convertidos em cura e revival com 50% da vida.',
        'Ficha oficial — os dois Team-Ups do herói: Vampiric Verses (Doutor Estranho, tecla C) com 15s de recarga, 5 espadas, 35 de dano por espada com falloff de 100%/60%/40%/30%/20% em multi-hit, 80 m/s, 20 metros de distância máxima, giro de 22,5/s em 1,5 metro por 2 segundos e recall de 35 por espada no aprimorado; Feast of Fangs (Wolverine, passivo) com 45s de recarga, gatilho abaixo de 50% de vida, 125/s por 5 segundos e, no aprimorado, teto de 6 cristais e 125/s por 6 segundos.',
        'Página oficial de Team-Up (teamup.html, bundle relido em 12/12/2026): as opções do Dracula aparecem como VAMPIRIC VERSES ([key:C]) e FEAST OF FANGS (passivo), com os mesmos efeitos descritos na ficha do herói.',
        'Patch notes oficiais Version 20261211 (marvelrivals.com, 09/12/2026): Dracula é anunciado como novo Heroic Villain da Season 11.5, com a descrição de comandar a noite, transformar aliados em Thralls e drenar quem ficar no caminho. O post não publica números de habilidade; a ficha do herói é a fonte de todos os valores deste guia.',
        'rivalsbase (09/12/2026, acesso antecipado): registra o perfil do herói com dificuldade 3/5, 600 de vida e o kit completo (Alchemical Cleave, Crimson Surge, Phantom Cloud, Scarlet Sacrament, Blood Shield, Vampiric Thirst e Eternal Night), além do efeito da ultimate de reviver os Thralls caídos com parte da vida desde que Dracula sobreviva. Usado para dificuldade e leitura de conjunto; nenhum número veio daqui.',
        'Balance post Version 20261211 (marvelrivals.com, 08/12/2026): não tem seção do Dracula porque o herói entra no patch, não é ajustado nele. O post foi lido para descartar a hipótese de ajuste de lançamento e para registrar que Blade recebeu buff declarado como resposta ao vampiro.',
      ],
    },
  },
  sources: [
    {
      id: 'official-hero',
      kind: 'official',
      title: 'Marvel Rivals — Dracula (ficha oficial do herói)',
      url: 'https://www.marvelrivals.com/heroes/36d3yjxcefa4b/index.html',
      author: 'Marvel Rivals / NetEase',
      published: '2026-12-11',
      confidence: 'alta',
      takeaways: [
        'Fonte canônica de vida, velocidade, teclas, habilidades, custos de cristal e dos dois Team-Ups do herói.',
        'Vida 600 e velocidade 6 m/s; jobType Vanguard, confirmado também em jobs: [vanguard].',
        'A ficha não publica custo em Cristais de Sangue do Crimson Surge, do Phantom Cloud nem do Scarlet Sacrament — só o Blood Shield declara 2 cristais. Não inventar custo para os outros três.',
      ],
    },
    {
      id: 'official-teamups',
      kind: 'official',
      title: 'Marvel Rivals — Página Oficial de Team-Up',
      url: 'https://www.marvelrivals.com/heroes/teamup.html',
      published: '2026-12-11',
      confidence: 'alta',
      takeaways: [
        'Dados vivos da página em 12/12/2026: VAMPIRIC VERSES (Doutor Estranho, [key:C]) e FEAST OF FANGS (Wolverine, passivo).',
        'Vampiric Verses: 5 espadas, 35 de dano por espada, 20 metros, giro de 22,5/s e recall de 35 por espada com o Estranho no time.',
        'Feast of Fangs: gatilho abaixo de 50% de vida, 125 de Sangue por segundo por 5 segundos (6 com Wolverine) e teto de cristais de 5 para 6 no aprimorado.',
      ],
    },
    {
      id: 'official-patch-20261211',
      kind: 'official',
      title: 'Marvel Rivals — Version 20261211 Patch Notes (Season 11.5)',
      url: 'https://www.marvelrivals.com/gameupdate/20261209/41548_1322474.html',
      published: '2026-12-09',
      confidence: 'alta',
      takeaways: [
        'Confirma Dracula como novo herói jogável da Season 11.5, no ar em 11/12/2026 às 09:00 UTC.',
        'Descreve o kit em prosa (comandar a noite, Thralls, drenar vida) e não publica números de habilidade.',
        'Confirma que a Season 11.5 começa em 11/12/2026 — a temporada corrente do ranking do app.',
      ],
    },
    {
      id: 'rivalsbase-dracula',
      kind: 'guide',
      title: 'Dracula in Marvel Rivals: Vanguard Role, Abilities, Ultimate and Story — Rivals Base',
      url: 'https://rivalsbase.com/blog/marvel-rivals-dracula-vanguard-abilities-season-11-5',
      author: 'Rivals Base Team',
      published: '2026-12-09',
      confidence: 'media',
      takeaways: [
        'Registra o perfil do herói no acesso antecipado com dificuldade 3/5 e 600 de vida.',
        'Confirma o comportamento da ultimate: 10 segundos, buffs no Dracula e revival dos Thralls caídos com parte da vida, desde que ele sobreviva.',
        'Lido para leitura de conjunto e contexto de lançamento; nenhum número do guia vem daqui — a ficha oficial é o árbitro.',
      ],
    },
  ],
  sourceCoverage: [
    {
      kind: 'official',
      label: 'Oficiais (ficha do herói, página de Team-Up e patch notes)',
      count: 3,
      status: 'Ficha oficial do herói, página de Team-Up e patch notes 20261211 lidos no primeiro dia completo após o lançamento (12/12/2026); a ficha é a fonte de todos os números e a página de Team-Up confirma nomes, teclas e efeitos.',
    },
    {
      kind: 'database',
      label: 'Bases de dados',
      count: 0,
      status: 'A wiki.gg não tem página do Dracula no lançamento; nenhuma base de dados foi usada.',
    },
    {
      kind: 'guide',
      label: 'Guias escritos',
      count: 1,
      status: 'Rivals Base para dificuldade (3/5), leitura de conjunto e comportamento da ultimate; nenhum número vem de guia escrito.',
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
