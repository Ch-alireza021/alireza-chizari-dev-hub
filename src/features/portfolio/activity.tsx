import { Github } from "lucide-react";
import { profile, type Locale } from "./content";

async function getCommitDays() {
  try {
    const response = await fetch(
      "https://api.github.com/repos/Ch-alireza021/alireza-chizari-dev-hub/commits?per_page=100",
      {
        next: { revalidate: 3600 },
        signal: AbortSignal.timeout(2500),
      },
    );
    if (!response.ok) return null;
    const commits: { commit: { committer: { date: string } } }[] =
      await response.json();
    const days = new Map<string, number>();
    for (const { commit } of commits) {
      const day = commit.committer.date.slice(0, 10);
      days.set(day, (days.get(day) ?? 0) + 1);
    }
    return days;
  } catch {
    return null;
  }
}

export async function Activity({ locale }: { locale: Locale }) {
  const fa = locale === "fa";
  const commits = await getCommitDays();
  const end = new Date();
  const days = Array.from({ length: 119 }, (_, index) => {
    const date = new Date(end);
    date.setUTCDate(end.getUTCDate() - 118 + index);
    const day = date.toISOString().slice(0, 10);
    return { day, count: commits?.get(day) ?? 0 };
  });
  return (
    <a className="panel activity" href={profile.github}>
      <h2>
        <Github size={22} /> {fa ? "فعالیت گیت‌هاب" : "GitHub Activity"}
      </h2>
      <div className="activity-grid" dir="ltr" aria-hidden="true">
        {days.map(({ day, count }) => (
          <span
            key={day}
            title={day + " · " + count}
            data-level={Math.min(count, 3)}
          />
        ))}
      </div>
      <p>
        {commits
          ? fa
            ? "کامیت‌های اخیر مخزن این پورتفولیو"
            : "Recent commits to this portfolio repository"
          : fa
            ? "مشاهدهٔ فعالیت در گیت‌هاب"
            : "View activity on GitHub"}
      </p>
    </a>
  );
}
