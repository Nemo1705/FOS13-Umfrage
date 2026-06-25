import { useState, useTransition } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Ruler, Calendar, ArrowUpDown, Award, Crown, Search } from "lucide-react";
import { GROESSENRANKING, ALTERSRANKING } from "../data";

// Helper to parse date DD.MM.YYYY
const parseGermanDate = (dateStr: string): Date => {
  const [day, month, year] = dateStr.split(".").map(Number);
  return new Date(year, month - 1, day);
};

// Helper to compute age relative to June 25, 2026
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

interface RankingsSectionProps {
  searchTerm: string;
  onOpenPersonSpotlight: (name: string) => void;
  groessenranking?: any[];
  altersranking?: any[];
}

export default function RankingsSection({
  searchTerm,
  onOpenPersonSpotlight,
  groessenranking,
  altersranking
}: RankingsSectionProps) {
  const [activeTab, setActiveTab] = useState<"height" | "age">("height");
  const [sortOrder, setSortOrder] = useState<"desc" | "asc">("desc");
  const [isPending, startTransition] = useTransition();

  const activeGroessenranking = groessenranking || GROESSENRANKING;
  const activeAltersranking = altersranking || ALTERSRANKING;

  // Process Height Ranking
  const processedHeights = [...activeGroessenranking]
    .sort((a, b) => (sortOrder === "desc" ? b.height - a.height : a.height - b.height))
    .map((person) => {
      // Find original global rank in desc order
      const descSorted = [...activeGroessenranking].sort((x, y) => y.height - x.height);
      const rank = descSorted.findIndex((x) => x.name === person.name) + 1;
      
      const isTallest = person.name === "Christopher" && person.height === 193;
      const isShortest = person.name === "Genesis" && person.height === 152;

      return {
        ...person,
        rank,
        isTallest,
        isShortest,
      };
    })
    .filter((person) => person.name.toLowerCase().includes(searchTerm.toLowerCase()));

  // Process Age Ranking
  const processedAges = [...activeAltersranking]
    .sort((a, b) => {
      const dateA = parseGermanDate(a.birthday);
      const dateB = parseGermanDate(b.birthday);
      return sortOrder === "desc"
        ? dateA.getTime() - dateB.getTime() // desc = oldest first (smaller timestamp value)
        : dateB.getTime() - dateA.getTime(); // asc = youngest first
    })
    .map((person) => {
      // Find original global rank in desc order (oldest first)
      const descSorted = [...activeAltersranking].sort((x, y) => {
        const dateX = parseGermanDate(x.birthday);
        const dateY = parseGermanDate(y.birthday);
        return dateX.getTime() - dateY.getTime();
      });
      const rank = descSorted.findIndex((x) => x.name === person.name) + 1;

      const age = getAge(person.birthday);
      const isOldest = person.name === "Christopher" && person.birthday === "19.03.2000";
      const isYoungest = person.name === "Lola" && person.birthday === "23.08.2006";

      return {
        ...person,
        age,
        rank,
        isOldest,
        isYoungest,
      };
    })
    .filter((person) => person.name.toLowerCase().includes(searchTerm.toLowerCase()));

  const handleTabChange = (tab: "height" | "age") => {
    setActiveTab(tab);
    setSortOrder("desc");
  };

  const handleSortToggle = () => {
    startTransition(() => {
      setSortOrder(prev => prev === "desc" ? "asc" : "desc");
    });
  };

  return (
    <div className="w-full">
      {/* Tab Switcher & Sort buttons */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8">
        <div className="inline-flex rounded-full bg-slate-950 border border-slate-800 p-1.5 shadow-[0_0_20px_rgba(0,0,0,0.5)]">
          <button
            onClick={() => handleTabChange("height")}
            className={`relative rounded-full px-6 py-2 text-xs font-semibold transition-all duration-300 ${
              activeTab === "height"
                ? "text-white shadow-[0_0_15px_rgba(249,69,155,0.3)]"
                : "text-slate-400 hover:text-slate-200"
            }`}
          >
            {activeTab === "height" && (
              <motion.div
                layoutId="activeRankingTab"
                className="absolute inset-0 rounded-full bg-gradient-to-r from-[#F9459B] to-pink-500"
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                style={{ zIndex: 0 }}
              />
            )}
            <span className="relative z-10 flex items-center gap-1.5">
              <Ruler className="h-3.5 w-3.5" /> Größenranking
            </span>
          </button>

          <button
            onClick={() => handleTabChange("age")}
            className={`relative rounded-full px-6 py-2 text-xs font-semibold transition-all duration-300 ${
              activeTab === "age"
                ? "text-white shadow-[0_0_15px_rgba(245,124,0,0.3)]"
                : "text-slate-400 hover:text-slate-200"
            }`}
          >
            {activeTab === "age" && (
              <motion.div
                layoutId="activeRankingTab"
                className="absolute inset-0 rounded-full bg-gradient-to-r from-[#f57c00] to-orange-500"
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                style={{ zIndex: 0 }}
              />
            )}
            <span className="relative z-10 flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5" /> Altersranking
            </span>
          </button>
        </div>

        {/* Sort Trigger Button */}
        <button
          onClick={handleSortToggle}
          className="flex items-center gap-1.5 bg-slate-900 border border-slate-800 hover:bg-slate-800 hover:border-slate-700 text-xs font-mono font-medium text-slate-300 px-4 py-2 rounded-xl transition-all duration-300"
          disabled={isPending}
        >
          <ArrowUpDown className="h-3.5 w-3.5 text-[#F9459B]" />
          Sortierung: {sortOrder === "desc" ? "Absteigend" : "Aufsteigend"}
        </button>
      </div>

      {/* Rankings Display Grid */}
      <div className="relative overflow-hidden rounded-2xl border border-slate-900 bg-slate-950/60 p-6 backdrop-blur-xl">
        <div className="max-h-[50vh] overflow-y-auto pr-1">
          {activeTab === "height" ? (
            /* Heights Render */
            processedHeights.length === 0 ? (
              <div className="text-center py-8 text-slate-500 font-mono text-xs">
                Keine passenden Personen im Größenranking gefunden.
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {processedHeights.map((person, index) => {
                  return (
                    <div
                      key={index}
                      onClick={() => onOpenPersonSpotlight(person.name)}
                      className={`group flex items-center justify-between p-3.5 rounded-xl border transition-all duration-300 cursor-pointer bg-slate-950/30 ${
                        person.isTallest
                          ? "border-amber-500/30 shadow-[0_0_15px_rgba(245,158,11,0.06)]"
                          : person.isShortest
                          ? "border-orange-500/30 shadow-[0_0_15px_rgba(245,124,0,0.06)]"
                          : "border-slate-900 hover:border-slate-800"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span className={`w-6 text-xs font-mono text-center font-bold ${person.isTallest ? "text-amber-400" : person.isShortest ? "text-orange-400" : "text-slate-500"}`}>
                          #{person.rank}
                        </span>
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-semibold text-slate-200 group-hover:text-[#F9459B] transition-colors">
                            {person.name}
                          </span>
                          {person.isTallest && (
                            <span className="flex items-center gap-0.5 text-[10px] bg-amber-500/10 border border-amber-500/30 text-amber-400 font-semibold font-mono px-2 py-0.5 rounded-full">
                              Größte/r <Crown className="h-3 w-3 animate-pulse" />
                            </span>
                          )}
                          {person.isShortest && (
                            <span className="flex items-center gap-0.5 text-[10px] bg-orange-500/10 border border-orange-500/30 text-orange-400 font-semibold font-mono px-2 py-0.5 rounded-full">
                              Kleinste/r <Crown className="h-3 w-3 animate-pulse" />
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="text-right">
                        <span className="text-sm font-bold font-mono text-slate-100 bg-slate-900/60 border border-slate-900 px-3 py-1 rounded-lg">
                          {person.height} cm
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            )
          ) : (
            /* Ages Render */
            processedAges.length === 0 ? (
              <div className="text-center py-8 text-slate-500 font-mono text-xs">
                Keine passenden Personen im Altersranking gefunden.
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {processedAges.map((person, index) => {
                  return (
                    <div
                      key={index}
                      onClick={() => onOpenPersonSpotlight(person.name)}
                      className={`group flex items-center justify-between p-3.5 rounded-xl border transition-all duration-300 cursor-pointer bg-slate-950/30 ${
                        person.isOldest
                          ? "border-amber-500/30 shadow-[0_0_15px_rgba(245,158,11,0.06)]"
                          : person.isYoungest
                          ? "border-orange-500/30 shadow-[0_0_15px_rgba(245,124,0,0.06)]"
                          : "border-slate-900 hover:border-slate-800"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span className={`w-6 text-xs font-mono text-center font-bold ${person.isOldest ? "text-amber-400" : person.isYoungest ? "text-orange-400" : "text-slate-500"}`}>
                          #{person.rank}
                        </span>
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-semibold text-slate-200 group-hover:text-[#F9459B] transition-colors">
                            {person.name}
                          </span>
                          {person.isOldest && (
                            <span className="flex items-center gap-0.5 text-[10px] bg-amber-500/10 border border-amber-500/30 text-amber-400 font-semibold font-mono px-2 py-0.5 rounded-full">
                              Älteste/r <Crown className="h-3 w-3 animate-pulse" />
                            </span>
                          )}
                          {person.isYoungest && (
                            <span className="flex items-center gap-0.5 text-[10px] bg-orange-500/10 border border-orange-500/30 text-orange-400 font-semibold font-mono px-2 py-0.5 rounded-full">
                              Jüngste/r <Crown className="h-3 w-3 animate-pulse" />
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="text-right flex items-center gap-2">
                        <span className="text-[11px] font-mono text-slate-500">
                          {person.birthday}
                        </span>
                        <span className="text-xs font-bold font-mono text-slate-100 bg-slate-900/60 border border-slate-900 px-2.5 py-1 rounded-lg">
                          {person.age} Jahre
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            )
          )}
        </div>
      </div>
    </div>
  );
}
