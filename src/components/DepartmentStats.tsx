import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { BookOpen, AlertTriangle, PenTool, Coffee, Flame, Heart, Sparkles } from "lucide-react";
import { ITA_DATA, GTA_DATA, DeptData } from "../data";

interface DepartmentStatsProps {
  itaData?: DeptData;
  gtaData?: DeptData;
}

export default function DepartmentStats({ itaData, gtaData }: DepartmentStatsProps) {
  const [activeTab, setActiveTab] = useState<"ITA" | "GTA" | "ALL">("ITA");

  const activeItaData = itaData || ITA_DATA;
  const activeGtaData = gtaData || GTA_DATA;

  const mergeDeptData = (
    arr1: { subject?: string; teacher?: string; votes: number }[],
    arr2: { subject?: string; teacher?: string; votes: number }[],
    keyName: "subject" | "teacher"
  ) => {
    const merged: Record<string, number> = {};
    (arr1 || []).forEach((item) => {
      const k = item[keyName] || "";
      merged[k] = (merged[k] || 0) + item.votes;
    });
    (arr2 || []).forEach((item) => {
      const k = item[keyName] || "";
      merged[k] = (merged[k] || 0) + item.votes;
    });
    return Object.entries(merged)
      .map(([key, votes]) => ({ [keyName]: key, votes }))
      .sort((a, b) => b.votes - a.votes) as any[];
  };

  const ganzeKlasseData: DeptData = {
    lieblingsfach: mergeDeptData(activeItaData.lieblingsfach, activeGtaData.lieblingsfach, "subject"),
    hassfach: mergeDeptData(activeItaData.hassfach, activeGtaData.hassfach, "subject"),
    hausaufgaben: mergeDeptData(activeItaData.hausaufgaben, activeGtaData.hausaufgaben, "teacher"),
    chiller: mergeDeptData(activeItaData.chiller, activeGtaData.chiller, "teacher"),
  };

  const activeData =
    activeTab === "ITA" ? activeItaData : activeTab === "GTA" ? activeGtaData : ganzeKlasseData;

  const description =
    activeTab === "ITA"
      ? "Informationstechnische Assistenten — Programmier-Spezialisten, Server-Verwalter & Hardware-Fans."
      : activeTab === "GTA"
      ? "Gestaltungstechnische Assistenten — Kreativ-Köpfe, Photoshop-Meister & visuelle Perfektionisten."
      : "Ganze FOS13 Klasse — Die zusammengefassten Statistiken beider Fachbereiche im direkten Gesamtüberblick.";

  const maxVotes = (arr: { votes: number }[]) => {
    return Math.max(...arr.map((item) => item.votes), 1);
  };

  return (
    <div className="w-full">
      {/* Tab Switcher */}
      <div className="flex justify-center mb-8">
        <div className="inline-flex rounded-full bg-slate-950/40 border border-slate-800 p-1.5 shadow-[0_4px_20px_rgba(0,0,0,0.15)] flex-wrap justify-center gap-1">
          <button
            onClick={() => setActiveTab("ITA")}
            className={`relative rounded-full px-6 py-2 text-xs sm:text-sm font-semibold transition-all duration-300 ${
              activeTab === "ITA"
                ? "text-white shadow-[0_0_15px_rgba(249,69,155,0.3)]"
                : "text-slate-400 hover:text-slate-200"
            }`}
          >
            {activeTab === "ITA" && (
              <motion.div
                layoutId="activeDeptTab"
                className="absolute inset-0 rounded-full bg-gradient-to-r from-[#F9459B] to-pink-500"
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                style={{ zIndex: 0 }}
              />
            )}
            <span className="relative z-10 flex items-center gap-2">
              <Sparkles className="h-4 w-4" /> ITA Bereich
            </span>
          </button>
          
          <button
            onClick={() => setActiveTab("GTA")}
            className={`relative rounded-full px-6 py-2 text-xs sm:text-sm font-semibold transition-all duration-300 ${
              activeTab === "GTA"
                ? "text-white shadow-[0_0_15px_rgba(245,124,0,0.3)]"
                : "text-slate-400 hover:text-slate-200"
            }`}
          >
            {activeTab === "GTA" && (
              <motion.div
                layoutId="activeDeptTab"
                className="absolute inset-0 rounded-full bg-gradient-to-r from-[#f57c00] to-orange-500"
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                style={{ zIndex: 0 }}
              />
            )}
            <span className="relative z-10 flex items-center gap-2">
              <PenTool className="h-4 w-4" /> GTA Bereich
            </span>
          </button>

          <button
            onClick={() => setActiveTab("ALL")}
            className={`relative rounded-full px-6 py-2 text-xs sm:text-sm font-semibold transition-all duration-300 ${
              activeTab === "ALL"
                ? "text-white shadow-[0_0_15px_rgba(249,69,155,0.3)]"
                : "text-slate-400 hover:text-slate-200"
            }`}
          >
            {activeTab === "ALL" && (
              <motion.div
                layoutId="activeDeptTab"
                className="absolute inset-0 rounded-full bg-gradient-to-r from-pink-500 to-[#f57c00]"
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                style={{ zIndex: 0 }}
              />
            )}
            <span className="relative z-10 flex items-center gap-2">
              <BookOpen className="h-4 w-4" /> Ganze Klasse
            </span>
          </button>
        </div>
      </div>

      {/* Description Info Banner */}
      <div className="text-center mb-8 max-w-xl mx-auto">
        <p className="text-slate-300 text-xs sm:text-sm leading-relaxed bg-slate-900/60 border border-slate-800 px-4 py-3 rounded-2xl backdrop-blur-sm">
          {description}
        </p>
      </div>

      {/* Comparison Grid */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -15 }}
          transition={{ duration: 0.3 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {/* Section: Lieblingsfach */}
          <div className="rounded-2xl border border-blue-900/20 bg-slate-950/60 p-6 backdrop-blur-xl">
            <div className="flex items-center gap-3 mb-4">
              <div className="rounded-xl bg-emerald-500/10 p-2 border border-emerald-500/20">
                <BookOpen className="h-5 w-5 text-emerald-400" />
              </div>
              <h3 className="text-lg font-bold text-white">Lieblingsfächer</h3>
            </div>

            <div className="flex flex-col gap-3">
              {activeData.lieblingsfach.map((item, index) => {
                const max = maxVotes(activeData.lieblingsfach);
                return (
                  <div key={index} className="flex flex-col">
                    <div className="flex justify-between items-center text-xs text-slate-300 font-medium mb-1">
                      <span>{item.subject}</span>
                      <span className="font-mono text-slate-400">{item.votes} {item.votes === 1 ? 'Stimme' : 'Stimmen'}</span>
                    </div>
                    <div className="w-full h-1.5 bg-slate-900 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-emerald-500 rounded-full shadow-[0_0_8px_rgba(16,185,129,0.3)]"
                        style={{ width: `${(item.votes / max) * 100}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Section: Hassfach */}
          <div className="rounded-2xl border border-blue-900/20 bg-slate-950/60 p-6 backdrop-blur-xl">
            <div className="flex items-center gap-3 mb-4">
              <div className="rounded-xl bg-rose-500/10 p-2 border border-rose-500/20">
                <AlertTriangle className="h-5 w-5 text-rose-400" />
              </div>
              <h3 className="text-lg font-bold text-white">Hassfächer</h3>
            </div>

            <div className="flex flex-col gap-3">
              {activeData.hassfach.map((item, index) => {
                const max = maxVotes(activeData.hassfach);
                return (
                  <div key={index} className="flex flex-col">
                    <div className="flex justify-between items-center text-xs text-slate-300 font-medium mb-1">
                      <span>{item.subject}</span>
                      <span className="font-mono text-slate-400">{item.votes} {item.votes === 1 ? 'Stimme' : 'Stimmen'}</span>
                    </div>
                    <div className="w-full h-1.5 bg-slate-900 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-rose-500 rounded-full shadow-[0_0_8px_rgba(239,68,68,0.3)]"
                        style={{ width: `${(item.votes / max) * 100}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Section: Hausaufgaben */}
          <div className="rounded-2xl border border-blue-900/20 bg-slate-950/60 p-6 backdrop-blur-xl">
            <div className="flex items-center gap-3 mb-4">
              <div className="rounded-xl bg-amber-500/10 p-2 border border-amber-500/20">
                <Flame className="h-5 w-5 text-amber-400" />
              </div>
              <h3 className="text-lg font-bold text-white">Meiste Hausaufgaben</h3>
            </div>

            <div className="flex flex-col gap-3">
              {activeData.hausaufgaben.map((item, index) => {
                const max = maxVotes(activeData.hausaufgaben);
                return (
                  <div key={index} className="flex flex-col">
                    <div className="flex justify-between items-center text-xs text-slate-300 font-medium mb-1">
                      <span>{item.teacher}</span>
                      <span className="font-mono text-slate-400">{item.votes} {item.votes === 1 ? 'Nennung' : 'Nennungen'}</span>
                    </div>
                    <div className="w-full h-1.5 bg-slate-900 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-amber-500 rounded-full shadow-[0_0_8px_rgba(245,158,11,0.3)]"
                        style={{ width: `${(item.votes / max) * 100}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Section: Chiller */}
          <div className="rounded-2xl border border-blue-900/20 bg-slate-950/60 p-6 backdrop-blur-xl">
            <div className="flex items-center gap-3 mb-4">
              <div className="rounded-xl bg-indigo-500/10 p-2 border border-indigo-500/20">
                <Coffee className="h-5 w-5 text-indigo-400" />
              </div>
              <h3 className="text-lg font-bold text-white">Chilligster Lehrer</h3>
            </div>

            <div className="flex flex-col gap-3">
              {activeData.chiller.map((item, index) => {
                const max = maxVotes(activeData.chiller);
                return (
                  <div key={index} className="flex flex-col">
                    <div className="flex justify-between items-center text-xs text-slate-300 font-medium mb-1">
                      <span>{item.teacher}</span>
                      <span className="font-mono text-slate-400">{item.votes} {item.votes === 1 ? 'Stimme' : 'Stimmen'}</span>
                    </div>
                    <div className="w-full h-1.5 bg-slate-900 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-indigo-500 rounded-full shadow-[0_0_8px_rgba(99,102,241,0.3)]"
                        style={{ width: `${(item.votes / max) * 100}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
