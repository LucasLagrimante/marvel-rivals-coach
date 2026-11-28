import type { HeroGuide } from '../../types'

const publicAsset = (path: string) => `${import.meta.env.BASE_URL}${path}`

export const deadpool: HeroGuide = {
  id: 'deadpool',
  name: 'Deadpool',
  aliases: ['Wade Wilson', 'Tankpool', 'DPSpool', 'Healpool', 'Mercenário Tagarela'],
  game: 'Marvel Rivals',
  portraitUrl: publicAsset('heroes/banners/deadpool.png'),
  bannerUrl: publicAsset('heroes/banners/deadpool.png'),
  selectionPortraitUrl: publicAsset('heroes/select/deadpool.png'),
  selectionHoverUrl: publicAsset('heroes/select/deadpool_champion.gif'),
  theme: {
    primary: '#ff3854',
    primaryRgb: '255, 56, 84',
    secondary: '#2fd1ff',
    secondaryRgb: '47, 209, 255',
    surface: '#18161e',
    surfaceRgb: '24, 22, 30',
  },
  roles: ['vanguard', 'duelist', 'strategist'],
  upgradeBook: true,
  lastVerified: '2026-11-17',
  confidenceSummary:
    'Números conferidos na ficha oficial atual do herói (window.__HERO_DATA__, lida em 17/11/2026) e no balance post da Temporada 11 (Version 20261113, publicado em 10/11/2026), que é a fonte das mudanças do The Big Test: o bônus de vida próprio subiu de 300 para 400, os 50 de vida dados a aliados foram removidos e a conversão de dano em vida bônus do The Big Test - Upgraded subiu de 1 para 1,5. A ficha também corrige o que a wiki.gg e os guias antigos carregavam: pistolas do Vanguard com falloff de 75% (não 50%) em 30m, pistolas do Duelist com 42 por tiro (não 38), The Ban Hammer com 300 de vida bônus na ativação e 35/s de cura (não 200 e 50/s), Pop Quiz com 25/s→50/s de cura na base (35/s→70/s só no aprimorado), Bobblehead do Strategist curando 50/s (não 40/s) e vida de 500 no Vanguard e 275 no Strategist — 450 e 250 eram valores de stance/versão antiga. Revisão de 28/11/2026: a ficha passou a imprimir o combo de katana aprimorado golpe a golpe (35/32/35 no Vanguard e no Strategist, 45/44/45 no Duelist, com o segundo golpe em quatro acertos), número que os guias antigos resumiam como “por hit”. Prioridades de upgrade cruzam guias e discussão recente de mains, então algumas escolhas aparecem como meta situacional.',
  coreRead: [
    'O macete central não é decorar uma ordem: é usar o primeiro upgrade para resolver a próxima luta. Mains recentes trocam a rota se há dive na backline, brawl em choke ou poke contra voadores; seguir lista fixa faz Deadpool escalar tarde.',
    'A selfie de finalização dá XP extra e invulnerabilidade durante a pose. Use a selfie à distância como janela defensiva curta depois de pick, não como provocação colada no corpo inimigo.',
    'O upgrade é também reset indireto de pressão: evoluir a habilidade certa antes da próxima entrada muda o break point da luta. Exemplo: Tankpool transforma [key:E] em proteção coletiva, Healpool multiplica Bobblehead para curar grupo, e DPSpool transforma dash/katana em cadeia de perseguição.',
  ],
  teamUps: {
    summary:
      'Hel-Yeah, Honey é passivo e o padrão (melhora os upgrades das armas sem ocupar tecla); Gumbo Chimichangas entra quando você quer mobilidade extra e há Gambit no time.',
    recommended: 'Hel-Yeah, Honey',
    recommendedReason:
      'É o único Team-Up passivo do kit: os upgrades de Hel fazem Desert Eagles ou Katanas subirem um nível extra sem gastar input, e com Hela no time os DOIS ramos ganham upgrade extra (pierce, bolhas teleguiadas que curam, true damage percentual nas katanas). Valor garantido em qualquer composição, mesmo sem a parceira.',
    options: [
      {
        name: 'Hel-Yeah, Honey',
        partner: 'Hela',
        partnerRole: 'Duelista',
        input: 'Passiva',
        baseEffect:
          'Recebe os upgrades de Hel: Desert Eagles ou Katanas podem ser evoluídas uma vez adicional. Desert Eagles: Duelista e Vanguarda ganham pierce e as bolhas viram teleguiadas (curando aliados no caso de Estrategista); Katanas: cada 3 acertos injeta energia undead que detona com dano verdadeiro percentual baseado na vida máxima do alvo.',
        enhancedEffect:
          'Com Hela no time, TANTO as Desert Eagles quanto as Katanas podem receber um upgrade extra.',
        bestFor:
          'Padrão no geral: melhora o dano das duas builds de arma sem consumir tecla; passivo e independente de composição.',
        easySetup:
          'nenhuma — o efeito base já é passivo e escala suas armas sem parceiro; com Hela, dobra o ganho.',
        iconUrl: publicAsset('teamups/deadpool-hel-yeah-honey-icon.png'),
        partnerPortraitUrl: publicAsset('teamups/deadpool-hel-yeah-honey-partner.png'),
      },
      {
        name: 'Gumbo Chimichangas',
        partner: 'Gambit',
        partnerRole: 'Estrategista',
        input: 'C',
        baseEffect:
          'Ativa energia cinética e impulsiona o Deadpool em um salto frontal; ao pousar, espalha um anel de chimichangas carregadas que causam dano nos inimigos.',
        enhancedEffect:
          'Com Gambit no time, a energia cinética faz o pouso aplicar Stun nos inimigos dentro do raio da explosão.',
        bestFor:
          'Mobilidade e engage: reposicionar, escapar de foco ou entrar aplicando Stun para abrir o combo do time.',
        easySetup:
          'Gambit como Estrategista (parceiro demandado por vários heróis). Sem ele o salto ainda reposiciona e causa dano em área.',
        iconUrl: publicAsset('teamups/deadpool-gumbo-chimichangas-icon.png'),
        partnerPortraitUrl: publicAsset('teamups/deadpool-gumbo-chimichangas-partner.png'),
      },
    ],
    sourceIds: ['official-teamups', 'gamelevate-teamups', 'insider-gaming-teamups'],
  },
  systems: [
    {
      name: 'Maximum Flair',
      input: 'Passiva',
      facts: [
        'Acertos com habilidades aumentam a nota de estilo até S.',
        'A ultimate só pode ser usada quando a nota chega em S.',
        'A nota é perdida quando Deadpool morre, então use a ultimate antes de uma luta perdida virar morte grátis.',
        'A página oficial confirma que a nota S libera a ultimate e é apagada se Deadpool morre; o cooldown numérico fica na própria ultimate, não em um bloqueio universal de geração de estilo.',
      ],
    },
    {
      name: 'Upgrade! + Healing Factor',
      input: 'F',
      facts: [
        'XP acumulado em combate enche o livrinho e permite evoluir uma habilidade.',
        'Finalizar inimigos e tirar selfie acelera XP; a animação também pode proteger Deadpool por um instante.',
        'O melhor Deadpool evolui o que resolve a próxima luta, não uma ordem fixa memorizada.',
        'A ordem de upgrade deve mudar por luta: se o inimigo força dive, brawl ou poke aéreo, evolua a resposta antes do dano genérico.',
        'Nunca faça upgrade no meio de uma briga: a animação te deixa vulnerável. Use durante retomada de posição ou com o Healing Factor ativo para cobrir a janela.',
        'Em Overtime, se você estiver totalmente upgradado, não troque de herói — você perde toda a progressão construída.',
        'Healing Factor (passiva): regenera 25/s fora de combate depois de 5s sem receber dano.',
        'Se você receber mais de 200 de dano em 2 segundos, ativa automaticamente a cura acelerada a 50 HP/s — ela existe para salvar de burst, não para sustentar poke infinito.',
        'Ela salva de burst, mas não autoriza ficar parado tomando foco de seis pessoas.',
        'O cooldown do Healing Factor varia por role: 45s no Vanguard/Duelist e 30s no Strategist. Não conte com ele duas vezes na mesma briga longa.',
      ],
    },
  ],
  roleGuides: {
    vanguard: {
      key: 'vanguard',
      label: 'Vanguard',
      nickname: 'Tankpool',
      health: '500 HP',
      difficulty: 'Alta: tanque de tempo, não de escudo permanente',
      job: 'Criar espaço com ameaça real, taunt em área e mitigação para o time.',
      verdict:
        'Use como Vanguard quando seu time precisa de um front que pressione suportes e quebre dive, não quando precisa de uma parede parada.',
      playstyle: [
        'Comece de pistolas para farmar XP/estilo sem gastar vida. Troque para katanas quando houver alvo isolado, dive entrando na sua backline ou corredor onde o dash acerta com consistência.',
        'Deadpool in Your Area é o botão de luta. Sem upgrade, compra tempo para você. Com upgrade, vira ferramenta de time: redução de dano e caos visual em área.',
        'O dash de katana não é só engage. No Vanguard, ele é peel: atravesse o diver, derrube a entrada dele e termine voltando para perto dos seus Strategists.',
      ],
      upgradePlan: [
        {
          rank: 1,
          spellNumber: 6,
          ability: 'The Ban Hammer',
          label: 'Primeira ultimate de pistola',
          baseEffect:
            '[key:Q] de pistolas: escolhe um alvo, aplica taunt por 8s, ganha 300 HP bônus e 35/s de cura (60s de recarga); cada habilidade errada do alvo causa 35 de dano e dá 60 HP bônus.',
          upgradeEffect:
            'Mantém a execução, adiciona 25/s de dano contínuo e aumenta o HP bônus por erro para 70.',
          fightNote:
            'É pick/controle de alvo, não engage em área. Melhor em suporte ou Duelist que precisa usar cooldown sob pressão.',
          why:
            'Linha de mains recentes prioriza a primeira ultimate porque Deadpool chega em S muito cedo. Se você consegue mirar suporte/DPS e forçar erro, ela ganha a primeira luta e devolve XP.',
          swapWhen:
            'Se seu time derrete antes da primeira ultimate, evolua Deadpool in Your Area primeiro.',
          sourceIds: ['official-deadpool', 'reddit-upgrades', 'reddit-tankpool'],
        },
        {
          rank: 2,
          spellNumber: 5,
          ability: 'Deadpool in Your Area',
          label: 'Aura/taunt em área',
          baseEffect:
            '[key:E]: campo cilíndrico de 6m por 5s, taunt/visão ruim em inimigos, 10/s de dano, 20% de redução de dano para você e aceleração do ataque primário.',
          upgradeEffect:
            'Sobe a redução pessoal para 30% e dá 20% de redução de dano para aliados dentro da área.',
          fightNote:
            'Esse é o botão que transforma Tankpool em protetor de time: use quando o dive toca sua backline ou quando seu time vai cruzar choke.',
          why:
            'A evolução transforma o [key:E] em ferramenta de proteção coletiva: mais redução de dano para você e 20% para aliados dentro da área. É o upgrade que mais parece “tanque”.',
          swapWhen:
            'Contra poke sem dive, pode vir depois das pistolas para aumentar pressão neutra.',
          sourceIds: ['official-deadpool', 'destructoid-vanguard', 'reddit-upgrades'],
        },
        {
          rank: 3,
          spellNumber: 1,
          ability: 'Dual Desert Eagles',
          label: 'Pistolas',
          baseEffect:
            '[key:LMB] de pistolas: 36 por tiro, 30 balas, falloff a partir de 15m até 75% em 30m.',
          upgradeEffect:
            'Vai para 42 por tiro, 40 balas e, a cada 5 tiros, dispara projétil extra que explode em área de 3m causando 25.',
          fightNote:
            'Dá farm seguro de estilo/XP e pressiona tanque exposto sem gastar dash.',
          why:
            'É seu neutral mais seguro. O upgrade aumenta dano, ammo e adiciona explosão depois de sequência de tiros, ajudando a farmar estilo e punir tank exposto.',
          swapWhen:
            'Se o mapa está virando brawl curto, priorize Hazardous Hijinks antes.',
          sourceIds: ['official-deadpool', 'destructoid-vanguard', 'reddit-tankpool'],
        },
        {
          rank: 4,
          spellNumber: 4,
          ability: 'Hazardous Hijinks',
          label: 'Dash de espada',
          baseEffect:
            '[key:RMB] de katana: dash de 12m, 40 de dano, renova se acertar inimigo até 2 vezes.',
          upgradeEffect:
            'Ganha 2 cargas recarregando em 10s cada e bounce direcional ao acertar.',
          fightNote:
            'No Vanguard, use para peel e deslocamento: acertar e quicar para cobertura vale mais que ir fundo sozinho.',
          why:
            'Dá mobilidade real ao Tankpool: mais cargas, bounce no hit e melhor chance de completar desafio da ultimate de espada.',
          swapWhen:
            'Suba para primeiro upgrade em choke curto, ponto fechado ou contra dive pesado.',
          sourceIds: ['official-deadpool', 'destructoid-vanguard', 'reddit-tankpool'],
        },
        {
          rank: 5,
          spellNumber: 3,
          ability: 'Magical Unicorn Shield',
          label: 'Bolha',
          baseEffect:
            '[key:RMB] de pistolas: arremessa o plushie e cria uma esfera protetora com 300 HP por até 4s.',
          upgradeEffect:
            'A bolha sobe para 400 HP mantendo 4s e 12s de cooldown.',
          fightNote:
            'Use para cortar linha de tiro, cobrir revive/cura ou atravessar burst frontal. Não substitui o [key:E] em briga longa.',
          why:
            'Ótima para cortar cura, proteger suporte e bloquear janela explosiva, mas exige arremesso bom. Forte, porém menos universal que aura, pistola e dash.',
          swapWhen:
            'Antecipe se o inimigo depende de burst frontal ou se seu suporte está sendo apagado.',
          sourceIds: ['official-deadpool', 'destructoid-vanguard', 'reddit-upgrades'],
        },
        {
          rank: 6,
          spellNumber: 2,
          ability: 'Kick@$$ Katana',
          label: 'Ataque primário de espada',
          baseEffect:
            '[key:LMB] de katana: combo corpo a corpo de 30 por hit em alcance de 4m.',
          upgradeEffect:
            'Sobe para 35 no primeiro golpe, 32 no segundo (quatro acertos de 8) e 35 no terceiro, com intervalo de 0,5s/0,43s/0,5s; também permite stab crítico depois de acertar Bad Bunny/Bunny Bounce.',
          fightNote:
            'Só vale cedo se sua luta já está virando corpo a corpo; caso contrário, utilidade de time resolve mais.',
          why:
            'Melhora o corpo a corpo e habilita crit em stab, mas o Vanguard normalmente ganha mais luta evoluindo utilidade antes.',
          sourceIds: ['official-deadpool', 'destructoid-vanguard'],
        },
        {
          rank: 7,
          spellNumber: 7,
          ability: 'The Big Test',
          label: 'Ultimate de espada',
          baseEffect:
            '[key:Q] de katanas: desafio de 12s; ativa 50/s de cura, 15% de velocidade e 400 HP bônus só para você (o patch 20261113 removeu os 50 de vida que iam para aliados próximos); completar o desafio dá 100/s de cura e 30% de velocidade.',
          upgradeEffect:
            'Mantém os 400 HP, aplica 150% de conversão de dano em vida bônus e estende o buff pós-desafio para 8s.',
          fightNote:
            'É ultimate de luta agrupada. Sem hits de dash/hop, vira só sustain médio e não justifica entrar longe do time.',
          why:
            'Fica poderosa quando você já tem dash/katana para completar o desafio. Antes disso, pode virar ult bonita sem impacto suficiente.',
          sourceIds: ['official-deadpool', 'destructoid-vanguard'],
        },
      ],
      adaptations: [
        'Se a primeira luta acabou rápido contra seu time: Deadpool in Your Area > pistolas > The Ban Hammer.',
        'Contra brawl/dive: Hazardous Hijinks > Deadpool in Your Area > Magical Unicorn Shield.',
        'Em ataque com espaço aberto: The Ban Hammer cedo pode pegar suporte antes das ultimates inimigas existirem.',
      ],
      ultimates: [
        {
          stance: 'Pistolas',
          name: 'The Ban Hammer',
          bestUse:
            'Pick isolado e controle de alvo hyperativo. Escolha suporte, Duelist sem escape ou quem acabou de gastar cooldown.',
          execution:
            'Ative de média distância: você ganha 300 HP bônus e 35/s de cura por 8s. O alvo tauntado é punido quando erra habilidade, então pressione sem entrar no meio de seis.',
          upgradeValue:
            'Evoluída, adiciona 25/s de dano contínuo e aumenta o HP por erro do alvo para 70. Boa cedo se você está chegando em S antes do lobby.',
        },
        {
          stance: 'Katanas',
          name: 'The Big Test',
          bestUse:
            'Teamfight agrupada, stall de objetivo e entrada quando seu time pode andar com você.',
          execution:
            'Ative perto do time: você ganha 400 HP, os aliados não recebem mais vida desde o patch 20261113, e a área dá 50/s de cura + 15% de velocidade. Complete o desafio com dash/hop para dobrar cura/velocidade.',
          upgradeValue:
            'Evoluída, mantém os 400 HP, converte 150% do dano causado em vida bônus e estende o buff pós-desafio para 8s. Evolua depois de dash/katana se a espada virou seu plano principal.',
        },
      ],
      dashGuide: {
        ability: 'Hazardous Hijinks - Vanguard',
        shortRule:
          'Dash bom atravessa o alvo e termina em lugar vivo. Dash ruim para no meio do time inimigo.',
        mechanics: [
          'Base: avança até 12m, causa 40 de dano e pode renovar o cooldown ao acertar, com limite.',
          'Upgraded: ganha 2 cargas, mantém refresh no acerto e adiciona bounce para reposicionar depois do contato.',
          'Use em diagonal na linha de frente. Acertar o canto do hitbox é melhor que entrar reto no centro do inimigo.',
        ],
        drills: [
          'Treine dash em formato de V: entra no alvo, quica para lateral, volta para aura.',
          'Contra dive, espere o inimigo gastar entrada. Dash nele depois, não antes.',
          'Com The Big Test ativo, priorize hits garantidos em alvos grandes para completar o desafio.',
        ],
      },
      patterns: [
        {
          title: 'Anti-dive de backline',
          steps: [
            'Fique um passo à frente dos seus Strategists.',
            'Quando o diver entra, ative Deadpool in Your Area.',
            'Dash atravessando o diver para cortar a rota dele.',
            'Pistolas enquanto ele tenta sair; shield se sua backline estiver sem cooldown.',
          ],
        },
        {
          title: 'Primeira luta agressiva',
          steps: [
            'Farm de pistola até S.',
            'Procure suporte sem mobilidade.',
            'Use The Ban Hammer cedo.',
            'Se gerar pick ou XP, evolua aura para segurar o contra-engage.',
          ],
        },
      ],
      mistakes: [
        'Abrir toda luta com dash sem rota de saída.',
        'Usar The Big Test longe do time e sem habilidades evoluídas para completar o desafio.',
        'Guardar ultimate com nota S enquanto a luta já está acabando.',
      ],
      evidence: ['official-deadpool', 'wiki-deadpool', 'destructoid-vanguard', 'reddit-upgrades', 'reddit-tankpool'],
    },
    duelist: {
      key: 'duelist',
      label: 'Duelist',
      nickname: 'DPSpool',
      health: '275 HP',
      difficulty: 'Muito alta: dive mecânico e punição rápida',
      job: 'Matar backline por janelas curtas, não trocar poke infinito com Duelist tradicional.',
      verdict:
        'Duelist Deadpool só vale quando você aceita jogar de assassino com espada. Se for ficar só de pistola, Tankpool ou Healpool entregam mais utilidade.',
      playstyle: [
        'Use pistolas e Headshot para iniciar contagem de estilo, mas a kill vem do pacote dash + hop + stab.',
        'Entre depois que o alvo gastou mobilidade. Deadpool tem cura passiva, mas 275 HP não perdoa entrada cedo.',
        'O [key:E] aqui é egoísta: reduz dano recebido e bagunça visão. Use para sobreviver dentro da backline, não para “buffar time”.',
      ],
      upgradePlan: [
        {
          rank: 1,
          spellNumber: 4,
          ability: 'Hazardous Hijinks',
          label: 'Dash de espada',
          baseEffect:
            '[key:RMB] de katana: 2 cargas, 12m, 40 de dano, renova ao acertar inimigo até 2 vezes.',
          upgradeEffect:
            'Remove o limite prático da cadeia enquanto você continuar acertando e adiciona bounce no contato.',
          fightNote:
            'É o motor do DPSpool. Acertou, continua a perseguição; errou, você fica sem mobilidade no pior lugar.',
          why:
            'É a diferença entre dar um pulo bonito e ser uma ameaça real. Upgraded, o dash pode continuar resetando enquanto acerta inimigo, virando ferramenta de chase e fuga.',
          sourceIds: ['official-deadpool', 'fandomwire-upgrades', 'reddit-upgrades'],
        },
        {
          rank: 2,
          spellNumber: 2,
          ability: 'Kick@$$ Katana',
          label: 'Katana primário',
          baseEffect:
            '[key:LMB] de katana: 40 por hit em melee, alcance de 4m.',
          upgradeEffect:
            'Sobe para 45 no primeiro golpe, 44 no segundo (quatro acertos de 11) e 45 no terceiro, com intervalo de 0,5s/0,43s/0,5s, e transforma Bunny Hop em preparação de stab crítico.',
          fightNote:
            'Depois do dash, é isso que fecha kill em alvo de 250-275 HP antes da cura inimiga estabilizar.',
          why:
            'A evolução deixa stabs critarem e transforma Bunny Hop em preparação de stab. Isso cria o dano que finaliza 250-275 HP.',
          swapWhen:
            'Se você está sendo impedido de entrar, pegue Headshot primeiro para farmar de longe.',
          sourceIds: ['official-deadpool', 'fandomwire-upgrades', 'reddit-upgrades'],
        },
        {
          rank: 3,
          spellNumber: 3,
          ability: 'Headshot!',
          label: 'Bobblehead ofensivo',
          baseEffect:
            '[key:RMB] de pistolas: projétil de ida e volta; 30 no arremesso, 25 no retorno, campo de 4m causando 15/s por 1s.',
          upgradeEffect:
            'Permite até 3 arremessos se você recapturar; o terceiro deixa campo de 2s e explode por 45.',
          fightNote:
            'Use para forçar movimentação antes do dive. Se o alvo gasta escape por causa do boneco, o dash fica livre.',
          why:
            'Com upgrade, vira ciclo de três arremessos e explosão final. Use antes de entrar para forçar movimento e criar acertos de estilo.',
          sourceIds: ['official-deadpool', 'gamesgg-guide', 'reddit-guide-ish'],
        },
        {
          rank: 4,
          spellNumber: 7,
          ability: 'Pop Quiz!',
          label: 'Ultimate de espada',
          baseEffect:
            '[key:Q] de katana: desafio de 12s; dá 25/s de cura e 15% de velocidade, depois 50/s e 30% se completar.',
          upgradeEffect:
            'Sobe a cura para 35/s (70/s após completar), inclui 15% de dano ao ativar e 30% após completar, dura 8s no pós-desafio e reseta todos os cooldowns exceto Healing Factor.',
          fightNote:
            'É a ult que vira luta para o Duelist: entrar perto, bater o desafio e usar o reset para matar ou sair.',
          why:
            'Seu spike de teamfight. O upgrade adiciona pacote maior de velocidade, cura e dano, além de reset de cooldowns quando você completa o desafio.',
          swapWhen:
            'Atrase se o inimigo tem muito controle ou se você não está completando desafios com consistência.',
          sourceIds: ['official-deadpool', 'fandomwire-upgrades'],
        },
        {
          rank: 5,
          spellNumber: 5,
          ability: 'Deadpool in Your Area',
          label: '[key:E] defensivo',
          baseEffect:
            '[key:E]: taunt/visão ruim em campo de 6m por 5s, 15/s de dano e 20% de redução de dano só para Deadpool.',
          upgradeEffect:
            'Sobe a redução pessoal para 35% e reforça o bloqueio visual de inimigos que permanecem no campo.',
          fightNote:
            'Aperte quando já entrou e o foco virou em você. Usar cedo demais avisa o alvo e não compra a saída.',
          why:
            'Aumenta sua redução de dano e pressiona visão em área. Bom depois que seu dano principal já está online.',
          sourceIds: ['official-deadpool', 'reddit-upgrades'],
        },
        {
          rank: 6,
          spellNumber: 1,
          ability: 'Dual Desert Eagles',
          label: 'Pistolas',
          baseEffect:
            '[key:LMB] de pistolas: 42 por hit, 30 balas, falloff começando em 18m e caindo para 80% em 30m.',
          upgradeEffect:
            'Sobe para 46 por tiro, 40 balas e projétil extra explosivo a cada 5 tiros.',
          fightNote:
            'Ajuda quando a entrada está proibida, mas não substitui o pacote dash/katana como condição de kill.',
          why:
            'Melhora poke e farm, mas não define a identidade do Duelist. Se esse vira seu primeiro upgrade todo jogo, talvez a role errada tenha sido escolhida.',
          sourceIds: ['official-deadpool', 'gamesgg-guide'],
        },
        {
          rank: 7,
          spellNumber: 6,
          ability: 'Skill Issue',
          label: 'Ultimate de pistola',
          baseEffect:
            '[key:Q] de pistolas: taunt em alvo único por 8s; cada habilidade que ele erra toma 60 de dano.',
          upgradeEffect:
            'Adiciona 25/s de dano contínuo e cada erro aplica 10% de vulnerabilidade, acumulando até 4 vezes.',
          fightNote:
            'Funciona melhor quando seu time pode focar o alvo marcado. Sozinha, depende demais do inimigo errar habilidade.',
          why:
            'Situacional para punir alvo que erra habilidade; menos consistente que Pop Quiz para abrir ou virar luta.',
          sourceIds: ['official-deadpool', 'gamesgg-guide'],
        },
      ],
      adaptations: [
        'Contra backline lenta: dash > katana > Pop Quiz.',
        'Contra muito controle ou hitscan olhando você: Headshot > dash > [key:E], jogando mais por poke e cleanup.',
        'Se seu time não cria espaço, evite forçar Duelist Deadpool. Ele é ótimo entrando segundo, ruim entrando sozinho.',
      ],
      ultimates: [
        {
          stance: 'Pistolas',
          name: 'Skill Issue',
          bestUse:
            'Punir um alvo móvel depois que ele gastou escape ou quando você quer forçar cooldown defensivo sem entrar corpo a corpo.',
          execution:
            'Marque um alvo por 8s. Cada habilidade que ele erra toma 60 de dano; seu trabalho é apertar o espaço para ele errar ou segurar habilidade e perder pressão.',
          upgradeValue:
            'Evoluída, adiciona 25/s de dano contínuo e 10% de vulnerabilidade por erro, até 4 stacks. Sobe de valor com foco coordenado.',
        },
        {
          stance: 'Katanas',
          name: 'Pop Quiz!',
          bestUse:
            'Dive de decisão: entrar, completar desafio com dash/hop e sair com cooldowns resetados.',
          execution:
            'Ative já perto da luta: recebe 25/s de cura e 15% de velocidade, depois 50/s e 30% se completar o desafio em 12s. Longe da luta, você gasta a janela andando.',
          upgradeValue:
            'Evoluída, adiciona 15% de dano ao ativar, 30% após completar, dura 8s e reseta cooldowns exceto Healing Factor.',
        },
      ],
      dashGuide: {
        ability: 'Hazardous Hijinks - Duelist',
        shortRule:
          'O dash não é botão de aproximar. É botão de confirmar alvo depois que o caminho de saída existe.',
        mechanics: [
          'Base: 2 cargas, 40 de dano, até 12m e refresh limitado ao acertar.',
          'Upgraded: pode renovar enquanto continuar conectando em inimigos, permitindo chase em cadeia.',
          'Bunny Hop reseta ao tocar inimigo ou parede e prepara o próximo stab, então dash e hop devem ser pensados juntos.',
        ],
        drills: [
          'Headshot no grupo, swap para espada, dash no suporte mais exposto.',
          'Depois do hit, Bunny Hop na parede ou no alvo para preparar stab crítico.',
          'Guarde uma rota lateral. Se o segundo dash não tem alvo, ele deve ser saída.',
        ],
      },
      patterns: [
        {
          title: 'Backline nightmare',
          steps: [
            'Arremesse Headshot para ocupar tela e gerar acerto.',
            'Troque para katanas antes do contato.',
            'Dash no suporte, Bunny Hop, stab.',
            'Ative [key:E] se for focado e use o reset para sair ou finalizar.',
          ],
        },
        {
          title: 'Pop Quiz limpo',
          steps: [
            'Espere seu Vanguard iniciar.',
            'Ative Pop Quiz já em alcance de dash.',
            'Priorize hit garantido em alvo grande se o suporte escapou.',
            'Com cooldown resetado, escolha: confirmar kill ou recuar.',
          ],
        },
      ],
      mistakes: [
        'Jogar como Soldier de pistola e deixar a espada só para desespero.',
        'Usar Pop Quiz antes da entrada do time.',
        'Achar que Healing Factor compensa stun, slow e foco coordenado.',
      ],
      evidence: ['official-deadpool', 'wiki-deadpool', 'fandomwire-upgrades', 'reddit-guide-ish', 'reddit-upgrades'],
    },
    strategist: {
      key: 'strategist',
      label: 'Strategist',
      nickname: 'Healpool',
      health: '275 HP',
      difficulty: 'Alta: suporte híbrido, não main healer puro',
      job: 'Sustentar com pistolas e zonas curtas enquanto pune dive e acelera lutas agrupadas.',
      verdict:
        'Strategist Deadpool é melhor como segundo suporte agressivo. Ele cura bastante quando acerta kits, mas não substitui sozinho um healer de volume constante.',
      playstyle: [
        'Fique na segunda linha. Pistolas curam no neutral; Bouncing Bobblehead e Deadpool in Your Area viram picos de cura quando a luta agrupa.',
        'Healing Hijinks e dash de peel. Você atravessa a briga para curar e interromper, não para virar Duelist no fundo inimigo.',
        'A melhor ultimate aqui é frequentemente Final Exam, porque o desafio é mais fácil de completar com Bobblehead e Healing Hijinks batendo em grupos.',
      ],
      upgradePlan: [
        {
          rank: 1,
          spellNumber: 3,
          ability: 'Bouncing Bobblehead',
          label: 'Bobblehead de cura/dano',
          baseEffect:
            '[key:RMB] de pistolas: projétil de ida e volta com 20/20 de dano, 40/40 de cura, campo de 4m com 10/s de dano e 50/s de cura por 1s.',
          upgradeEffect:
            'Aumenta cura/dano, permite terceiro arremesso com campo de 2s e explosão final de 20 de dano + 70 de cura.',
          fightNote:
            'É cura, poke, XP e estilo no mesmo botão. Jogue no maior grupo possível, não em alvo solo fora da briga.',
          why:
            'É o melhor primeiro upgrade porque multiplica acertos, cura, dano, XP e estilo. Também deixa Final Exam muito mais fácil de completar.',
          sourceIds: ['official-deadpool', 'dotesports-strategist', 'reddit-upgrades'],
        },
        {
          rank: 2,
          spellNumber: 1,
          ability: 'Dual Desert Eagles',
          label: 'Pistolas de cura',
          baseEffect:
            '[key:LMB] de pistolas: 25 de dano em inimigo ou 45 de cura por tiro em aliado, 30 balas.',
          upgradeEffect:
            'Sobe para 28 de dano, 50 de cura, 40 balas e projétil extra a cada 5 tiros com cura/dano em área.',
          fightNote:
            'É seu sustain de neutral. Mira ruim aqui faz o Healpool parecer fraco mesmo com bons cooldowns.',
          why:
            'Seu neutral depende delas. O upgrade aumenta cura por tiro, ammo e cria projéteis extras depois de sequência.',
          swapWhen:
            'Se a backline está sob dive constante, Healing Hijinks pode vir antes.',
          sourceIds: ['official-deadpool', 'dotesports-strategist', 'reddit-guide-ish'],
        },
        {
          rank: 3,
          spellNumber: 7,
          ability: 'Final Exam',
          label: 'Ultimate de espada',
          baseEffect:
            '[key:Q] de katana: cura aliados em 8m por 70/s; desafio de 12s, se completar sobe para 100/s por 6s.',
          upgradeEffect:
            'Cura inicial vai para 80/s, pós-desafio para 120/s, buff dura 8s e completar concede 300 HP bônus.',
          fightNote:
            'É a ultimate de segurar engage e objetivo. Ative perto do time e use Bobblehead/Healing Hijinks para completar rápido.',
          why:
            'É a resposta para ultimates de suporte inimigas: cura em área forte e, ao completar desafio, janela maior e bônus de sobrevivência.',
          swapWhen:
            'Se sua equipe joga muito espalhada, priorize Deadpool in Your Area antes.',
          sourceIds: ['official-deadpool', 'dotesports-strategist', 'reddit-upgrades'],
        },
        {
          rank: 4,
          spellNumber: 5,
          ability: 'Deadpool in Your Area',
          label: 'Zona de cura e dano',
          baseEffect:
            '[key:E]: campo de 6m por 5s; aplica taunt/visão ruim, 10/s de dano e 60/s de cura para aliados.',
          upgradeEffect:
            'Sobe a cura para 70/s e adiciona 20% de dano boost para aliados na zona.',
          fightNote:
            'Use quando a luta está agrupada. Em time espalhado, esse upgrade perde muito valor.',
          why:
            'Base já cura 60/s na área. Upgraded sobe a cura e adiciona 20% de dano boost, excelente para combo com Duelists.',
          sourceIds: ['official-deadpool', 'reddit-upgrades'],
        },
        {
          rank: 5,
          spellNumber: 4,
          ability: 'Healing Hijinks',
          label: 'Dash de cura',
          baseEffect:
            '[key:RMB] de katana: 2 cargas, dash de 12m, 30 de dano e 45 de cura em área de 5m.',
          upgradeEffect:
            'Sobe para 40 de dano, 55 de cura, raio de cura de 8m e bounce/refresh ao acertar inimigo.',
          fightNote:
            'É dash de peel. Cruze aliado ferido e inimigo junto; perseguir kill isolada deixa o time sem cura.',
          why:
            'Excelente contra dive e brawl. Com upgrade, aumenta raio de cura para 8m e melhora a cura por hit.',
          swapWhen:
            'Suba para primeiro ou segundo contra Spider-Man, Black Panther, Wolverine ou qualquer dive repetido.',
          sourceIds: ['official-deadpool', 'dotesports-strategist', 'reddit-upgrades'],
        },
        {
          rank: 6,
          spellNumber: 2,
          ability: 'Kick@$$ Katana',
          label: 'Katana de cura próxima',
          baseEffect:
            '[key:LMB] de katana: 30 por hit, e cada acerto cura aliados próximos em 5m por 32.',
          upgradeEffect:
            'Sobe para 35 no primeiro golpe, 32 no segundo (quatro acertos de 8) e 35 no terceiro, cura 35 por acerto, amplia a cura para 8m e prepara stab crítico com Healing Hop.',
          fightNote:
            'Boa em brawl colado, ruim se seu time joga aberto. Não force melee só para justificar o upgrade.',
          why:
            'Aumenta cura/alcance em melee, mas você não quer depender de melee para manter time vivo.',
          sourceIds: ['official-deadpool'],
        },
        {
          rank: 7,
          spellNumber: 6,
          ability: 'Pwnage Pound',
          label: 'Ultimate de pistola',
          baseEffect:
            '[key:Q] de pistolas: taunt por 8s; aliados em 8m recebem 80/s de cura, e cada habilidade errada pelo alvo gera 60 de dano nele e 80 de cura extra.',
          upgradeEffect:
            'Sobe a cura contínua para 100/s e a cura por erro para 90.',
          fightNote:
            'É a ult segura de Healpool: use contra diver ou alvo que seu time já está olhando quando Final Exam seria suicídio.',
          why:
            'Segura e fácil de usar, mas menos decisiva que Final Exam em luta grande. Boa quando entrar de espada é suicídio.',
          sourceIds: ['official-deadpool', 'dotesports-strategist'],
        },
      ],
      adaptations: [
        'Se o inimigo dive sua backline: Bouncing Bobblehead > Healing Hijinks > pistolas.',
        'Se seu time agrupa em brawl: Bobblehead > Final Exam > Deadpool in Your Area.',
        'Se seus Duelists jogam espalhados, priorize pistolas e Pwnage Pound, porque a zona perde valor.',
      ],
      ultimates: [
        {
          stance: 'Pistolas',
          name: 'Pwnage Pound',
          bestUse:
            'Opção segura quando você não pode entrar de espada. Boa para manter cura sem se expor e punir alvo que insiste no dive.',
          execution:
            'Use no alvo pressionando seu time. Por 8s, aliados em 8m recebem 80/s de cura; se o alvo erra habilidade, ele toma 60 e seu time recebe cura extra.',
          upgradeValue:
            'Evoluída, sobe a cura contínua para 100/s e a cura por erro para 90. Evolua cedo só se Final Exam for morte certa.',
        },
        {
          stance: 'Katanas',
          name: 'Final Exam',
          bestUse:
            'Teamfight no objetivo, contra engage inimigo ou resposta a ultimates de dano em área.',
          execution:
            'Ative perto do time: cura aliados em 8m por 70/s. Complete o desafio com Bobblehead e Healing Hijinks para subir a cura para 100/s.',
          upgradeValue:
            'Evoluída, cura 80/s ao ativar, 120/s após o desafio, dura 8s e completar concede 300 HP bônus ao grupo.',
        },
      ],
      dashGuide: {
        ability: 'Healing Hijinks - Strategist',
        shortRule:
          'Dash de suporte bom atravessa uma linha de aliados. Se só você recebeu cura, foi dash egoísta.',
        mechanics: [
          'Base: 2 cargas, até 12m, 30 de dano e 45 de cura em área próxima.',
          'Upgraded: 40 de dano, 55 de cura e campo de cura de 8m ao acertar.',
          'Também ajuda a completar Final Exam, então guardar uma carga para a ultimate vale mais que poke aleatório.',
        ],
        drills: [
          'Use em diagonal passando por aliado ferido e inimigo ao mesmo tempo.',
          'Contra dive, dash depois que o diver entrou, para curar aliado e reposicionar você.',
          'Com Final Exam, combine Bobblehead + dash em grupo para completar o desafio rapidamente.',
        ],
      },
      patterns: [
        {
          title: 'Cura de briga agrupada',
          steps: [
            'Pistolas no aliado mais exposto.',
            'Bouncing Bobblehead no centro da luta.',
            'Deadpool in Your Area quando inimigos atravessam sua linha.',
            'Healing Hijinks para resetar posição e completar cura.',
          ],
        },
        {
          title: 'Final Exam consistente',
          steps: [
            'Espere dois ou mais aliados estarem na área.',
            'Ative Final Exam de katanas.',
            'Troque para pistolas se precisar mirar Bobblehead melhor.',
            'Arremesse Bobblehead no maior grupo e dash através da luta.',
          ],
        },
      ],
      mistakes: [
        'Escolher Healpool como único suporte de sustain e jogar espalhado.',
        'Gastar Healing Hijinks para perseguir kill enquanto seu Duelist está morrendo atrás.',
        'Usar Final Exam longe dos aliados ou sem Bobblehead disponível.',
      ],
      evidence: ['official-deadpool', 'wiki-deadpool', 'dotesports-strategist', 'reddit-upgrades', 'reddit-guide-ish'],
    },
  },
  sources: [
    {
      id: 'official-deadpool',
      kind: 'official',
      title: 'Deadpool - página oficial de habilidades',
      url: 'https://www.marvelrivals.com/20260115/41360_1281973.html',
      author: 'Marvel Rivals / NetEase',
      published: '2026-01-15',
      confidence: 'alta',
      takeaways: [
        'Confirma Deadpool em Vanguard, Duelist e Strategist, com kits e upgrades separados e habilidade de Team-Up Comical Chaos com Jeff.',
        'Mostra Maximum Flair, Upgrade!, Healing Factor, Deadpool in Your Area e os valores de dash, zonas, cooldowns, curas e ultimates.',
        'Base oficial primária para nomes de habilidades, controles, dano, cura, alcance e duração.',
      ],
    },
    {
      id: 'official-deadpool-sheet',
      kind: 'official',
      title: 'Deadpool - Ficha Oficial (window.__HERO_DATA__)',
      url: 'https://www.marvelrivals.com/heroes/3fwwmrinftem5/index.html',
      confidence: 'alta',
      published: '2026-11-28 (releitura)',
      takeaways: [
        'Vida por role: Vanguard 500 (450 em katanas), Duelist 275 e Strategist 275.',
        'The Ban Hammer: 300 de vida bônus na ativação, 35/s de cura, 35 de dano e 60 de vida por habilidade errada do alvo, 60s de recarga.',
        'The Big Test: 400 de vida bônus só para o Deadpool, 50/s → 100/s de cura, 15% → 30% de velocidade; o aprimorado eleva a conversão dano/vida para 150% e o buff pós-desafio para 8s.',
        'Dual Desert Eagles: 36 por tiro no Vanguard (falloff 15m → 75% em 30m), 42 no Duelist (18m → 80%), 25 de dano/45 de cura no Strategist; aprimoradas sobem para 40, 46 e 28/50.',
        'Pop Quiz!: 25/s → 50/s de cura e 15% → 30% de velocidade; aprimorado 35/s → 70/s e +15%/+30% de dano.',
        'Magical Unicorn Shield: 300 de vida na invocação (400 aprimorado), 4s de duração e 12s de recarga.',
        'Healing Factor: 25/s passivo, 50/s quando ativado por mais de 200 de dano em 2s; 45s no Vanguard/Duelist e 30s no Strategist.',
        'Kick@$$ Katana (releitura de 28/11/2026): base com 30 no primeiro golpe (Vanguard/Strategist) e 40 (Duelist), três golpes por combo em 4m; a versão aprimorada imprime o combo golpe a golpe — 35/32/35 no Vanguard e no Strategist e 45/44/45 no Duelist, com o segundo golpe em quatro acertos (8 ou 11 cada) e intervalo de 0,5s/0,43s/0,5s.',
      ],
    },
    {
      id: 'wiki-deadpool',
      kind: 'database',
      title: 'Deadpool - The Marvel Rivals Wiki (wiki.gg)',
      url: 'https://marvelrivals.wiki.gg/wiki/Deadpool',
      published: '2026-02-25',
      confidence: 'alta',
      takeaways: [
        'Confirma que Deadpool é um herói de role variável e que o time só pode ter um Deadpool apesar das três versões técnicas.',
        'Direciona para páginas dedicadas de Vanguard, Duelist e Strategist, úteis para conferir variações de moveset e nomes.',
        'Registra o Team-Up Mr. Pool\'s Interdimensional Toybox/Comical Chaos com Jeff e Elsa; a página oficial aberta detalha o bônus de Jeff.',
      ],
    },
    {
      id: 'destructoid-vanguard',
      kind: 'guide',
      title: 'Best upgrade order for Vanguard Deadpool',
      url: 'https://www.destructoid.com/best-upgrade-order-for-vanguard-deadpool-in-marvel-rivals/',
      author: 'Kacee Fay',
      published: '2026-01-21',
      confidence: 'media',
      takeaways: [
        'Prioriza Hazardous Hijinks, Deadpool in Your Area e pistolas para Tankpool.',
        'Valoriza The Big Test acima de The Ban Hammer em leitura mais orientada a proteção de time.',
        'Útil como contraponto a discussões recentes que preferem gun ultimate cedo.',
      ],
    },
    {
      id: 'dotesports-strategist',
      kind: 'guide',
      title: 'How to play Strategist Deadpool',
      url: 'https://dotesports.com/marvel/news/marvel-rivals-strategist-deadpool-guide',
      author: 'Edward Strazd',
      published: '2026-01-20',
      confidence: 'media',
      takeaways: [
        'Define Healpool como suporte secundário, melhor ao lado de healer forte.',
        'Recomenda Bouncing Bobblehead primeiro e pistolas depois para estabilizar cura.',
        'Explica que Final Exam ganha muito valor quando o desafio é completado.',
      ],
    },
    {
      id: 'gamesgg-guide',
      kind: 'guide',
      title: 'Deadpool Marvel Rivals Guide: Master the Triple-Role Merc',
      url: 'https://games.gg/marvel-rivals/guides/deadpool-marvel-rivals-guide/',
      author: 'Mostafa Salem',
      published: '2026-03-25',
      confidence: 'media',
      takeaways: [
        'Enfatiza que Deadpool escala por estilo e XP, dois sistemas que punem morte e upgrades errados.',
        'Chama atenção para selfie após finalizações como ganho real de XP e segurança curta.',
        'Boa fonte para macro: trocar role no spawn e ler composição antes da próxima luta.',
      ],
    },
    {
      id: 'fandomwire-upgrades',
      kind: 'guide',
      title: 'Best Upgrade Order for Deadpool in all roles',
      url: 'https://fandomwire.com/marvel-rivals-best-upgrade-order-for-deadpool/',
      published: '2026-04',
      confidence: 'media',
      takeaways: [
        'Defende DPSpool por identidade de espada: katana e dash antes de upgrades de poke.',
        'Destaca que Hazardous Hijinks upgraded permite cadeia de resets em alvos conectados.',
        'Ajuda a separar Duelist Deadpool de uma rota passiva de pistolas.',
      ],
    },
    {
      id: 'reddit-upgrades',
      kind: 'forum',
      title: 'Discussão: What order do yall get your upgrades in?',
      url: 'https://www.reddit.com/r/DeadpoolMarvelRivals/comments/1ss0hvc/what_order_do_yall_get_your_upgrades_in/',
      published: '2026-04',
      confidence: 'em disputa',
      takeaways: [
        'Mains divergem por role, mapa e comfort pick, mas repetem padrões: Tankpool com gun ult/aura, Healpool com bobblehead, DPSpool com dash/sword.',
        'Há forte consenso de que upgrade deve responder a composição inimiga, especialmente dive contra Healpool.',
        'Discussão recente reforça que Deadpool pune ordem fixa: o valor real vem de comprar a resposta que a próxima fight exige.',
        'Fonte de meta viva, não de valor numérico oficial.',
      ],
    },
    {
      id: 'reddit-guide-ish',
      kind: 'forum',
      title: 'Discussão: For anyone struggling to make Deadpool work',
      url: 'https://www.reddit.com/r/marvelrivals/comments/1qgobyt/for_anyone_struggling_to_make_deadpool_work_i/',
      published: '2026-01',
      confidence: 'em disputa',
      takeaways: [
        'Relatos de main apontam dash + bobblehead como rota forte para ameaçar backline.',
        'Comentários reforçam Healpool como híbrido, muitas vezes melhor como segundo ou terceiro suporte.',
        'Bom para detectar divergências práticas que guias iniciais não capturam.',
      ],
    },
    {
      id: 'reddit-tankpool',
      kind: 'forum',
      title: 'Discussão: I\'m working on learning Tankpool. Can I get some tips?',
      url: 'https://www.reddit.com/r/DeadpoolMarvelRivals/comments/1s7azvq/im_working_on_learning_tankpool_can_i_get_some/',
      published: '2026-05',
      confidence: 'em disputa',
      takeaways: [
        'Top comments recentes priorizam gun ult, [key:E], pistolas e dash para Tankpool, com variação se o time perde a primeira luta rápido.',
        'Há relato de teste prático questionando a redução de dano base do [key:E], apesar de a página oficial listar 20%; por isso o guia trata a versão evoluída como o ponto realmente confiável de proteção coletiva.',
        'Reforça o macete de farmar ultimate batendo em Vanguards grandes e usar pistolas como identidade principal do Tankpool.',
      ],
    },
    {
      id: 'video-transcripts-pending',
      kind: 'video-transcript',
      title: 'Transcrições de guias em vídeo',
      url: 'https://www.youtube.com/results?search_query=Marvel+Rivals+Deadpool+guide',
      confidence: 'pendente',
      takeaways: [
        'Slot reservado para transcrições de VODs/guias, com resumo, timestamps e confiança.',
        'Não há transcrição validada nesta primeira carga; o app não inventa recomendação de vídeo sem texto auditável.',
        'Próximo enriquecimento deve capturar vídeos de mains/coach e converter para evidências por role.',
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
        'Confirma os dois Team-Ups ativos do Deadpool na Temporada 10: o passivo com Hela (conhecido como Hel-Yeah, Honey) e Gumbo Chimichangas (parceiro Gambit).',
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
        'Recomenda o Team-Up com Hela (Hel-Yeah, Honey) como o mais forte do Deadpool.',
        'Destaca que o efeito é passivo e que, com Hela, os dois ramos de arma recebem um upgrade extra.',
      ],
    },
    {
      id: 'insider-gaming-teamups',
      kind: 'guide',
      title: 'Every New Team-up Ability In Marvel Rivals Season 9 — Insider Gaming',
      url: 'https://insider-gaming.com/every-new-team-up-ability-in-marvel-rivals-season-9-base-enhanced-effects/',
      author: 'Charlie Champion',
      published: '2026-07-10',
      confidence: 'media',
      takeaways: [
        'Tabela completa de efeitos base e aprimorados por papel, incluindo os Team-Ups de Deadpool, Elsa e dos heróis sem guia dedicado.',
        'Confirma Gumbo Chimichangas com salto cinético e anel de chimichangas, e o Stun no pouso quando Gambit está no time.',
      ],
    },
  ],
  sourceCoverage: [
    {
      kind: 'official',
      label: 'Oficial',
      count: 3,
      status: 'Ficha oficial atual (__HERO_DATA__) define vida e números por stance; página de Team-Up confirma o passivo com Hela e Gumbo Chimichangas na Temporada 11.',
    },
    {
      kind: 'database',
      label: 'Wiki/Database',
      count: 1,
      status: 'wiki.gg verificada como database; números finais cruzados com a página oficial.',
    },
    {
      kind: 'guide',
      label: 'Guias',
      count: 6,
      status: 'Usados para macro, rotas, conflitos de prioridade e escolha de Team-Up (Gamelevate e Insider Gaming incluídos).',
    },
    {
      kind: 'forum',
      label: 'Fórum',
      count: 3,
      status: 'Usado para meta recente e adaptações situacionais.',
    },
    {
      kind: 'video-transcript',
      label: 'Vídeos',
      count: 0,
      status: 'Modelo pronto; falta transcrição validada.',
    },
  ],
}
