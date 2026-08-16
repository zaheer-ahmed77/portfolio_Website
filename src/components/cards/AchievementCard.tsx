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
 * AchievementCard — now used as a legacy export.
 * The main rendering is handled inline in Achievements.tsx timeline.
 * Kept for backward compatibility.
 */
export default function AchievementCard({ achievement }: Props) {
  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2 text-sm text-[#64748B]">
        <Icon icon="uil:calender" className="w-4 h-4 flex-shrink-0" />
        <span>{achievement.time}</span>
      </div>
      <h3 className="text-xl font-bold text-[#0F172A] dark:text-[#F8FAFC]">
        {achievement.name}
      </h3>
      {achievement.url ? (
        <a
          href={achievement.url}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-1 text-sm text-[#64748B] hover:text-[#818CF8] transition-colors"
        >
          {achievement.place}
          <Icon
            icon="heroicons:arrow-up-right-16-solid"
            className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </a>
      ) : (
        <p className="text-sm text-[#64748B]">{achievement.place}</p>
      )}
      {achievement.shortDesc && (
        <p
          className="text-sm leading-relaxed text-[#475569] dark:text-[#64748B]"
          dangerouslySetInnerHTML={{ __html: achievement.shortDesc }}
        />
      )}
      {achievement.KeyAchievement.length > 0 && (
        <>
          <p className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
            Key Achievements
          </p>
          <ul className="space-y-1.5">
            {achievement.KeyAchievement.map((item, i) => (
              <li
                key={i}
                className="flex items-start gap-2 text-sm text-[#475569] dark:text-[#64748B]"
              >
                <span className="mt-1.5 flex-shrink-0 w-1.5 h-1.5 rounded-full bg-indigo-500/70" />
                {item}
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}
