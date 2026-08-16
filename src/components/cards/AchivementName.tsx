"use client";

interface Achievement {
  id: number;
  name: string;
  place: string;
}

interface Props {
  achievement: Achievement;
  isActive: boolean;
  setCurrentId: (id: number) => void;
}

/**
 * AchivementName — legacy component, kept for backward compatibility.
 * The primary display is now in the Achievements.tsx timeline.
 */
export default function AchivementName({
  achievement,
  isActive,
  setCurrentId,
}: Props) {
  return (
    <button
      onClick={() => setCurrentId(achievement.id)}
      className={`w-full text-left p-4 rounded-xl border transition-all duration-200 cursor-pointer ${
        isActive
          ? "bg-indigo-500/10 border-indigo-500/30 text-[#F8FAFC]"
          : "bg-transparent border-white/6 text-[#94A3B8] hover:bg-white/3 hover:border-white/12"
      }`}
      aria-pressed={isActive}
    >
      <p className="text-sm font-semibold leading-snug">{achievement.name}</p>
      <p className="mt-0.5 text-xs text-[#64748B]">{achievement.place}</p>
    </button>
  );
}
