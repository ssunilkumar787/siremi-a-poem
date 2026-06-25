import { motion } from "framer-motion";
import { Heart, Sparkles } from "lucide-react";
// import heroCouple from "@/assets/hero-couple.jpg";
// import rings from "@/assets/rings.jpg";
// import roses from "@/assets/roses.jpg";
// import constellation from "@/assets/constellation.jpg";
// import letterImg from "@/assets/letter.jpg";
// import dreamHome from "@/assets/dream-home.jpg";
import heroCouple from "@/assets/hero-couple.jpg";
import weddingDay from "@/assets/wedding-day.JPG";

import firstSelfi from "@/assets/firstselfi.jpeg";
import sunset from "@/assets/sunset.jpeg";
import hand from "@/assets/hand.jpeg";
import good from "@/assets/goodimg.jpeg";




import tea from "@/assets/tea.jpeg";
import rings from "@/assets/rings.jpg";
import roses from "@/assets/roses.jpg";
import constellation from "@/assets/constellation.jpg";
import letterImg from "@/assets/letter.jpg";
import dreamHome from "@/assets/dream-home.jpg";
import { useTypewriter, useDaysSince } from "./hooks";
import { useEffect, useMemo, useState } from "react";


const WEDDING = new Date("2025-11-26T00:00:00");

/* ------------------------------- HERO ------------------------------- */
export function Hero() {
  const typed = useTypewriter(
    "Seven months ago we got married, but every day since then feels like the first time I fell in love with you.",
    35,
    1200,
  );
  return (
    <section className="relative flex min-h-[100svh] items-center justify-center overflow-hidden px-6 py-24">
      <div className="absolute inset-0 -z-0">
        <img
          src={heroCouple}
          alt="A couple holding hands beneath a starry sky"
          className="h-full w-full object-cover opacity-55"
          width={1920}
          height={1280}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, oklch(0.12 0.06 300 / 0.4) 0%, oklch(0.18 0.07 305 / 0.55) 60%, var(--background) 100%)",
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-4xl text-center">
        <motion.p
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="font-script text-2xl text-gradient-gold animate-shimmer md:text-3xl"
        >
          A digital love letter
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.2 }}
          className="mt-4 text-balance text-5xl leading-[1.05] font-light tracking-tight md:text-7xl lg:text-8xl"
        >
          To My Wife, <span className="text-gradient-rose italic font-semibold">Siremi</span>
          <Heart
            className="ml-3 inline-block h-8 w-8 fill-primary text-primary md:h-12 md:w-12"
            aria-hidden
          />
        </motion.h1>

        <motion.h2
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5, delay: 0.6 }}
          className="mt-6 font-script text-3xl text-warm-white/90 md:text-4xl"
        >
          Seven Months, A Thousand Lifetimes
        </motion.h2>

        <p className="mx-auto mt-8 min-h-[5rem] max-w-2xl text-pretty text-base text-warm-white/85 md:text-lg">
          <span
            className="border-r-2 border-gold pr-1"
            style={{ animation: "blink-caret 1s steps(1) infinite" }}
          >
            {typed}
          </span>
        </p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 2.4 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <a
            href="#timeline"
            className="group inline-flex items-center gap-2 rounded-full px-7 py-3 text-sm font-medium text-primary-foreground glow-rose"
            style={{ background: "var(--gradient-rose)" }}
          >
            <Sparkles className="h-4 w-4" aria-hidden />
            Begin our journey
            <span className="transition-transform group-hover:translate-x-1">→</span>
          </a>
          <SoftMusicButton />
        </motion.div>

        <CounterStrip />
      </div>

      {/* scroll hint */}
      <motion.div
        aria-hidden
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 10, 0] }}
        transition={{ delay: 3, duration: 2, repeat: Infinity }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 text-warm-white/70"
      >
        <div className="flex h-10 w-6 items-start justify-center rounded-full border border-warm-white/40 p-1">
          <span className="h-2 w-1 rounded-full bg-warm-white/80" />
        </div>
      </motion.div>
    </section>
  );
}

