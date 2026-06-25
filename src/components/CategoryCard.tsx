import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Clock,
  Ghost,
  GraduationCap,
  Flame,
  Smile,
  Shirt,
  Dumbbell,
  Palette,
  Cpu,
  HeartHandshake,
  Utensils,
  Eye,
  TrendingUp,
  Baby,
  Skull,
  Crown,
  Volume2,
  VolumeX,
  ShieldAlert,
  Sparkles,
  Heart,
  Moon,
  Bath,
  MessageSquare,
  X,
  ChevronRight,
  Trophy
} from "lucide-react";
import { SurveyCategory } from "../data";
import PieChart from "./PieChart";

const iconMap: Record<string, any> = {
  Clock,
  Ghost,
  GraduationCap,
  FlameKindling: Flame,
  SmileActive: Smile,
  Shirt,
  Dumbbell,
  Palette,
  Cpu,
  HeartHandshake,
  Utensils,
  Eye,
  TrendingUp,
  Baby,
  Skull,
  Crown,
  Volume2,
  VolumeX,
  ShieldAlert,
  Sparkles,
  Heart,
  Moon,
  Bath,
  MessageSquare
};

interface CategoryCardProps {
  key?: any;
  category: SurveyCategory;
  onOpenPersonSpotlight: (name: string) => void;
}

