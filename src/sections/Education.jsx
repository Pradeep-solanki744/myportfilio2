import { EDUCATION } from "../constants/data";

export const Education = () => {
  return (
    <section
      id="education"
      className="py-20 md:py-32 px-4 md:px-6 relative overflow-hidden"
    >
      <div className="container mx-auto max-w-6xl">
        <div className="max-w-3xl mb-12 md:mb-16">
          <span className="text-primary text-xs md:text-sm font-medium tracking-wider uppercase">
            Academic Journey
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight mt-4 animate-fade-in animation-delay-500 text-foreground">
            Education &{" "}
            <span className="font-serif italic font-normal text-primary">
              learning.
            </span>
          </h2>
          <p className="mt-4 text-sm sm:text-base text-muted-foreground animate-fade-in animation-delay-200 max-w-2xl">
            A focused timeline of the qualifications that shaped my technical
            foundation.
          </p>
        </div>

        <div className="relative">
          <div className="absolute left-[19px] top-5 bottom-5 w-px bg-gradient-to-b from-primary/80 via-primary/25 to-transparent md:left-1/2 md:-translate-x-1/2" />
          <div className="space-y-5 md:space-y-6">
            {EDUCATION.map((item, index) => (
              <div
                key={index}
                className="relative grid md:grid-cols-2 gap-4 md:gap-10 animate-fade-in"
                style={{ animationDelay: `${(index + 1) * 120}ms` }}
              >
                <div className="absolute left-[13px] md:left-1/2 top-7 w-[13px] h-[13px] rounded-full bg-primary ring-4 ring-background md:-translate-x-1/2 z-10" />
                <div
                  className={`pl-12 md:pl-0 ${index % 2 === 0 ? "md:pr-12 md:text-right" : "md:col-start-2 md:pl-12"}`}
                >
                  <article className="relative glass rounded-2xl border border-primary/15 hover:border-primary/40 p-5 md:p-6 transition-all duration-300">
                    <span className="inline-block text-[10px] md:text-xs text-primary font-bold px-3 py-1.5 bg-primary/10 rounded-full mb-3 uppercase tracking-wider">
                      {item.duration}
                    </span>
                    <h3 className="text-lg md:text-xl font-bold text-foreground">
                      {item.degree}
                    </h3>
                    <h4 className="font-semibold text-sm text-primary/85 mt-2">
                      {item.institution}
                    </h4>
                    <p className="text-sm text-muted-foreground leading-relaxed mt-3">
                      {item.description}
                    </p>
                  </article>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