function SoftMusicButton() {
  const [playing, setPlaying] = useState(false);
  const [audio, setAudio] = useState<HTMLAudioElement | null>(null);

  useEffect(() => {
    const a = new Audio(
      "https://cdn.pixabay.com/download/audio/2022/03/15/audio_88e0cf2c40.mp3?filename=relaxing-mountains-rivers-streams-running-water-18178.mp3",
    );
    a.loop = true;
    a.volume = 0.35;
    setAudio(a);
    return () => {
      a.pause();
    };
  }, []);

  return (
    <button
      onClick={() => {
        if (!audio) return;
        if (playing) audio.pause();
        else audio.play().catch(() => void 0);
        setPlaying(!playing);
      }}
      className="inline-flex items-center gap-2 rounded-full glass-card px-6 py-3 text-sm text-warm-white transition hover:scale-105"
    >
      <span
        className="inline-block h-2 w-2 rounded-full bg-gold"
        style={{ boxShadow: "0 0 12px var(--gold)" }}
      />
      {playing ? "Pause our song" : "Play our song"}
    </button>
  );
}

/* ------------------------------ COUNTER ----------------------------- */
function CounterStrip() {
  const { days, hours, minutes, seconds } = useDaysSince(WEDDING);
  const cells = [
    { v: days, l: "days" },
    { v: hours, l: "hours" },
    { v: minutes, l: "minutes" },
    { v: seconds, l: "seconds" },
  ];
  return (
    <div className="mx-auto mt-12 max-w-2xl">
      <p className="font-script text-xl text-gold/90">Days since we married</p>
      <div className="mt-4 grid grid-cols-4 gap-3">
        {cells.map((c) => (
          <div key={c.l} className="glass-card rounded-2xl px-3 py-4">
            <div className="font-display text-3xl text-warm-white md:text-4xl">
              {String(c.v).padStart(2, "0")}
            </div>
            <div className="mt-1 text-[10px] uppercase tracking-[0.25em] text-warm-white/70 md:text-xs">
              {c.l}
            </div>
          </div>
        ))}
      </div>
      <p className="mt-4 font-script text-base text-warm-white/80">
        Every second with you has been my favorite second.
      </p>
    </div>
  );
}

/* ----------------------------- TIMELINE ----------------------------- */
const milestones = [
  {
    date: "26 Nov 2025",
    title: "Wedding Day",
    text: "The day two lives wrote the same first sentence. Every promise we made still echoes in my chest.",
    img: rings,
  },
  {
    date: "Dec 2025",
    title: "Month 1 — First Mornings",
    text: "Learning how you take your tea, how your laugh sounds before the world wakes up.",
    img: tea
  },
  {
    date: "Jan 2026",
    title: "Month 2 — Quiet Snowfall",
    text: "A small home, a big silence, your hand in mine. I learned what warmth really means.",
  },
  {
    date: "Feb 2026",
    title: "Month 3 — A Hundred Tiny Things",
    text: "Notes on the fridge. Songs in the kitchen. Love living in the smallest gestures.",
    img: roses,
  },
  {
    date: "Mar 2026",
    title: "Month 4 — Storms & Shelter",
    text: "We discovered that our love is not the absence of rain, but the roof we built together.",
  },
  {
    date: "Apr 2026",
    title: "Month 5 — Wandering Together",
    text: "Roads, sunsets, your head on my shoulder. Every direction felt like home.",
  },
  {
    date: "May 2026",
    title: "Month 6 — Half a Year of Forever",
    text: "Six months in, and somehow my heart still stumbles when you walk into a room.",
  },
  {
    date: "26 Jun 2026",
    title: "Month 7 — Today",
    text: "Seven months. A thousand lifetimes. And I am only beginning to fall.",
    img: heroCouple,
  },
];

