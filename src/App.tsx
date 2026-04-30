import { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Home, 
  Shield, 
  MapPin, 
  ShieldCheck, 
  Users, 
  AlertTriangle,
  Terminal,
  Menu,
  X,
  RefreshCw,
  Plus
} from 'lucide-react';
import { PageId, Persona } from './types';
import { MEMBERS, ALIENS, PERSONAS } from './constants';

// --- Components ---

const PersonaRecommender = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [step, setStep] = useState<'category' | 'loading' | 'result'>('category');
  const [category, setCategory] = useState<string | null>(null);
  const [result, setResult] = useState<Persona | null>(null);
  const [loadingText, setLoadingText] = useState('DATA ANALYZING...');
  const [showToast, setShowToast] = useState(false);

  useEffect(() => {
    if (showToast) {
      const timer = setTimeout(() => setShowToast(false), 2000);
      return () => clearTimeout(timer);
    }
  }, [showToast]);

  const handleOpen = () => {
    setIsOpen(true);
    setStep('category');
  };

  const handleCopy = async () => {
    if (!result) return;
    
    const textToCopy = `[PPR 페르소나 리포트]
명칭: ${result.name}
성격: ${result.personality}
능력: ${result.ability}`;

    try {
      await navigator.clipboard.writeText(textToCopy);
      setShowToast(true);
    } catch (err) {
      console.error('Failed to copy!', err);
    }
  };

  const handleSelectCategory = (cat: string | null) => {
    setCategory(cat);
    setStep('loading');
    
    // Simulate slot machine effect
    let count = 0;
    const texts = ['FETCHING DNA...', 'QUANTUM CALCULATING...', 'PERSONA SYNCING...', 'STABILIZING...'];
    const interval = setInterval(() => {
      setLoadingText(texts[count % texts.length]);
      count++;
      if (count > 8) {
        clearInterval(interval);
        const filtered = cat 
          ? PERSONAS.filter(p => p.category === cat)
          : PERSONAS.filter(p => p.category === 'random_pool');
        const random = filtered[Math.floor(Math.random() * filtered.length)];
        setResult(random);
        setStep('result');
      }
    }, 200);
  };

  const colorMap: Record<string, string> = {
    random: 'from-gray-500 to-gray-700',
    pink_white: 'from-pink-500 to-white/80',
    orange_purple: 'from-orange-500 to-purple-600',
    gold_silver: 'from-yellow-500 to-gray-300'
  };

  return (
    <>
      {/* Banner */}
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={handleOpen}
        className="w-full relative overflow-hidden rounded-2xl h-32 pulsing-card flex flex-col items-center justify-center bg-ppr-surface group"
      >
        <div className="absolute top-2 left-3 text-[8px] font-black text-neon-blue/60 uppercase tracking-widest">
          [ 페르소나 랜덤 추천기 ]
        </div>
        <div className="z-10 text-center px-6">
          <div className="text-sm font-black italic text-white uppercase mb-1 drop-shadow-[0_0_10px_rgba(255,255,255,0.3)]">
            인류의 미래가 당신의 손에 달려있습니다...
          </div>
          <div className="text-[10px] font-bold text-neon-blue uppercase animate-pulse">
            Click to Start RP Session
          </div>
        </div>
        <div className="absolute inset-0 cyber-grid opacity-20 pointer-events-none"></div>
      </motion.button>

      {/* Modal */}
      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />
            
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="relative w-full max-w-sm glass-card rounded-3xl p-6 border-white/20 overflow-hidden"
            >
              <button 
                onClick={() => setIsOpen(false)}
                className="absolute top-4 right-4 text-gray-500 hover:text-white"
              >
                <X size={20} />
              </button>

              {step === 'category' && (
                <div className="space-y-6 py-4">
                  <div className="text-center">
                    <div className="text-neon-blue font-black text-[10px] uppercase tracking-[3px] mb-2">Target Selection</div>
                    <h3 className="text-lg font-black text-white italic">원하는 페르소나의 컬러 코드를 <br/> 선택하십시오.</h3>
                  </div>

                  <div className="grid gap-3">
                    {[
                      { id: null, label: '🎲 완전 랜덤', sub: 'Surprise Me', cat: 'random' },
                      { id: 'pink_white', label: '💖 핑크 / 🤍 화이트', sub: 'Pink / White', cat: 'pink_white' },
                      { id: 'orange_purple', label: '🧡 오렌지 / 💜 퍼플', sub: 'Orange / Purple', cat: 'orange_purple' },
                      { id: 'gold_silver', label: '💛 골드 / 🤍 실버', sub: 'Gold / Silver', cat: 'gold_silver' }
                    ].map((item) => (
                      <button
                        key={item.cat}
                        onClick={() => handleSelectCategory(item.id)}
                        className={`p-4 rounded-xl bg-gradient-to-r ${colorMap[item.cat]} flex justify-between items-center group relative overflow-hidden`}
                      >
                        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                        <div className="text-left z-10">
                          <div className="font-black text-white text-sm">{item.label}</div>
                          <div className="text-[10px] font-bold text-white/60 italic uppercase tracking-wider">{item.sub}</div>
                        </div>
                        <div className="z-10 text-white/50 group-hover:text-white transition-colors">
                          <Plus size={18} />
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {step === 'loading' && (
                <div className="py-20 flex flex-col items-center justify-center space-y-6">
                  <div className="relative">
                    <div className="w-16 h-16 border-4 border-neon-blue/20 border-t-neon-blue rounded-full animate-spin"></div>
                    <RefreshCw className="absolute inset-0 m-auto text-neon-blue animate-pulse" size={24} />
                  </div>
                  <div className="text-center">
                    <div className="text-neon-blue font-black font-mono text-sm tracking-widest animate-pulse">
                      {loadingText}
                    </div>
                    <div className="text-[8px] text-gray-500 font-mono mt-1 italic">BYPASSING FIREWALL...</div>
                  </div>
                </div>
              )}

              {step === 'result' && result && (
                <div className="space-y-6 py-4">
                  <div className="text-center animate-bounce">
                    <div className="text-neon-green font-black text-[10px] uppercase tracking-[3px] mb-2">Persona Identified</div>
                  </div>

                  <div className="p-5 border-2 border-neon-green bg-neon-green/5 rounded-2xl space-y-4">
                    <div className="text-center border-b border-neon-green/20 pb-3">
                      <h4 className="text-2xl font-black text-neon-green italic underline decoration-neon-green/30 underline-offset-4">{result.name}</h4>
                    </div>
                    <div className="space-y-3">
                      <div className="space-y-1">
                        <span className="text-[9px] font-black text-neon-green uppercase italic opacity-50">Personality</span>
                        <p className="text-xs font-bold leading-relaxed">{result.personality}</p>
                      </div>
                      <div className="space-y-1">
                        <span className="text-[9px] font-black text-neon-green uppercase italic opacity-50">Ability</span>
                        <p className="text-xs font-bold leading-relaxed text-blue-300">{result.ability}</p>
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <button 
                      onClick={handleCopy}
                      className="flex-1 py-3 bg-neon-green text-black font-black text-xs rounded-xl uppercase hover:brightness-110 transition-all active:scale-95"
                    >
                      이 페르소나로 결정
                    </button>
                    <button 
                      onClick={() => handleSelectCategory(category)}
                      className="px-4 py-3 bg-white/10 text-white font-black text-xs rounded-xl uppercase hover:bg-white/20 transition-all"
                    >
                      <RefreshCw size={16} />
                    </button>
                  </div>
                </div>
              )}

              {/* Toast Notification */}
              <AnimatePresence>
                {showToast && (
                  <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 20 }}
                    className="absolute bottom-20 left-1/2 -translate-x-1/2 z-[110] bg-neon-blue text-white px-4 py-2 rounded-full text-[10px] font-black uppercase tracking-widest shadow-[0_0_20px_rgba(59,130,246,0.5)]"
                  >
                    Copied to Clipboard!
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>
              <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};

const BottomNav = ({ activePage, onPageChange }: { activePage: PageId, onPageChange: (id: PageId) => void }) => {
  const menus = [
    { id: PageId.HOME, icon: Home, label: 'HOME' },
    { id: PageId.SQUAD, icon: Shield, label: 'INFO' },
    { id: PageId.HQ, icon: MapPin, label: 'HQ' },
    { id: PageId.SECURITY, icon: ShieldCheck, label: 'RULES' },
    { id: PageId.RECORDS, icon: Users, label: 'SQUAD' },
    { id: PageId.ALIENS, icon: AlertTriangle, label: 'ALIEN' },
    { id: PageId.GUIDE, icon: Terminal, label: 'GUIDE' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 h-16 border-t border-[#374151] bg-[#1f2937] flex items-center justify-around px-1 z-50 shrink-0">
      {menus.map((menu) => (
        <button
          key={menu.id}
          id={`nav-btn-${menu.id}`}
          onClick={() => onPageChange(menu.id)}
          className="flex flex-col items-center gap-1 group transition-all flex-1"
        >
          <div className={`w-8 h-8 rounded flex items-center justify-center transition-colors ${
            activePage === menu.id ? 'bg-neon-blue/20 text-neon-blue' : 'bg-gray-700/50 text-gray-400 group-hover:bg-gray-600'
          }`}>
            <menu.icon size={16} />
          </div>
          <span className={`text-[8px] font-black uppercase tracking-tighter ${
            activePage === menu.id ? 'text-neon-blue' : 'text-gray-500'
          }`}>
            {menu.label}
          </span>
        </button>
      ))}
    </nav>
  );
};

const Header = () => (
  <header className="h-12 border-b border-[#374151] flex items-center justify-between px-6 bg-[#1f2937]/50 sticky top-0 z-40 backdrop-blur-sm">
    <div className="flex items-center gap-3">
      <div className="w-3 h-3 rounded-full bg-neon-red animate-pulse shadow-[0_0_8px_rgba(220,38,38,0.8)]"></div>
      <span className="text-[10px] font-mono tracking-widest text-gray-400 uppercase">PPR_INTRANET_V2.0 // LEVEL_5_CLEARANCE_ONLY</span>
    </div>
    <div className="hidden sm:block text-[10px] font-mono text-gray-500">2026-08-14 // 14:42:01 KST</div>
  </header>
);

// --- Pages ---

const HomePage = () => (
  <div className="p-6 space-y-6 pb-24">
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
      <h2 id="home-title" className="text-3xl font-black italic text-neon-red mb-2 uppercase leading-none">
        Earth Is Under <br /> Attack!
      </h2>
      <p className="text-gray-400 text-sm font-medium leading-relaxed">
        2026년 현대, 인류의 1%가 각성하다. 외계 문명과의 공식 교류가 시작된 지금, 
        지구는 우주의 노다지 땅으로 변모했습니다.
      </p>
    </motion.div>

    <div className="grid gap-4">
      {[
        { title: '인류 각성', desc: '인류 1%에게서 원인 모를 초능력 발현' },
        { title: '외계 공식 교류', desc: '지구를 노다지로 여기는 외계 종족 속출' },
        { title: '위험 수위', desc: '외계 잡범부터 거대 세력 똘마니까지 간 보는 중' },
        { title: '대항마 창설', desc: '군 엘리트와 초능력자의 결합, 지구방위대 탄생' }
      ].map((item, i) => (
        <motion.div 
          key={i}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: i * 0.1 }}
          className="glass-card p-4 rounded-xl border-l-4 border-neon-blue"
        >
          <div className="text-[10px] text-neon-blue font-black uppercase mb-1">Status Report 0{i+1}</div>
          <h3 className="font-bold text-lg mb-1">{item.title}</h3>
          <p className="text-xs text-gray-400 leading-relaxed font-medium">▪️ {item.desc}</p>
        </motion.div>
      ))}
    </div>
    
    <PersonaRecommender />
  </div>
);

const SquadPage = () => (
  <div className="p-6 space-y-6 pb-24">
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
      <h2 id="squad-title" className="text-3xl font-black italic text-neon-blue mb-2 uppercase leading-none">
        The Best Squad <br /> PPR
      </h2>
      <p className="text-gray-400 text-sm font-medium">대한민국 국가 공속 지구방위대, 폴리펩타이드 레인저</p>
    </motion.div>

    <div className="space-y-4">
      <div className="glass-card p-5 rounded-2xl border-white/10">
        <h3 className="text-neon-yellow font-black italic uppercase mb-3 flex items-center gap-2">
          <Shield size={18} /> Operation Profile
        </h3>
        <ul className="text-sm space-y-3 font-medium text-gray-300">
          <li>🔹 <span className="text-white">PPR (Polypeptide Ranger)</span>: 특수부대 출신 초능력 엘리트</li>
          <li>🔹 컬러 슈트와 헬멧을 쓴 전대물 히어로 컨셉</li>
          <li>🔹 겉보기엔 유치하나 실력은 글로벌 먼치킨급</li>
          <li>🔹 국가로부터 막대한 예산과 고연봉 지원</li>
          <li>🔹 관계자 사이에서는 '근육 바보' 취급</li>
        </ul>
      </div>

      <div className="glass-card p-5 rounded-2xl border-white/10 bg-gradient-to-br from-neon-red/10 to-transparent">
        <h3 className="text-neon-red font-black italic uppercase mb-3 text-lg">보안 및 활동 수칙</h3>
        <div className="space-y-4">
          <div className="p-3 bg-ppr-navy/50 rounded-lg border border-white/5">
            <div className="text-[10px] text-neon-red font-black mb-1">RULE 01</div>
            <div className="text-xs font-bold leading-relaxed">식사/세면 중에도 헬멧 착용 원칙 (맨얼굴 노출 금지)</div>
          </div>
          <div className="p-3 bg-ppr-navy/50 rounded-lg border border-white/5">
            <div className="text-[10px] text-neon-red font-black mb-1">RULE 02</div>
            <div className="text-xs font-bold leading-relaxed">헬멧 왼쪽 귀 뒤편에 풀슈트 변신 버튼 탑재</div>
          </div>
          <div className="p-3 bg-ppr-navy/50 rounded-lg border border-white/5">
            <div className="text-[10px] text-neon-red font-black mb-1">RULE 03</div>
            <div className="text-xs font-bold leading-relaxed">본명 대신 포지션 명칭(레드, 블루 등)으로만 호출</div>
          </div>
        </div>
      </div>
    </div>
  </div>
);

const HQPage = () => (
  <div className="p-6 space-y-6 pb-24">
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
      <h2 id="hq-title" className="text-3xl font-black italic text-neon-green mb-2 uppercase leading-none">
        Secret Fortress <br /> ICHEON
      </h2>
      <p className="text-gray-400 text-sm font-medium">경기도 이천시 소재 1만 평 규모 최첨단 요새</p>
    </motion.div>

    <div className="glass-card rounded-2xl overflow-hidden border-white/10">
      <div className="bg-neon-green/20 p-4 border-b border-neon-green/30 flex justify-between items-center">
        <span className="font-black italic uppercase">Internal Map</span>
        <span className="text-[10px] bg-neon-green text-black px-2 py-0.5 rounded font-bold">AUTHORIZED ONLY</span>
      </div>
      <div className="p-5 space-y-4">
        {[
          { floor: '옥상', desc: '거대 평상과 파라솔 (아재 감성 휴식 공간)' },
          { floor: '2F', desc: '소형 무기고, 작전실, 빨래실, 거실, 대원 침실' },
          { floor: '1F', desc: '메인 거실, 부엌, 대원 침실' },
          { floor: 'B1', desc: '대원 전용 헬스장' },
          { floor: 'B2', desc: '첨단 무기 보관실 및 비밀 지하 벙커 통로' }
        ].map((item, i) => (
          <div key={i} className="flex gap-4 items-start border-b border-white/5 pb-3 last:border-0 last:pb-0">
            <div className="w-10 h-10 rounded-lg bg-ppr-gray flex items-center justify-center font-black flex-shrink-0 text-neon-green">
              {item.floor}
            </div>
            <div className="text-xs font-medium text-gray-300 pt-1 leading-relaxed">{item.desc}</div>
          </div>
        ))}
      </div>
    </div>

    <div className="space-y-4">
      <div className="glass-card p-4 rounded-xl border-white/10">
        <h4 className="text-xs font-black text-gray-500 uppercase mb-2">Outdoor Facilities</h4>
        <p className="text-xs font-bold leading-relaxed">
          ▪️ 마당: 축구장, 출동 차량 대기소, 우주 함선 선착장 (트라포악 불법 주차 함선 방치 중)<br/>
          ▪️ 별관: 수영장, 대형 훈련장, 지하 벙커 입구
        </p>
      </div>
      <div className="bg-yellow-900/20 p-4 rounded-xl border border-yellow-500/20">
        <div className="flex gap-2 items-center text-yellow-500 mb-1">
          <AlertTriangle size={14} />
          <span className="text-[10px] font-black uppercase">Special Note</span>
        </div>
        <p className="text-[11px] font-bold text-yellow-200/80 italic">
          ※ 철통 보안 요새지만 정문에서 배달 음식 및 택배 수령 상시 가능
        </p>
      </div>
    </div>
  </div>
);

const SecurityPage = () => (
  <div className="p-6 space-y-6 pb-24">
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
      <h2 id="security-title" className="text-3xl font-black italic text-neon-yellow mb-2 uppercase leading-none">
        Alien Stay <br /> Regulation
      </h2>
      <p className="text-gray-400 text-sm font-medium">미확인 외계 생명체 지구 체류 가이드라인</p>
    </motion.div>

    <div className="space-y-4">
      {[
        { t: '신분증 소지', d: '해당 국가 발급 공식 신분증 상시 지참 필수' },
        { t: '범죄 무관용', d: '위반 시 자비 없는 [우주 헌법]에 따라 엄중 처벌' },
        { t: '외형 은닉', d: '지구인 위화감 방지를 위해 본래 외형 최대한 은닉' },
        { t: '위치 신고', d: '외출 및 이동 시 지구방위대에 현재 위치 실시간 신고' }
      ].map((rule, i) => (
        <div key={i} className="glass-card p-4 rounded-2xl flex items-center gap-4 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-24 h-24 bg-neon-yellow/5 rounded-full -mr-12 -mt-12 group-hover:bg-neon-yellow/10 transition-colors"></div>
          <div className="w-8 h-8 rounded-full border-2 border-neon-yellow flex items-center justify-center font-black text-sm z-10">
            {i + 1}
          </div>
          <div className="z-10">
            <h4 className="font-black text-neon-yellow text-xs uppercase mb-1">{rule.t}</h4>
            <p className="text-xs font-bold text-gray-300">{rule.d}</p>
          </div>
        </div>
      ))}
    </div>

    <div className="p-8 border-4 border-double border-white/10 rounded-3xl text-center opacity-30">
      <div className="text-5xl font-black uppercase mb-2">RESTRICTED</div>
      <div className="text-[10px] font-bold tracking-[10px] uppercase">Unauthorized Access Will Be Terminated</div>
    </div>
  </div>
);

const RecordPage = () => (
  <div className="p-6 space-y-6 pb-24">
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
      <h2 id="records-title" className="text-3xl font-black italic text-white mb-2 uppercase leading-none">
        PPR Core <br /> Personnel
      </h2>
      <p className="text-gray-400 text-sm font-medium italic uppercase">Top-Secret Agent Dossiers</p>
    </motion.div>

    <div className="space-y-8">
      {MEMBERS.map((member) => (
        <motion.div 
          key={member.id}
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className={`glass-card rounded-2xl overflow-hidden border-2 neon-border-${member.color}`}
        >
          <div className={`h-2 bg-neon-${member.color}`}></div>
          <div className="aspect-[21/9] w-full overflow-hidden bg-gray-900">
            <img 
              src={member.image} 
              alt={member.name} 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="p-5 space-y-4">
            <div className="flex justify-between items-start">
              <div className="flex-1">
                <h3 className={`text-xl font-black mb-1 text-neon-${member.color}`}>{member.name}</h3>
                <div className="flex flex-col mb-1">
                  <span className={`text-[10px] font-black text-neon-${member.color} uppercase tracking-tighter`}>
                    {member.specialForces}
                  </span>
                  <span className="text-[8px] text-gray-500 leading-tight">
                    {member.specialForcesDesc}
                  </span>
                </div>
                <p className="text-[10px] font-bold text-gray-400 italic">본명: {member.realName} / {member.age}세</p>
              </div>
              <div className="px-3 py-1 bg-white/10 rounded-full text-[10px] font-black uppercase tracking-widest italic shrink-0">
                {member.mbti}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 text-[10px] font-bold">
              <div className="p-2 bg-ppr-navy/50 rounded-lg">
                <span className="text-gray-500 block mb-0.5 uppercase">Physical</span>
                {member.height} / {member.stats}
              </div>
              <div className="p-2 bg-ppr-navy/50 rounded-lg">
                <span className="text-gray-500 block mb-0.5 uppercase">Specialty</span>
                {member.abilityName}
              </div>
            </div>

            <div className="space-y-3">
              <div className="text-xs leading-relaxed">
                <span className="text-gray-500 font-bold block mb-1">Personality & Scent:</span>
                <span className="font-medium text-gray-200 italic">{member.personality}</span>
                <div className="mt-1 flex gap-2 items-center text-[10px]">
                  <span className="text-gray-500">Scent:</span>
                  <span className="text-gray-300 font-bold">{member.scent}</span>
                </div>
              </div>

              <div className="p-3 bg-neon-blue/5 border border-neon-blue/20 rounded-xl">
                <div className="text-[10px] font-black text-neon-blue uppercase mb-1">Main Ability: {member.abilityName}</div>
                <p className="text-xs font-bold leading-relaxed text-gray-300">{member.abilityDesc}</p>
              </div>

              <div className="p-3 bg-neon-red/5 border border-neon-red/20 rounded-xl">
                <div className="text-[10px] font-black text-neon-red uppercase mb-1">Ultimate: {member.specialSkillName}</div>
                <p className="text-xs font-bold leading-relaxed text-gray-300 italic">{member.specialSkill}</p>
              </div>
            </div>
            
            <div className="pt-2 border-t border-white/5">
              <span className="text-[9px] text-gray-500 uppercase font-black block mb-1">Quarter Location</span>
              <p className="text-[10px] text-gray-400 font-medium leading-relaxed">{member.room}</p>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  </div>
);

const AlienPage = () => (
  <div className="p-6 space-y-6 pb-24">
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
      <h2 id="aliens-title" className="text-3xl font-black italic text-neon-red mb-2 uppercase leading-none">
        Warning! <br /> Potential Threat
      </h2>
      <p className="text-gray-400 text-sm font-medium">지구 체류 요주의 외계인 (하찮음 주의)</p>
    </motion.div>

    <div className="space-y-8">
      {ALIENS.map((alien) => (
        <motion.div 
          key={alien.id}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative"
        >
          {/* Wanted Poster Aesthetic */}
          <div className="absolute inset-0 bg-neon-red/5 skew-y-[-2deg] rounded-3xl -z-10 rotate-1 border border-neon-red/10"></div>
          <div className="glass-card rounded-2xl overflow-hidden border-2 border-neon-red/30 p-6 flex flex-col gap-4">
            <div className="flex justify-between items-center bg-neon-red text-black px-4 py-1 -mx-6 -mt-6 font-black uppercase text-center text-sm italic tracking-widest">
              <span>Wanted</span>
              <span>Level: B-Class</span>
              <span>Wanted</span>
            </div>
            
            <div className="mt-2 text-center border-b-2 border-dashed border-neon-red/20 pb-4">
              <div className="aspect-[21/9] w-full overflow-hidden rounded-xl mb-4 bg-gray-900 border border-neon-red/20">
                <img 
                  src={alien.image} 
                  alt={alien.name} 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <h3 className="text-4xl font-black uppercase italic mb-1">{alien.name}</h3>
              <p className="text-xs font-bold text-neon-red/60 uppercase tracking-widest italic">{alien.identity}</p>
            </div>

            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="text-[10px] space-y-1">
                  <span className="text-gray-500 font-black uppercase">Age / Physical</span>
                  <p className="font-bold">{alien.age} / {alien.physicalAge}</p>
                </div>
                <div className="text-[10px] space-y-1">
                  <span className="text-gray-500 font-black uppercase">Korean Alias</span>
                  <p className="font-bold text-neon-blue">{alien.koreanName}</p>
                </div>
              </div>

              <div className="text-xs leading-relaxed space-y-2">
                <p className="p-3 bg-white/5 rounded-lg font-medium text-gray-300 italic">
                  "{alien.personality}"
                </p>
                <div className="p-3 border border-white/10 rounded-lg">
                  <h4 className="text-[10px] font-black text-gray-500 uppercase mb-1">Status Report</h4>
                  <p className="text-[11px] font-bold leading-relaxed">{alien.status}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 bg-neon-green/5 border border-neon-green/20 rounded-xl">
                  <div className="text-[9px] font-black text-neon-green uppercase mb-1">Main Skill: {alien.abilityName}</div>
                  <p className="text-[10px] font-bold leading-relaxed text-gray-400">{alien.abilityDesc}</p>
                </div>
                <div className="p-3 bg-neon-yellow/5 border border-neon-yellow/20 rounded-xl">
                  <div className="text-[9px] font-black text-neon-yellow uppercase mb-1">Ult: {alien.specialSkillName}</div>
                  <p className="text-[10px] font-bold leading-relaxed text-gray-400 italic">{alien.specialSkill}</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  </div>
);

const GuidePage = () => (
  <div className="p-6 space-y-8 pb-24">
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
      <div className="flex items-center gap-2 mb-2">
        <span className="bg-neon-blue text-[10px] font-black px-2 py-0.5 rounded italic text-black">SYSTEM GUIDE</span>
        <h2 id="guide-title" className="text-2xl font-black italic text-white uppercase leading-none">
          Operation <br /> Instructions
        </h2>
      </div>
      <p className="text-gray-400 text-xs font-medium">1급 통제구역 내 생존 및 완벽한 RP를 위한 작전 지침서</p>
    </motion.div>

    <div className="space-y-10">
      {/* Category: System */}
      <section>
        <h3 className="text-[10px] uppercase tracking-widest text-neon-green font-black mb-4 flex items-center gap-2">
          <div className="w-1.5 h-1.5 rounded-full bg-neon-green"></div>
          시스템 & 텐션 복구 (System)
        </h3>
        <div className="space-y-4">
          {[
            { cmd: '!사칭', desc: 'AI가 유저(대원)의 행동이나 대사까지 멋대로 조종하고 뺏어서 출력할 때 때리는 강제 제어 버튼임.' },
            { cmd: '!AS', desc: 'AI가 앵무새처럼 유저의 대답을 반복하거나 세계관 문체(B급 감성 코즈믹 호러)를 잃어버렸을 때 사용함. 초기 설정된 이상적인 텐션으로 강제 리부트함.', ex: '!AS (T20~T25 구간처럼 너무 진지함. 개그 텐션 좀 올려)' },
            { cmd: '!이미지', desc: '이미지 묘사가 어긋났을 때 상황을 덧붙여 명령하면 즉시 수정함.', ex: '!이미지 (레드 이미지 생략됨)' },
            { cmd: '!요약', desc: '진행 상황을 장기 기억에 저장하기 좋게 가공함. 15~20턴 내외로 사용 권장.', ex: '🔸 본부 앞마당 불법 주차 사태\n[26.10.15/12:30~12:45]\n- 트라포악이 본부 축구장에 함선을 불법 주차...' }
          ].map((item, i) => (
            <div key={i} className="sleek-card p-4 !border-neon-green/50 bg-ppr-surface">
              <div className="text-neon-green font-black text-lg italic mb-1 uppercase">{item.cmd}</div>
              <p className="text-xs font-bold text-gray-300 leading-relaxed mb-2">{item.desc}</p>
              {item.ex && (
                <div className="bg-black/40 p-2 rounded font-mono text-[9px] text-gray-500 border border-white/5 whitespace-pre-line">
                  <span className="text-white/40 uppercase mr-2">Example:</span> {item.ex}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Category: Hack */}
      <section>
        <h3 className="text-[10px] uppercase tracking-widest text-neon-blue font-black mb-4 flex items-center gap-2">
          <div className="w-1.5 h-1.5 rounded-full bg-neon-blue"></div>
          은밀한 사생활 해킹 (Hacking)
        </h3>
        <div className="sleek-card p-4 !border-neon-blue/50 bg-ppr-surface">
          <div className="text-neon-blue font-black text-lg italic mb-1 uppercase">!폰 (캐릭터 이름)</div>
          <p className="text-xs font-bold text-gray-300 leading-relaxed mb-3">대상(대원 혹은 외계인)의 개인 단말기를 해킹함. 최근 검색 기록, 쇼핑 내역, 메신저 등 은밀한 사생활을 엿볼 수 있음.</p>
          <div className="bg-black/60 p-3 rounded-lg border border-neon-blue/20 font-mono text-[10px] space-y-2">
            <div className="text-neon-blue font-black tracking-tighter">[보안망 우회 성공: 외계 단말기 접속]</div>
            <div className="text-gray-400">
              <span className="text-white">🔍 검색 기록:</span><br/>
              - 전자레인지로 초신성 폭발 막는 법<br/>
              - 지구인 파란 쫄쫄이 고소 가능?
            </div>
          </div>
        </div>
      </section>

      {/* Category: Comm */}
      <section>
        <h3 className="text-[10px] uppercase tracking-widest text-neon-yellow font-black mb-4 flex items-center gap-2">
          <div className="w-1.5 h-1.5 rounded-full bg-neon-yellow"></div>
          로컬 & 우주 커뮤니티 (Community)
        </h3>
        <div className="grid gap-4">
          <div className="sleek-card p-4 !border-neon-yellow/50 bg-ppr-surface">
            <div className="text-neon-yellow font-black text-lg italic mb-1 uppercase">!시민커뮤</div>
            <p className="text-xs font-bold text-gray-300 leading-relaxed mb-3">시민들이 이용하는 익명 커뮤니티(디시인사이드 감성) 반응 출력.</p>
            <div className="bg-black/60 p-3 rounded-lg border border-neon-yellow/20 font-mono text-[9px] space-y-2 text-gray-400">
              <div className="text-white font-bold border-b border-white/10 pb-1 flex justify-between">
                <span>[신고] 헐 앞마당에 UFO 불법주차됨;;</span>
                <span className="text-neon-yellow">익명_이천쌀도둑</span>
              </div>
              <p>PPR 본부 근처 사는데 보라머리 외계인이 축구장에 우주선 대놓고 라면 끓여먹음 ㅋㅋㅋ</p>
              <div className="text-[8px] pl-2 border-l border-white/20">
                <p>↳ 신고해도 되냐 이거? 👍12 👎0</p>
                <p>↳ 냅둬라 방위대가 알아서 하겠지 ㅋㅋ 👍3</p>
              </div>
            </div>
          </div>
          <div className="sleek-card p-4 !border-neon-yellow/50 bg-ppr-surface">
            <div className="text-neon-yellow font-black text-lg italic mb-1 uppercase">!괴수커뮤</div>
            <p className="text-xs font-bold text-gray-300 leading-relaxed mb-3">외계 괴수들이 이용하는 딥웹 커뮤니티 반응 출력.</p>
            <div className="bg-black/60 p-3 rounded-lg border border-neon-yellow/20 font-mono text-[9px] space-y-2 text-gray-400">
              <div className="text-neon-red font-bold border-b border-white/10 pb-1 flex justify-between">
                <span>[정보] K-지구방위대 레드 공략법 푼다</span>
                <span className="text-gray-500 uppercase">DEEP_WEB</span>
              </div>
              <p>그 새끼 자외선에 ㅈㄴ 민감함. 싸울 때 썬크림 뺏으면 멘붕와서 스킬 캔슬됨 ㅇㅇ</p>
              <div className="text-[8px] pl-2 border-l border-white/20">
                <p>↳ 대신 니 수명 가속해서 먼지로 만드니 조심해라 👍102</p>
                <p>↳ 그게 공략이냐 암살팁이냐 ㅅㅂ 👍0</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Category: Event */}
      <section>
        <h3 className="text-[10px] uppercase tracking-widest text-neon-red font-black mb-4 flex items-center gap-2">
          <div className="w-1.5 h-1.5 rounded-full bg-neon-red"></div>
          아드레날린 폭발 이벤트 (Event)
        </h3>
        <div className="sleek-card p-4 !border-neon-red/50 bg-ppr-surface">
          <div className="text-neon-red font-black text-lg italic mb-1 uppercase">!돌발</div>
          <p className="text-xs font-bold text-gray-300 leading-relaxed mb-3">평화로운 서사를 와장창 부수고 들어오는 환장할 시트콤 재난 발동.</p>
          <div className="p-3 bg-neon-red/5 border border-neon-red/20 rounded font-bold text-[10px] text-neon-red/80 italic leading-relaxed">
            "이천 본부 근처의 두리안 농부가 플라즈마 캐논을 난사하며 추격전을 시작..."
          </div>
        </div>
      </section>
    </div>
  </div>
);

// --- Main App ---

export default function App() {
  const [activePage, setActivePage] = useState<PageId>(PageId.HOME);

  const CurrentPage = useMemo(() => {
    switch (activePage) {
      case PageId.HOME: return <HomePage />;
      case PageId.SQUAD: return <SquadPage />;
      case PageId.HQ: return <HQPage />;
      case PageId.SECURITY: return <SecurityPage />;
      case PageId.RECORDS: return <RecordPage />;
      case PageId.ALIENS: return <AlienPage />;
      case PageId.GUIDE: return <GuidePage />;
      default: return <HomePage />;
    }
  }, [activePage]);

  return (
    <div className="min-h-screen bg-ppr-navy text-white font-sans overflow-x-hidden selection:bg-neon-blue/30">
      <Header />
      
      <main className="relative z-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={activePage}
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
          >
            {CurrentPage}
          </motion.div>
        </AnimatePresence>
      </main>

      <BottomNav activePage={activePage} onPageChange={setActivePage} />
      
      {/* Decorative background elements */}
      <div className="fixed top-0 right-0 w-[500px] h-[500px] bg-neon-blue/5 blur-[120px] -z-0 pointer-events-none"></div>
      <div className="fixed bottom-20 left-0 w-[300px] h-[300px] bg-neon-red/5 blur-[80px] -z-0 pointer-events-none"></div>
      <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 cyber-grid inset-0 opacity-[0.03] pointer-events-none -z-0"></div>
    </div>
  );
}
