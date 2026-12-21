import Icon from "@/components/ui/Icon";

interface Achievement {
  name: string;
  time: string;
  shortDesc: string;
  KeyAchievement: string[];
  url: string;
  place: string;
}

interface Props {
  achievement: Achievement;
}

/**
 * AchievementCard — legacy export.
 * The main rendering is handled inline in Achievements.tsx timeline.
 * Kept for backward compatibility.
 */
export default function AchievementCard({ achievement }: Props) {
  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2 text-sm text-[#5f5f63]">
        <Icon
          icon="lucide:calendar"
          className="w-4 h-4 flex-shrink-0"
          aria-hidden="true"
        />
        <span>{achievement.time}</span>
      </div>
      <h3 className="text-xl font-bold text-[#1d1d1f]">{achievement.name}</h3>
      {achievement.url ? (
        <a
          href={achievement.url}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-1 text-sm text-[#5f5f63] hover:text-[#174a3b] transition-colors cursor-pointer"
        >
          {achievement.place}
          <Icon
            icon="lucide:arrow-up-right"
            className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </a>
      ) : (
        <p className="text-sm text-[#5f5f63]">{achievement.place}</p>
      )}
      {achievement.shortDesc && (
        <p
          className="text-sm leading-relaxed text-[#5f5f63]"
          dangerouslySetInnerHTML={{ __html: achievement.shortDesc }}
        />
      )}
      {achievement.KeyAchievement.length > 0 && (
        <>
          <p className="text-xs font-semibold uppercase tracking-wider text-[#86868b]">
            Key Achievements
          </p>
          <ul className="space-y-1.5">
            {achievement.KeyAchievement.map((item, i) => (
              <li
                key={i}
                className="flex items-start gap-2.5 text-sm text-[#5f5f63]"
              >
                <span className="mt-1.5 flex-shrink-0 w-1.5 h-1.5 rounded-full bg-[#174a3b]/60" />
                {item}
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}