export function Timeline() {
  return (
    <Section id="timeline" eyebrow="Our Journey" title="A Timeline of Us">
      <div className="relative mx-auto max-w-4xl">
        <div
          className="absolute left-4 top-0 h-full w-px md:left-1/2"
          style={{
            background:
              "linear-gradient(180deg, transparent, var(--rose-gold), var(--lavender), transparent)",
          }}
          aria-hidden
        />
        <ul className="space-y-12">
          {milestones.map((m, i) => (
            <motion.li
              key={m.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, delay: 0.05 * i }}
              className={`relative grid grid-cols-1 gap-6 md:grid-cols-2 ${
                i % 2 ? "md:[&>*:first-child]:order-2" : ""
              }`}
            >
              <div className={`pl-12 md:pl-0 ${i % 2 ? "md:pl-12" : "md:pr-12 md:text-right"}`}>
                <div className="glass-card rounded-3xl p-6">
                  <p className="font-script text-xl text-gradient-gold">{m.date}</p>
                  <h3 className="mt-1 text-2xl font-medium">{m.title}</h3>
                  <p className="mt-3 text-warm-white/80">{m.text}</p>
                </div>
              </div>
              <div className={`pl-12 md:pl-0 ${i % 2 ? "md:pr-12 md:text-right" : "md:pl-12"}`}>
                {m.img ? (
                  <div className="overflow-hidden rounded-3xl glass-card">
                    <img
                      src={m.img}
                      alt={m.title}
                      loading="lazy"
                      className="aspect-[4/3] w-full object-cover transition-transform duration-700 hover:scale-105"
                    />
                  </div>
                ) : (
                  <div className="aspect-[4/3] rounded-3xl glass-card flex items-center justify-center">
                    <Heart className="h-12 w-12 fill-primary/40 text-primary/60" aria-hidden />
                  </div>
                )}
              </div>
              {/* node */}
              <span
                className="absolute left-4 top-6 h-4 w-4 -translate-x-1/2 rounded-full md:left-1/2"
                style={{
                  background: "var(--gradient-rose)",
                  boxShadow: "0 0 0 6px oklch(0.18 0.07 305), 0 0 20px var(--rose-gold)",
                }}
                aria-hidden
              />
            </motion.li>
          ))}
        </ul>
      </div>
    </Section>
  );
}

/* ------------------------------ GALLERY ----------------------------- */
const galleryCategories: Record<string, { caption: string; img?: string; hue: string }[]> = {
  "Us ❤️": [
    { caption: "Wedding day", img: weddingDay, hue: "from-rose-soft to-lavender" },
    { caption: "First selfie as one", hue: "from-rose-gold to-rose-soft", img: firstSelfi },
    { caption: "A quiet candid", hue: "from-lavender to-deep-purple", img: good },
    { caption: "Hand in hand", hue: "from-gold to-rose-gold" , img: hand},
    { caption: "Sunset together", hue: "from-rose-soft to-rose-gold", img: sunset },
  ],
  "Her Smile 🌸": [
    { caption: "Morning light", hue: "from-rose-soft to-warm-white", img: heroCouple },
    { caption: "Laughing freely", img: roses, hue: "from-rose-gold to-lavender" },
    { caption: "That look", hue: "from-lavender to-rose-soft", img: sunset },
    { caption: "Soft eyes", hue: "from-warm-white to-rose-soft", img: heroCouple },
  ],
  "Beautiful Memories ✨": [
    { caption: "Late night talks", hue: "from-deep-purple to-lavender", img: heroCouple },
    // { caption: "Kitchen dancing", hue: "from-rose-soft to-gold" , img: heroCouple},
    { caption: "Rainy afternoons", img: roses, hue: "from-lavender to-rose-gold" },
    // { caption: "Forehead kisses", hue: "from-rose-gold to-rose-soft", img: heroCouple },
  ],
  "Future Dreams 🌙": [
    { caption: "Our home", img: dreamHome, hue: "from-lavender to-gold", },
    // { caption: "Far-away skies", hue: "from-deep-purple to-rose-soft" , img: heroCouple},
    // { caption: "Tiny feet someday", hue: "from-rose-soft to-warm-white", img: heroCouple },
    // { caption: "Growing old", hue: "from-gold to-rose-gold" , img: heroCouple},
  ],
};

