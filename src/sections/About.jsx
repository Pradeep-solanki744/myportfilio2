import { ArrowUpRight, MapPin, Sparkles } from "lucide-react";
import { HIGHLIGHTS } from "../constants/data";

export const About = () => {
  return (
    <section id="about" data-reveal className="relative overflow-hidden py-20 sm:py-24 lg:py-32">
      <div className="pointer-events-none absolute -left-40 top-1/4 h-80 w-80 rounded-full bg-primary/10 blur-[120px]" aria-hidden="true" />
      <div className="container relative z-10 mx-auto px-4 md:px-6">
        <div className="grid items-center gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-20">
          <div className="space-y-7 text-center lg:text-left">
            <div className="flex justify-center lg:justify-start">
              <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
                <Sparkles className="h-3.5 w-3.5" />
                A little about me
              </span>
            </div>

            <div className="space-y-5">
              <h2 className="text-3xl font-bold leading-tight tracking-tight text-foreground sm:text-4xl lg:text-5xl">
                I like making the web
                <span className="font-serif font-normal italic text-primary"> useful, clear, and human.</span>
              </h2>
              <p className="mx-auto max-w-xl text-sm leading-7 text-muted-foreground sm:text-base lg:mx-0">
                I’m Pradeep Solanki, a Computer Science graduate and MERN stack developer. I enjoy taking an idea from the first sketch to a responsive, working product—then refining the details that make it easier to use.
              </p>
              <p className="mx-auto max-w-xl text-sm leading-7 text-muted-foreground sm:text-base lg:mx-0">
                I learn best by building. Each project is a chance to strengthen my frontend craft, understand the full stack, and write code that stays approachable as a product grows.
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              <div className="rounded-2xl border border-border/70 bg-card/60 p-4 text-left">
                <span className="mb-2 block text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">Focus</span>
                <span className="text-sm font-semibold text-foreground">Full-stack web</span>
              </div>
              <div className="rounded-2xl border border-border/70 bg-card/60 p-4 text-left">
                <span className="mb-2 block text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">Toolkit</span>
                <span className="text-sm font-semibold text-foreground">React · Node.js</span>
              </div>
              <div className="rounded-2xl border border-border/70 bg-card/60 p-4 text-left">
                <span className="mb-2 flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground"><MapPin className="h-3 w-3" /> Based in</span>
                <span className="text-sm font-semibold text-foreground">Bengaluru, India</span>
              </div>
            </div>

            <div className="relative overflow-hidden rounded-2xl border border-primary/20 bg-gradient-to-br from-primary/10 via-card/80 to-card p-5 text-left sm:p-6">
              <span className="mb-3 block text-xs font-semibold uppercase tracking-[0.16em] text-primary">What I’m working toward</span>
              <p className="max-w-xl text-sm leading-6 text-foreground sm:text-base">
                Building thoughtful digital experiences that feel simple to use and are solid under the hood.
              </p>
              <ArrowUpRight className="absolute right-5 top-5 h-5 w-5 text-primary/70" aria-hidden="true" />
            </div>
          </div>

          <div className="relative">
            <div className="mb-5 flex items-end justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">How I work</p>
                <h3 className="mt-2 text-2xl font-bold text-foreground sm:text-3xl">The details matter.</h3>
              </div>
              <span className="hidden font-mono text-sm text-muted-foreground sm:block">01 — 04</span>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {HIGHLIGHTS.map((item, idx) => (
                <article
                  key={item.title}
                  className="glass interactive-card group min-h-44 rounded-2xl p-5 md:p-6"
                  style={{ animationDelay: `${(idx + 1) * 100}ms` }}
                >
                  <div className="mb-6 flex items-center justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-primary/15 bg-primary/10 transition-colors group-hover:bg-primary/20">
                      <item.icon className="h-5 w-5 text-primary" />
                    </span>
                    <span className="font-mono text-xs text-muted-foreground/70">0{idx + 1}</span>
                  </div>
                  <h4 className="mb-2 text-base font-semibold text-foreground">{item.title}</h4>
                  <p className="text-sm leading-6 text-muted-foreground">{item.description}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
