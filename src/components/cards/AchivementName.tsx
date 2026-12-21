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
      className={`w-full text-left p-4 rounded-2xl border transition-all duration-200 cursor-pointer ${
        isActive
          ? "bg-[#174a3b]/8 border-[#174a3b]/30 text-[#1d1d1f]"
          : "bg-white border-black/[0.07] text-[#5f5f63] hover:bg-[#f6f4ec] hover:border-black/[0.12]"
      }`}
      aria-pressed={isActive}
    >
      <p className="text-sm font-semibold leading-snug">{achievement.name}</p>
      <p className="mt-0.5 text-xs text-[#86868b]">{achievement.place}</p>
    </button>
  );
}
