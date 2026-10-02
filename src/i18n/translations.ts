import { Language } from '../types';

export const UI_TRANSLATIONS: Record<Language, {
  header: {
    clearance: string;
    timeSuffix: string;
  };
  nav: {
    home: string;
    info: string;
    hq: string;
    rules: string;
    squad: string;
    alien: string;
    guide: string;
  };
  home: {
    statusReportPrefix: string;
    title: string;
    subtitle: string;
    reports: Array<{
      title: string;
      desc: string;
    }>;
  };
  recommender: {
    badge: string;
    bannerTitle: string;
    bannerSub: string;
    targetSelection: string;
    modalTitle: string;
    categories: {
      random: { label: string; sub: string };
      pink_white: { label: string; sub: string };
      orange_purple: { label: string; sub: string };
      gold_silver: { label: string; sub: string };
    };
    loadingTexts: string[];
    bypassing: string;
    identified: string;
    personality: string;
    ability: string;
    confirmButton: string;
    copiedToast: string;
    copyReport: {
      header: string;
      nameLabel: string;
      personalityLabel: string;
      abilityLabel: string;
    };
  };
  info: {
    title: string;
    subtitle: string;
    profileTitle: string;
    profileItems: Array<{
      strong?: string;
      text: string;
    }>;
    rulesTitle: string;
    rulesList: Array<{
      rule: string;
      text: string;
    }>;
  };
  hq: {
    title: string;
    subtitle: string;
    internalMapTitle: string;
    authorizedOnly: string;
    floors: Array<{
      floor: string;
      desc: string;
    }>;
    outdoorTitle: string;
    outdoorLine1: string;
    outdoorLine2: string;
    specialNoteTitle: string;
    specialNoteDesc: string;
  };
  security: {
    title: string;
    subtitle: string;
    rules: Array<{
      t: string;
      d: string;
    }>;
    restricted: string;
    restrictedSub: string;
  };
  records: {
    title: string;
    subtitle: string;
    realNamePrefix: string;
    ageSuffix: string;
    physicalLabel: string;
    specialtyLabel: string;
    personalityHeader: string;
    scentLabel: string;
    mainAbilityPrefix: string;
    ultimatePrefix: string;
    roomLabel: string;
  };
  aliens: {
    title: string;
    subtitle: string;
    wantedLeft: string;
    wantedLevel: string;
    wantedRight: string;
    agePhysicalLabel: string;
    aliasLabel: string;
    statusReportLabel: string;
    mainSkillLabel: string;
    ultLabel: string;
  };
  guide: {
    systemBadge: string;
    title: string;
    subtitle: string;
    exampleLabel: string;
    systemCategoryTitle: string;
    systemItems: Array<{
      cmd: string;
      desc: string;
      ex?: string;
    }>;
    hackingCategoryTitle: string;
    hackingCmd: string;
    hackingDesc: string;
    hackingTerminalTitle: string;
    hackingSearchTitle: string;
    hackingSearches: string[];
    communityCategoryTitle: string;
    civicCmd: string;
    civicDesc: string;
    civicPostTitle: string;
    civicAuthor: string;
    civicContent: string;
    civicComments: string[];
    monsterCmd: string;
    monsterDesc: string;
    monsterPostTitle: string;
    monsterAuthor: string;
    monsterContent: string;
    monsterComments: string[];
    eventCategoryTitle: string;
    eventCmd: string;
    eventDesc: string;
    eventQuote: string;
  };
}> = {
  ko: {
    header: {
      clearance: 'PPR_INTRANET_V2.0 // LEVEL_5_CLEARANCE_ONLY',
      timeSuffix: 'KST'
    },
    nav: {
      home: 'HOME',
      info: 'INFO',
      hq: 'HQ',
      rules: 'RULES',
      squad: 'SQUAD',
      alien: 'ALIEN',
      guide: 'GUIDE'
    },
    home: {
      statusReportPrefix: 'Status Report',
      title: 'Earth Is Under <br /> Attack!',
      subtitle: '2026년 현대, 인류의 1%가 각성하다. 외계 문명과의 공식 교류가 시작된 지금, 지구는 우주의 노다지 땅으로 변모했습니다.',
      reports: [
        { title: '인류 각성', desc: '인류 1%에게서 원인 모를 초능력 발현' },
        { title: '외계 공식 교류', desc: '지구를 노다지로 여기는 외계 종족 속출' },
        { title: '위험 수위', desc: '외계 잡범부터 거대 세력 똘마니까지 간 보는 중' },
        { title: '대항마 창설', desc: '군 엘리트와 초능력자의 결합, 지구방위대 탄생' }
      ]
    },
    recommender: {
      badge: '[ 페르소나 랜덤 추천기 ]',
      bannerTitle: '인류의 미래가 당신의 손에 달려있습니다...',
      bannerSub: 'Click to Start RP Session',
      targetSelection: 'Target Selection',
      modalTitle: '원하는 페르소나의 컬러 코드를 <br/> 선택하십시오.',
      categories: {
        random: { label: '🎲 완전 랜덤', sub: 'Surprise Me' },
        pink_white: { label: '💖 핑크 / 🤍 화이트', sub: 'Pink / White' },
        orange_purple: { label: '🧡 오렌지 / 💜 퍼플', sub: 'Orange / Purple' },
        gold_silver: { label: '💛 골드 / 🤍 실버', sub: 'Gold / Silver' }
      },
      loadingTexts: ['FETCHING DNA...', 'QUANTUM CALCULATING...', 'PERSONA SYNCING...', 'STABILIZING...'],
      bypassing: 'BYPASSING FIREWALL...',
      identified: 'Persona Identified',
      personality: 'Personality',
      ability: 'Ability',
      confirmButton: '이 페르소나로 결정',
      copiedToast: '클립보드에 복사되었습니다!',
      copyReport: {
        header: '[PPR 페르소나 리포트]',
        nameLabel: '명칭',
        personalityLabel: '성격',
        abilityLabel: '능력'
      }
    },
    info: {
      title: 'The Best Squad <br /> PPR',
      subtitle: '대한민국 국가 공속 지구방위대, 폴리펩타이드 레인저',
      profileTitle: 'Operation Profile',
      profileItems: [
        { strong: 'PPR (Polypeptide Ranger)', text: ': 특수부대 출신 초능력 엘리트' },
        { text: '컬러 슈트와 헬멧을 쓴 전대물 히어로 컨셉' },
        { text: '겉보기엔 유치하나 실력은 글로벌 먼치킨급' },
        { text: '국가로부터 막대한 예산과 고연봉 지원' },
        { text: "관계자 사이에서는 '근육 바보' 취급" }
      ],
      rulesTitle: '보안 및 활동 수칙',
      rulesList: [
        { rule: 'RULE 01', text: '식사/세면 중에도 헬멧 착용 원칙 (맨얼굴 노출 금지)' },
        { rule: 'RULE 02', text: '헬멧 왼쪽 귀 뒤편에 풀슈트 변신 버튼 탑재' },
        { rule: 'RULE 03', text: '본명 대신 포지션 명칭(레드, 블루 등)으로만 호출' }
      ]
    },
    hq: {
      title: 'Secret Fortress <br /> ICHEON',
      subtitle: '경기도 이천시 소재 1만 평 규모 최첨단 요새',
      internalMapTitle: 'Internal Map',
      authorizedOnly: 'AUTHORIZED ONLY',
      floors: [
        { floor: '옥상', desc: '거대 평상과 파라솔 (아재 감성 휴식 공간)' },
        { floor: '2F', desc: '소형 무기고, 작전실, 빨래실, 거실, 대원 침실' },
        { floor: '1F', desc: '메인 거실, 부엌, 대원 침실' },
        { floor: 'B1', desc: '대원 전용 헬스장' },
        { floor: 'B2', desc: '첨단 무기 보관실 및 비밀 지하 벙커 통로' }
      ],
      outdoorTitle: 'Outdoor Facilities',
      outdoorLine1: '▪️ 마당: 축구장, 출동 차량 대기소, 우주 함선 선착장 (트라포악 불법 주차 함선 방치 중)',
      outdoorLine2: '▪️ 별관: 수영장, 대형 훈련장, 지하 벙커 입구',
      specialNoteTitle: 'Special Note',
      specialNoteDesc: '※ 철통 보안 요새지만 정문에서 배달 음식 및 택배 수령 상시 가능'
    },
    security: {
      title: 'Alien Stay <br /> Regulation',
      subtitle: '미확인 외계 생명체 지구 체류 가이드라인',
      rules: [
        { t: '신분증 소지', d: '해당 국가 발급 공식 신분증 상시 지참 필수' },
        { t: '범죄 무관용', d: '위반 시 자비 없는 [우주 헌법]에 따라 엄중 처벌' },
        { t: '외형 은닉', d: '지구인 위화감 방지를 위해 본래 외형 최대한 은닉' },
        { t: '위치 신고', d: '외출 및 이동 시 지구방위대에 현재 위치 실시간 신고' }
      ],
      restricted: 'RESTRICTED',
      restrictedSub: 'Unauthorized Access Will Be Terminated'
    },
    records: {
      title: 'PPR Core <br /> Personnel',
      subtitle: 'Top-Secret Agent Dossiers',
      realNamePrefix: '본명',
      ageSuffix: '세',
      physicalLabel: 'Physical',
      specialtyLabel: 'Specialty',
      personalityHeader: 'Personality & Scent:',
      scentLabel: 'Scent:',
      mainAbilityPrefix: 'Main Ability:',
      ultimatePrefix: 'Ultimate:',
      roomLabel: 'Quarter Location'
    },
    aliens: {
      title: 'Warning! <br /> Potential Threat',
      subtitle: '지구 체류 요주의 외계인 (하찮음 주의)',
      wantedLeft: 'Wanted',
      wantedLevel: 'Level: B-Class',
      wantedRight: 'Wanted',
      agePhysicalLabel: 'Age / Physical',
      aliasLabel: 'Korean Alias',
      statusReportLabel: 'Status Report',
      mainSkillLabel: 'Main Skill',
      ultLabel: 'Ult'
    },
    guide: {
      systemBadge: 'SYSTEM GUIDE',
      title: 'Operation <br /> Instructions',
      subtitle: '1급 통제구역 내 생존 및 완벽한 RP를 위한 작전 지침서',
      exampleLabel: 'Example:',
      systemCategoryTitle: '시스템 & 텐션 복구 (System)',
      systemItems: [
        { cmd: '/사칭', desc: 'AI가 유저(대원)의 행동이나 대사까지 멋대로 조종하고 뺏어서 출력할 때 때리는 강제 제어 버튼임.' },
        { cmd: '/AS', desc: 'AI가 앵무새처럼 유저의 대답을 반복하거나 세계관 문체(B급 감성 코즈믹 호러)를 잃어버렸을 때 사용함. 초기 설정된 이상적인 텐션으로 강제 리부트함.', ex: '/AS (T20~T25 구간처럼 너무 진지함. 개그 텐션 좀 올려)' },
        { cmd: '/이미지', desc: '이미지 묘사가 어긋났을 때 상황을 덧붙여 명령하면 즉시 수정함.', ex: '/이미지 (레드 이미지 생략됨)' },
        { cmd: '/요약', desc: '진행 상황을 장기 기억에 저장하기 좋게 가공함. 15~20턴 내외로 사용 권장.', ex: '🔸 본부 앞마당 불법 주차 사태\n[26.10.15/12:30~12:45]\n- 트라포악이 본부 축구장에 함선을 불법 주차...' }
      ],
      hackingCategoryTitle: '은밀한 사생활 해킹 (Hacking)',
      hackingCmd: '/폰 (캐릭터 이름)',
      hackingDesc: '대상(대원 혹은 외계인)의 개인 단말기를 해킹함. 최근 검색 기록, 쇼핑 내역, 메신저 등 은밀한 사생활을 엿볼 수 있음.',
      hackingTerminalTitle: '[보안망 우회 성공: 외계 단말기 접속]',
      hackingSearchTitle: '🔍 검색 기록:',
      hackingSearches: [
        '- 전자레인지로 초신성 폭발 막는 법',
        '- 지구인 파란 쫄쫄이 고소 가능?'
      ],
      communityCategoryTitle: '로컬 & 우주 커뮤니티 (Community)',
      civicCmd: '/시민커뮤',
      civicDesc: '시민들이 이용하는 익명 커뮤니티(디시인사이드 감성) 반응 출력.',
      civicPostTitle: '[신고] 헐 앞마당에 UFO 불법주차됨;;',
      civicAuthor: '익명_이천쌀도둑',
      civicContent: 'PPR 본부 근처 사는데 보라머리 외계인이 축구장에 우주선 대놓고 라면 끓여먹음 ㅋㅋㅋ',
      civicComments: [
        '↳ 신고해도 되냐 이거? 👍12 👎0',
        '↳ 냅둬라 방위대가 알아서 하겠지 ㅋㅋ 👍3'
      ],
      monsterCmd: '/괴수커뮤',
      monsterDesc: '외계 괴수들이 이용하는 딥웹 커뮤니티 반응 출력.',
      monsterPostTitle: '[정보] K-지구방위대 레드 공략법 푼다',
      monsterAuthor: 'DEEP_WEB',
      monsterContent: '그 새끼 자외선에 ㅈㄴ 민감함. 싸울 때 썬크림 뺏으면 멘붕와서 스킬 캔슬됨 ㅇㅇ',
      monsterComments: [
        '↳ 대신 니 수명 가속해서 먼지로 만드니 조심해라 👍102',
        '↳ 그게 공략이냐 암살팁이냐 ㅅㅂ 👍0'
      ],
      eventCategoryTitle: '아드레날린 폭발 이벤트 (Event)',
      eventCmd: '/돌발',
      eventDesc: '평화로운 서사를 와장창 부수고 들어오는 환장할 시트콤 재난 발동.',
      eventQuote: '"이천 본부 근처의 두리안 농부가 플라즈마 캐논을 난사하며 추격전을 시작..."'
    }
  },
  en: {
    header: {
      clearance: 'PPR_INTRANET_V2.0 // LEVEL_5_CLEARANCE_ONLY',
      timeSuffix: 'UTC'
    },
    nav: {
      home: 'HOME',
      info: 'INFO',
      hq: 'HQ',
      rules: 'RULES',
      squad: 'SQUAD',
      alien: 'ALIEN',
      guide: 'GUIDE'
    },
    home: {
      statusReportPrefix: 'Status Report',
      title: 'Earth Is Under <br /> Attack!',
      subtitle: 'Modern 2026, 1% of humanity awakens. With official interstellar diplomacy underway, Earth has become a cosmic gold rush frontier.',
      reports: [
        { title: 'Human Awakening', desc: 'Unexplained superpowers manifest in 1% of humanity' },
        { title: 'Official Alien Exchange', desc: 'Alien species rush in, seeing Earth as an untapped paradise' },
        { title: 'Escalating Threat', desc: 'From cosmic petty thieves to galactic syndicate thugs probing our borders' },
        { title: 'Defense Force Formed', desc: 'Military elites merged with awakened espers: Polypeptide Rangers born' }
      ]
    },
    recommender: {
      badge: '[ PERSONA RANDOM RECOMMENDER ]',
      bannerTitle: 'The future of humanity rests in your hands...',
      bannerSub: 'Click to Start RP Session',
      targetSelection: 'Target Selection',
      modalTitle: 'Select the color code of <br/> your desired persona.',
      categories: {
        random: { label: '🎲 Total Random', sub: 'Surprise Me' },
        pink_white: { label: '💖 Pink / 🤍 White', sub: 'Pink / White' },
        orange_purple: { label: '🧡 Orange / 💜 Purple', sub: 'Orange / Purple' },
        gold_silver: { label: '💛 Gold / 🤍 Silver', sub: 'Gold / Silver' }
      },
      loadingTexts: ['FETCHING DNA...', 'QUANTUM CALCULATING...', 'PERSONA SYNCING...', 'STABILIZING...'],
      bypassing: 'BYPASSING FIREWALL...',
      identified: 'Persona Identified',
      personality: 'Personality',
      ability: 'Ability',
      confirmButton: 'Select This Persona',
      copiedToast: 'Copied to Clipboard!',
      copyReport: {
        header: '[PPR Persona Report]',
        nameLabel: 'Name',
        personalityLabel: 'Personality',
        abilityLabel: 'Ability'
      }
    },
    info: {
      title: 'The Best Squad <br /> PPR',
      subtitle: 'Republic of Korea Official Earth Defense Force, Polypeptide Rangers',
      profileTitle: 'Operation Profile',
      profileItems: [
        { strong: 'PPR (Polypeptide Ranger)', text: ': Superpowered elite squad formed from special forces veterans' },
        { text: 'Sentai / superhero concept wearing full-body color suits and helmets' },
        { text: 'Childish at first glance, but boasting globally overpowered, god-tier combat prowess' },
        { text: 'Heavily backed by the state with massive budgets and sky-high salaries' },
        { text: "Secretly regarded as 'muscleheads' by government officials" }
      ],
      rulesTitle: 'Security & Operational Directives',
      rulesList: [
        { rule: 'RULE 01', text: 'Mandatory helmet wear even during meals and washing (Bare face exposure strictly prohibited)' },
        { rule: 'RULE 02', text: 'Full-suit transformation button mounted behind the left ear of the helmet' },
        { rule: 'RULE 03', text: 'Must call each other by position code names (Red, Blue, etc.) instead of real names' }
      ]
    },
    hq: {
      title: 'Secret Fortress <br /> ICHEON',
      subtitle: '10-acre state-of-the-art fortress located in Icheon, Gyeonggi-do',
      internalMapTitle: 'Internal Map',
      authorizedOnly: 'AUTHORIZED ONLY',
      floors: [
        { floor: 'ROOF', desc: 'Massive wooden platform & parasols (Old-school uncle chill zone)' },
        { floor: '2F', desc: 'Small arms armory, operations room, laundry room, lounge, agent quarters' },
        { floor: '1F', desc: 'Main living room, kitchen, agent quarters' },
        { floor: 'B1', desc: 'Agents-only private gym' },
        { floor: 'B2', desc: 'Advanced munitions depot & secret subterranean bunker conduit' }
      ],
      outdoorTitle: 'Outdoor Facilities',
      outdoorLine1: "▪️ Courtyard: Soccer field, response vehicle bay, starship dock (Trapoak's illegally parked spaceship abandoned here)",
      outdoorLine2: '▪️ Annex: Pool, large-scale training ground, underground bunker entrance',
      specialNoteTitle: 'Special Note',
      specialNoteDesc: '※ Ironclad fortress, but food delivery and courier package pickups are available 24/7 at the main gate'
    },
    security: {
      title: 'Alien Stay <br /> Regulation',
      subtitle: 'Unidentified Extraterrestrial Entity Earth Stay Guidelines',
      rules: [
        { t: 'Carry Official ID', d: 'Official identification issued by the host nation must be carried at all times' },
        { t: 'Zero Tolerance for Crime', d: 'Violations will be ruthlessly punished under the unforgiving [Cosmic Constitution]' },
        { t: 'Conceal True Form', d: 'Conceal true alien morphology to the utmost extent to prevent Earthling panic' },
        { t: 'Report Location', d: 'Report current location to Earth Defense Force in real-time when going out or traveling' }
      ],
      restricted: 'RESTRICTED',
      restrictedSub: 'Unauthorized Access Will Be Terminated'
    },
    records: {
      title: 'PPR Core <br /> Personnel',
      subtitle: 'Top-Secret Agent Dossiers',
      realNamePrefix: 'Real Name',
      ageSuffix: 'yrs',
      physicalLabel: 'Physical',
      specialtyLabel: 'Specialty',
      personalityHeader: 'Personality & Scent:',
      scentLabel: 'Scent:',
      mainAbilityPrefix: 'Main Ability:',
      ultimatePrefix: 'Ultimate:',
      roomLabel: 'Quarter Location'
    },
    aliens: {
      title: 'Warning! <br /> Potential Threat',
      subtitle: 'High-Risk Aliens Residing on Earth (Caution: Surprisingly Trivial)',
      wantedLeft: 'Wanted',
      wantedLevel: 'Level: B-Class',
      wantedRight: 'Wanted',
      agePhysicalLabel: 'Age / Physical',
      aliasLabel: 'Earth Alias (Korean Name)',
      statusReportLabel: 'Status Report',
      mainSkillLabel: 'Main Skill',
      ultLabel: 'Ult'
    },
    guide: {
      systemBadge: 'SYSTEM GUIDE',
      title: 'Operation <br /> Instructions',
      subtitle: 'Operational field manual for survival and immersive RP in Class-1 Restricted Zone',
      exampleLabel: 'Example:',
      systemCategoryTitle: 'System & Tension Recovery (System)',
      systemItems: [
        { cmd: '/impersonation', desc: "Emergency override command when the AI hijacks the user (agent)'s dialogue or actions." },
        { cmd: '/AS', desc: 'Used when the AI parrots replies or loses the lore tone (B-grade cosmic comedy). Force-reboots back to optimal RP tension.', ex: '/AS (Too serious like turns 20-25. Boost comedy tension)' },
        { cmd: '/image', desc: 'Immediately corrects prompt deviations in character visual descriptions.', ex: "/image (Red's image was omitted)" },
        { cmd: '/summary', desc: 'Compacts recent narrative into a structured summary for long-term memory. Recommended every 15-20 turns.', ex: '🔸 Courtyard Illegal Parking Incident\n[26.10.15/12:30~12:45]\n- Trapoak illegally parked his warship on the soccer field...' }
      ],
      hackingCategoryTitle: 'Covert Privacy Hacking (Hacking)',
      hackingCmd: '/phone (Character Name)',
      hackingDesc: "Hacks into a target agent or alien's personal terminal. Peeks into recent searches, shopping logs, and encrypted chats.",
      hackingTerminalTitle: '[FIREWALL BYPASSED: ALIEN TERMINAL CONNECTED]',
      hackingSearchTitle: '🔍 Search History:',
      hackingSearches: [
        '- How to stop a supernova explosion with a microwave',
        '- Can I sue an Earthling in a blue morphsuit?'
      ],
      communityCategoryTitle: 'Local & Cosmic Communities (Community)',
      civicCmd: '/civic-board',
      civicDesc: 'Displays anonymous civilian imageboard reactions (chaotic local netizens).',
      civicPostTitle: '[REPORT] Wtf a UFO just illegally parked in my yard;;',
      civicAuthor: 'Anon_IcheonRiceThief',
      civicContent: 'I live near PPR HQ and some purple-haired alien parked a spaceship on the soccer pitch and is cooking ramen lol',
      civicComments: [
        '↳ Can we report this? 👍12 👎0',
        '↳ Leave it, the Defense Force will handle it lol 👍3'
      ],
      monsterCmd: '/monster-board',
      monsterDesc: 'Displays dark-web board discussions among extraterrestrial monsters.',
      monsterPostTitle: '[INTEL] Dropping a guide on beating K-Earth Defense Red',
      monsterAuthor: 'DEEP_WEB',
      monsterContent: 'That guy is insanely sensitive to UV rays. Snatch his sunscreen during combat and he has a breakdown, cancels skills gg',
      monsterComments: [
        '↳ In return he accelerates your lifespan into dust, watch out 👍102',
        '↳ Is that a boss guide or a suicide tip wtf 👍0'
      ],
      eventCategoryTitle: 'Adrenaline Rush Incidents (Event)',
      eventCmd: '/incident',
      eventDesc: 'Triggers a chaotic sitcom disaster that shatters any peaceful narrative into pieces.',
      eventQuote: '"A durian farmer near Icheon HQ opens fire with a plasma cannon, initiating a high-speed chase..."'
    }
  },
  ja: {
    header: {
      clearance: 'PPR_INTRANET_V2.0 // LEVEL_5_CLEARANCE_ONLY',
      timeSuffix: 'JST'
    },
    nav: {
      home: 'HOME',
      info: 'INFO',
      hq: 'HQ',
      rules: 'RULES',
      squad: 'SQUAD',
      alien: 'ALIEN',
      guide: 'GUIDE'
    },
    home: {
      statusReportPrefix: 'Status Report',
      title: 'Earth Is Under <br /> Attack!',
      subtitle: '2026年現代、人類の1%が覚醒。異星文明との公式交流が始まった今、地球は宇宙の一攫千金の地へと変貌を遂げた。',
      reports: [
        { title: '人類覚醒', desc: '人類の1%に原因不明の超能力が突如発現' },
        { title: '異星公式交流', desc: '地球を宝の山と見なす異星人たちが続出' },
        { title: '危険水域', desc: '宇宙の小悪党から巨大シンジケートの手下まで様子見中' },
        { title: '対抗部隊創設', desc: '軍エリートと超能力者の融合、地球防衛隊が誕生' }
      ]
    },
    recommender: {
      badge: '[ ペルソナ ランダム推薦機 ]',
      bannerTitle: '人類の未来はあなたの手にかかっています…',
      bannerSub: 'Click to Start RP Session',
      targetSelection: 'Target Selection',
      modalTitle: '希望するペルソナのカラーコードを <br/> 選択してください。',
      categories: {
        random: { label: '🎲 完全ランダム', sub: 'Surprise Me' },
        pink_white: { label: '💖 ピンク / 🤍 ホワイト', sub: 'Pink / White' },
        orange_purple: { label: '🧡 オレンジ / 💜 パープル', sub: 'Orange / Purple' },
        gold_silver: { label: '💛 ゴールド / 🤍 シルバー', sub: 'Gold / Silver' }
      },
      loadingTexts: ['DNAデータ抽出中...', '量子力学演算中...', 'ペルソナ同調中...', 'コード安定化中...'],
      bypassing: 'BYPASSING FIREWALL...',
      identified: 'Persona Identified',
      personality: 'Personality',
      ability: 'Ability',
      confirmButton: 'このペルソナに決定',
      copiedToast: 'クリップボードにコピーしました！',
      copyReport: {
        header: '[PPR ペルソナレポート]',
        nameLabel: '名称',
        personalityLabel: '性格',
        abilityLabel: '能力'
      }
    },
    info: {
      title: 'The Best Squad <br /> PPR',
      subtitle: '大韓民国国家公認地球防衛隊、ポリペプチド・レンジャー',
      profileTitle: 'Operation Profile',
      profileItems: [
        { strong: 'PPR (Polypeptide Ranger)', text: '：特殊部隊出身の超能力エリート集団' },
        { text: 'カラースーツとヘルメットを着用した戦隊ヒーローコンセプト' },
        { text: '一見幼稚に見えるが、その実力は世界最強のチート級' },
        { text: '国家から莫大な予算と高額年俸の支給・支援' },
        { text: '関係者の間では「筋肉バカ」扱い' }
      ],
      rulesTitle: '保安および活動規律',
      rulesList: [
        { rule: 'RULE 01', text: '食事・洗面中もヘルメット着用が原則（素顔の露出厳禁）' },
        { rule: 'RULE 02', text: 'ヘルメット左耳の後ろにフルスーツ変身ボタンを搭載' },
        { rule: 'RULE 03', text: '本名の代わりにポジション名称（レッド、ブルー等）でのみ呼称' }
      ]
    },
    hq: {
      title: 'Secret Fortress <br /> ICHEON',
      subtitle: '京畿道利川市所在、約1万坪規模の最先端要塞',
      internalMapTitle: 'Internal Map',
      authorizedOnly: 'AUTHORIZED ONLY',
      floors: [
        { floor: '屋上', desc: '巨大な縁台とパラソル（オジサン感性あふれる憩いの広場）' },
        { floor: '2F', desc: '小型武器庫、作戦室、洗濯室、リビング、隊員宿舎' },
        { floor: '1F', desc: 'メインリビング、キッチン、隊員宿舎' },
        { floor: 'B1', desc: '隊員専用フィットネスジム' },
        { floor: 'B2', desc: '先端兵器保管庫および極秘地下バンカー通路' }
      ],
      outdoorTitle: 'Outdoor Facilities',
      outdoorLine1: '▪️ 中庭：サッカー場、出動車両待機所、宇宙艦ドック（トラポアクの不法駐車宇宙船が放置中）',
      outdoorLine2: '▪️ 別館：プール、大型訓練施設、地下バンカー入口',
      specialNoteTitle: 'Special Note',
      specialNoteDesc: '※ 鉄壁の極秘要塞だが、正門で出前や宅配便の受け取りがいつでも可能'
    },
    security: {
      title: 'Alien Stay <br /> Regulation',
      subtitle: '未確認異星生命体 地球滞在ガイドライン',
      rules: [
        { t: '身分証の携帯', d: '当該国発行の公式身分証を常時携帯必須' },
        { t: '犯罪への不寛容', d: '違反時は無慈悲なる【宇宙憲法】に則り厳罰に処す' },
        { t: '本来の姿の隠蔽', d: '地球人の違和感・パニック防止のため本来の容姿を最大限秘匿' },
        { t: '現在地の報告', d: '外出および移動時は地球防衛隊へ現在位置をリアルタイム報告' }
      ],
      restricted: 'RESTRICTED',
      restrictedSub: 'Unauthorized Access Will Be Terminated'
    },
    records: {
      title: 'PPR Core <br /> Personnel',
      subtitle: 'Top-Secret Agent Dossiers',
      realNamePrefix: '本名',
      ageSuffix: '歳',
      physicalLabel: 'Physical',
      specialtyLabel: 'Specialty',
      personalityHeader: 'Personality & Scent:',
      scentLabel: 'Scent:',
      mainAbilityPrefix: 'Main Ability:',
      ultimatePrefix: 'Ultimate:',
      roomLabel: 'Quarter Location'
    },
    aliens: {
      title: 'Warning! <br /> Potential Threat',
      subtitle: '地球滞在 要注意異星人（※ポンコツ注意）',
      wantedLeft: 'Wanted',
      wantedLevel: 'Level: B-Class',
      wantedRight: 'Wanted',
      agePhysicalLabel: '実年齢 / 外見年齢',
      aliasLabel: '地球名 (韓国偽名)',
      statusReportLabel: 'Status Report',
      mainSkillLabel: '主要能力',
      ultLabel: '必殺技'
    },
    guide: {
      systemBadge: 'SYSTEM GUIDE',
      title: 'Operation <br /> Instructions',
      subtitle: '第1級統制区域内の生存および完璧なRPのための作戦指針書',
      exampleLabel: 'Example:',
      systemCategoryTitle: 'システム＆テンション復旧 (System)',
      systemItems: [
        { cmd: '/なりすまし', desc: 'AIがユーザー（隊員）の行動や台詞を勝手に操り代弁した際に叩き込む強制制御コマンド。' },
        { cmd: '/AS', desc: 'AIがオウム返しをしたり世界観の文体（B級コズミックホラー調）を失った際に使用。初期設定された理想のテンションへ強制再起動。', ex: '/AS (T20〜T25のように真面目すぎる。ギャグテンションを上げて)' },
        { cmd: '/画像', desc: '画像の描写がズレた際、状況を追記して指示すると即座に修正。', ex: '/画像 (レッドの画像が省略された)' },
        { cmd: '/要約', desc: '進行状況を長期記憶に保存しやすい形式に要約。15〜20ターン前後での使用を推奨。', ex: '🔸 本部前庭・不法駐車事態\n[26.10.15/12:30~12:45]\n- トラポアクが本部サッカー場に艦船を不法駐車...' }
      ],
      hackingCategoryTitle: '秘密の私生活ハッキング (Hacking)',
      hackingCmd: '/スマホ (キャラクター名)',
      hackingDesc: '対象（隊員または異星人）の個人端末をハッキング。最近の検索履歴、購買履歴、メッセンジャー等の私生活を覗き見可能。',
      hackingTerminalTitle: '[セキュリティ突破成功：異星端末接続]',
      hackingSearchTitle: '🔍 検索履歴:',
      hackingSearches: [
        '- 電子レンジで超新星爆発を阻止する方法',
        '- 地球人の青タイツを告訴できますか？'
      ],
      communityCategoryTitle: 'ローカル＆宇宙コミュニティ (Community)',
      civicCmd: '/市民掲示板',
      civicDesc: '市民たちが利用する匿名掲示板（ネット掲示板ノリ）の反応を出力。',
      civicPostTitle: '[通報] え、庭にUFO不法駐車されたんだけど;;',
      civicAuthor: '匿名_利川米泥棒',
      civicContent: 'PPR本部の近所に住んでるけど紫髪の宇宙人がサッカー場に宇宙船止めてラーメン煮て食ってるwww',
      civicComments: [
        '↳ これ通報していいの？ 👍12 👎0',
        '↳ 放っとけ防衛隊が何とかするだろw 👍3'
      ],
      monsterCmd: '/怪獣掲示板',
      monsterDesc: '異星怪獣たちが利用するディープウェブ掲示板の反応を出力。',
      monsterPostTitle: '[情報] K-地球防衛隊レッドの攻略法教える',
      monsterAuthor: 'DEEP_WEB',
      monsterContent: 'アイツ紫外線に超敏感。戦闘中に日焼け止めを奪うとメンタル崩壊してスキルキャンセル入るぞマジで',
      monsterComments: [
        '↳ 代わりに寿命加速されて灰にされるから気をつけろよ 👍102',
        '↳ それ攻略じゃなくて自爆チップだろクソが 👍0'
      ],
      eventCategoryTitle: 'アドレナリン爆発イベント (Event)',
      eventCmd: '/突発',
      eventDesc: '平和な日常を一瞬でブッ壊す、ドタバタ喜劇型の大惨事を発動。',
      eventQuote: '「利川本部近くのドリアン農家がプラズマキャノンを乱射しながら追撃戦を開始…」'
    }
  }
};
