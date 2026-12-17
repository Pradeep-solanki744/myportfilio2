import { Award, GraduationCap } from "lucide-react";
import { CERTIFICATIONS, EDUCATION } from "../constants/data";

export const Education = () => {
  return (
    <section
      id="education"
      data-reveal
      className="py-20 md:py-32 px-4 md:px-6 relative overflow-hidden"
    >
      <div className="container mx-auto max-w-6xl">
        <div className="max-w-3xl mb-12 md:mb-16">
          <span className="text-primary text-xs md:text-sm font-medium tracking-wider uppercase">
            Academic & Professional Learning
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight mt-4 animate-fade-in animation-delay-500 text-foreground">
            Education &{" "}
            <span className="font-serif italic font-normal text-primary">
              Certifications.
            </span>
          </h2>
          <p className="mt-4 text-sm sm:text-base text-muted-foreground animate-fade-in animation-delay-200 max-w-2xl">
            Degrees, institutions, and passing years, along with relevant
            professional certifications.
          </p>
        </div>

        <div className="relative">
          <div className="absolute left-[19px] top-5 bottom-5 w-px bg-gradient-to-b from-primary/80 via-primary/25 to-transparent md:left-1/2 md:-translate-x-1/2" />
          <div className="space-y-5 md:space-y-6">
            {EDUCATION.map((item, index) => (
              <div
                key={index}
                data-reveal
                className="relative grid md:grid-cols-2 gap-4 md:gap-10 animate-fade-in"
                style={{ animationDelay: `${(index + 1) * 120}ms` }}
              >
                <div className="absolute left-[13px] md:left-1/2 top-7 w-[13px] h-[13px] rounded-full bg-primary ring-4 ring-background md:-translate-x-1/2 z-10" />
                <div
                  className={`pl-12 md:pl-0 ${index % 2 === 0 ? "md:pr-12 md:text-right" : "md:col-start-2 md:pl-12"}`}
                >
                  <article className="relative glass interactive-card rounded-2xl border border-primary/15 hover:border-primary/40 p-5 md:p-6">
                    <h3 className="text-lg md:text-xl font-bold text-foreground">
                      {item.degree}
                    </h3>
                    <div className="mt-4 grid gap-3 sm:grid-cols-2">
                      <div>
                        <span className="block text-[10px] uppercase tracking-wider text-muted-foreground">
                          College / Institution
                        </span>
                        <h4 className="mt-1 text-sm font-semibold text-primary/85">
                          {item.institution}
                        </h4>
                      </div>
                      <div>
                        <span className="block text-[10px] uppercase tracking-wider text-muted-foreground">
                          Passing Year
                        </span>
                        <p className="mt-1 inline-flex items-center gap-1.5 text-sm font-semibold text-foreground">
                          <GraduationCap className="h-4 w-4 text-primary" />
                          {item.passingYear}
                        </p>
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed mt-3">
                      {item.description}
                    </p>
                  </article>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 md:mt-16">
          <div className="mb-5 flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <Award className="h-5 w-5" />
            </span>
            <h3 className="text-xl md:text-2xl font-bold text-foreground">
              Relevant Certifications
            </h3>
          </div>

          {CERTIFICATIONS.length > 0 ? (
            <div className="grid gap-4 sm:grid-cols-2">
              {CERTIFICATIONS.map((certification) => (
                <article
                  key={`${certification.name}-${certification.issuer}`}
                  className="glass rounded-2xl border border-primary/15 p-5"
                >
                  <h4 className="font-semibold text-foreground">
                    {certification.name}
                  </h4>
                  <p className="mt-2 text-sm text-muted-foreground">
                    {certification.issuer}
                    {certification.year ? ` · ${certification.year}` : ""}
                  </p>
                </article>
              ))}
            </div>
          ) : (
            <p className="glass rounded-2xl border border-border p-5 text-sm text-muted-foreground">
              No certifications listed yet.
            </p>
          )}
        </div>
      </div>
    </section>
  );
};

export default Education;
