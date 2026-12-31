import { Github, Linkedin, Mail } from "lucide-react";
import { copy, profile, type Locale } from "./content";
import { ResumeNav } from "./resume-nav";

const keywords = /(React\.js|Next\.js|Rastano|رستانو|وزارت آموزش و پرورش|Ministry of Education|front-end engineering|معماری فرانت‌اند|TypeScript|Node\.js|Express\.js|PostgreSQL|MySQL)/g;

function Highlight({ text }: { text: string }) {
  return text.split(keywords).map((part, i) =>
    i % 2 ? <strong key={i}>{part}</strong> : part,
  );
}

export function Resume({ locale }: { locale: Locale }) {
  const fa = locale === "fa";
  const t = copy[locale];
  const number = new Intl.NumberFormat(locale, { minimumIntegerDigits: 2 });
  const entries = [
    { id: "experience", title: fa ? "سابقه کاری" : "Where I work" },
    { id: "skills", title: fa ? "تخصص‌های فنی" : "My technical focus" },
    { id: "approach", title: fa ? "شیوه کار من" : "How I work" },
    { id: "purpose", title: fa ? "چرا این سایت را ساختم" : "Why I built this site" },
  ].map((item, i) => ({ ...item, number: number.format(i + 1) }));
  const paragraphs = [t.experience, t.engineering, t.teamwork, t.interests];

  return (
    <div className="resume">
      <aside>
        <div className="resume-sidebar">
          <p>{profile.name[locale]}</p>
          <span>{profile.role[locale]}</span>
          <div className="resume-links">
            {profile.linkedin && <a aria-label="LinkedIn" href={profile.linkedin}><Linkedin /></a>}
            <a aria-label="GitHub" href={profile.github}><Github /></a>
            {profile.email && <a aria-label={fa ? "ایمیل" : "Email"} href={`mailto:${profile.email}`}><Mail /></a>}
          </div>
          {profile.resume && <a className="button" href={profile.resume}>{fa ? "دانلود رزومه" : "Download résumé"}</a>}
          <ResumeNav entries={entries} label={fa ? "در این صفحه" : "On this page"} />
        </div>
      </aside>
      <article>
        <h1>{t.aboutTitle}<span aria-hidden="true">.</span></h1>
        <p><Highlight text={t.aboutDescription} /></p>
        {entries.map(({ id, title, number }, i) => (
          <section id={id} key={id}>
            <h2><span>{number}</span>{title}</h2>
            <p><Highlight text={paragraphs[i]} /></p>
            {id === "approach" && (
              <p>
                {fa ? "در توسعه نرم‌افزار به اصول " : "I value "}
                <strong>{t.principles}</strong>
                {fa
                  ? " اهمیت می‌دهم و همواره تلاش می‌کنم راهکارهایی امن، مقیاس‌پذیر، قابل نگهداری و توسعه‌پذیر ارائه دهم."
                  : ", with a strong emphasis on security, data access control, maintainability, and scalability."}
              </p>
            )}
          </section>
        ))}
        <blockquote>{t.goal}</blockquote>
      </article>
    </div>
  );
}
