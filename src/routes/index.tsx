import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useInView,
  useMotionValue,
  useSpring,
  AnimatePresence,
} from "framer-motion";

import heroThali from "@/assets/hero-thali.jpg";
import spicesImg from "@/assets/spices.jpg";
import tandoorImg from "@/assets/tandoor.jpg";
import privateDining from "@/assets/private-dining.jpg";
import biryaniImg from "@/assets/biryani.jpg";
import chefImg from "@/assets/chef.jpg";
import ambience1 from "@/assets/ambience1.asset.json";
import nonvegAsset from "@/assets/nonveg.asset.json";
import diningAsset from "@/assets/dining.asset.json";
import vegAsset from "@/assets/veg.asset.json";

const AMB1 = ambience1.url;
const NONVEG = nonvegAsset.url;
const DINING = diningAsset.url;
const VEG = vegAsset.url;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Malhar Veg & Non Veg — Authentic Indian Dining in Pune" },
      {
        name: "description",
        content:
          "Malhar is a premium Indian restaurant in Pune serving authentic vegetarian and non-vegetarian dishes — tandoor, biryani, Punjabi, South Indian and Mughlai favourites in a warm, modern setting.",
      },
      { property: "og:title", content: "Malhar Veg & Non Veg — Pune" },
      {
        property: "og:description",
        content:
          "Where vegetarian and non-vegetarian flavors meet tradition. Reserve a table or explore the menu at Malhar, Pune.",
      },
      { property: "og:url", content: "/" },
      { property: "og:image", content: heroThali },
      { name: "twitter:image", content: heroThali },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Restaurant",
          name: "Malhar Veg & Non Veg",
          servesCuisine: ["Indian", "Punjabi", "Mughlai", "South Indian"],
          priceRange: "₹₹",
          address: {
            "@type": "PostalAddress",
            addressLocality: "Pune",
            addressRegion: "MH",
            addressCountry: "IN",
          },
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: "4.6",
            reviewCount: "1240",
          },
        }),
      },
    ],
  }),
  component: Home,
});

/* ───────────────────── Helpers ───────────────────── */

function Section({ id, children, className = "" }: { id?: string; children: ReactNode; className?: string }) {
  return (
    <section id={id} className={`relative ${className}`}>
      {children}
    </section>
  );
}

