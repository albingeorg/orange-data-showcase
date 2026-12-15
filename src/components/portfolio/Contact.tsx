import { Mail, Phone, Github, Linkedin, Code2, MapPin, ArrowRight } from "lucide-react";

export default function Contact() {
  return (
    <section
      id="contact"
      className="section-pad relative overflow-hidden"
      style={{ background: "hsl(var(--section-dark))" }}
    >
      {/* Background decoration */}
      <div
        className="pointer-events-none absolute -top-40 -right-40 w-[500px] h-[500px] rounded-full opacity-[0.07]"
        style={{
          background: "radial-gradient(circle, hsl(var(--brand-orange)) 0%, transparent 70%)",
        }}
      />
      <div
        className="pointer-events-none absolute -bottom-20 -left-20 w-[300px] h-[300px] rounded-full opacity-[0.05]"
        style={{
          background: "radial-gradient(circle, hsl(var(--brand-amber)) 0%, transparent 70%)",
        }}
      />

      <div className="container mx-auto px-6 max-w-5xl relative z-10">
        {/* Header */}
        <div className="text-center mb-14">
          <div className="section-divider mx-auto mb-4 reveal" />
          <h2
            className="text-4xl md:text-5xl font-bold mb-4 reveal delay-100"
            style={{
              fontFamily: "'Playfair Display', serif",
              lineHeight: 1.1,
              color: "hsl(var(--section-dark-fg))",
            }}
          >
            Let's <span className="gradient-text">Connect</span>
          </h2>
          <p
            className="text-base max-w-md mx-auto reveal delay-200"
            style={{ color: "hsl(var(--section-dark-fg) / 0.55)" }}
          >
            Open to full-time roles, internships & research collaborations in AI · ML · Data Engineering
          </p>
        </div>

        {/* Main grid */}
        <div className="grid lg:grid-cols-2 gap-8 items-start">

          {/* Left — CTA card */}
          <div
            className="rounded-3xl p-8 reveal delay-200 h-full flex flex-col justify-between"
            style={{
              background: "hsl(0 0% 100% / 0.04)",
              border: "1px solid hsl(0 0% 100% / 0.09)",
            }}
          >
            <div>
              <div
                className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold mb-6"
                style={{
                  background: "hsl(var(--brand-orange) / 0.15)",
                  color: "hsl(var(--brand-orange))",
                  border: "1px solid hsl(var(--brand-orange) / 0.25)",
                }}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse" />
                Available for opportunities
              </div>

              <h3
                className="text-2xl font-bold mb-3 leading-snug"
                style={{
                  fontFamily: "'Playfair Display', serif",
                  color: "hsl(var(--section-dark-fg))",
                }}
              >
                Got a project in mind?<br />Let's make it happen.
              </h3>
              <p
                className="text-sm leading-relaxed mb-8"
                style={{ color: "hsl(var(--section-dark-fg) / 0.5)" }}
              >
                Whether it's an AI product, a data pipeline, or a research idea — I'm always excited to collaborate and build something meaningful.
              </p>

              <div className="flex flex-col sm:flex-row gap-3">
                <a href="mailto:georgealbin58@gmail.com" className="btn-primary">
                  <Mail size={15} /> Send Email
                  <ArrowRight size={14} className="ml-auto" />
                </a>
                <a
                  href="https://www.linkedin.com/in/georgealbin"
                  target="_blank"
                  rel="noreferrer"
                  className="btn-outline"
                  style={{ borderColor: "hsl(0 0% 100% / 0.2)", color: "hsl(var(--section-dark-fg) / 0.8)" }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.background = "hsl(0 0% 100% / 0.07)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.background = "transparent";
                  }}
                >
                  <Linkedin size={15} /> LinkedIn
                </a>
              </div>
            </div>

            {/* Location */}
            <div
              className="flex items-center gap-2 mt-10 pt-6 text-xs"
              style={{
                borderTop: "1px solid hsl(0 0% 100% / 0.08)",
                color: "hsl(var(--section-dark-fg) / 0.4)",
              }}
            >
              <MapPin size={13} style={{ color: "hsl(var(--brand-orange))" }} />
              Noida, Uttar Pradesh, India
            </div>
          </div>

          {/* Right — contact details + socials */}
          <div className="flex flex-col gap-4">
            {/* Contact info */}
            {[
              {
                icon: <Mail size={18} />,
                label: "Email",
                value: "georgealbin58@gmail.com",
                href: "mailto:georgealbin58@gmail.com",
                sub: "Replies within 24 hours",
              },
              {
                icon: <Phone size={18} />,
                label: "Phone",
                value: "+91 70426 41438",
                href: "tel:+917042641438",
                sub: "Mon – Fri, 10 AM – 7 PM IST",
              },
            ].map((c, i) => (
              <a
                key={c.label}
                href={c.href}
                className="group flex items-center gap-4 rounded-2xl p-5 transition-all duration-200 reveal"
                style={{
                  background: "hsl(0 0% 100% / 0.04)",
                  border: "1px solid hsl(0 0% 100% / 0.09)",
                  color: "hsl(var(--section-dark-fg))",
                  transitionDelay: `${(i + 3) * 100}ms`,
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor = "hsl(var(--brand-orange) / 0.4)";
                  (e.currentTarget as HTMLElement).style.background = "hsl(var(--brand-orange) / 0.06)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor = "hsl(0 0% 100% / 0.09)";
                  (e.currentTarget as HTMLElement).style.background = "hsl(0 0% 100% / 0.04)";
                }}
              >
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 transition-colors duration-200"
                  style={{
                    background: "hsl(var(--brand-orange) / 0.12)",
                    color: "hsl(var(--brand-orange))",
                  }}
                >
                  {c.icon}
                </div>
                <div className="min-w-0">
                  <p className="text-xs mb-0.5" style={{ color: "hsl(var(--section-dark-fg) / 0.4)" }}>
                    {c.label}
                  </p>
                  <p className="text-sm font-semibold truncate" style={{ color: "hsl(var(--section-dark-fg))" }}>
                    {c.value}
                  </p>
                  <p className="text-xs mt-0.5" style={{ color: "hsl(var(--section-dark-fg) / 0.35)" }}>
                    {c.sub}
                  </p>
                </div>
                <ArrowRight
                  size={15}
                  className="ml-auto flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity"
                  style={{ color: "hsl(var(--brand-orange))" }}
                />
              </a>
            ))}

            {/* Social links */}
            <div
              className="rounded-2xl p-5 reveal delay-500"
              style={{
                background: "hsl(0 0% 100% / 0.04)",
                border: "1px solid hsl(0 0% 100% / 0.09)",
              }}
            >
              <p className="text-xs font-medium mb-4" style={{ color: "hsl(var(--section-dark-fg) / 0.4)" }}>
                Find me on
              </p>
              <div className="flex gap-3">
                {[
                  { icon: <Github size={18} />, href: "https://github.com/albingeorg", label: "GitHub" },
                  { icon: <Linkedin size={18} />, href: "https://www.linkedin.com/in/georgealbin", label: "LinkedIn" },
                  { icon: <Code2 size={18} />, href: "https://leetcode.com/u/albinwise/", label: "LeetCode" },
                ].map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={s.label}
                    className="flex-1 flex flex-col items-center gap-2 py-3 rounded-xl transition-all duration-200 hover:scale-105 active:scale-95"
                    style={{
                      background: "hsl(0 0% 100% / 0.05)",
                      color: "hsl(var(--section-dark-fg) / 0.6)",
                      border: "1px solid hsl(0 0% 100% / 0.07)",
                    }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLElement).style.background = "hsl(var(--brand-orange))";
                      (e.currentTarget as HTMLElement).style.color = "hsl(0 0% 100%)";
                      (e.currentTarget as HTMLElement).style.borderColor = "hsl(var(--brand-orange))";
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLElement).style.background = "hsl(0 0% 100% / 0.05)";
                      (e.currentTarget as HTMLElement).style.color = "hsl(var(--section-dark-fg) / 0.6)";
                      (e.currentTarget as HTMLElement).style.borderColor = "hsl(0 0% 100% / 0.07)";
                    }}
                  >
                    {s.icon}
                    <span className="text-xs font-medium">{s.label}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <p
          className="text-center mt-14 text-xs reveal delay-500"
          style={{ color: "hsl(var(--section-dark-fg) / 0.25)" }}
        >
          © 2026 Albin George · Designed & built with care
        </p>
      </div>
    </section>
  );
}
