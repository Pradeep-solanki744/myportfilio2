import { ArrowRight, BriefcaseBusiness, Clock3, MapPin } from "lucide-react";

export const Availability = () => {
  return (
    <section
      id="availability"
      data-reveal
      className="py-16 md:py-24 px-4 md:px-6 relative overflow-hidden"
    >
      <div className="absolute inset-x-0 top-1/2 h-48 -translate-y-1/2 bg-primary/5 blur-3xl" />

      <div className="container mx-auto max-w-6xl relative z-10">
        <div className="glass-strong rounded-3xl border border-primary/25 p-6 sm:p-8 md:p-12 overflow-hidden relative">
          <div className="absolute -right-24 -top-24 w-64 h-64 rounded-full bg-primary/10 blur-3xl" />

          <div className="grid lg:grid-cols-[1fr_auto] gap-8 items-center relative">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-green-500/25 bg-green-500/10 px-4 py-2 text-xs font-bold uppercase tracking-wider text-green-400 mb-6">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="absolute inset-0 rounded-full bg-green-500 animate-ping opacity-60" />
                  <span className="relative h-2.5 w-2.5 rounded-full bg-green-500" />
                </span>
                Available for opportunities
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight max-w-3xl">
                Let’s create something{" "}
                <span className="font-serif italic font-normal text-primary">
                  meaningful.
                </span>
              </h2>
              <p className="mt-5 max-w-2xl text-sm md:text-base text-muted-foreground leading-relaxed">
                Open to full-time roles, internships, and freelance projects.
                I’m ready to build reliable, responsive, and user-focused web applications.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <div className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface/50 px-4 py-3 text-sm text-muted-foreground">
                  <BriefcaseBusiness className="h-4 w-4 text-primary" />
                  Full-time & freelance
                </div>
                <div className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface/50 px-4 py-3 text-sm text-muted-foreground">
                  <Clock3 className="h-4 w-4 text-primary" />
                  Quick response
                </div>
                <div className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface/50 px-4 py-3 text-sm text-muted-foreground">
                  <MapPin className="h-4 w-4 text-primary" />
                  Bengaluru / Remote
                </div>
              </div>
            </div>

            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-3 rounded-full bg-primary px-7 py-4 text-primary-foreground font-semibold shadow-lg shadow-primary/25 hover:bg-primary/90 transition-all duration-300"
            >
              Start a conversation
              <ArrowRight className="h-5 w-5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