function Reveal({ children, delay = 0, y = 30 }: { children: ReactNode; delay?: number; y?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

/* ───────────────────── Header ───────────────────── */

function Header() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    ["Experience", "#experience"],
    ["Menu", "#menu"],
    ["Heritage", "#heritage"],
    ["Gallery", "#gallery"],
    ["Visit", "#visit"],
  ];

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        solid ? "bg-charcoal/90 backdrop-blur-md shadow-deep py-3" : "bg-transparent py-6"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6">
        <a href="#top" className="group flex flex-col">
          <span className="font-display text-2xl font-semibold tracking-wide text-cream md:text-3xl">
            Malhar
          </span>
          <span className="flex items-center gap-2 text-[10px] uppercase tracking-[0.25em] text-saffron">
            <span className="h-px w-4 bg-saffron" /> Veg & Non Veg{" "}
            <span className="h-px w-4 bg-saffron" />
          </span>
        </a>
        <nav className="hidden items-center gap-8 md:flex">
          {links.map(([label, href]) => (
            <a
              key={href}
              href={href}
              className="text-sm font-medium tracking-wide text-cream/80 transition-colors hover:text-saffron"
            >
              {label}
            </a>
          ))}
          <a
            href="#reserve"
            className="rounded-full bg-saffron px-5 py-2 text-sm font-semibold text-charcoal transition hover:bg-turmeric"
          >
            Reserve
          </a>
        </nav>
        <button
          onClick={() => setOpen((v) => !v)}
          className="md:hidden text-cream"
          aria-label="Toggle menu"
        >
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="md:hidden mx-6 mt-3 rounded-xl bg-charcoal/95 p-4 backdrop-blur"
          >
            {links.map(([label, href]) => (
              <a
                key={href}
                href={href}
                onClick={() => setOpen(false)}
                className="block py-2 text-cream/90 hover:text-saffron"
              >
                {label}
              </a>
            ))}
            <a
              href="#reserve"
              onClick={() => setOpen(false)}
              className="mt-2 block rounded-full bg-saffron px-4 py-2 text-center font-semibold text-charcoal"
            >
              Reserve
            </a>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

/* ───────────────────── Hero ───────────────────── */

function Hero() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const sx = useSpring(mouseX, { stiffness: 60, damping: 20 });
  const sy = useSpring(mouseY, { stiffness: 60, damping: 20 });

  const onMouseMove = (e: React.MouseEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(((e.clientX - rect.left) / rect.width - 0.5) * 40);
    mouseY.set(((e.clientY - rect.top) / rect.height - 0.5) * 40);
  };

  // particles
  const particles = Array.from({ length: 18 });

  return (
    <Section id="top" className="relative h-screen min-h-[680px] overflow-hidden bg-charcoal text-cream">
      <div onMouseMove={onMouseMove} className="absolute inset-0">
        <motion.img
          src={heroThali}
          alt="Signature Malhar thali with biryani, curries, naan and dessert"
          className="absolute inset-0 h-full w-full object-cover animate-slow-zoom"
          style={{ x: sx, y: sy, scale: 1.05 }}
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal/70 via-charcoal/40 to-charcoal" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,oklch(0.12_0.012_40)_95%)]" />

        {/* spice particles */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          {particles.map((_, i) => (
            <span
              key={i}
              className="absolute block h-1 w-1 rounded-full bg-saffron/70 blur-[1px]"
              style={{
                left: `${(i * 53) % 100}%`,
                bottom: `-${Math.random() * 20}px`,
                animation: `float-up ${8 + (i % 6)}s linear ${i * 0.4}s infinite`,
                boxShadow: "0 0 8px var(--saffron)",
              }}
            />
          ))}
        </div>
      </div>

      <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center">
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="divider-gold mb-6 text-xs uppercase tracking-[0.45em] text-saffron"
        >
          Pune · Since 2008
        </motion.span>
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="text-balance font-display text-5xl font-medium leading-[1.05] md:text-7xl lg:text-[5.5rem]"
        >
          Where <em className="text-gradient-gold not-italic">Vegetarian</em>
          <br /> & Non‑Vegetarian
          <br /> Flavors Meet <span className="text-gradient-gold">Tradition</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.8 }}
          className="mt-6 max-w-xl text-base text-cream/75 md:text-lg"
        >
          A modern Indian table rooted in spice‑market heritage — two kitchens,
          one soul. Tandoor‑smoke, slow gravies, and the warmth of a Pune evening.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 0.7 }}
          className="mt-10 flex flex-col gap-3 sm:flex-row"
        >
          <a
            href="#reserve"
            className="group inline-flex items-center justify-center gap-2 rounded-full bg-saffron px-7 py-3.5 text-sm font-semibold uppercase tracking-wider text-charcoal shadow-glow transition hover:bg-turmeric"
          >
            Reserve a Table
            <span className="transition-transform group-hover:translate-x-1">→</span>
          </a>
          <a
            href="#menu"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-cream/30 px-7 py-3.5 text-sm font-semibold uppercase tracking-wider text-cream transition hover:border-saffron hover:text-saffron"
          >
            Explore Menu
          </a>
        </motion.div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-cream/60">
        <div className="animate-bounce-soft flex flex-col items-center gap-2 text-[10px] uppercase tracking-[0.3em]">
          Scroll
          <span className="h-10 w-px bg-gradient-to-b from-saffron to-transparent" />
        </div>
      </div>
    </Section>
  );
}

/* ───────────────────── Experience Malhar (scroll ambiance) ───────────────────── */

const ambiancePhotos = [
  { src: AMB1, caption: "The Warmth of Malhar — Ambience" },
  { src: NONVEG, caption: "Tandoor & Kebabs — Non-Veg Specials" },
  { src: DINING, caption: "Cozy Family Dining Room" },
  { src: VEG, caption: "Hand-Plated Veg Starters" },
  { src: privateDining, caption: "Private Dining for Special Evenings" },
  { src: tandoorImg, caption: "Live Tandoor Theatre" },
];

