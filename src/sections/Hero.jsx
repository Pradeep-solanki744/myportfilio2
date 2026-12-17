import {
  ArrowRight,
  ChevronDown,
  Github,
  Instagram,
  Linkedin,
  Twitter,
  Facebook,
  Download,
} from "lucide-react";
import { AnimatedBorderButton } from "../components/AnimatedBorderButton";
import { SKILLS } from "../constants/data";

export const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Bg */}
      <div className="absolute inset-0 bg-transparent">
        <div
          className="absolute inset-0 opacity-[0.12] pointer-events-none"
          aria-hidden="true"
        >
          <div className="absolute inset-0 bg-[linear-gradient(to_right,color-mix(in_srgb,var(--color-primary)_18%,transparent)_1px,transparent_1px),linear-gradient(to_bottom,color-mix(in_srgb,var(--color-primary)_18%,transparent)_1px,transparent_1px)] bg-[size:72px_72px]" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background/35" />
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 md:px-6 pt-24 md:pt-32 pb-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-10 md:gap-12 items-center">
          {/* Left Column - Text Content */}
          <div className="space-y-6 md:space-y-8 text-center lg:text-left">
            <div className="animate-fade-in flex justify-center lg:justify-start">
              <span className="inline-flex items-center gap-2 border border-primary/25 bg-background/60 backdrop-blur-md px-4 py-2 rounded-full text-xs md:text-sm text-primary">
                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                Pradeep Solanki · Full-Stack Developer
              </span>
            </div>

            {/* Headline */}
            <div className="space-y-5">
              <p className="text-sm uppercase tracking-[0.22em] text-primary font-semibold animate-fade-in animation-delay-100">
                MERN Stack · React · Node.js
              </p>
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-[68px] font-bold leading-[1.04] tracking-tight animate-fade-in animation-delay-100">
                I build digital
                <br />
                <span className="text-primary">products that work.</span>
              </h1>
              <p className="text-base md:text-lg text-muted-foreground max-w-xl mx-auto lg:mx-0 animate-fade-in animation-delay-200 leading-relaxed">
                Full-stack developer focused on building fast, accessible, and
                scalable web experiences that solve real business problems.
              </p>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row flex-wrap justify-center lg:justify-start gap-4 animate-fade-in animation-delay-300">
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-8 py-4 text-lg font-medium text-primary-foreground shadow-lg shadow-primary/25 transition-all duration-300 hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                Contact Me
                <ArrowRight className="w-5 h-5" />
              </a>
              <AnimatedBorderButton
                as="a"
                href="/Pradeep_updateResume.pdf"
                download="Pradeep_updateResume.pdf"
                className="w-full sm:w-auto"
              >
                <Download className="w-5 h-5" />
                Download CV
              </AnimatedBorderButton>
            </div>

            {/* Social Links */}
            <div className="flex items-center justify-center lg:justify-start gap-4 animate-fade-in animation-delay-400">
              <span className="text-sm text-muted-foreground hidden sm:inline-block">
                Follow me:{" "}
              </span>
              {[
                {
                  icon: Github,
                  href: "https://github.com/Pradeep-solanki744",
                  label: "GitHub",
                },
                {
                  icon: Linkedin,
                  href: "https://www.linkedin.com/in/pradeep763/",
                  label: "LinkedIn",
                },
                {
                  icon: Instagram,
                  href: "https://www.instagram.com/_i_am__pradeep/",
                  label: "Instagram",
                },
                {
                  icon: Facebook,
                  href: "https://www.facebook.com/profile.php?id=61589694833681",
                  label: "Facebook",
                },
                {
                  icon: Twitter,
                  href: "https://x.com/Pradeep79754411",
                  label: "X",
                },
              ].map((social, idx) => (
                <a
                  key={idx}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Visit my ${social.label} profile`}
                  className="p-2 rounded-full glass hover:bg-primary/10 hover:text-primary transition-all duration-300"
                >
                  {<social.icon className="w-5 h-5" />}
                </a>
              ))}
            </div>
          </div>
          {/* Right Column - Profile Image */}
          <div className="relative animate-fade-in animation-delay-300 mt-8 lg:mt-0">
            {/* Profile Image */}
            <div className="relative w-[min(76vw,300px)] sm:w-[360px] md:w-[420px] aspect-square mx-auto">
              <div className="absolute inset-0 rounded-full border border-primary/30 bg-primary/10 shadow-[0_0_60px_rgba(32,178,166,0.18)]" />
              <div className="absolute inset-3 rounded-full overflow-hidden border-4 border-background/80 bg-card">
                <img
                  src="/profile-photo.png"
                  alt="Pradeep Solanki"
                  fetchPriority="high"
                  className="w-full h-full object-cover object-top scale-[1.08]"
                />
              </div>

              {/* Availability Badge */}
              <div className="absolute left-1/2 -translate-x-1/2 -bottom-5 sm:-bottom-6 z-20 px-3 py-2 md:px-4 md:py-2.5 rounded-full bg-background/95 border border-primary/30 shadow-[0_12px_30px_rgba(0,0,0,0.28)] backdrop-blur-xl whitespace-nowrap">
                <div className="flex items-center gap-2">
                  <span className="relative flex w-2 h-2 md:w-2.5 md:h-2.5">
                    <span className="absolute inset-0 rounded-full bg-green-500 animate-ping opacity-50" />
                    <span className="relative w-full h-full rounded-full bg-green-500" />
                  </span>
                  <span className="text-xs md:text-sm font-medium text-foreground">
                    Open to opportunities
                  </span>
                </div>
              </div>
              {/* Stats Badge */}
              <div className="absolute -top-2 -left-2 md:-top-4 md:-left-4 glass rounded-xl px-3 py-2 md:px-4 md:py-3 animate-float animation-delay-500 scale-90 md:scale-100">
                <div className="text-xl md:text-2xl font-bold text-primary">
                  5+
                </div>
                <div className="text-[10px] md:text-xs text-muted-foreground">
                  Projects built
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Skills Section */}
        <div className="mt-16 md:mt-20 animate-fade-in animation-delay-600">
          <p className="text-sm text-muted-foreground mb-6 text-center">
            Technologies I work with
          </p>
          <div className="relative overflow-hidden">
            <div
              className="absolute left-0 top-0 bottom-0 w-16 md:w-32
             bg-gradient-to-r from-background to-transparent z-10"
            />
            <div
              className="absolute right-0 top-0 bottom-0 w-16 md:w-32
             bg-gradient-to-l from-background to-transparent z-10"
            />
            <div className="flex animate-marquee">
              {[...SKILLS, ...SKILLS].map((skill, idx) => (
                <div
                  key={idx}
                  className="flex-shrink-0 px-4 md:px-8 py-2 md:py-4"
                >
                  <span className="text-lg md:text-xl font-semibold text-muted-foreground/50 hover:text-muted-foreground transition-colors">
                    {skill}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div
        className="absolute bottom-4 md:bottom-8 left-1/2 -translate-x-1/2 
      animate-fade-in animation-delay-800 hidden md:block"
      >
        <a
          href="#about"
          className="flex flex-col items-center gap-2 text-muted-foreground hover:text-primary transition-colors group"
        >
          <span className="text-xs uppercase tracking-wider">Scroll</span>
          <ChevronDown className="w-6 h-6 animate-bounce" />
        </a>
      </div>
    </section>
  );
};
