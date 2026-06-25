import { motion } from "motion/react";
import { Heart, Trophy, Sparkles } from "lucide-react";
import { DuoEntry } from "../data";

interface DuoCardProps {
  key?: any;
  duo: DuoEntry;
  rank: number;
  type: "boy" | "girl";
  onOpenPersonSpotlight: (name: string) => void;
}

const PORTRAIT_GRADIENTS = [
  "from-blue-600 via-indigo-700 to-purple-800",
  "from-violet-600 via-pink-600 to-rose-700",
  "from-cyan-500 via-teal-600 to-emerald-700",
  "from-fuchsia-600 via-purple-700 to-pink-800",
  "from-amber-500 via-orange-600 to-red-700",
];

export default function DuoCard({ duo, rank, type, onOpenPersonSpotlight }: DuoCardProps) {
  // Generate stable distinct gradients based on name length
  const getGradient = (name: string) => {
    const code = name.charCodeAt(0) + name.length;
    return PORTRAIT_GRADIENTS[code % PORTRAIT_GRADIENTS.length];
  };

  const getInitials = (name: string) => {
    if (!name) return "";
    const parts = name.trim().split(/\s+/);
    if (parts.length >= 2) {
      return (parts[0][0] + parts[1][0]).toUpperCase();
    }
    return name.slice(0, 2).toUpperCase();
  };

  const isFirst = rank === 1;

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: rank * 0.1 }}
      className={`relative overflow-hidden rounded-2xl border ${
        isFirst
          ? "border-[#F9459B]/40 bg-slate-900/80 shadow-[0_0_25px_rgba(249,69,155,0.15)]"
          : "border-pink-500/10 bg-slate-900/40"
      } p-6 backdrop-blur-xl transition-all duration-300 hover:border-[#F9459B]/40`}
    >
      {/* Decorative badge for 1st place */}
      {isFirst && (
        <div className="absolute top-3 right-3 flex items-center gap-1 bg-pink-500/10 text-[#F9459B] px-3 py-1 rounded-full text-xs font-mono font-bold border border-pink-500/20 shadow-[0_2px_8px_rgba(249,69,155,0.15)]">
          <Trophy className="h-3 w-3 text-yellow-500" /> Platz 1
        </div>
      )}

      {/* Main Duo Display */}
      <div className="flex flex-col items-center justify-center py-4">
        
        {/* Dual Portraits with glowing connector */}
        <div className="relative flex items-center justify-between w-full max-w-xs px-6 mb-4">
          
          {/* Portrait 1 */}
          <div
            onClick={() => onOpenPersonSpotlight(duo.partner1)}
            className="group relative cursor-pointer z-10"
          >
            <div
              className={`flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-tr ${getGradient(
                duo.partner1
              )} shadow-md border-2 border-slate-950 group-hover:scale-105 transition-all duration-300 group-hover:shadow-[0_0_15px_rgba(249,69,155,0.5)]`}
            >
              <span className="text-lg font-bold text-white tracking-wider">
                {getInitials(duo.partner1)}
              </span>
            </div>
            
            {/* Name Label */}
            <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 whitespace-nowrap">
              <span className="text-xs font-bold text-slate-200 group-hover:text-[#F9459B] transition-colors">
                {duo.partner1}
              </span>
            </div>
          </div>

          {/* SVG Connector with pulse */}
          <div className="absolute inset-x-0 top-1/2 transform -translate-y-1/2 flex items-center justify-center pointer-events-none px-12">
            <svg viewBox="0 0 100 20" className="w-full h-8 overflow-visible">
              {/* Glowing background line */}
              <path
                d="M 0,10 H 100"
                fill="transparent"
                stroke={isFirst ? "#F9459B" : "#f57c00"}
                strokeWidth="3"
                className="opacity-20"
              />
              {/* Sharp neon line */}
              <path
                d="M 0,10 H 100"
                fill="transparent"
                stroke={isFirst ? "#F9459B" : "#f57c00"}
                strokeWidth="1.5"
                strokeDasharray="4 4"
                className="opacity-80"
              />
              {/* Pulse circle */}
              <circle r="3" fill="#F9459B" className="filter drop-shadow-[0_0_5px_#F9459B]">
                <animateMotion
                  dur="2.5s"
                  repeatCount="indefinite"
                  path="M 0,10 H 100"
                />
              </circle>
            </svg>
          </div>

          {/* Portrait 2 */}
          <div
            onClick={() => onOpenPersonSpotlight(duo.partner2)}
            className="group relative cursor-pointer z-10"
          >
            <div
              className={`flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-tr ${getGradient(
                duo.partner2
              )} shadow-md border-2 border-slate-950 group-hover:scale-105 transition-all duration-300 group-hover:shadow-[0_0_15px_rgba(249,69,155,0.5)]`}
            >
              <span className="text-lg font-bold text-white tracking-wider">
                {getInitials(duo.partner2)}
              </span>
            </div>

            {/* Name Label */}
            <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 whitespace-nowrap">
              <span className="text-xs font-bold text-slate-200 group-hover:text-[#F9459B] transition-colors">
                {duo.partner2}
              </span>
            </div>
          </div>

        </div>

        {/* Stats Panel */}
        <div className="mt-8 flex flex-col items-center">
          <div className="flex items-center gap-1.5 bg-slate-950 border border-slate-800 px-4 py-1.5 rounded-full mt-2 shadow-sm">
            <Heart className={`h-3.5 w-3.5 ${isFirst ? "text-pink-500 animate-pulse" : "text-orange-400"}`} />
            <span className="text-xs font-mono font-bold text-slate-300">
              <strong className="text-[#F9459B] font-extrabold">{duo.votes}</strong> {duo.votes === 1 ? 'Stimme' : 'Stimmen'} ({duo.percentage}%)
            </span>
          </div>
        </div>

      </div>
    </motion.div>
  );
}