function AmbiancePhoto({
  idx,
  src,
  caption,
}: {
  idx: number;
  src: string;
  caption: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  // 6 distinct effects
  const variants = [
    { // 0 fade + zoom in
      opacity: useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]),
      scale: useTransform(scrollYProgress, [0, 1], [1, 1.15]),
      x: useTransform(scrollYProgress, [0, 1], [0, 0]),
      rotate: useTransform(scrollYProgress, [0, 1], [0, 0]),
      y: useTransform(scrollYProgress, [0, 1], [0, 0]),
    },
    { // 1 slide left + slight rotate
      opacity: useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]),
      x: useTransform(scrollYProgress, [0, 0.4, 1], [-200, 0, 60]),
      rotate: useTransform(scrollYProgress, [0, 0.4, 1], [-4, 0, 1.5]),
      scale: useTransform(scrollYProgress, [0, 1], [1, 1]),
      y: useTransform(scrollYProgress, [0, 1], [0, 0]),
    },
    { // 2 fade + zoom out
      opacity: useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]),
      scale: useTransform(scrollYProgress, [0, 1], [1.18, 1]),
      x: useTransform(scrollYProgress, [0, 1], [0, 0]),
      rotate: useTransform(scrollYProgress, [0, 1], [0, 0]),
      y: useTransform(scrollYProgress, [0, 1], [0, 0]),
    },
    { // 3 slide right
      opacity: useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]),
      x: useTransform(scrollYProgress, [0, 0.4, 1], [200, 0, -60]),
      scale: useTransform(scrollYProgress, [0, 1], [1, 1]),
      rotate: useTransform(scrollYProgress, [0, 1], [0, 0]),
      y: useTransform(scrollYProgress, [0, 1], [0, 0]),
    },
    { // 4 fade + vertical parallax
      opacity: useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]),
      y: useTransform(scrollYProgress, [0, 1], [120, -120]),
      scale: useTransform(scrollYProgress, [0, 1], [1.05, 1.05]),
      x: useTransform(scrollYProgress, [0, 1], [0, 0]),
      rotate: useTransform(scrollYProgress, [0, 1], [0, 0]),
    },
    { // 5 scale from center + fade
      opacity: useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]),
      scale: useTransform(scrollYProgress, [0, 0.5, 1], [0.7, 1, 1.05]),
      x: useTransform(scrollYProgress, [0, 1], [0, 0]),
      rotate: useTransform(scrollYProgress, [0, 1], [0, 0]),
      y: useTransform(scrollYProgress, [0, 1], [0, 0]),
    },
  ];
  const v = variants[idx % variants.length];
  const captionOpacity = useTransform(scrollYProgress, [0.25, 0.45, 0.65, 0.85], [0, 1, 1, 0]);
  const captionY = useTransform(scrollYProgress, [0.25, 0.5], [30, 0]);

  return (
    <div ref={ref} className="relative h-screen w-full overflow-hidden">
      <motion.img
        src={src}
        alt={caption}
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover will-change-transform"
        style={{
          opacity: v.opacity,
          scale: v.scale,
          x: v.x,
          y: v.y,
          rotate: v.rotate,
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/30 to-transparent" />
      <motion.div
        style={{ opacity: captionOpacity, y: captionY }}
        className="absolute inset-x-0 bottom-20 text-center"
      >
        <span className="inline-block rounded-full border border-saffron/40 bg-charcoal/40 px-5 py-2 font-display text-xl text-saffron backdrop-blur md:text-2xl">
          {caption}
        </span>
      </motion.div>
    </div>
  );
}

function ExperienceMalhar() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });
  const headerOpacity = useTransform(scrollYProgress, [0, 0.05, 0.9, 1], [0, 1, 1, 0]);

  return (
    <section id="experience" ref={ref} className="relative bg-charcoal text-cream">
      <div className="pointer-events-none sticky top-0 z-10 h-0">
        <motion.div
          style={{ opacity: headerOpacity }}
          className="mx-auto flex max-w-5xl flex-col items-center px-6 pt-24 text-center"
        >
          <span className="text-[10px] uppercase tracking-[0.45em] text-saffron">— Experience —</span>
          <h2 className="mt-3 font-display text-4xl md:text-6xl">Step Inside Malhar</h2>
        </motion.div>
      </div>
      {ambiancePhotos.map((p, i) => (
        <AmbiancePhoto key={i} idx={i} src={p.src} caption={p.caption} />
      ))}
    </section>
  );
}

/* ───────────────────── Counters / Trust ───────────────────── */

function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const start = performance.now();
    const dur = 1800;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / dur);
      setN(Math.floor(p * to));
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [inView, to]);
  return (
    <span ref={ref}>
      {n.toLocaleString("en-IN")}
      {suffix}
    </span>
  );
}

