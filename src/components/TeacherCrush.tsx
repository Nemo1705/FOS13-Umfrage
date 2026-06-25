import { motion } from "motion/react";
import { Heart, HelpCircle, Trophy } from "lucide-react";
import { TEACHER_SECRET_CRUSH } from "../data";

interface TeacherCrushProps {
  teacherCrush?: any[];
}

export default function TeacherCrush({ teacherCrush }: TeacherCrushProps) {
  const activeCrush = teacherCrush || TEACHER_SECRET_CRUSH;
  const sortedCrush = [...activeCrush].sort((a, b) => b.votes - a.votes);
  const maxVotes = Math.max(...sortedCrush.map((c) => c.votes), 1);
  const totalVotes = sortedCrush.reduce((sum, c) => sum + c.votes, 0);

  return (
    <div className="relative overflow-hidden rounded-3xl border border-rose-500/20 bg-slate-950/60 p-6 md:p-8 backdrop-blur-2xl">
      {/* Glow Effects */}
      <div className="absolute -top-32 -right-32 h-64 w-64 rounded-full bg-rose-600/10 blur-[80px] pointer-events-none animate-pulse" style={{ animationDuration: '6s' }} />
      <div className="absolute -bottom-32 -left-32 h-64 w-64 rounded-full bg-pink-600/10 blur-[80px] pointer-events-none animate-pulse" style={{ animationDuration: '8s' }} />

      {/* Title block */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-900 pb-6 mb-6">
        <div className="flex items-center gap-3">
          <div className="rounded-2xl bg-gradient-to-br from-rose-500 to-pink-500 p-3 shadow-lg shadow-rose-500/20">
            <Heart className="h-6 w-6 text-white animate-pulse" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-white tracking-tight flex items-center gap-2">
              Secret Crush auf Lehrer 🤫
            </h3>
            <p className="text-xs text-slate-400 mt-1">
              Wer hat die Herzen der FOS13 am meisten erobert?
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 self-start sm:self-center bg-rose-500/10 border border-rose-500/20 px-3.5 py-1 rounded-full text-xs font-mono font-semibold text-rose-400">
          Gesamt: {totalVotes} Stimmen
        </div>
      </div>

      {/* Teachers list */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {sortedCrush.map((teacher, index) => {
          const isTop = index < 2; // Herr Derichs & Frau Wiese are joint top (2 votes)
          const barWidth = `${(teacher.votes / maxVotes) * 100}%`;

          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className={`relative p-4 rounded-2xl border ${
                isTop
                  ? "border-rose-500/30 bg-rose-950/10 shadow-[0_0_15px_rgba(244,63,94,0.08)]"
                  : "border-slate-900 bg-slate-900/10"
              } transition-all duration-300 hover:border-pink-500/40`}
            >
              {isTop && (
                <span className="absolute -top-2.5 -left-2.5 flex h-6 w-6 items-center justify-center rounded-full bg-rose-500 text-xs shadow-md">
                  👑
                </span>
              )}

              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-semibold text-white flex items-center gap-1.5">
                  {teacher.name}
                  {isTop && <span className="text-[10px] bg-rose-500/20 text-rose-400 px-2 py-0.5 rounded-full border border-rose-500/30 font-semibold font-mono">Top Favorite</span>}
                </span>
                <span className="text-xs font-mono font-bold text-rose-400">
                  {teacher.votes} {teacher.votes === 1 ? 'Stimme' : 'Stimmen'}
                </span>
              </div>

              {/* Progress bar */}
              <div className="w-full h-1.5 bg-slate-900 rounded-full overflow-hidden border border-slate-900">
                <div
                  className={`h-full rounded-full ${
                    isTop ? "bg-gradient-to-r from-rose-600 to-pink-400 shadow-[0_0_8px_rgba(244,63,94,0.4)]" : "bg-slate-700"
                  }`}
                  style={{ width: barWidth }}
                />
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
