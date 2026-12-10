import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import { z } from "zod";
import { toast } from "sonner";
import {
  Github, Linkedin, Mail, Download, ArrowRight, Menu, X, Code2, Globe, BarChart3, Brain, ShieldCheck,
  UtensilsCrossed, Zap, Briefcase, Award, Trophy, Users, Send, User,
} from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Kabina L — IT Student & Aspiring Developer" },
      { name: "description", content: "Portfolio of Kabina L, Information Technology student at KPRIET (CGPA 9.0): projects, skills, certifications and achievements." },
      { property: "og:title", content: "Kabina L — IT Student & Aspiring Developer" },
      { property: "og:description", content: "Projects, skills, certifications and achievements of Kabina L." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const LINKEDIN = "https://linkedin.com/in/kabina-l-698893380";
const GITHUB = "https://github.com/kabinaL";
const EMAIL = ""; // Add your email address here
const RESUME_URL = ""; // Add your resume PDF link here

const nav = [
  ["about", "About"], ["skills", "Skills"], ["projects", "Projects"], ["experience", "Experience"],
  ["certifications", "Certifications"], ["achievements", "Achievements"], ["contact", "Contact"],
] as const;

function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`reveal ${className}`}>{children}</div>;
}

function Section({ id, eyebrow, title, children }: { id: string; eyebrow: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="scroll-mt-24 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-rose">{eyebrow}</p>
          <h2 className="mt-3 text-3xl font-semibold text-navy md:text-5xl">{title}</h2>
        </Reveal>
        <div className="mt-12">{children}</div>
      </div>
    </section>
  );
}

const card = "rounded-2xl border border-border bg-card p-6 shadow-[var(--shadow-soft)] transition-all duration-300 hover:-translate-y-1 hover:border-lavender";

