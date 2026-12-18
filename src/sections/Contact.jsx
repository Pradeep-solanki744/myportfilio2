import {
  ArrowUpRight,
  CheckCircle,
  AlertCircle,
  MessageCircle,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/Button";
import { useState } from "react";
import { CONTACT_INFO } from "../constants/data";

export const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isLoading, setIsLoading] = useState(false);
  const [submitStatus, setSubmitStatus] = useState({
    type: null, // 'success' or 'error'
    message: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    handleSend("direct");
  };

  const handleSend = async (method) => {
    setIsLoading(true);
    setSubmitStatus({ type: null, message: "" });

    const messageContent = `Name: ${formData.name}\nEmail: ${formData.email}\nMessage: ${formData.message}`;
    const encodedMessage = encodeURIComponent(messageContent);
    const phoneNumber = "917895490297";

    try {
      if (method === "direct") {
        // Trigger WhatsApp
        window.open(`https://wa.me/${phoneNumber}?text=${encodedMessage}`, "_blank", "noopener,noreferrer");
        
        setSubmitStatus({
          type: "success",
          message: "Opening WhatsApp...",
        });
      }

      // Keep form data for reference if needed, or clear it if successful
      // setFormData({ name: "", email: "", message: "" });
    } catch (err) {
      console.error("Submission error:", err);
      setSubmitStatus({
        type: "error",
        message: err.message || "Failed to send message. Please try again later.",
      });
    } finally {
      setIsLoading(false);
    }
  };
  return (
    <section id="contact" data-reveal className="relative overflow-hidden py-20 sm:py-24 lg:py-32">
      <div className="pointer-events-none absolute -right-32 top-1/4 h-96 w-96 rounded-full bg-primary/10 blur-[130px]" aria-hidden="true" />
      <div className="pointer-events-none absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-highlight/5 blur-[110px]" aria-hidden="true" />

      <div className="container relative z-10 mx-auto px-4 md:px-6">
        <div className="mb-12 grid gap-6 lg:mb-16 lg:grid-cols-[1fr_auto] lg:items-end">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
              <Sparkles className="h-3.5 w-3.5" />
              Get in touch
            </span>
            <h2 className="mt-5 text-3xl font-bold leading-tight tracking-tight text-foreground sm:text-4xl lg:text-5xl">
              Have an idea?
              <span className="font-serif font-normal italic text-primary"> Let’s make it real.</span>
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base">
              Tell me a little about what you’re building, the challenge you’re solving, or the opportunity you have in mind. I’ll get back to you as soon as I can.
            </p>
          </div>
          <div className="hidden items-center gap-3 rounded-2xl border border-border/70 bg-card/60 px-4 py-3 lg:flex">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute h-full w-full animate-ping rounded-full bg-green-500 opacity-50" />
              <span className="relative h-2.5 w-2.5 rounded-full bg-green-500" />
            </span>
            <span className="text-sm font-medium text-foreground">Open to new conversations</span>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-8">
          <aside className="flex flex-col justify-between rounded-3xl border border-primary/20 bg-gradient-to-br from-primary/10 via-card/80 to-card p-6 sm:p-8 lg:p-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">Contact details</p>
              <h3 className="mt-3 text-2xl font-bold text-foreground sm:text-3xl">Let’s start a conversation.</h3>
              <p className="mt-3 text-sm leading-6 text-muted-foreground">Prefer email or a quick call? Reach out directly using any of the options below.</p>
              <div className="mt-8 space-y-3">
                {CONTACT_INFO.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    target={item.label === "Location" ? "_blank" : undefined}
                    rel={item.label === "Location" ? "noopener noreferrer" : undefined}
                    className="group flex min-w-0 items-center gap-4 rounded-2xl border border-border/60 bg-background/40 p-4 transition-colors hover:border-primary/30 hover:bg-background/70"
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary/20">
                      <item.icon className="h-5 w-5" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-xs font-medium text-muted-foreground">{item.label}</span>
                      <span className="mt-1 block truncate text-sm font-semibold text-foreground sm:text-base">{item.value}</span>
                    </span>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-muted-foreground transition-colors group-hover:text-primary" />
                  </a>
                ))}
              </div>
            </div>
            <p className="mt-8 border-t border-border/60 pt-5 text-xs leading-5 text-muted-foreground">
              Based in Bengaluru, Karnataka <span className="mx-1 text-primary">·</span> Available for remote collaboration
            </p>
          </aside>

          <div className="glass rounded-3xl border border-border/70 p-5 sm:p-7 md:p-9">
            <div className="mb-7 flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">Send a message</p>
                <h3 className="mt-2 text-xl font-bold text-foreground sm:text-2xl">What can I help with?</h3>
              </div>
              <span className="hidden h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary sm:flex">
                <MessageCircle className="h-5 w-5" />
              </span>
            </div>

            <form className="space-y-5" onSubmit={handleSubmit}>
              <div className="grid gap-5 sm:grid-cols-2">
                <div className="space-y-2">
                  <label htmlFor="name" className="block text-sm font-medium text-foreground">Your name</label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    placeholder="e.g. Alex Morgan"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full min-w-0 rounded-xl border border-border bg-background/60 px-4 py-3 text-sm text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="block text-sm font-medium text-foreground">Email address</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full min-w-0 rounded-xl border border-border bg-background/60 px-4 py-3 text-sm text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="message" className="block text-sm font-medium text-foreground">Your message</label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="A few details about your project or question..."
                  className="w-full min-w-0 resize-y rounded-xl border border-border bg-background/60 px-4 py-3 text-sm text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
                />
              </div>

              <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center">
                <Button
                  type="submit"
                  size="lg"
                  className="w-full bg-primary px-7 font-semibold text-primary-foreground hover:bg-primary/90 sm:w-auto"
                  disabled={isLoading || !formData.name || !formData.email || !formData.message}
                >
                  <MessageCircle className="h-5 w-5" />
                  Continue in WhatsApp
                </Button>
                <span className="text-center text-xs text-muted-foreground sm:text-left">Your message opens in WhatsApp for you to send.</span>
              </div>

              {submitStatus.type && (
                <div
                  role="status"
                  className={`flex items-center gap-3 rounded-xl border p-3 text-sm ${
                    submitStatus.type === "success"
                      ? "border-green-500/20 bg-green-500/10 text-green-600 dark:text-green-400"
                      : "border-red-500/20 bg-red-500/10 text-red-600 dark:text-red-400"
                  }`}
                >
                  {submitStatus.type === "success" ? (
                    <CheckCircle className="h-5 w-5 shrink-0" />
                  ) : (
                    <AlertCircle className="h-5 w-5 shrink-0" />
                  )}
                  <p className="font-medium">{submitStatus.message}</p>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
