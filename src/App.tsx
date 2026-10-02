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
import { PageId, Persona, Language } from './types';
import { MEMBERS, ALIENS, PERSONAS } from './constants';
import { LanguageProvider, useLanguage } from './i18n/LanguageContext';
import { UI_TRANSLATIONS } from './i18n/translations';
import { getPersonas } from './i18n/personas';
import { getMembers } from './i18n/members';
import { getAliens } from './i18n/aliens';

// --- Components ---

const LanguageToggle = () => {
  const { lang, setLang } = useLanguage();
  const options: Array<{ code: Language; label: string }> = [
    { code: 'ko', label: 'KO' },
    { code: 'en', label: 'EN' },
    { code: 'ja', label: 'JP' }
  ];

  return (
    <div className="flex items-center justify-between pb-1">
      <div className="flex items-center gap-1.5 p-1 bg-ppr-surface/90 border border-white/10 rounded-xl backdrop-blur-md shadow-md">
        <span className="text-[9px] font-mono font-bold text-gray-400 uppercase px-2 tracking-wider">LANG</span>
        {options.map((opt) => (
          <button
            key={opt.code}
            type="button"
            onClick={() => setLang(opt.code)}
            className={`px-3 py-1 text-xs font-black rounded-lg transition-all ${
              lang === opt.code
                ? 'bg-neon-blue text-white shadow-[0_0_12px_rgba(59,130,246,0.7)]'
                : 'text-gray-400 hover:text-white hover:bg-white/5'
            }`}
          >
            {opt.label}
          </button>
        ))}
      </div>
    </div>
  );
};

