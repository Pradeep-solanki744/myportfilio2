import { ArrowRight, Quote } from "lucide-react";
import { TESTIMONIALS } from "../constants/data";

export const Testimonials = () => {
  return (
    <section
      id="testimonials"
      data-reveal
      className="py-20 md:py-28 px-4 md:px-6 relative overflow-hidden"
    >
      <div className="absolute right-0 top-1/4 h-64 w-64 rounded-full bg-primary/5 blur-3xl" />

      <div className="container mx-auto max-w-6xl relative z-10">
        <div className="mx-auto mb-12 max-w-3xl text-center md:mb-14">
          <span className="text-secondary-foreground text-xs md:text-sm font-medium tracking-wider uppercase">
            Kind words
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
            Testimonials &{" "}
            <span className="font-serif italic font-normal text-primary">
              feedback.
            </span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm md:text-base text-muted-foreground">
            Genuine perspectives from the people I’ve worked with.
          </p>
        </div>

        {TESTIMONIALS.length > 0 ? (
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {TESTIMONIALS.map((testimonial) => (
              <article
                key={`${testimonial.name}-${testimonial.role}`}
                className="glass interactive-card rounded-3xl border border-primary/15 p-6 md:p-8"
              >
                <Quote
                  aria-hidden="true"
                  className="h-8 w-8 text-primary/70"
                />
                <blockquote className="mt-5 text-sm md:text-base leading-relaxed text-foreground">
                  “{testimonial.quote}”
                </blockquote>
                <div className="mt-7 border-t border-border pt-5">
                  <p className="font-semibold text-foreground">
                    {testimonial.name}
                  </p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {[testimonial.role, testimonial.company, testimonial.relationship]
                      .filter(Boolean)
                      .join(" · ")}
                  </p>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="glass mx-auto max-w-3xl rounded-3xl border border-primary/15 p-8 text-center md:p-12">
            <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
              <Quote className="h-7 w-7" />
            </span>
            <h3 className="mt-5 text-xl font-semibold text-foreground">
              No testimonials published yet
            </h3>
            <p className="mx-auto mt-3 max-w-xl text-sm md:text-base leading-relaxed text-muted-foreground">
              This space is reserved for genuine feedback from clients,
              colleagues, and mentors, shared with their permission.
            </p>
            <a
              href="#contact"
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
            >
              Get in touch
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        )}
      </div>
    </section>
  );
};
