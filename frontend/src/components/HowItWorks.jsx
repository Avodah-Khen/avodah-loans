import { useRef } from "react";
import { STEPS } from "../lib/content";
import { gsap, useGSAP, MOTION_OK } from "../lib/motion";
import { Icon } from "./ui";

export default function HowItWorks() {
  const root = useRef(null);
  const track = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      // Mobile / tablet: vertical timeline that fills as you scroll.
      mm.add(`${MOTION_OK} and (max-width: 1023px)`, () => {
        gsap.fromTo(".how-vline", { scaleY: 0 }, {
          scaleY: 1,
          ease: "none",
          scrollTrigger: { trigger: track.current, start: "top 70%", end: "bottom 60%", scrub: true },
        });
        gsap.utils.toArray(".how-card").forEach((card) => {
          gsap.from(card, { x: 40, autoAlpha: 0, duration: 0.8, ease: "power3.out", scrollTrigger: { trigger: card, start: "top 85%" } });
        });
      });

      return () => mm.revert();
    },
    { scope: root }
  );

  return (
    <section id="how" ref={root} className="bg-brand-950 text-white">
      <div className="py-6 sm:py-8">
        <div className="container-x flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-xl">
            <p className="eyebrow border-white/15 bg-white/5 text-flame-400">How it works</p>
            <h2 className="mt-2 text-3xl leading-[1.08] font-bold sm:text-4xl">From application to disbursal in five steps.</h2>
          </div>
          <p className="max-w-sm text-brand-200">No branch visits, no paperwork marathons. One digital journey, start to finish.</p>
        </div>

        <div className="relative mt-5">
          <span className="how-vline absolute top-0 bottom-0 left-[calc(1rem+19px)] w-0.5 origin-top bg-flame-400/60 sm:left-[calc(1.5rem+19px)] lg:hidden" aria-hidden="true" />
          <ol
            ref={track}
            className="grid gap-6 px-4 sm:px-6 lg:grid-cols-3 lg:px-[max(2rem,calc((100vw-80rem)/2+2rem))] xl:grid-cols-5 xl:gap-4"
          >
            {STEPS.map((s, i) => (
              <li key={s.title} className="how-card relative flex gap-4 lg:block lg:rounded-2xl lg:border lg:border-white/10 lg:bg-white/[0.04] lg:p-4">
                <span className="how-icon relative z-10 grid size-10 shrink-0 place-items-center rounded-xl bg-flame-400 text-ink">
                  <Icon name={s.icon} size={20} />
                </span>
                <div className="pb-2">
                  <p className="font-display text-xs font-semibold tracking-widest text-flame-400 lg:mt-3">STEP {String(i + 1).padStart(2, "0")}</p>
                  <h3 className="mt-1 text-lg leading-snug font-bold">{s.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-brand-200">{s.desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