export function Gallery() {
  const tabs = Object.keys(galleryCategories);
  const [active, setActive] = useState(tabs[0]);
  const items = galleryCategories[active];
  return (
    <Section id="gallery" eyebrow="Love Gallery" title="Pieces of Our World">
      <div className="mb-10 flex flex-wrap items-center justify-center gap-2">
        {tabs.map((t) => (
          <button
            key={t}
            onClick={() => setActive(t)}
            className={`rounded-full px-5 py-2 text-sm transition ${
              active === t
                ? "text-primary-foreground glow-rose"
                : "glass-card text-warm-white/80 hover:text-warm-white"
            }`}
            style={active === t ? { background: "var(--gradient-rose)" } : undefined}
          >
            {t}
          </button>
        ))}
      </div>
      <div className="mx-auto max-w-6xl columns-2 gap-4 md:columns-3 lg:columns-4 [&>*]:mb-4">
        {items.map((it, i) => (
          <motion.figure
            key={`${active}-${i}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: i * 0.05 }}
            className="group relative break-inside-avoid overflow-hidden rounded-3xl glass-card"
            style={{ aspectRatio: i % 3 === 0 ? "3/4" : i % 3 === 1 ? "1/1" : "4/5" }}
          >
            {it.img ? (
              <img
                src={it.img}
                alt={it.caption}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
            ) : (
              <div
                className={`flex h-full w-full items-center justify-center bg-gradient-to-br ${it.hue}`}
              >
                <Heart className="h-12 w-12 text-warm-white/70" aria-hidden />
              </div>
            )}
            <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-deep-purple/90 to-transparent p-4 text-sm text-warm-white opacity-0 transition group-hover:opacity-100">
              {it.caption}
            </figcaption>
          </motion.figure>
        ))}
      </div>
    </Section>
  );
}

/* ------------------------------ POETRY ------------------------------ */
const poems = [
  {
    title: "I Forget My Name",
    body: `Sometimes I wonder,
how a person remembers himself
after giving away so much love.

I have spoken your name so often,
that my own name now feels
like an old address.

If someone asks who I am,
I don't answer.

I simply smile
and think of you.`,
  },
  {
    title: "Seven Months",
    body: `Seven months are small
on a calendar.

But inside my heart,
they have stretched
into entire centuries.

Every morning with you
feels like a new beginning,

and every night
feels like a prayer answered.`,
  },
  {
    title: "Home",
    body: `Before you,
home was a place.

After you,
home became a person.

Now wherever you are,
the world becomes familiar,
and every road
somehow leads back to you.`,
  },
  {
    title: "Siremi",
    body: `Some names are spoken.

Some names are felt.

Yours belongs to neither.

It arrives like rain
on a thirsty season,

quietly changing
everything it touches.`,
  },
];

export function Poetry() {
  const [i, setI] = useState(0);
  const p = poems[i];
  return (
    <Section id="poetry" eyebrow="Poetry Collection" title="A Book Written For You">
      <div className="mx-auto grid max-w-5xl gap-8 md:grid-cols-[200px_1fr]">
        <ul className="space-y-2">
          {poems.map((pm, idx) => (
            <li key={pm.title}>
              <button
                onClick={() => setI(idx)}
                className={`w-full rounded-2xl px-4 py-3 text-left text-sm transition ${
                  i === idx
                    ? "glass-card text-warm-white glow-rose"
                    : "text-warm-white/60 hover:text-warm-white"
                }`}
              >
                <span className="font-script text-gradient-gold">{idx + 1}.</span>{" "}
                <span className="font-display text-base">{pm.title}</span>
              </button>
            </li>
          ))}
        </ul>
        <motion.article
          key={p.title}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="glass-card rounded-3xl p-8 md:p-12"
        >
          <h3 className="font-display text-3xl text-gradient-rose md:text-4xl">{p.title}</h3>
          <pre className="mt-6 whitespace-pre-wrap font-body text-base leading-loose text-warm-white/90 md:text-lg">
            {p.body}
          </pre>
          <p className="mt-8 text-right font-script text-xl text-gold">— for Siremi</p>
        </motion.article>
      </div>
    </Section>
  );
}

/* --------------------------- 100 REASONS --------------------------- */
const reasonsBase = [
  "Your kindness",
  "Your smile",
  "Your caring nature",
  "The way you understand me",
  "The way you support me",
  "The way you make ordinary days beautiful",
  "Your laugh, like sunlight",
  "How you say my name",
  "Your patience with my chaos",
  "Your tiny morning yawns",
  "How you make tea exactly right",
  "Your handwriting",
  "The way you dance in the kitchen",
  "Your love for small animals",
  "How you remember everything",
  "Your soft hands",
  "The songs you hum",
  "How you forgive easily",
  "Your honesty",
  "Your strength when I'm weak",
  "Your faith in me",
  "Your eyes when you're tired",
  "Your wisdom in silence",
  "The way you listen",
  "How you make our home glow",
  "Your kindness to strangers",
  "How you fold our clothes",
  "Your favorite perfume",
  "Your laugh that fixes me",
  "Your loyalty",
  "Your dreams",
  "Your prayers for us",
  "The way you say good morning",
  "How you say good night",
  "Your warmth in winter",
  "Your cool in summer",
  "Your stories",
  "Your old photos",
  "Your messy bun days",
  "Your dressed-up days",
  "Your barefoot dances",
  "Your love letters in messages",
  "How you cry at sweet movies",
  "Your favorite snacks",
  "Your tiny anger that turns to smiles",
  "How you forgive me first",
  "Your soft voice when I'm sad",
  "Your bravery",
  "Your softness",
  "The light in your eyes",
];
const reasons = Array.from({ length: 100 }).map((_, i) => reasonsBase[i % reasonsBase.length]);

export function Reasons() {
  return (
    <Section id="reasons" eyebrow="One Hundred Reasons" title="Why I Love You">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
        {reasons.map((r, i) => (
          <FlipCard key={i} number={i + 1} text={r} />
        ))}
      </div>
    </Section>
  );
}

function FlipCard({ number, text }: { number: number; text: string }) {
  const [flipped, setFlipped] = useState(false);
  return (
    <button
      onClick={() => setFlipped((f) => !f)}
      onMouseEnter={() => setFlipped(true)}
      onMouseLeave={() => setFlipped(false)}
      className="group relative h-32 [perspective:1000px]"
      aria-label={`Reason ${number}: ${text}`}
    >
      <div
        className="absolute inset-0 transition-transform duration-700 [transform-style:preserve-3d]"
        style={{ transform: flipped ? "rotateY(180deg)" : undefined }}
      >
        {/* front */}
        <div className="absolute inset-0 flex items-center justify-center rounded-2xl glass-card [backface-visibility:hidden]">
          <span className="font-display text-3xl text-gradient-gold">{number}</span>
        </div>
        {/* back */}
        <div
          className="absolute inset-0 flex items-center justify-center rounded-2xl p-3 text-center text-sm text-primary-foreground [backface-visibility:hidden] [transform:rotateY(180deg)]"
          style={{ background: "var(--gradient-rose)" }}
        >
          {text}
        </div>
      </div>
    </button>
  );
}

/* ------------------------- MEMORY CONSTELLATION ------------------------- */
const stars = [
  { x: 12, y: 30, date: "26 Nov 2025", title: "Our vows", text: "The first time our forevers touched." },
  { x: 28, y: 18, date: "Dec 2025", title: "First snowfall", text: "You said the sky was sending us confetti." },
  { x: 44, y: 42, date: "Jan 2026", title: "Quiet kitchen", text: "Two cups of tea, one conversation that never ended." },
  { x: 60, y: 22, date: "Feb 2026", title: "Roses on the table", text: "You said: 'Even small things deserve poetry.'" },
  { x: 70, y: 55, date: "Mar 2026", title: "Late-night drive", text: "Your hand on mine, the moon following us home." },
  { x: 82, y: 30, date: "Apr 2026", title: "Sunday morning", text: "You laughed at nothing and the day became holy." },
  { x: 38, y: 70, date: "May 2026", title: "Our half-year", text: "We made a promise we'll keep for a thousand more." },
  { x: 90, y: 70, date: "26 Jun 2026", title: "Today", text: "Still falling. Always falling. Forever falling." },
];

export function Constellation() {
  const [active, setActive] = useState<number | null>(null);
  return (
    <Section id="constellation" eyebrow="Memory Constellation" title="Stars That Hold Our Moments">
      <p className="mx-auto -mt-4 mb-8 max-w-2xl text-center text-warm-white/75">
        Tap a star — each one keeps a memory of us.
      </p>
      <div className="relative mx-auto aspect-[16/9] w-full max-w-5xl overflow-hidden rounded-3xl glass-card">
        <img
          src={constellation}
          alt="Night sky"
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover opacity-70"
        />
        <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, transparent, oklch(0.12 0.06 300 / 0.6))" }} />
        {/* connecting lines */}
        <svg className="absolute inset-0 h-full w-full" aria-hidden>
          <polyline
            points={stars.map((s) => `${s.x}%,${s.y}%`).join(" ")}
            fill="none"
            stroke="oklch(0.86 0.14 85 / 0.35)"
            strokeWidth="1"
            strokeDasharray="4 6"
          />
        </svg>
        {stars.map((s, i) => (
          <button
            key={i}
            onClick={() => setActive(i)}
            className="group absolute -translate-x-1/2 -translate-y-1/2"
            style={{ left: `${s.x}%`, top: `${s.y}%` }}
            aria-label={s.title}
          >
            <span
              className="block h-3 w-3 rounded-full bg-warm-white animate-twinkle"
              style={{
                boxShadow:
                  "0 0 16px var(--gold), 0 0 32px oklch(0.82 0.13 20 / 0.6)",
              }}
            />
            <span className="pointer-events-none absolute left-1/2 top-full mt-2 -translate-x-1/2 whitespace-nowrap rounded-full bg-deep-purple/80 px-3 py-1 text-xs text-warm-white opacity-0 transition group-hover:opacity-100">
              {s.date}
            </span>
          </button>
        ))}
        {active !== null && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="absolute inset-x-4 bottom-4 rounded-2xl glass-card p-5 md:inset-x-auto md:right-6 md:bottom-6 md:max-w-sm"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="font-script text-lg text-gradient-gold">{stars[active].date}</p>
                <h4 className="font-display text-xl">{stars[active].title}</h4>
                <p className="mt-2 text-sm text-warm-white/85">{stars[active].text}</p>
              </div>
              <button
                onClick={() => setActive(null)}
                className="text-warm-white/60 hover:text-warm-white"
                aria-label="Close"
              >
                ✕
              </button>
            </div>
          </motion.div>
        )}
      </div>
    </Section>
  );
}

/* ------------------------------ LETTERS ----------------------------- */
const letters = [
  {
    label: "Thank You Letter",
    body: `Dear Siremi,
Thank you for choosing me when you had a whole world to choose from. Thank you for the soft glances, the loud laughs, and the silent strength I borrow from you every day. You make even the ordinary feel sacred.
Yours,
Always.`,
  },
  {
    label: "Anniversary Letter",
    body: `My love,
Seven months ago, time stopped pretending to be linear. Each month a season, each season a story. I'd marry you again tomorrow, and the day after, and the day after that.`,
  },
  {
    label: "Future Letter",
    body: `For us, ten years from now —
I hope our home still smells of your tea. I hope I still find your hair on my pillow. I hope we have arguments worth making up over, and a window we both like to sit by.`,
  },
  {
    label: "Forever Letter",
    body: `Siremi,
If forever is a word the universe lends us, let it sound like your name. I'll spend each day learning how to deserve the way you love me.`,
  },
];

export function Letters() {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <Section id="letters" eyebrow="Letters" title="For Your Hands Only">
      <div className="mx-auto grid max-w-5xl gap-6 sm:grid-cols-2">
        {letters.map((l, i) => (
          <motion.button
            key={l.label}
            whileHover={{ y: -4 }}
            onClick={() => setOpen(i)}
            className="group relative overflow-hidden rounded-3xl glass-card p-1 text-left"
          >
            <div className="relative overflow-hidden rounded-[1.4rem]">
              <img
                src={letterImg}
                alt=""
                loading="lazy"
                className="h-56 w-full object-cover opacity-70 transition group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-deep-purple/90 via-deep-purple/40 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5">
                <p className="font-script text-2xl text-gradient-gold">For my wife</p>
                <h4 className="font-display text-2xl text-warm-white">{l.label}</h4>
                <p className="mt-1 text-sm text-warm-white/80">Tap to open ↗</p>
              </div>
            </div>
          </motion.button>
        ))}
      </div>

      {open !== null && (
        <div
          className="fixed inset-0 z-40 flex items-center justify-center bg-deep-purple/80 p-4 backdrop-blur"
          onClick={() => setOpen(null)}
        >
          <motion.div
            initial={{ scale: 0.85, rotateX: -20, opacity: 0 }}
            animate={{ scale: 1, rotateX: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="relative max-h-[85vh] w-full max-w-xl overflow-auto rounded-3xl bg-warm-white p-8 text-deep-purple shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="absolute right-4 top-4 text-deep-purple/60 hover:text-deep-purple"
              onClick={() => setOpen(null)}
              aria-label="Close letter"
            >
              ✕
            </button>
            <p className="font-script text-2xl text-rose-gold">{letters[open].label}</p>
            <pre className="mt-6 whitespace-pre-wrap font-body text-base leading-relaxed text-deep-purple/90">
              {letters[open].body}
            </pre>
            <p className="mt-8 text-right font-script text-2xl text-rose-gold">— Yours, forever</p>
          </motion.div>
        </div>
      )}
    </Section>
  );
}

/* --------------------- WHAT YOU MEAN TO ME --------------------- */
const meaningWords = [
  "Home", "Peace", "Happiness", "Hope", "Strength", "Best Friend", "Wife", "Forever",
];

export function Meaning() {
  const [step, setStep] = useState(0);
  const reveal = () => setStep((s) => Math.min(s + 1, meaningWords.length + 1));
  const done = step > meaningWords.length;
  return (
    <Section id="meaning" eyebrow="What You Mean To Me" title="Press My Heart">
      <div className="mx-auto flex max-w-3xl flex-col items-center">
        <button
          onClick={reveal}
          className="relative grid place-items-center"
          aria-label="Reveal what you mean to me"
        >
          <Heart
            className="h-44 w-44 fill-primary text-primary transition-transform hover:scale-110 md:h-56 md:w-56"
            style={{ filter: "drop-shadow(0 0 40px var(--rose-gold))" }}
          />
          <span className="absolute font-script text-3xl text-warm-white md:text-4xl">
            {step === 0 ? "tap" : done ? "♥" : meaningWords[step - 1]}
          </span>
        </button>

        <ul className="mt-10 flex flex-wrap items-center justify-center gap-3">
          {meaningWords.slice(0, step).map((w) => (
            <motion.li
              key={w}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="rounded-full glass-card px-5 py-2 text-sm text-gradient-rose"
            >
              {w}
            </motion.li>
          ))}
        </ul>

        {done && (
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="mt-10 max-w-2xl text-balance text-center font-display text-2xl italic text-warm-white md:text-3xl"
          >
            “You are my favorite chapter in a book I never want to finish.”
          </motion.p>
        )}
      </div>
    </Section>
  );
}

/* ----------------------------- DREAMS ----------------------------- */
const dreams = [
  { title: "Places to wander", text: "Kyoto in spring. Iceland under green skies. A balcony in Lisbon, just us.", img: dreamHome },
  { title: "A home of our own", text: "Yellow windows at dusk. Cinnamon in the kitchen. Our laughter trapped in every wall.", img: dreamHome },
  { title: "Tiny feet", text: "Someday, smaller hands holding ours. Bedtime stories in your voice.", img: dreamHome },
  { title: "Adventures ahead", text: "Mountains we'll climb together. Mistakes we'll laugh at later. Songs we'll sing in the car." , img: dreamHome},
  { title: "Goals together", text: "Books we'll write. Gardens we'll grow. A life we'll build, slowly, beautifully.", img: dreamHome },
  { title: "Growing old", text: "Wrinkles at the corners of your eyes — my favorite map.", img: dreamHome },
];

export function Dreams() {
  return (
    <Section id="dreams" eyebrow="Future Dreams" title="The Pages We Haven't Written">
      <div className="mx-auto grid max-w-6xl gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {dreams.map((d, i) => (
          <motion.article
            key={d.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: i * 0.05 }}
            className="group overflow-hidden rounded-3xl glass-card"
          >
            <div className="relative h-44 overflow-hidden">
              {d.img ? (
                <img
                  src={d.img}
                  alt={d.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                />
              ) : (
                <div
                  className="h-full w-full"
                  style={{ background: "var(--gradient-rose)" }}
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-deep-purple/80 to-transparent" />
            </div>
            <div className="p-6">
              <h3 className="font-display text-2xl text-gradient-rose">{d.title}</h3>
              <p className="mt-2 text-warm-white/80">{d.text}</p>
            </div>
          </motion.article>
        ))}
      </div>
    </Section>
  );
}

/* ----------------------------- PROMISE ----------------------------- */
export function Promise() {
  const lines = [
    "Seven months ago I married you.",
    "Today I love you more than I did then.",
    "Tomorrow I will love you more than I do today.",
    "Time keeps moving,",
    "but my heart keeps choosing the same person.",
    "You.",
    "I love you, Siremi ❤️",
  ];
  return (
    <section id="promise" className="relative overflow-hidden px-6 py-32 md:py-44">
      <div className="absolute inset-0 -z-10">
        <img
          src={constellation}
          alt=""
          loading="lazy"
          className="h-full w-full object-cover opacity-50"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at center, oklch(0.20 0.10 305 / 0.4), oklch(0.10 0.06 300 / 0.95))",
          }}
        />
      </div>
      <div className="mx-auto max-w-3xl text-center">
        <p className="font-script text-2xl text-gradient-gold">The Promise</p>
        <div className="mt-10 space-y-6 font-display text-2xl leading-relaxed text-warm-white md:text-3xl">
          {lines.map((l, i) => (
            <motion.p
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: i * 0.25 }}
              className={
                i === lines.length - 1
                  ? "pt-6 font-script text-4xl text-gradient-rose md:text-5xl"
                  : undefined
              }
            >
              {l}
            </motion.p>
          ))}
        </div>
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 3 }}
          className="mt-16 flex items-center justify-center gap-2 text-warm-white/70"
        >
    
        </motion.div>
      </div>
    </section>
  );
}

/* ---------------------------- SECTION WRAP ---------------------------- */
function Section({
  id,
  eyebrow,
  title,
  children,
}: {
  id: string;
  eyebrow: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="relative px-6 py-24 md:py-32">
      <div className="mx-auto mb-14 max-w-3xl text-center">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="font-script text-xl text-gradient-gold md:text-2xl"
        >
          {eyebrow}
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-2 text-balance text-4xl font-light tracking-tight md:text-5xl"
        >
          {title}
        </motion.h2>
        <div
          aria-hidden
          className="mx-auto mt-5 h-px w-24"
          style={{ background: "var(--gradient-rose)" }}
        />
      </div>
      {children}
    </section>
  );
}

/* small util — silence unused import warning */
useMemo;
