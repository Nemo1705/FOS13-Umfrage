import { motion, AnimatePresence } from "motion/react";
import {
  X,
  Award,
  Trophy,
  Dumbbell,
  Clock,
  Heart,
  Baby,
  Sparkles,
  Search,
  Maximize2,
  Minimize2,
  FileDown
} from "lucide-react";
import {
  SURVEY_DATA,
  DUOS,
  GROESSENRANKING,
  ALTERSRANKING,
  SurveyCategory
} from "../data";

interface PersonSpotlightProps {
  name: string;
  onClose: () => void;
  surveyData?: SurveyCategory[];
  duos?: any;
  groessenranking?: any[];
  altersranking?: any[];
}

export default function PersonSpotlight({
  name,
  onClose,
  surveyData,
  duos,
  groessenranking,
  altersranking
}: PersonSpotlightProps) {
  const activeSurveyData = surveyData || SURVEY_DATA;
  const activeDuos = duos || DUOS;
  const activeGroessenranking = groessenranking || GROESSENRANKING;
  const activeAltersranking = altersranking || ALTERSRANKING;

  // Find all category placements
  const placements: {
    category: SurveyCategory;
    rank: number;
    votes: number;
    percentage: number;
    isTop: boolean;
  }[] = [];

  activeSurveyData.forEach((category) => {
    const sorted = [...category.data].sort((a, b) => b.votes - a.votes);
    const index = sorted.findIndex((item) => item.name.toLowerCase() === name.toLowerCase());
    
    if (index !== -1) {
      placements.push({
        category,
        rank: index + 1,
        votes: sorted[index].votes,
        percentage: sorted[index].percentage,
        isTop: index === 0,
      });
    }
  });

  // Sort placements so 1st places come first, then 2nd, etc.
  placements.sort((a, b) => {
    if (a.rank !== b.rank) return a.rank - b.rank;
    return b.percentage - a.percentage;
  });

  // Find height and rank
  const heightSorted = [...activeGroessenranking].sort((a, b) => b.height - a.height);
  const heightIndex = heightSorted.findIndex((p) => p.name.toLowerCase() === name.toLowerCase());
  const heightInfo = heightIndex !== -1 ? heightSorted[heightIndex] : null;
  const heightRank = heightIndex !== -1 ? heightIndex + 1 : null;

  // Find birthday/age and rank
  const parseGermanDate = (dateStr: string): Date => {
    const [day, month, year] = dateStr.split(".").map(Number);
    return new Date(year, month - 1, day);
  };

  const ageSorted = [...activeAltersranking].sort((a, b) => {
    const dateA = parseGermanDate(a.birthday);
    const dateB = parseGermanDate(b.birthday);
    return dateA.getTime() - dateB.getTime(); // Older first (smaller date value)
  });

  const ageIndex = ageSorted.findIndex((p) => p.name.toLowerCase() === name.toLowerCase());
  const birthdayInfo = ageIndex !== -1 ? ageSorted[ageIndex] : null;
  const ageRank = ageIndex !== -1 ? ageIndex + 1 : null;

  // Compute precise age as of June 25, 2026
  const getAge = (bdayStr: string): number => {
    const bday = parseGermanDate(bdayStr);
    const today = new Date(2026, 5, 25); // June 25, 2026
    let age = today.getFullYear() - bday.getFullYear();
    const m = today.getMonth() - bday.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < bday.getDate())) {
      age--;
    }
    return age;
  };

  const calculatedAge = birthdayInfo ? getAge(birthdayInfo.birthday) : null;

  // Find duos involving this person
  const personalDuos: { partner: string; type: string; votes: number; rank: number }[] = [];
  
  (activeDuos.boyDuos || []).forEach((duo: any, index: number) => {
    if (duo.partner1.toLowerCase() === name.toLowerCase()) {
      personalDuos.push({ partner: duo.partner2, type: "Boy Duo", votes: duo.votes, rank: index + 1 });
    } else if (duo.partner2.toLowerCase() === name.toLowerCase()) {
      personalDuos.push({ partner: duo.partner1, type: "Boy Duo", votes: duo.votes, rank: index + 1 });
    }
  });

  (activeDuos.girlDuos || []).forEach((duo: any, index: number) => {
    if (duo.partner1.toLowerCase() === name.toLowerCase()) {
      personalDuos.push({ partner: duo.partner2, type: "Girl Duo", votes: duo.votes, rank: index + 1 });
    } else if (duo.partner2.toLowerCase() === name.toLowerCase()) {
      personalDuos.push({ partner: duo.partner1, type: "Girl Duo", votes: duo.votes, rank: index + 1 });
    }
  });

  // Crown counts
  const totalWins = placements.filter((p) => p.rank === 1).length;
  const totalPodiums = placements.filter((p) => p.rank <= 3).length;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 overflow-y-auto">
      {/* Dark Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 bg-black/85 backdrop-blur-md"
      />

      {/* Profile Spotlight Modal */}
      <motion.div
        initial={{ scale: 0.9, opacity: 0, y: 30 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0, y: 30 }}
        transition={{ type: "spring", damping: 22, stiffness: 150 }}
        className="relative w-full max-w-3xl rounded-3xl border border-[#F9459B]/30 bg-slate-950/95 p-6 md:p-8 shadow-2xl backdrop-blur-2xl z-10 max-h-[85vh] overflow-y-auto"
      >
        {/* Glow Spheres */}
        <div className="absolute -top-32 -left-32 h-64 w-64 rounded-full bg-[#F9459B]/10 blur-[90px] pointer-events-none" />
        <div className="absolute -bottom-32 -right-32 h-64 w-64 rounded-full bg-[#f57c00]/10 blur-[90px] pointer-events-none" />

        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 rounded-full bg-slate-900/80 p-2.5 text-slate-400 hover:bg-slate-800 hover:text-white border border-slate-800 transition-all duration-300 hover:scale-110"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Profile Card Header */}
        <div className="flex flex-col md:flex-row items-center gap-6 border-b border-slate-900 pb-6 mb-6">
          <div className="relative">
            <div className="flex h-24 w-24 items-center justify-center rounded-3xl bg-gradient-to-tr from-[#F9459B] to-[#f57c00] shadow-xl shadow-[#F9459B]/20 text-3xl font-extrabold text-white tracking-wider">
              {name.slice(0, 2).toUpperCase()}
            </div>
            {totalWins > 0 && (
              <span className="absolute -top-3 -right-3 flex h-8 w-8 items-center justify-center rounded-full bg-yellow-500 text-lg shadow-md border-2 border-slate-950 animate-bounce">
                👑
              </span>
            )}
          </div>

          <div className="text-center md:text-left">
            <h2 className="text-3xl font-bold tracking-tight text-white flex items-center justify-center md:justify-start gap-3">
              {name}
              {totalWins > 0 && (
                <span className="text-xs font-mono font-bold bg-yellow-500/20 text-yellow-400 border border-yellow-500/30 px-2.5 py-1 rounded-full shadow-[0_0_10px_rgba(234,179,8,0.2)]">
                  {totalWins}x Champion
                </span>
              )}
            </h2>
            <p className="text-sm text-slate-400 mt-1.5 max-w-md">
              Klassenauswertung & Steckbrief der FOS13 Schulklasse (Jahrgang 2026).
            </p>
          </div>
        </div>

        {/* Core Stats Bento Block */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
          {/* Height Card */}
          <div className="rounded-2xl bg-slate-900/40 border border-slate-900 p-4 flex flex-col justify-between">
            <span className="text-xs font-mono text-slate-500 uppercase tracking-wider">Körpergröße</span>
            <div className="mt-2">
              <span className="text-2xl font-bold text-white font-mono">{heightInfo ? `${heightInfo.height} cm` : "N/A"}</span>
              <p className="text-xs text-slate-400 mt-1">
                {heightRank ? `Rang ${heightRank} von 23` : "Keine Angabe"}
                {heightRank === 1 && " 👑 (Größte/r!)"}
                {heightRank === 23 && " 👑 (Kleinste/r!)"}
              </p>
            </div>
          </div>

          {/* Age Card */}
          <div className="rounded-2xl bg-slate-900/40 border border-slate-900 p-4 flex flex-col justify-between">
            <span className="text-xs font-mono text-slate-500 uppercase tracking-wider">Geburtstag & Alter</span>
            <div className="mt-2">
              <span className="text-2xl font-bold text-white font-mono">{calculatedAge ? `${calculatedAge} Jahre` : "N/A"}</span>
              <p className="text-xs text-slate-400 mt-1">
                {birthdayInfo ? `${birthdayInfo.birthday}` : "Keine Angabe"}
                {ageRank && ` (Rang ${ageRank})`}
                {ageRank === 1 && " 👑 (Älteste/r!)"}
                {ageRank === 24 && " 👑 (Jüngste/r!)"}
              </p>
            </div>
          </div>

          {/* Medals Summary */}
          <div className="rounded-2xl bg-slate-900/40 border border-slate-900 p-4 flex flex-col justify-between">
            <span className="text-xs font-mono text-slate-500 uppercase tracking-wider">Medaillenspiegel</span>
            <div className="mt-2">
              <div className="flex items-center gap-3">
                <span className="text-xl font-bold text-white">{totalPodiums}</span>
                <span className="text-xs text-slate-400">Podiumsplätze</span>
              </div>
              <div className="flex gap-2.5 mt-1.5 text-xs">
                <span>🥇 {placements.filter(p => p.rank === 1).length}</span>
                <span>🥈 {placements.filter(p => p.rank === 2).length}</span>
                <span>🥉 {placements.filter(p => p.rank === 3).length}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Survey Awards Column */}
        <div className="mt-6">
          <h3 className="text-sm font-mono text-slate-400 uppercase tracking-widest border-b border-slate-900 pb-2 mb-4">
            Klassenumfrage Auszeichnungen
          </h3>

          {placements.length === 0 ? (
            <div className="text-center py-8 text-slate-500 bg-slate-900/20 rounded-2xl border border-dashed border-slate-800">
              Keine Stimmen in den Hauptkategorien verzeichnet.
            </div>
          ) : (
            <div className="flex flex-col gap-3">
              {placements.map((p, index) => {
                const isFirst = p.rank === 1;
                const isSecond = p.rank === 2;
                const isThird = p.rank === 3;

                return (
                  <div
                    key={index}
                    className={`flex items-center justify-between p-3.5 rounded-xl border transition-all duration-300 ${
                      isFirst
                        ? "border-amber-500/30 bg-amber-500/5 shadow-[0_0_15px_rgba(245,158,11,0.05)]"
                        : "border-slate-900 bg-slate-900/20"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-lg">
                        {isFirst ? "🥇" : isSecond ? "🥈" : isThird ? "🥉" : "🎖️"}
                      </span>
                      <div>
                        <span className="text-sm font-semibold text-slate-200 block">
                          {p.category.title}
                        </span>
                        <span className="text-[11px] text-slate-400 font-mono mt-0.5 block">
                          {p.votes} {p.votes === 1 ? 'Stimme' : 'Stimmen'} ({p.percentage}%)
                        </span>
                      </div>
                    </div>

                    <div className="text-right">
                      <span
                        className={`text-xs font-mono font-bold px-2.5 py-1 rounded-full border ${
                          isFirst
                            ? "bg-amber-500/20 text-amber-400 border-amber-500/30"
                            : isSecond
                            ? "bg-slate-300/10 text-slate-300 border-slate-300/20"
                            : isThird
                            ? "bg-amber-700/10 text-amber-500 border-amber-700/20"
                            : "bg-slate-900 text-slate-500 border-slate-800"
                        }`}
                      >
                        Platz {p.rank}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Duos involvement */}
        {personalDuos.length > 0 && (
          <div className="mt-6">
            <h3 className="text-sm font-mono text-slate-400 uppercase tracking-widest border-b border-slate-900 pb-2 mb-4">
              Bestes Teamwork (Duos)
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {personalDuos.map((d, index) => (
                <div key={index} className="rounded-xl bg-slate-900/20 border border-slate-900 p-3.5 flex items-center justify-between">
                  <div>
                    <span className="text-xs font-semibold text-slate-400 block">{d.type}</span>
                    <span className="text-sm font-bold text-white mt-1 block">
                      {name} + {d.partner}
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="text-xs font-mono text-[#F9459B] bg-[#F9459B]/10 px-2.5 py-1 rounded-full border border-[#F9459B]/20">
                      Platz {d.rank} ({d.votes} Stimmen)
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </motion.div>
    </div>
  );
}