function Index() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && e.target.classList.add("in")), { threshold: 0.12 });
    document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
    return () => { window.removeEventListener("scroll", onScroll); io.disconnect(); };
  }, []);

  const resume = () => {
    if (RESUME_URL) window.open(RESUME_URL, "_blank", "noopener");
    else toast("Resume coming soon", { description: "Please reach out via LinkedIn for a copy in the meantime." });
  };

  const btn = "inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition-all duration-300 hover:-translate-y-0.5";

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className={`fixed inset-x-0 top-0 z-50 transition-all ${scrolled ? "border-b border-border bg-background/75 backdrop-blur-xl" : ""}`}>
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
          <a href="#home" className="font-display text-xl font-semibold text-navy">Kabina<span className="text-rose">.</span></a>
          <nav className="hidden gap-7 lg:flex">
            {nav.map(([id, label]) => (
              <a key={id} href={`#${id}`} className="text-sm text-muted-foreground transition-colors hover:text-navy">{label}</a>
            ))}
          </nav>
          <button aria-label="Toggle menu" className="lg:hidden" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
        </div>
        {open && (
          <nav className="border-b border-border bg-background/95 px-5 pb-4 backdrop-blur-xl lg:hidden">
            {nav.map(([id, label]) => (
              <a key={id} href={`#${id}`} onClick={() => setOpen(false)} className="block py-2 text-muted-foreground">{label}</a>
            ))}
          </nav>
        )}
      </header>

      {/* Hero */}
      <section id="home" className="relative overflow-hidden pt-32 pb-20 md:pt-40 md:pb-28" style={{ backgroundImage: "var(--gradient-hero)" }}>
        <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 md:grid-cols-[1.3fr_1fr]">
          <Reveal>
            <p className="inline-flex items-center gap-2 rounded-full border border-border bg-card/70 px-4 py-1.5 text-xs font-medium text-muted-foreground backdrop-blur">
              <span className="h-2 w-2 rounded-full bg-rose" /> IT @ KPRIET · 2025–2029 · CGPA 9.0
            </p>
            <h1 className="mt-6 text-4xl leading-[1.1] font-semibold text-navy md:text-6xl">
              Hi, I'm Kabina — <span className="italic text-[oklch(0.5_0.14_290)]">An Information Technology Student</span> &amp; Aspiring Developer.
            </h1>
            <p className="mt-6 max-w-xl text-lg text-muted-foreground">
              Passionate about building practical technology solutions, exploring emerging technologies and turning ideas into meaningful projects.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#projects" className={`${btn} bg-navy text-navy-foreground hover:shadow-[var(--shadow-soft)]`}>View My Projects <ArrowRight className="h-4 w-4" /></a>
              <button onClick={resume} className={`${btn} border border-border bg-card text-navy`}><Download className="h-4 w-4" /> Download Resume</button>
              <a href="#contact" className={`${btn} border border-rose/40 text-rose hover:bg-rose/10`}><Mail className="h-4 w-4" /> Contact Me</a>
            </div>
            <div className="mt-8 flex gap-3">
              <a href={LINKEDIN} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="rounded-full border border-border bg-card p-3 text-navy transition hover:-translate-y-0.5 hover:text-rose"><Linkedin className="h-5 w-5" /></a>
              <a href={GITHUB} target="_blank" rel="noreferrer" aria-label="GitHub" className="rounded-full border border-border bg-card p-3 text-navy transition hover:-translate-y-0.5 hover:text-rose"><Github className="h-5 w-5" /></a>
            </div>
          </Reveal>
          <Reveal className="mx-auto">
            <div className="relative">
              <div className="absolute -inset-4 rounded-[2.5rem] opacity-60 blur-2xl" style={{ backgroundImage: "var(--gradient-brand)" }} />
              {/* Replace this block with <img src="your-photo.jpg" alt="Kabina L" className="h-full w-full object-cover" /> */}
              <div className="relative flex h-72 w-64 flex-col items-center justify-center gap-3 rounded-[2rem] border border-border bg-card/80 backdrop-blur md:h-96 md:w-80">
                <div className="flex h-28 w-28 items-center justify-center rounded-full bg-accent text-navy"><User className="h-14 w-14" /></div>
                <p className="font-display text-2xl text-navy">Kabina L</p>
                <p className="text-sm text-muted-foreground">Your photo goes here</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <Section id="about" eyebrow="About me" title="Curious mind, practical builder.">
        <div className="grid gap-10 md:grid-cols-[1.2fr_1fr]">
          <Reveal>
            <p className="text-lg leading-relaxed text-muted-foreground">
              I'm an Information Technology student at <strong className="text-navy">KPR Institute of Engineering and Technology (KPRIET)</strong>, batch of 2025–2029, maintaining a CGPA of <strong className="text-navy">9.0</strong>. I enjoy taking ideas from a rough sketch to something people can actually use — whether that's a web app, a data dashboard or a hardware prototype.
            </p>
            <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
              I'm constantly learning, joining hackathons and tech events, and exploring where software meets real-world problems.
            </p>
          </Reveal>
          <Reveal className="grid gap-3 sm:grid-cols-2">
            {[[Code2, "Programming & software development"], [Globe, "Web development"], [BarChart3, "Data analytics"], [Brain, "AI & Machine Learning"], [ShieldCheck, "Cybersecurity & cloud"]].map(([Icon, t]) => {
              const I = Icon as typeof Code2;
              return <div key={t as string} className="flex items-center gap-3 rounded-xl border border-border bg-card p-4"><I className="h-5 w-5 shrink-0 text-rose" /><span className="text-sm font-medium text-navy">{t as string}</span></div>;
            })}
          </Reveal>
        </div>
      </Section>

      <Section id="skills" eyebrow="Technical skills" title="My toolkit.">
        <div className="grid gap-6 md:grid-cols-3">
          {[["Programming", ["C", "Java", "JavaScript", "SQL"]], ["Web Technologies", ["HTML", "CSS"]], ["Tools & Technologies", ["Microsoft Excel", "Tableau", "MATLAB"]]].map(([cat, items]) => (
            <Reveal key={cat as string} className={card}>
              <h3 className="text-xl font-semibold text-navy">{cat as string}</h3>
              <div className="mt-5 flex flex-wrap gap-2">
                {(items as string[]).map((s) => <span key={s} className="rounded-full bg-secondary px-4 py-1.5 text-sm font-medium text-navy transition hover:bg-navy hover:text-navy-foreground">{s}</span>)}
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section id="projects" eyebrow="Projects" title="Things I've built.">
        <div className="grid gap-8 md:grid-cols-2">
          {[
            { t: "Food Court App", d: "A smart canteen pre-order and table management system with QR-based token verification and real-time ordering.", tags: ["Web App", "JavaScript", "QR Verification", "Real-time"], Icon: UtensilsCrossed },
            { t: "Smart Footstep Power Generator", d: "A smart device that converts footsteps into electrical energy using piezoelectric technology for sustainable power.", tags: ["Piezoelectric", "Embedded", "Sustainability"], Icon: Zap },
          ].map(({ t, d, tags, Icon }) => (
            <Reveal key={t} className={`${card} group overflow-hidden p-0`}>
              <div className="relative flex h-48 items-center justify-center overflow-hidden" style={{ backgroundImage: "var(--gradient-brand)" }}>
                <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-lavender/40 blur-2xl" />
                <div className="absolute -bottom-12 -left-6 h-32 w-32 rounded-full bg-rose/40 blur-2xl" />
                <Icon className="relative h-20 w-20 text-navy-foreground transition-transform duration-500 group-hover:scale-110" strokeWidth={1.3} />
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-semibold text-navy">{t}</h3>
                <p className="mt-3 text-muted-foreground">{d}</p>
                <div className="mt-4 flex flex-wrap gap-2">{tags.map((g) => <span key={g} className="rounded-md bg-accent px-2.5 py-1 text-xs font-medium text-navy">{g}</span>)}</div>
                <div className="mt-6 flex flex-wrap gap-3">
                  <a href={GITHUB} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-navy px-5 py-2.5 text-sm font-medium text-navy-foreground">View Project <ArrowRight className="h-4 w-4" /></a>
                  <button onClick={() => toast("Live demo coming soon")} className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-medium text-navy">Live Demo</button>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section id="experience" eyebrow="Internship & leadership" title="Experience.">
        <Reveal className={`${card} grid gap-4 md:grid-cols-[auto_1fr]`}>
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-navy text-navy-foreground"><Briefcase /></div>
          <div>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-2xl font-semibold text-navy">Full Stack Development Intern</h3>
              <span className="rounded-full bg-secondary px-3 py-1 text-xs font-medium text-navy">4 Weeks · 2026</span>
            </div>
            <p className="mt-1 font-medium text-rose">Thiranex</p>
            <p className="mt-3 text-muted-foreground">Gained hands-on, practical exposure to full-stack development — building user interfaces, working with server-side logic and databases, and understanding how front end and back end connect to deliver complete web applications.</p>
          </div>
        </Reveal>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {[["Sweet Talkers Club", "Operations & Logistics Team", "Contributed to the planning and execution of three club events."], ["Information Technology Department", "Volunteer", "Volunteered in organizing and coordinating department-level events."]].map(([o, r, d]) => (
            <Reveal key={o} className={card}>
              <Users className="h-6 w-6 text-rose" />
              <h3 className="mt-4 text-xl font-semibold text-navy">{o}</h3>
              <p className="text-sm font-medium text-muted-foreground">{r}</p>
              <p className="mt-3 text-muted-foreground">{d}</p>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section id="certifications" eyebrow="Certifications" title="Always learning.">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {[["AWS", "Fundamentals of Machine Learning and Artificial Intelligence"], ["Cisco", "Data Analytics Essentials"], ["NSE", "Cybersecurity and Cloud Fundamentals 1.0"], ["NSE", "Next Generation Firewall 1.0"], ["Simplilearn SkillQuest", "Generative AI Literacy"], ["MATLAB", "Statistics Onramp"]].map(([i, n]) => (
            <Reveal key={n} className={card}>
              <Award className="h-6 w-6 text-[oklch(0.5_0.14_290)]" />
              <p className="mt-4 text-xs font-semibold uppercase tracking-widest text-rose">{i}</p>
              <h3 className="mt-1 text-lg font-semibold text-navy">{n}</h3>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section id="achievements" eyebrow="Achievements & participation" title="Moments I'm proud of.">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {[["HackAce 2026", "Selected among 159 teams for the final round.", true], ["PROMPT-X", "Participated in the inter-college tech event."], ["International Paper Presentation", "Participated in an international-level paper presentation."], ["Poster Presentation", "Participated in a poster presentation."], ["CodeQuest", "Participated at the intra-college level."]].map(([t, d, hl]) => (
            <Reveal key={t as string} className={hl ? "overflow-hidden rounded-2xl text-navy-foreground shadow-[var(--shadow-soft)] transition hover:-translate-y-1 sm:col-span-2 lg:col-span-1" : card}>
              <div className={hl ? "h-full p-6" : ""} style={hl ? { backgroundImage: "var(--gradient-brand)" } : undefined}>
                <Trophy className={`h-6 w-6 ${hl ? "text-lavender" : "text-rose"}`} />
                <h3 className={`mt-4 text-xl font-semibold ${hl ? "" : "text-navy"}`}>{t as string}</h3>
                <p className={`mt-2 ${hl ? "opacity-85" : "text-muted-foreground"}`}>{d as string}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section id="contact" eyebrow="Contact" title="Let's build something together.">
        <div className="grid gap-8 md:grid-cols-[1fr_1.4fr]">
          <Reveal className="space-y-4">
            <p className="text-muted-foreground">Open to internships, collaborations and conversations about tech. Reach out through any channel below.</p>
            {[[Mail, "Email", EMAIL || "Email address coming soon", EMAIL ? `mailto:${EMAIL}` : ""], [Linkedin, "LinkedIn", "kabina-l-698893380", LINKEDIN], [Github, "GitHub", "kabinaL", GITHUB]].map(([Icon, l, v, h]) => {
              const I = Icon as typeof Mail;
              const inner = <><div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent text-navy"><I className="h-5 w-5" /></div><div className="min-w-0"><p className="text-xs text-muted-foreground">{l as string}</p><p className="truncate font-medium text-navy">{v as string}</p></div></>;
              return h ? <a key={l as string} href={h as string} target="_blank" rel="noreferrer" className="flex items-center gap-4 rounded-2xl border border-border bg-card p-4 transition hover:border-lavender">{inner}</a> : <div key={l as string} className="flex items-center gap-4 rounded-2xl border border-border bg-card p-4">{inner}</div>;
            })}
          </Reveal>
          <Reveal><ContactForm /></Reveal>
        </div>
      </Section>

      <footer className="border-t border-border py-10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 sm:flex-row">
          <p className="text-sm text-muted-foreground">Designed &amp; Built by <span className="font-medium text-navy">Kabina L</span> · © {new Date().getFullYear()}</p>
          <div className="flex gap-3">
            <a href={LINKEDIN} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="text-navy transition hover:text-rose"><Linkedin className="h-5 w-5" /></a>
            <a href={GITHUB} target="_blank" rel="noreferrer" aria-label="GitHub" className="text-navy transition hover:text-rose"><Github className="h-5 w-5" /></a>
          </div>
        </div>
      </footer>
    </div>
  );
}

const schema = z.object({
  name: z.string().trim().min(1, "Please enter your name").max(100),
  email: z.string().trim().email("Please enter a valid email").max(255),
  subject: z.string().trim().min(1, "Please add a subject").max(150),
  message: z.string().trim().min(1, "Please write a message").max(1000),
});

function ContactForm() {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const r = schema.safeParse(Object.fromEntries(new FormData(form)));
    if (!r.success) {
      const errs: Record<string, string> = {};
      r.error.issues.forEach((i) => { const k = String(i.path[0]); errs[k] ??= i.message; });
      setErrors(errs);
      return;
    }
    setErrors({});
    if (EMAIL) {
      window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(r.data.subject)}&body=${encodeURIComponent(`${r.data.message}\n\n— ${r.data.name} (${r.data.email})`)}`;
    }
    toast.success("Thanks for reaching out!", { description: "Your message is ready — I'll get back to you soon." });
    form.reset();
  };
  const f = "mt-1.5 w-full rounded-xl border border-input bg-background px-4 py-3 text-sm outline-hidden transition focus:border-lavender focus:ring-3 focus:ring-ring/30";
  const field = (name: string, label: string, el: ReactNode) => (
    <label className="block text-sm font-medium text-navy">{label}{el}{errors[name] && <span className="mt-1 block text-xs text-destructive">{errors[name]}</span>}</label>
  );
  return (
    <form onSubmit={onSubmit} noValidate className="space-y-4 rounded-2xl border border-border bg-card/80 p-6 shadow-[var(--shadow-soft)] backdrop-blur md:p-8">
      <div className="grid gap-4 sm:grid-cols-2">
        {field("name", "Name", <input name="name" maxLength={100} className={f} />)}
        {field("email", "Email", <input name="email" type="email" maxLength={255} className={f} />)}
      </div>
      {field("subject", "Subject", <input name="subject" maxLength={150} className={f} />)}
      {field("message", "Message", <textarea name="message" rows={5} maxLength={1000} className={f} />)}
      <button type="submit" className="inline-flex items-center gap-2 rounded-full bg-navy px-6 py-3 text-sm font-medium text-navy-foreground transition hover:-translate-y-0.5">Send Message <Send className="h-4 w-4" /></button>
    </form>
  );
}
