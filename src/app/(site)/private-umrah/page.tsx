import type { Metadata } from "next";

import { faqs, privatePage } from "@/app/_site/content";
import { StepForm } from "@/app/_site/step-form";
import { FaqList, Tick } from "@/app/_site/home-sections";
import { Mark } from "@/app/_site/marks";
import { Chapter, Heading, PageLead, Square, gutter } from "@/app/_site/shell";

export const metadata: Metadata = {
  title: "Private & family Umrah",
  description: "Plan a private or family Umrah on your own dates with Rawdah Tours, and we come back with real options.",
};

/** Private Umrah: a short opening, the planner, then what happens next and questions. */
export default function PrivatePage() {
  const qs = faqs.filter((f) => ["Are your trips suitable for families with children?", "Do I need a visa to travel with you?"].includes(f.q));
  return (
    <>
      <Chapter tone="top">
      <PageLead
        label={
          <>
            {privatePage.label}
          </>
        }
        title={privatePage.headline}
        photos={[privatePage.photo, { src: "/images/friends/friends-04.jpg", alt: "Two young travellers in ihram at night.", position: "object-[50%_35%]" }, { src: "/images/team/team-03.jpg", alt: "Brother Ayuub, our group leader, among date palms.", position: "object-[30%_50%]" }]}
      >
        <p className="mt-5 max-w-[36rem] text-[1.04rem] leading-[1.75] text-ink/70">{privatePage.text}</p>
      </PageLead>

      </Chapter>

      <Chapter tone="day">
      <section className={`pt-[clamp(2.5rem,5vw,4rem)] ${gutter}`}>
        <ul className="glass-phone grid grid-cols-1 rounded-[1.5rem] px-5 py-1 sm:grid-cols-2 sm:gap-4 sm:p-0 lg:grid-cols-4">
          {privatePage.points.map((r, i) => (
            <li key={r.title} className={`glass-wide flex gap-3 py-4 sm:block sm:rounded-[1.5rem] sm:p-5 ${i ? "border-t border-ink/8" : ""}`}>
              <Tick className="mt-[0.2em] sm:hidden" />
              <span className="block">
                <span className="flex items-start gap-2.5 text-[0.98rem] font-medium">
                  <span className="hidden sm:flex"><Square className="mt-[0.5em] bg-gold" /></span>
                  <span>
                    {r.title}
                    <Mark s={r.status} />
                  </span>
                </span>
                <span className="mt-1 block text-[0.88rem] text-ink/70 sm:pl-[1.1rem]">{r.text}</span>
              </span>
            </li>
          ))}
        </ul>
      </section>

      {/* The steps sit under the intro, beside the form, so the left column isn't empty and "After you send it" doesn't
          repeat lower down (30 Nov 2026 review). Questions follow, across the page. */}
      <section id="planner" className={`scroll-mt-28 bg-canvas py-[clamp(3.75rem,8vw,7rem)] ${gutter}`}>
        <div className="grid grid-cols-1 gap-x-14 gap-y-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Heading className="text-[clamp(2.3rem,4vw,3.8rem)]">Plan your Umrah</Heading>
            <p className="mt-5 max-w-[24rem] text-[1rem] leading-[1.65] text-ink/72">
              Tell us a little about who’s travelling and what matters to you. The Rawdah Tours team comes back with real options and prices.
            </p>
            <p className="mt-9 font-editorial text-[1.2rem] text-bronze italic">After you send it</p>
            <ol className="mt-3">
              {[
                ["We read your plan", "And message you back on WhatsApp or email."],
                ["We send real options", "Hotels, flights and a price for your dates."],
                ["A deposit holds it", "Then the rest in instalments before you fly."],
              ].map(([t, d], i) => (
                <li key={t} className="grid grid-cols-[2.75rem_1fr] items-center gap-4 border-t border-ink/8 py-4 first:border-0">
                  <span className="display grid size-11 place-items-center rounded-full bg-(--raise) text-[1.4rem] text-bronze shadow-[var(--shadow-lift)]">{i + 1}</span>
                  <span>
                    <span className="block text-[1rem] font-medium">
                      {t}
                      <Mark s={i === 0 ? "draft" : "proposed"} />
                    </span>
                    <span className="block text-[0.9rem] text-ink/70">{d}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
          <div className="glass rounded-[1.75rem] p-5 sm:p-8 lg:col-span-7 lg:col-start-6">
            <StepForm path="private" />
          </div>
        </div>
      </section>

      <section className={`pb-[clamp(3.75rem,10vw,9rem)] ${gutter}`}>
        <div className="max-w-[48rem]">
          <Heading className="text-[clamp(2rem,3.2vw,2.8rem)]">Questions</Heading>
          <div className="glass mt-6 rounded-[1.5rem] px-5 py-1">
            <FaqList items={qs} />
          </div>
        </div>
      </section>
      </Chapter>
    </>
  );
}