const PersonaRecommender = () => {
  const { lang } = useLanguage();
  const t = UI_TRANSLATIONS[lang].recommender;

  const [isOpen, setIsOpen] = useState(false);
  const [step, setStep] = useState<'category' | 'loading' | 'result'>('category');
  const [category, setCategory] = useState<string | null>(null);
  const [result, setResult] = useState<Persona | null>(null);
  const [loadingText, setLoadingText] = useState('DATA ANALYZING...');
  const [showToast, setShowToast] = useState(false);

  // Sync result to selected language if user changes language while viewing a result
  const localizedResult = useMemo(() => {
    if (!result) return null;
    const currentList = getPersonas(lang);
    return currentList.find(p => p.id === result.id) || result;
  }, [result, lang]);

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
    if (!localizedResult) return;
    
    const textToCopy = `${t.copyReport.header}
${t.copyReport.nameLabel}: ${localizedResult.name}
${t.copyReport.personalityLabel}: ${localizedResult.personality}
${t.copyReport.abilityLabel}: ${localizedResult.ability}`;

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
    const texts = t.loadingTexts;
    const interval = setInterval(() => {
      setLoadingText(texts[count % texts.length]);
      count++;
      if (count > 8) {
        clearInterval(interval);
        const pool = getPersonas(lang);
        const filtered = cat 
          ? pool.filter(p => p.category === cat)
          : pool.filter(p => p.category === 'random_pool');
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

  const categoryOptions = [
    { id: null, label: t.categories.random.label, sub: t.categories.random.sub, cat: 'random' },
    { id: 'pink_white', label: t.categories.pink_white.label, sub: t.categories.pink_white.sub, cat: 'pink_white' },
    { id: 'orange_purple', label: t.categories.orange_purple.label, sub: t.categories.orange_purple.sub, cat: 'orange_purple' },
    { id: 'gold_silver', label: t.categories.gold_silver.label, sub: t.categories.gold_silver.sub, cat: 'gold_silver' }
  ];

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
          {t.badge}
        </div>
        <div className="z-10 text-center px-6">
          <div className="text-sm font-black italic text-white uppercase mb-1 drop-shadow-[0_0_10px_rgba(255,255,255,0.3)]">
            {t.bannerTitle}
          </div>
          <div className="text-[10px] font-bold text-neon-blue uppercase animate-pulse">
            {t.bannerSub}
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
                    <div className="text-neon-blue font-black text-[10px] uppercase tracking-[3px] mb-2">{t.targetSelection}</div>
                    <h3 className="text-lg font-black text-white italic" dangerouslySetInnerHTML={{ __html: t.modalTitle }} />
                  </div>

                  <div className="grid gap-3">
                    {categoryOptions.map((item) => (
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
                    <div className="text-[8px] text-gray-500 font-mono mt-1 italic">{t.bypassing}</div>
                  </div>
                </div>
              )}

              {step === 'result' && localizedResult && (
                <div className="space-y-6 py-4">
                  <div className="text-center animate-bounce">
                    <div className="text-neon-green font-black text-[10px] uppercase tracking-[3px] mb-2">{t.identified}</div>
                  </div>

                  <div className="p-5 border-2 border-neon-green bg-neon-green/5 rounded-2xl space-y-4">
                    <div className="text-center border-b border-neon-green/20 pb-3">
                      <h4 className="text-2xl font-black text-neon-green italic underline decoration-neon-green/30 underline-offset-4">{localizedResult.name}</h4>
                    </div>
                    <div className="space-y-3">
                      <div className="space-y-1">
                        <span className="text-[9px] font-black text-neon-green uppercase italic opacity-50">{t.personality}</span>
                        <p className="text-xs font-bold leading-relaxed">{localizedResult.personality}</p>
                      </div>
                      <div className="space-y-1">
                        <span className="text-[9px] font-black text-neon-green uppercase italic opacity-50">{t.ability}</span>
                        <p className="text-xs font-bold leading-relaxed text-blue-300">{localizedResult.ability}</p>
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <button 
                      onClick={handleCopy}
                      className="flex-1 py-3 bg-neon-green text-black font-black text-xs rounded-xl uppercase hover:brightness-110 transition-all active:scale-95"
                    >
                      {t.confirmButton}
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
                    className="absolute bottom-20 left-1/2 -translate-x-1/2 z-[110] bg-neon-blue text-white px-4 py-2 rounded-full text-[10px] font-black uppercase tracking-widest shadow-[0_0_20px_rgba(59,130,246,0.5)] whitespace-nowrap"
                  >
                    {t.copiedToast}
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
  const { lang } = useLanguage();
  const navT = UI_TRANSLATIONS[lang].nav;
  const menus = [
    { id: PageId.HOME, icon: Home, label: navT.home },
    { id: PageId.SQUAD, icon: Shield, label: navT.info },
    { id: PageId.HQ, icon: MapPin, label: navT.hq },
    { id: PageId.SECURITY, icon: ShieldCheck, label: navT.rules },
    { id: PageId.RECORDS, icon: Users, label: navT.squad },
    { id: PageId.ALIENS, icon: AlertTriangle, label: navT.alien },
    { id: PageId.GUIDE, icon: Terminal, label: navT.guide },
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

const Header = () => {
  const { lang } = useLanguage();
  const t = UI_TRANSLATIONS[lang].header;

  return (
    <header className="h-12 border-b border-[#374151] flex items-center justify-between px-6 bg-[#1f2937]/50 sticky top-0 z-40 backdrop-blur-sm">
      <div className="flex items-center gap-3">
        <div className="w-3 h-3 rounded-full bg-neon-red animate-pulse shadow-[0_0_8px_rgba(220,38,38,0.8)]"></div>
        <span className="text-[10px] font-mono tracking-widest text-gray-400 uppercase">{t.clearance}</span>
      </div>
      <div className="hidden sm:block text-[10px] font-mono text-gray-500">2026-08-14 // 14:42:01 {t.timeSuffix}</div>
    </header>
  );
};

// --- Pages ---

const HomePage = () => {
  const { lang } = useLanguage();
  const t = UI_TRANSLATIONS[lang].home;

  return (
    <div className="p-6 space-y-6 pb-24">
      {/* Language Toggle placed above Earth is under attack! */}
      <LanguageToggle />

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h2 id="home-title" className="text-3xl font-black italic text-neon-red mb-2 uppercase leading-none">
          Earth Is Under <br /> Attack!
        </h2>
        <p className="text-gray-400 text-sm font-medium leading-relaxed">
          {t.subtitle}
        </p>
      </motion.div>

      <div className="grid gap-4">
        {t.reports.map((item, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1 }}
            className="glass-card p-4 rounded-xl border-l-4 border-neon-blue"
          >
            <div className="text-[10px] text-neon-blue font-black uppercase mb-1">{t.statusReportPrefix} 0{i+1}</div>
            <h3 className="font-bold text-lg mb-1">{item.title}</h3>
            <p className="text-xs text-gray-400 leading-relaxed font-medium">▪️ {item.desc}</p>
          </motion.div>
        ))}
      </div>
      
      <PersonaRecommender />
    </div>
  );
};

const SquadPage = () => {
  const { lang } = useLanguage();
  const t = UI_TRANSLATIONS[lang].info;

  return (
    <div className="p-6 space-y-6 pb-24">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h2 id="squad-title" className="text-3xl font-black italic text-neon-blue mb-2 uppercase leading-none">
          The Best Squad <br /> PPR
        </h2>
        <p className="text-gray-400 text-sm font-medium">{t.subtitle}</p>
      </motion.div>

      <div className="space-y-4">
        <div className="glass-card p-5 rounded-2xl border-white/10">
          <h3 className="text-neon-yellow font-black italic uppercase mb-3 flex items-center gap-2">
            <Shield size={18} /> {t.profileTitle}
          </h3>
          <ul className="text-sm space-y-3 font-medium text-gray-300">
            {t.profileItems.map((item, i) => (
              <li key={i}>
                🔹 {item.strong ? <span className="text-white">{item.strong}</span> : null}
                {item.text}
              </li>
            ))}
          </ul>
        </div>

        <div className="glass-card p-5 rounded-2xl border-white/10 bg-gradient-to-br from-neon-red/10 to-transparent">
          <h3 className="text-neon-red font-black italic uppercase mb-3 text-lg">{t.rulesTitle}</h3>
          <div className="space-y-4">
            {t.rulesList.map((rule, i) => (
              <div key={i} className="p-3 bg-ppr-navy/50 rounded-lg border border-white/5">
                <div className="text-[10px] text-neon-red font-black mb-1">{rule.rule}</div>
                <div className="text-xs font-bold leading-relaxed">{rule.text}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const HQPage = () => {
  const { lang } = useLanguage();
  const t = UI_TRANSLATIONS[lang].hq;

  return (
    <div className="p-6 space-y-6 pb-24">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h2 id="hq-title" className="text-3xl font-black italic text-neon-green mb-2 uppercase leading-none">
          Secret Fortress <br /> ICHEON
        </h2>
        <p className="text-gray-400 text-sm font-medium">{t.subtitle}</p>
      </motion.div>

      <div className="glass-card rounded-2xl overflow-hidden border-white/10">
        <div className="bg-neon-green/20 p-4 border-b border-neon-green/30 flex justify-between items-center">
          <span className="font-black italic uppercase">{t.internalMapTitle}</span>
          <span className="text-[10px] bg-neon-green text-black px-2 py-0.5 rounded font-bold">{t.authorizedOnly}</span>
        </div>
        <div className="p-5 space-y-4">
          {t.floors.map((item, i) => (
            <div key={i} className="flex gap-4 items-start border-b border-white/5 pb-3 last:border-0 last:pb-0">
              <div className="w-10 h-10 rounded-lg bg-ppr-gray flex items-center justify-center font-black flex-shrink-0 text-neon-green text-xs">
                {item.floor}
              </div>
              <div className="text-xs font-medium text-gray-300 pt-1 leading-relaxed">{item.desc}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        <div className="glass-card p-4 rounded-xl border-white/10">
          <h4 className="text-xs font-black text-gray-500 uppercase mb-2">{t.outdoorTitle}</h4>
          <p className="text-xs font-bold leading-relaxed">
            {t.outdoorLine1}<br/>
            {t.outdoorLine2}
          </p>
        </div>
        <div className="bg-yellow-900/20 p-4 rounded-xl border border-yellow-500/20">
          <div className="flex gap-2 items-center text-yellow-500 mb-1">
            <AlertTriangle size={14} />
            <span className="text-[10px] font-black uppercase">{t.specialNoteTitle}</span>
          </div>
          <p className="text-[11px] font-bold text-yellow-200/80 italic">
            {t.specialNoteDesc}
          </p>
        </div>
      </div>
    </div>
  );
};

const SecurityPage = () => {
  const { lang } = useLanguage();
  const t = UI_TRANSLATIONS[lang].security;

  return (
    <div className="p-6 space-y-6 pb-24">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h2 id="security-title" className="text-3xl font-black italic text-neon-yellow mb-2 uppercase leading-none">
          Alien Stay <br /> Regulation
        </h2>
        <p className="text-gray-400 text-sm font-medium">{t.subtitle}</p>
      </motion.div>

      <div className="space-y-4">
        {t.rules.map((rule, i) => (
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
        <div className="text-5xl font-black uppercase mb-2">{t.restricted}</div>
        <div className="text-[10px] font-bold tracking-[10px] uppercase">{t.restrictedSub}</div>
      </div>
    </div>
  );
};

const RecordPage = () => {
  const { lang } = useLanguage();
  const t = UI_TRANSLATIONS[lang].records;
  const members = getMembers(lang);

  return (
    <div className="p-6 space-y-6 pb-24">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h2 id="records-title" className="text-3xl font-black italic text-white mb-2 uppercase leading-none">
          PPR Core <br /> Personnel
        </h2>
        <p className="text-gray-400 text-sm font-medium italic uppercase">{t.subtitle}</p>
      </motion.div>

      <div className="space-y-8">
        {members.map((member) => (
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
                  <p className="text-[10px] font-bold text-gray-400 italic">
                    {t.realNamePrefix}: {member.realName} / {member.age}{t.ageSuffix}
                  </p>
                </div>
                <div className="px-3 py-1 bg-white/10 rounded-full text-[10px] font-black uppercase tracking-widest italic shrink-0">
                  {member.mbti}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 text-[10px] font-bold">
                <div className="p-2 bg-ppr-navy/50 rounded-lg">
                  <span className="text-gray-500 block mb-0.5 uppercase">{t.physicalLabel}</span>
                  {member.height} / {member.stats}
                </div>
                <div className="p-2 bg-ppr-navy/50 rounded-lg">
                  <span className="text-gray-500 block mb-0.5 uppercase">{t.specialtyLabel}</span>
                  {member.abilityName}
                </div>
              </div>

              <div className="space-y-3">
                <div className="text-xs leading-relaxed">
                  <span className="text-gray-500 font-bold block mb-1">{t.personalityHeader}</span>
                  <span className="font-medium text-gray-200 italic">{member.personality}</span>
                  <div className="mt-1 flex gap-2 items-center text-[10px]">
                    <span className="text-gray-500">{t.scentLabel}</span>
                    <span className="text-gray-300 font-bold">{member.scent}</span>
                  </div>
                </div>

                <div className="p-3 bg-neon-blue/5 border border-neon-blue/20 rounded-xl">
                  <div className="text-[10px] font-black text-neon-blue uppercase mb-1">{t.mainAbilityPrefix} {member.abilityName}</div>
                  <p className="text-xs font-bold leading-relaxed text-gray-300">{member.abilityDesc}</p>
                </div>

                <div className="p-3 bg-neon-red/5 border border-neon-red/20 rounded-xl">
                  <div className="text-[10px] font-black text-neon-red uppercase mb-1">{t.ultimatePrefix} {member.specialSkillName}</div>
                  <p className="text-xs font-bold leading-relaxed text-gray-300 italic">{member.specialSkill}</p>
                </div>
              </div>
              
              <div className="pt-2 border-t border-white/5">
                <span className="text-[9px] text-gray-500 uppercase font-black block mb-1">{t.roomLabel}</span>
                <p className="text-[10px] text-gray-400 font-medium leading-relaxed">{member.room}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

const AlienPage = () => {
  const { lang } = useLanguage();
  const t = UI_TRANSLATIONS[lang].aliens;
  const aliens = getAliens(lang);

  return (
    <div className="p-6 space-y-6 pb-24">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h2 id="aliens-title" className="text-3xl font-black italic text-neon-red mb-2 uppercase leading-none" dangerouslySetInnerHTML={{ __html: t.title }} />
        <p className="text-gray-400 text-sm font-medium">{t.subtitle}</p>
      </motion.div>

      <div className="space-y-8">
        {aliens.map((alien) => (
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
                <span>{t.wantedLeft}</span>
                <span>{t.wantedLevel}</span>
                <span>{t.wantedRight}</span>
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
                {(alien.subName || alien.id === 'trapoak') && (
                  <div className="text-xs font-mono font-bold tracking-widest text-neon-red/90 -mt-0.5 mb-1.5">
                    {alien.subName || '(TRaPoAc)'}
                  </div>
                )}
                <p className="text-xs font-bold text-neon-red/60 uppercase tracking-widest italic">{alien.identity}</p>
              </div>

              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-[10px] space-y-1">
                    <span className="text-gray-500 font-black uppercase">{t.agePhysicalLabel}</span>
                    <p className="font-bold">{alien.age} / {alien.physicalAge}</p>
                  </div>
                  <div className="text-[10px] space-y-1">
                    <span className="text-gray-500 font-black uppercase">{t.aliasLabel}</span>
                    <p className="font-bold text-neon-blue">{alien.koreanName}</p>
                  </div>
                </div>

                <div className="text-xs leading-relaxed space-y-2">
                  <p className="p-3 bg-white/5 rounded-lg font-medium text-gray-300 italic">
                    "{alien.personality}"
                  </p>
                  <div className="p-3 border border-white/10 rounded-lg">
                    <h4 className="text-[10px] font-black text-gray-500 uppercase mb-1">{t.statusReportLabel}</h4>
                    <p className="text-[11px] font-bold leading-relaxed">{alien.status}</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="p-3 bg-neon-green/5 border border-neon-green/20 rounded-xl">
                    <div className="text-[9px] font-black text-neon-green uppercase mb-1">{t.mainSkillLabel}: {alien.abilityName}</div>
                    <p className="text-[10px] font-bold leading-relaxed text-gray-400">{alien.abilityDesc}</p>
                  </div>
                  <div className="p-3 bg-neon-yellow/5 border border-neon-yellow/20 rounded-xl">
                    <div className="text-[9px] font-black text-neon-yellow uppercase mb-1">{t.ultLabel}: {alien.specialSkillName}</div>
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
};

const GuidePage = () => {
  const { lang } = useLanguage();
  const t = UI_TRANSLATIONS[lang].guide;

  return (
    <div className="p-6 space-y-8 pb-24">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <div className="flex items-center gap-2 mb-2">
          <span className="bg-neon-blue text-[10px] font-black px-2 py-0.5 rounded italic text-black">{t.systemBadge}</span>
          <h2 id="guide-title" className="text-2xl font-black italic text-white uppercase leading-none" dangerouslySetInnerHTML={{ __html: t.title }} />
        </div>
        <p className="text-gray-400 text-xs font-medium">{t.subtitle}</p>
      </motion.div>

      <div className="space-y-10">
        {/* Category: System */}
        <section>
          <h3 className="text-[10px] uppercase tracking-widest text-neon-green font-black mb-4 flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-neon-green"></div>
            {t.systemCategoryTitle}
          </h3>
          <div className="space-y-4">
            {t.systemItems.map((item, i) => (
              <div key={i} className="sleek-card p-4 !border-neon-green/50 bg-ppr-surface">
                <div className="text-neon-green font-black text-lg italic mb-1 uppercase">{item.cmd}</div>
                <p className="text-xs font-bold text-gray-300 leading-relaxed mb-2">{item.desc}</p>
                {item.ex && (
                  <div className="bg-black/40 p-2 rounded font-mono text-[9px] text-gray-500 border border-white/5 whitespace-pre-line">
                    <span className="text-white/40 uppercase mr-2">{t.exampleLabel}</span> {item.ex}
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
            {t.hackingCategoryTitle}
          </h3>
          <div className="sleek-card p-4 !border-neon-blue/50 bg-ppr-surface">
            <div className="text-neon-blue font-black text-lg italic mb-1 uppercase">{t.hackingCmd}</div>
            <p className="text-xs font-bold text-gray-300 leading-relaxed mb-3">{t.hackingDesc}</p>
            <div className="bg-black/60 p-3 rounded-lg border border-neon-blue/20 font-mono text-[10px] space-y-2">
              <div className="text-neon-blue font-black tracking-tighter">{t.hackingTerminalTitle}</div>
              <div className="text-gray-400">
                <span className="text-white">{t.hackingSearchTitle}</span><br/>
                {t.hackingSearches.map((s, idx) => (
                  <span key={idx}>
                    {s}
                    {idx < t.hackingSearches.length - 1 && <br/>}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Category: Comm */}
        <section>
          <h3 className="text-[10px] uppercase tracking-widest text-neon-yellow font-black mb-4 flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-neon-yellow"></div>
            {t.communityCategoryTitle}
          </h3>
          <div className="grid gap-4">
            <div className="sleek-card p-4 !border-neon-yellow/50 bg-ppr-surface">
              <div className="text-neon-yellow font-black text-lg italic mb-1 uppercase">{t.civicCmd}</div>
              <p className="text-xs font-bold text-gray-300 leading-relaxed mb-3">{t.civicDesc}</p>
              <div className="bg-black/60 p-3 rounded-lg border border-neon-yellow/20 font-mono text-[9px] space-y-2 text-gray-400">
                <div className="text-white font-bold border-b border-white/10 pb-1 flex justify-between">
                  <span>{t.civicPostTitle}</span>
                  <span className="text-neon-yellow">{t.civicAuthor}</span>
                </div>
                <p>{t.civicContent}</p>
                <div className="text-[8px] pl-2 border-l border-white/20">
                  {t.civicComments.map((c, idx) => (
                    <p key={idx}>{c}</p>
                  ))}
                </div>
              </div>
            </div>
            <div className="sleek-card p-4 !border-neon-yellow/50 bg-ppr-surface">
              <div className="text-neon-yellow font-black text-lg italic mb-1 uppercase">{t.monsterCmd}</div>
              <p className="text-xs font-bold text-gray-300 leading-relaxed mb-3">{t.monsterDesc}</p>
              <div className="bg-black/60 p-3 rounded-lg border border-neon-yellow/20 font-mono text-[9px] space-y-2 text-gray-400">
                <div className="text-neon-red font-bold border-b border-white/10 pb-1 flex justify-between">
                  <span>{t.monsterPostTitle}</span>
                  <span className="text-gray-500 uppercase">{t.monsterAuthor}</span>
                </div>
                <p>{t.monsterContent}</p>
                <div className="text-[8px] pl-2 border-l border-white/20">
                  {t.monsterComments.map((c, idx) => (
                    <p key={idx}>{c}</p>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Category: Event */}
        <section>
          <h3 className="text-[10px] uppercase tracking-widest text-neon-red font-black mb-4 flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-neon-red"></div>
            {t.eventCategoryTitle}
          </h3>
          <div className="sleek-card p-4 !border-neon-red/50 bg-ppr-surface">
            <div className="text-neon-red font-black text-lg italic mb-1 uppercase">{t.eventCmd}</div>
            <p className="text-xs font-bold text-gray-300 leading-relaxed mb-3">{t.eventDesc}</p>
            <div className="p-3 bg-neon-red/5 border border-neon-red/20 rounded font-bold text-[10px] text-neon-red/80 italic leading-relaxed">
              {t.eventQuote}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

// --- Main App ---

function AppContent() {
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

export default function App() {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  );
}