export default function CategoryCard({ category, onOpenPersonSpotlight }: CategoryCardProps) {
  const [isOpen, setIsOpen] = useState(false);
  
  const IconComponent = iconMap[category.icon] || Trophy;

  // Sorting to ensure rankings are perfectly calculated
  const sortedData = [...category.data].sort((a, b) => b.votes - a.votes);
  const maxVotes = Math.max(...sortedData.map((d) => d.votes), 1);
  const totalVotesInCategory = sortedData.reduce((acc, curr) => acc + curr.votes, 0);

  // Top 3 placements
  const top1 = sortedData[0];
  const top2 = sortedData[1];
  const top3 = sortedData[2];

  // Colors for placement indicators
  const getPlacementStyle = (index: number) => {
    switch (index) {
      case 0:
        return {
          bg: "bg-amber-500/20",
          text: "text-amber-400",
          border: "border-amber-500/40",
          glow: "shadow-[0_0_15px_rgba(245,158,11,0.3)]",
          bar: "bg-gradient-to-r from-amber-600 to-yellow-400",
          medal: "🥇",
          crown: true,
        };
      case 1:
        return {
          bg: "bg-slate-300/20",
          text: "text-slate-300",
          border: "border-slate-300/40",
          glow: "shadow-[0_0_15px_rgba(203,213,225,0.2)]",
          bar: "bg-gradient-to-r from-slate-400 to-slate-200",
          medal: "🥈",
          crown: false,
        };
      case 2:
        return {
          bg: "bg-amber-700/20",
          text: "text-amber-600",
          border: "border-amber-700/40",
          glow: "shadow-[0_0_15px_rgba(180,83,9,0.2)]",
          bar: "bg-gradient-to-r from-amber-800 to-amber-600",
          medal: "🥉",
          crown: false,
        };
      default:
        return {
          bg: "bg-slate-800/40",
          text: "text-slate-400",
          border: "border-slate-800",
          glow: "shadow-none",
          bar: "bg-gradient-to-r from-[#F9459B]/60 to-[#f57c00]/60",
          medal: `${index + 1}.`,
          crown: false,
        };
    }
  };

  return (
    <>
      {/* Small Preview Card */}
      <motion.div
        layoutId={`card-${category.id}`}
        onClick={() => setIsOpen(true)}
        className="group relative cursor-pointer overflow-hidden rounded-2xl border border-pink-500/10 bg-slate-900/60 p-6 shadow-xl backdrop-blur-xl transition-all duration-300 hover:border-[#F9459B] hover:shadow-[0_0_25px_rgba(249,69,155,0.2)] flex flex-col justify-between h-56"
        whileHover={{ y: -4 }}
      >
        {/* Glow effect */}
        <div className="absolute -top-10 -right-10 h-32 w-32 rounded-full bg-pink-500/5 blur-2xl group-hover:bg-pink-500/15 transition-all duration-500" />
        <div className="absolute -bottom-10 -left-10 h-32 w-32 rounded-full bg-orange-500/5 blur-2xl group-hover:bg-orange-500/15 transition-all duration-500" />

        <div>
          {/* Header */}
          <div className="flex items-start justify-between">
            <div className="rounded-xl bg-gradient-to-br from-pink-500/10 to-orange-500/10 p-2.5 border border-pink-500/10 group-hover:border-[#F9459B]/30 group-hover:shadow-[0_0_15px_rgba(249,69,155,0.2)] transition-all duration-300">
              <IconComponent className="h-5.5 w-5.5 text-[#F9459B] group-hover:text-[#f57c00] transition-colors duration-300" />
            </div>
            <span className="text-[11px] font-mono text-slate-400 bg-slate-950 px-2.5 py-1 rounded-md border border-slate-800">
              {totalVotesInCategory} Stimmen
            </span>
          </div>

          {/* Title */}
          <h3 className="mt-4 text-base sm:text-lg font-bold tracking-tight text-white group-hover:text-[#F9459B] transition-all duration-300">
            {category.title}
          </h3>
        </div>

        {/* Quick Top 3 List */}
        <div className="mt-4 border-t border-slate-800 pt-3">
          <div className="flex items-center justify-between text-xs font-medium">
            <div className="flex items-center gap-1">
              <span className="text-amber-500">👑 🥇</span>
              <span className="text-slate-200 font-semibold">{top1?.name || "N/A"}</span>
            </div>
            <span className="font-mono text-[#F9459B] font-bold">{top1?.percentage || 0}%</span>
          </div>
          {top2 && (
            <div className="mt-1 flex items-center justify-between text-[11px] text-slate-400">
              <div className="flex items-center gap-1 pl-1">
                <span>🥈</span>
                <span>{top2.name}</span>
              </div>
              <span className="font-mono">{top2.percentage}%</span>
            </div>
          )}
        </div>

        {/* Interactive indicator */}
        <div className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-[#f57c00] text-[11px] flex items-center gap-0.5 font-mono">
          Öffnen <ChevronRight className="h-3 w-3" />
        </div>
      </motion.div>

      {/* Detail Fullscreen Modal with Glassmorphism */}
      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 overflow-y-auto">
            {/* Dark blur background */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/80 backdrop-blur-md"
            />

            {/* Modal Box */}
            <motion.div
              layoutId={`card-${category.id}`}
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 180 }}
              className="relative w-full max-w-4xl rounded-3xl border border-slate-800 bg-slate-950/90 p-6 md:p-8 shadow-2xl backdrop-blur-2xl z-10 max-h-[90vh] overflow-y-auto"
            >
              {/* Decorative light beams */}
              <div className="absolute -top-40 left-1/4 h-80 w-80 rounded-full bg-blue-600/10 blur-[100px] pointer-events-none" />
              <div className="absolute -bottom-40 right-1/4 h-80 w-80 rounded-full bg-violet-600/10 blur-[100px] pointer-events-none" />

              {/* Close Button */}
              <button
                id={`close-btn-${category.id}`}
                onClick={() => setIsOpen(false)}
                className="absolute top-4 right-4 md:top-6 md:right-6 rounded-full bg-slate-900/80 p-2.5 text-slate-400 hover:bg-slate-800 hover:text-white border border-slate-800 transition-all duration-300 hover:scale-110"
              >
                <X className="h-5 w-5" />
              </button>

              {/* Header Content */}
              <div className="flex flex-col md:flex-row md:items-center gap-4 border-b border-slate-900 pb-6">
                <div className="rounded-2xl bg-gradient-to-br from-[#F9459B] to-[#f57c00] p-4 shadow-lg shadow-[#F9459B]/20 max-w-max shrink-0">
                  <IconComponent className="h-8 w-8 text-white" />
                </div>
                <div>
                  <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-white flex items-center gap-2">
                    {category.title}
                  </h2>
                  <p className="mt-1 text-sm text-slate-400 max-w-2xl leading-relaxed">
                    {category.description}
                  </p>
                </div>
              </div>

              {/* Grid content: PieChart + Detail Rankings */}
              <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                
                {/* Chart Column (Left) */}
                <div className="lg:col-span-5 flex flex-col items-center">
                  <h4 className="text-xs font-mono text-slate-400 uppercase tracking-widest border-b border-slate-900 pb-2 w-full text-center">
                    Verteilung der Stimmen
                  </h4>
                  <PieChart data={sortedData} />
                  <div className="text-center text-[11px] text-slate-500 font-mono mt-2 bg-slate-900/30 px-3 py-1.5 rounded-full border border-slate-900">
                    Insgesamt haben 23 Schüler abgestimmt
                  </div>
                </div>

                {/* Detailed Ranking List (Right) */}
                <div className="lg:col-span-7 flex flex-col">
                  <h4 className="text-xs font-mono text-slate-400 uppercase tracking-widest border-b border-slate-900 pb-2 w-full mb-4">
                    Klassen-Ranking
                  </h4>

                  <div className="flex flex-col gap-3 max-h-[45vh] overflow-y-auto pr-1">
                    {sortedData.map((item, index) => {
                      const style = getPlacementStyle(index);
                      const isTop3 = index < 3;
                      const progressWidth = `${(item.votes / maxVotes) * 100}%`;

                      return (
                        <div
                          key={index}
                          onClick={() => {
                            setIsOpen(false);
                            onOpenPersonSpotlight(item.name);
                          }}
                          className={`group/item relative flex flex-col justify-between p-3 rounded-xl border border-slate-900/60 bg-slate-950/40 hover:border-slate-700/60 transition-all duration-300 cursor-pointer ${
                            isTop3 ? style.glow : ""
                          }`}
                        >
                          <div className="flex items-center justify-between mb-2">
                            <div className="flex items-center gap-3">
                              {/* Medal/Rank Indicator */}
                              <div
                                className={`flex h-7 w-7 items-center justify-center rounded-lg text-sm font-semibold border ${style.bg} ${style.border} ${style.text}`}
                              >
                                {style.medal}
                              </div>

                              {/* Student name with potential crown & search click tip */}
                              <span className="text-sm font-semibold text-white group-hover/item:text-blue-400 transition-colors flex items-center gap-1.5">
                                {item.name}
                                {style.crown && <Crown className="h-3.5 w-3.5 text-yellow-400 animate-bounce" />}
                              </span>
                            </div>

                            {/* Votes Info */}
                            <div className="flex items-center gap-2 font-mono text-xs">
                              <span className="text-slate-400">{item.votes} {item.votes === 1 ? 'Stimme' : 'Stimmen'}</span>
                              <span className="text-slate-600">•</span>
                              <span className={`font-bold ${isTop3 ? style.text : "text-white"}`}>
                                {item.percentage}%
                              </span>
                            </div>
                          </div>

                          {/* Progress bar */}
                          <div className="w-full h-2.5 bg-slate-900 rounded-full overflow-hidden border border-slate-800">
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: progressWidth }}
                              transition={{ duration: 0.8, ease: "easeOut" }}
                              className={`h-full rounded-full ${style.bar}`}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                  
                  <div className="text-[11px] text-slate-500 font-mono italic mt-4 text-right">
                    * Klicke auf eine Person, um ihr vollständiges Profil anzusehen.
                  </div>
                </div>

              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
