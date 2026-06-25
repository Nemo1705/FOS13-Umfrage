import { useState } from "react";
import { motion } from "motion/react";

interface PieSegment {
  name: string;
  votes: number;
  percentage: number;
  color: string;
}

interface PieChartProps {
  data: { name: string; votes: number; percentage: number }[];
}

const NEON_COLORS = [
  "#3b82f6", // Blue
  "#8b5cf6", // Violet
  "#ec4899", // Pink
  "#14b8a6", // Teal
  "#f59e0b", // Amber
  "#10b981", // Emerald
  "#ef4444", // Red
  "#a855f7", // Purple
  "#06b6d4", // Cyan
  "#eab308", // Yellow
];

export default function PieChart({ data }: PieChartProps) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  // Take top 6 and group others if necessary to keep chart readable
  const sortedData = [...data].sort((a, b) => b.votes - a.votes);
  const chartLimit = 6;
  
  let processedSegments: PieSegment[] = [];
  if (sortedData.length <= chartLimit) {
    processedSegments = sortedData.map((item, index) => ({
      ...item,
      color: NEON_COLORS[index % NEON_COLORS.length],
    }));
  } else {
    const topItems = sortedData.slice(0, chartLimit - 1);
    const otherItems = sortedData.slice(chartLimit - 1);
    const otherVotes = otherItems.reduce((acc, curr) => acc + curr.votes, 0);
    const otherPercentage = parseFloat(
      otherItems.reduce((acc, curr) => acc + curr.percentage, 0).toFixed(1)
    );

    processedSegments = topItems.map((item, index) => ({
      ...item,
      color: NEON_COLORS[index % NEON_COLORS.length],
    }));
    
    if (otherVotes > 0) {
      processedSegments.push({
        name: "Andere",
        votes: otherVotes,
        percentage: otherPercentage,
        color: "#6b7280", // Gray for others
      });
    }
  }

  const totalVotes = processedSegments.reduce((acc, curr) => acc + curr.votes, 0);

  // Compute SVG arc points
  let cumulativePercent = 0;

  const segmentsWithAngles = processedSegments.map((segment) => {
    const startPercent = cumulativePercent;
    cumulativePercent += segment.percentage / 100;
    const endPercent = cumulativePercent;

    return {
      ...segment,
      startPercent,
      endPercent,
    };
  });

  return (
    <div className="flex flex-col md:flex-row items-center justify-center gap-8 py-6">
      {/* SVG Donut */}
      <div className="relative w-52 h-52 flex items-center justify-center">
        <svg
          viewBox="0 0 100 100"
          className="w-full h-full transform -rotate-90 filter drop-shadow-[0_0_8px_rgba(139,92,246,0.2)]"
        >
          {segmentsWithAngles.map((segment, index) => {
            const { startPercent, endPercent, color } = segment;
            
            // For drawing SVG dash array
            const radius = 35;
            const circumference = 2 * Math.PI * radius;
            const strokeDashoffset = circumference * (1 - (endPercent - startPercent));
            const rotationAngle = startPercent * 360;
            
            const isHovered = hoveredIndex === index;

            return (
              <motion.circle
                key={index}
                cx="50"
                cy="50"
                r={radius}
                fill="transparent"
                stroke={color}
                strokeWidth={isHovered ? 12 : 9}
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                transform={`rotate(${rotationAngle} 50 50)`}
                className="cursor-pointer transition-all duration-300 origin-center"
                style={{
                  strokeLinecap: "round",
                  opacity: hoveredIndex === null || isHovered ? 1 : 0.4,
                }}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                animate={{
                  strokeWidth: isHovered ? 12 : 9,
                }}
              />
            );
          })}
        </svg>

        {/* Central Text Panel */}
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
          <span className="text-xs text-slate-400 font-mono tracking-wider">
            {hoveredIndex !== null
              ? segmentsWithAngles[hoveredIndex].name
              : "STIMMEN GESAMT"}
          </span>
          <span className="text-2xl font-bold font-sans tracking-tight text-white mt-1 drop-shadow-sm">
            {hoveredIndex !== null
              ? `${segmentsWithAngles[hoveredIndex].votes} (${segmentsWithAngles[hoveredIndex].percentage}%)`
              : `${totalVotes} Stimmen`}
          </span>
        </div>
      </div>

      {/* Legend Grid */}
      <div className="flex flex-col gap-2 max-w-xs w-full">
        {segmentsWithAngles.map((segment, index) => {
          const isHovered = hoveredIndex === index;
          return (
            <div
              key={index}
              className={`flex items-center justify-between p-2 rounded-lg border border-transparent transition-all duration-300 ${
                isHovered
                  ? "bg-slate-900/50 border-slate-700/50 translate-x-1"
                  : "hover:bg-slate-900/30"
              }`}
              style={{ contentVisibility: "auto" }}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              <div className="flex items-center gap-3">
                <span
                  className="w-3 h-3 rounded-full shrink-0 transition-transform duration-300"
                  style={{
                    backgroundColor: segment.color,
                    boxShadow: `0 0 8px ${segment.color}`,
                    transform: isHovered ? "scale(1.2)" : "scale(1)",
                  }}
                />
                <span className="text-sm font-medium text-slate-200">
                  {segment.name}
                </span>
              </div>
              <div className="flex items-center gap-2 font-mono text-xs text-slate-400">
                <span>{segment.votes}</span>
                <span className="text-slate-600">|</span>
                <span className="text-slate-300 font-semibold">
                  {segment.percentage}%
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