function TrustBar() {
  const stats = [
    { v: 17, s: "+", label: "Years of Heritage" },
    { v: 250000, s: "+", label: "Dishes Served" },
    { v: 48000, s: "+", label: "Happy Guests" },
    { v: 4.6, s: "★", label: "Google Rating", float: true },
  ];
  return (
    <Section className="bg-cream-warm paper-noise py-20">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal>
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="text-center">
                <div className="font-display text-5xl text-maroon md:text-6xl">
                  {s.float ? <>4.6{s.s}</> : <Counter to={s.v} suffix={s.s} />}
                </div>
                <div className="mt-2 text-[11px] uppercase tracking-[0.25em] text-muted-foreground">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </Reveal>
        <Reveal delay={0.2}>
          <div className="mt-12 flex flex-wrap items-center justify-center gap-3 text-xs uppercase tracking-widest text-muted-foreground">
            {["Google 4.6★", "Zomato 4.4★", "Swiggy 4.5★", "Tripadvisor"].map((b) => (
              <span
                key={b}
                className="rounded-full border border-border bg-card px-4 py-2 font-medium text-foreground/80"
              >
                {b}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </Section>
  );
}

/* ───────────────────── Menu ───────────────────── */

type Dish = {
  name: string;
  hindi?: string;
  desc: string;
  price: number;
  spice: 1 | 2 | 3;
  veg: boolean;
  jain?: boolean;
  cat: string;
  img: string;
};

const dishes: Dish[] = [
  { name: "Paneer Tikka Lazeez", hindi: "पनीर टिक्का", desc: "Hand-cut cottage cheese marinated in hung curd, smoked over coal in the tandoor.", price: 320, spice: 2, veg: true, jain: true, cat: "Starters", img: VEG },
  { name: "Murgh Malai Tikka", hindi: "मुर्ग मलाई", desc: "Velvet-soft chicken skewers in cream, cardamom and white pepper.", price: 420, spice: 1, veg: false, cat: "Starters", img: NONVEG },
  { name: "Dal Makhani", hindi: "दाल मखनी", desc: "Black urad slow-simmered overnight with tomato, cream and a whisper of smoke.", price: 280, spice: 1, veg: true, cat: "Mains", img: VEG },
  { name: "Butter Chicken", hindi: "मक्खन चिकन", desc: "Tandoori chicken in a rich tomato-cashew gravy, finished with butter and fenugreek.", price: 450, spice: 2, veg: false, cat: "Mains", img: NONVEG },
  { name: "Hyderabadi Dum Biryani", hindi: "बिरयानी", desc: "Long-grain basmati layered with marinated meat, saffron and sealed in dough.", price: 480, spice: 3, veg: false, cat: "Biryani", img: biryaniImg },
  { name: "Subz Dum Biryani", hindi: "सब्ज़ बिरयानी", desc: "Garden vegetables, mint and birista folded into fragrant basmati.", price: 360, spice: 2, veg: true, cat: "Biryani", img: biryaniImg },
  { name: "Garlic Butter Naan", hindi: "नान", desc: "Soft tandoor flatbread brushed with cultured butter and roasted garlic.", price: 90, spice: 1, veg: true, cat: "Breads", img: heroThali },
  { name: "Laccha Paratha", hindi: "लच्छा", desc: "Whole-wheat layered paratha, crisp at the edges, pillow soft inside.", price: 80, spice: 1, veg: true, cat: "Breads", img: heroThali },
  { name: "Shahi Tukda", hindi: "शाही टुकड़ा", desc: "Saffron-soaked bread, reduced milk rabri and crushed pistachio.", price: 220, spice: 1, veg: true, cat: "Desserts", img: heroThali },
  { name: "Masala Chai", hindi: "मसाला चाय", desc: "Assam leaves, ginger and Malhar's house masala — slow brewed.", price: 60, spice: 1, veg: true, cat: "Beverages", img: spicesImg },
];

const cats = ["Starters", "Mains", "Biryani", "Breads", "Desserts", "Beverages"];

function SpiceIcon({ level }: { level: 1 | 2 | 3 }) {
  return (
    <span className="flex gap-0.5">
      {[1, 2, 3].map((i) => (
        <svg
          key={i}
          width="10"
          height="14"
          viewBox="0 0 10 14"
          className={i <= level ? "fill-nonveg" : "fill-border"}
        >
          <path d="M5 0c2 3 5 4 5 8a5 5 0 1 1-10 0c0-4 3-5 5-8z" />
        </svg>
      ))}
    </span>
  );
}

function VegDot({ veg }: { veg: boolean }) {
  return (
    <span
      className={`inline-flex h-4 w-4 items-center justify-center border ${
        veg ? "border-veg" : "border-nonveg"
      }`}
    >
      <span className={`h-2 w-2 rounded-full ${veg ? "bg-veg" : "bg-nonveg"}`} />
    </span>
  );
}

function MenuSection() {
  const [mode, setMode] = useState<"veg" | "nonveg">("veg");
  const [cat, setCat] = useState("Starters");

  const filtered = dishes.filter(
    (d) => d.cat === cat && (mode === "veg" ? d.veg : !d.veg),
  );

  return (
    <Section id="menu" className="bg-cream py-28">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal>
          <div className="text-center">
            <span className="text-[10px] uppercase tracking-[0.45em] text-maroon">— Signature —</span>
            <h2 className="mt-3 font-display text-4xl md:text-6xl">From Our Kitchens</h2>
            <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
              Two kitchens, separated by design and discipline. Choose your world.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mx-auto mt-10 flex w-fit rounded-full border border-border bg-card p-1">
            {(["veg", "nonveg"] as const).map((m) => (
              <button
                key={m}
                onClick={() => setMode(m)}
                className={`relative rounded-full px-6 py-2.5 text-sm font-semibold uppercase tracking-wider transition ${
                  mode === m ? "text-cream" : "text-foreground/70"
                }`}
              >
                {mode === m && (
                  <motion.span
                    layoutId="modePill"
                    className={`absolute inset-0 rounded-full ${m === "veg" ? "bg-veg" : "bg-nonveg"}`}
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
                <span className="relative flex items-center gap-2">
                  <VegDot veg={m === "veg"} />
                  {m === "veg" ? "Vegetarian" : "Non-Vegetarian"}
                </span>
              </button>
            ))}
          </div>
        </Reveal>

        <div className="mt-8 flex flex-wrap justify-center gap-2">
          {cats.map((c) => (
            <button
              key={c}
              onClick={() => setCat(c)}
              className={`rounded-full px-4 py-1.5 text-xs uppercase tracking-wider transition ${
                cat === c
                  ? "bg-maroon text-cream"
                  : "border border-border text-foreground/70 hover:border-saffron"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((d) => (
              <motion.article
                key={d.name}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                whileHover={{ y: -6 }}
                className="group overflow-hidden rounded-2xl bg-card shadow-sm transition hover:shadow-deep"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={d.img}
                    alt={d.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-charcoal/80 to-transparent" />
                  <div className="absolute top-3 left-3 flex gap-2">
                    <VegDot veg={d.veg} />
                    {d.jain && (
                      <span className="rounded-full bg-veg/90 px-2 text-[10px] font-semibold uppercase text-cream">
                        Jain
                      </span>
                    )}
                  </div>
                  <div className="absolute top-3 right-3"><SpiceIcon level={d.spice} /></div>
                  <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between text-cream">
                    {d.hindi && <span className="font-display text-xl">{d.hindi}</span>}
                    <span className="rounded-full bg-saffron px-3 py-1 text-sm font-semibold text-charcoal opacity-0 transition group-hover:opacity-100">
                      ₹{d.price}
                    </span>
                  </div>
                </div>
                <div className="p-5">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-display text-2xl leading-snug">{d.name}</h3>
                    <span className="font-display text-xl text-maroon">₹{d.price}</span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{d.desc}</p>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </Section>
  );
}

/* ───────────────────── Heritage ───────────────────── */

function Heritage() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y1 = useTransform(scrollYProgress, [0, 1], [60, -60]);
  const y2 = useTransform(scrollYProgress, [0, 1], [-40, 40]);
  return (
    <Section id="heritage" className="relative overflow-hidden bg-maroon-deep py-28 text-cream">
      <motion.img
        src={spicesImg}
        style={{ y: y1 }}
        className="pointer-events-none absolute -top-20 -right-20 h-[60%] w-[60%] object-cover opacity-20 blur-sm"
        alt=""
        aria-hidden
      />
      <div ref={ref} className="mx-auto grid max-w-6xl gap-12 px-6 md:grid-cols-2 md:items-center">
        <Reveal>
          <motion.div style={{ y: y2 }} className="relative aspect-[4/5] overflow-hidden rounded-2xl shadow-deep">
            <img src={chefImg} alt="Chef at Malhar" className="h-full w-full object-cover" loading="lazy" />
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-charcoal to-transparent p-6">
              <p className="font-display text-xl">Chef Arjun Deshpande</p>
              <p className="text-xs uppercase tracking-widest text-saffron">Executive Chef</p>
            </div>
          </motion.div>
        </Reveal>
        <Reveal delay={0.15}>
          <div>
            <span className="text-[10px] uppercase tracking-[0.45em] text-saffron">— Our Heritage —</span>
            <h2 className="mt-3 font-display text-4xl md:text-5xl">
              Rooted in Pune's <em className="text-gradient-gold not-italic">food culture</em> since 2008
            </h2>
            <p className="mt-6 text-cream/80">
              Malhar was born from a Deshpande family kitchen in Kothrud — a place
              where the grandmother's <em>masala dabba</em> stood beside the grandfather's
              tandoor. We brought that table into the city, and never compromised on either side.
            </p>
            <blockquote className="mt-8 border-l-2 border-saffron pl-5 font-display text-2xl italic text-cream">
              "Food is the easiest love language a city can speak."
              <footer className="mt-3 text-xs uppercase tracking-widest not-italic text-saffron">
                — Chef Arjun
              </footer>
            </blockquote>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}

/* ───────────────────── Behind the Flavors ───────────────────── */

function BehindFlavors() {
  const items = [
    { img: spicesImg, title: "Single-Origin Spices", text: "Cardamom from Idukki, chilies from Guntur, saffron from Pampore — sourced direct." },
    { img: tandoorImg, title: "Clay-Tandoor Theatre", text: "A traditional bukhari fired at 480°C — the only way to lock in smoke and softness." },
    { img: veg.url ?? VEG, title: "Hand-Ground Masalas", text: "Every base masala is roasted and stone-ground in-house, in micro-batches, weekly." },
  ];
  return (
    <Section className="bg-cream-warm py-28">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal>
          <div className="text-center">
            <span className="text-[10px] uppercase tracking-[0.45em] text-maroon">— Process —</span>
            <h2 className="mt-3 font-display text-4xl md:text-5xl">Behind the Flavors</h2>
            <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
              Punjabi, Mughlai and South Indian traditions — kept honest by craft, not shortcuts.
            </p>
          </div>
        </Reveal>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {items.map((it, i) => (
            <Reveal key={it.title} delay={i * 0.1}>
              <article className="group overflow-hidden rounded-2xl bg-card shadow-sm">
                <div className="aspect-[4/3] overflow-hidden">
                  <img src={it.img} alt={it.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                </div>
                <div className="p-6">
                  <h3 className="font-display text-2xl">{it.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{it.text}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}

/* ───────────────────── Gallery ───────────────────── */

function Gallery() {
  const imgs = [AMB1, NONVEG, DINING, VEG, privateDining, tandoorImg, biryaniImg, heroThali];
  const [lightbox, setLightbox] = useState<string | null>(null);
  return (
    <Section id="gallery" className="bg-charcoal py-28 text-cream">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal>
          <div className="text-center">
            <span className="text-[10px] uppercase tracking-[0.45em] text-saffron">— Gallery —</span>
            <h2 className="mt-3 font-display text-4xl md:text-5xl">Inside Malhar</h2>
          </div>
        </Reveal>
        <div className="mt-12 columns-2 gap-4 md:columns-3 lg:columns-4 [&>*]:mb-4">
          {imgs.map((src, i) => (
            <Reveal key={i} delay={(i % 4) * 0.05}>
              <button
                onClick={() => setLightbox(src)}
                className="block w-full overflow-hidden rounded-xl"
              >
                <img
                  src={src}
                  alt={`Malhar gallery ${i + 1}`}
                  loading="lazy"
                  className="w-full transition-transform duration-700 hover:scale-105"
                  style={{ aspectRatio: i % 3 === 0 ? "3/4" : "4/3" }}
                />
              </button>
            </Reveal>
          ))}
        </div>
      </div>
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-charcoal/95 p-6"
          >
            <motion.img
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              src={lightbox}
              alt=""
              className="max-h-full max-w-full rounded-xl shadow-deep"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </Section>
  );
}

/* ───────────────────── Testimonials ───────────────────── */

const reviews = [
  { name: "Priya Sharma", rating: 5, source: "Google", text: "The butter chicken is hands down the best in Pune. The ambience makes every visit feel special." },
  { name: "Rohan Mehta", rating: 5, source: "Zomato", text: "Pure veg side runs as seriously as the non-veg kitchen. Their dal makhani is what dreams are made of." },
  { name: "Anjali Iyer", rating: 4, source: "Google", text: "Stunning private dining. Hosted my parents' anniversary — the chef sent out a special tasting plate." },
  { name: "Vikram Kulkarni", rating: 5, source: "Zomato", text: "Hyderabadi dum biryani so fragrant my neighbours asked where I'd ordered from. A Pune institution." },
  { name: "Meera Patil", rating: 5, source: "Google", text: "Warm staff, real spices, real value. Bringing my entire family next weekend." },
];

function Testimonials() {
  return (
    <Section className="overflow-hidden bg-cream py-28">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal>
          <div className="text-center">
            <span className="text-[10px] uppercase tracking-[0.45em] text-maroon">— Guests —</span>
            <h2 className="mt-3 font-display text-4xl md:text-5xl">What Pune Says</h2>
          </div>
        </Reveal>
      </div>
      <div className="mt-14">
        <div className="flex gap-6 [animation:scroll_40s_linear_infinite] hover:[animation-play-state:paused]">
          {[...reviews, ...reviews].map((r, i) => (
            <article
              key={i}
              className="w-[340px] flex-shrink-0 rounded-2xl border border-border bg-card p-6 shadow-sm"
            >
              <div className="flex items-center gap-3">
                <div className="grid h-10 w-10 place-items-center rounded-full bg-gradient-saffron font-display text-charcoal">
                  {r.name[0]}
                </div>
                <div>
                  <div className="font-semibold">{r.name}</div>
                  <div className="text-[10px] uppercase tracking-widest text-muted-foreground">
                    via {r.source}
                  </div>
                </div>
              </div>
              <div className="mt-3 text-saffron">{"★".repeat(r.rating)}</div>
              <p className="mt-3 text-sm leading-relaxed text-foreground/80">{r.text}</p>
            </article>
          ))}
        </div>
      </div>
      <style>{`@keyframes scroll { to { transform: translateX(-50%); } }`}</style>
    </Section>
  );
}

/* ───────────────────── FAQ ───────────────────── */

const faqs = [
  ["Do you take reservations?", "Yes — we recommend booking, especially Thursday through Sunday. Use the form below or call us directly."],
  ["Do you deliver?", "We're live on Swiggy and Zomato across most of Pune. Find direct links in the Visit section."],
  ["Are there Jain options?", "Yes. Marked items are made without onion and garlic in a dedicated section of the veg kitchen."],
  ["Is parking available?", "Valet parking is available after 7 PM, and complimentary self-parking before that."],
  ["Do you host private events?", "Absolutely — our private dining room seats 24 and we cater off-site for larger gatherings."],
  ["Is the veg kitchen separate?", "Yes. Vegetarian and non-vegetarian dishes are prepared in physically separate sections with separate utensils."],
];

function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <Section className="bg-cream-warm py-28">
      <div className="mx-auto max-w-3xl px-6">
        <Reveal>
          <div className="text-center">
            <span className="text-[10px] uppercase tracking-[0.45em] text-maroon">— Questions —</span>
            <h2 className="mt-3 font-display text-4xl md:text-5xl">Before You Visit</h2>
          </div>
        </Reveal>
        <div className="mt-10 divide-y divide-border rounded-2xl border border-border bg-card">
          {faqs.map(([q, a], i) => (
            <div key={q}>
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="flex w-full items-center justify-between px-6 py-5 text-left"
              >
                <span className="font-display text-lg md:text-xl">{q}</span>
                <span className={`text-saffron transition-transform ${open === i ? "rotate-45" : ""}`}>+</span>
              </button>
              <AnimatePresence initial={false}>
                {open === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <p className="px-6 pb-5 text-muted-foreground">{a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}

/* ───────────────────── Reservation / Visit ───────────────────── */

function Visit() {
  const [submitted, setSubmitted] = useState(false);
  return (
    <Section id="reserve" className="bg-charcoal py-28 text-cream">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-2">
        <Reveal>
          <div>
            <span className="text-[10px] uppercase tracking-[0.45em] text-saffron">— Visit —</span>
            <h2 className="mt-3 font-display text-4xl md:text-5xl">Reserve Your Table</h2>
            <p className="mt-4 text-cream/70">
              Book a quiet weekday dinner or a long Sunday afternoon. We'll
              confirm within an hour on WhatsApp.
            </p>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSubmitted(true);
              }}
              className="mt-8 grid gap-4 md:grid-cols-2"
            >
              <input required placeholder="Full Name" className="rounded-md border border-cream/20 bg-cream/5 px-4 py-3 placeholder:text-cream/40 focus:border-saffron focus:outline-none" />
              <input required type="tel" placeholder="Phone" className="rounded-md border border-cream/20 bg-cream/5 px-4 py-3 placeholder:text-cream/40 focus:border-saffron focus:outline-none" />
              <input required type="date" className="rounded-md border border-cream/20 bg-cream/5 px-4 py-3 text-cream/80 focus:border-saffron focus:outline-none" />
              <input required type="time" className="rounded-md border border-cream/20 bg-cream/5 px-4 py-3 text-cream/80 focus:border-saffron focus:outline-none" />
              <input required type="number" min={1} max={20} placeholder="Party size" className="rounded-md border border-cream/20 bg-cream/5 px-4 py-3 placeholder:text-cream/40 focus:border-saffron focus:outline-none md:col-span-2" />
              <textarea placeholder="Special requests (optional)" rows={3} className="rounded-md border border-cream/20 bg-cream/5 px-4 py-3 placeholder:text-cream/40 focus:border-saffron focus:outline-none md:col-span-2" />
              <button type="submit" className="rounded-full bg-saffron px-7 py-3 font-semibold uppercase tracking-wider text-charcoal transition hover:bg-turmeric md:col-span-2">
                {submitted ? "Thank you — we'll be in touch ✓" : "Request Reservation"}
              </button>
            </form>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="https://swiggy.com" className="rounded-full border border-saffron/40 px-5 py-2.5 text-sm font-semibold text-saffron transition hover:bg-saffron hover:text-charcoal">Order on Swiggy</a>
              <a href="https://zomato.com" className="rounded-full border border-saffron/40 px-5 py-2.5 text-sm font-semibold text-saffron transition hover:bg-saffron hover:text-charcoal">Order on Zomato</a>
            </div>
          </div>
        </Reveal>
        <Reveal delay={0.15}>
          <div id="visit" className="space-y-6">
            <div className="overflow-hidden rounded-2xl border border-cream/10">
              <iframe
                title="Malhar Pune location"
                src="https://www.google.com/maps?q=Kothrud+Pune&output=embed"
                className="h-72 w-full"
                loading="lazy"
              />
            </div>
            <div className="rounded-2xl border border-cream/10 bg-cream/5 p-6">
              <h3 className="font-display text-2xl">Hours</h3>
              <table className="mt-4 w-full text-sm">
                <tbody>
                  {[
                    ["Mon – Thu", "12:00 — 23:00"],
                    ["Fri – Sat", "12:00 — 00:00"],
                    ["Sunday", "11:30 — 23:30"],
                  ].map(([d, h]) => (
                    <tr key={d} className="border-b border-cream/10 last:border-0">
                      <td className="py-2 text-cream/70">{d}</td>
                      <td className="py-2 text-right text-saffron">{h}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <div className="mt-6 text-sm text-cream/70">
                <div>Plot 14, Karve Road, Kothrud, Pune 411038</div>
                <div className="mt-1">+91 98220 12345 · hello@malhar.in</div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}

/* ───────────────────── Footer ───────────────────── */

function Footer() {
  return (
    <footer className="bg-maroon-deep py-16 text-cream">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 md:grid-cols-4">
        <div className="md:col-span-2">
          <span className="font-display text-3xl">Malhar</span>
          <div className="mt-1 text-[10px] uppercase tracking-[0.3em] text-saffron">Veg & Non Veg</div>
          <p className="mt-4 max-w-sm text-sm text-cream/70">
            A modern Indian restaurant rooted in Pune since 2008. Two kitchens,
            one philosophy — flavour with respect.
          </p>
          <form className="mt-6 flex max-w-sm gap-2" onSubmit={(e) => e.preventDefault()}>
            <input placeholder="Your email" className="flex-1 rounded-full border border-cream/20 bg-cream/5 px-4 py-2 text-sm placeholder:text-cream/40 focus:border-saffron focus:outline-none" />
            <button className="rounded-full bg-saffron px-4 py-2 text-sm font-semibold text-charcoal">Join</button>
          </form>
        </div>
        <div>
          <h4 className="font-display text-lg text-saffron">Visit</h4>
          <ul className="mt-3 space-y-2 text-sm text-cream/70">
            <li>Karve Road, Kothrud</li>
            <li>Pune 411038</li>
            <li>+91 98220 12345</li>
          </ul>
        </div>
        <div>
          <h4 className="font-display text-lg text-saffron">Explore</h4>
          <ul className="mt-3 space-y-2 text-sm text-cream/70">
            <li><a href="#menu" className="hover:text-saffron">Menu</a></li>
            <li><a href="#heritage" className="hover:text-saffron">Heritage</a></li>
            <li><a href="#gallery" className="hover:text-saffron">Gallery</a></li>
            <li><a href="#reserve" className="hover:text-saffron">Reserve</a></li>
          </ul>
        </div>
      </div>
      <div className="mx-auto mt-12 max-w-7xl border-t border-cream/10 px-6 pt-6 text-xs text-cream/50">
        © {new Date().getFullYear()} Malhar Veg & Non Veg, Pune. Crafted with cardamom.
      </div>
    </footer>
  );
}

/* ───────────────────── WhatsApp ───────────────────── */

function WhatsApp() {
  return (
    <a
      href="https://wa.me/919822012345"
      target="_blank"
      rel="noopener"
      className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-veg shadow-deep transition hover:scale-110"
      aria-label="WhatsApp Malhar"
    >
      <svg viewBox="0 0 24 24" width="28" height="28" fill="white">
        <path d="M20 3.5A11.4 11.4 0 0 0 3.2 18.9L2 22l3.2-1.1A11.4 11.4 0 1 0 20 3.5Zm-8 18.1a9.5 9.5 0 0 1-4.8-1.3l-.3-.2-2 .7.7-2-.2-.3A9.5 9.5 0 1 1 12 21.6Zm5.4-7.1c-.3-.1-1.8-.9-2-1s-.5-.1-.7.2-.8 1-1 1.2-.4.2-.7 0a7.8 7.8 0 0 1-3.8-3.3c-.3-.5.3-.5.8-1.6.1-.2 0-.4 0-.5l-1-2.3c-.2-.6-.5-.5-.7-.5h-.6a1.2 1.2 0 0 0-.8.4 3.5 3.5 0 0 0-1.1 2.6 6.2 6.2 0 0 0 1.3 3.3 14 14 0 0 0 5.4 4.8c.7.3 1.3.5 1.8.6a4.4 4.4 0 0 0 2-.1 3.2 3.2 0 0 0 2.1-1.5 2.6 2.6 0 0 0 .2-1.5c-.1-.2-.3-.3-.6-.4Z"/>
      </svg>
    </a>
  );
}

/* ───────────────────── Page ───────────────────── */

function Home() {
  return (
    <main className="bg-background text-foreground">
      <Header />
      <Hero />
      <ExperienceMalhar />
      <TrustBar />
      <MenuSection />
      <Heritage />
      <BehindFlavors />
      <Gallery />
      <Testimonials />
      <FAQ />
      <Visit />
      <Footer />
      <WhatsApp />
    </main>
  );
}
