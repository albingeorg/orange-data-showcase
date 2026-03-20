import { Mail, Phone, Github, Linkedin, Code2, ExternalLink } from "lucide-react";

export default function Contact() {
  return (
    <section
      id="contact"
      className="section-pad"
      style={{ background: "hsl(var(--section-dark))" }}
    >
      <div className="container mx-auto px-6 max-w-3xl text-center">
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
          className="text-base mb-10 max-w-md mx-auto reveal delay-200"
          style={{ color: "hsl(var(--section-dark-fg) / 0.6)" }}
        >
          Open to full-time roles, internships, and research collaborations in
          AI / ML / Data Engineering. Let's build something great together.
        </p>

        {/* CTA buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-12 reveal delay-300">
          <a href="mailto:georgealbin58@gmail.com" className="btn-primary">
            <Mail size={16} /> Send Email
          </a>
          <a
            href="https://www.linkedin.com/in/georgealbin"
            target="_blank"
            rel="noreferrer"
            className="btn-outline"
            style={{ borderColor: "hsl(0 0% 60%)", color: "hsl(0 0% 80%)" }}
          >
            <Linkedin size={16} /> LinkedIn
          </a>
        </div>

        {/* Contact info cards */}
        <div className="grid sm:grid-cols-2 gap-4 mb-12 reveal delay-400">
          {[
            {
              icon: <Mail size={18} />,
              label: "Email",
              value: "georgealbin58@gmail.com",
              href: "mailto:georgealbin58@gmail.com",
            },
            {
              icon: <Phone size={18} />,
              label: "Mobile",
              value: "+91 70426 41438",
              href: "tel:+917042641438",
            },
          ].map((c) => (
            <a
              key={c.label}
              href={c.href}
              className="flex items-center gap-3 p-4 rounded-2xl border transition-all duration-200"
              style={{
                background: "hsl(0 0% 100% / 0.04)",
                borderColor: "hsl(0 0% 100% / 0.1)",
                color: "hsl(var(--section-dark-fg) / 0.8)",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.borderColor =
                  "hsl(var(--brand-orange) / 0.5)")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.borderColor = "hsl(0 0% 100% / 0.1)")
              }
            >
              <span style={{ color: "hsl(var(--brand-orange))" }}>{c.icon}</span>
              <div className="text-left">
                <p className="text-xs font-medium" style={{ color: "hsl(var(--section-dark-fg) / 0.4)" }}>
                  {c.label}
                </p>
                <p className="text-sm font-medium">{c.value}</p>
              </div>
            </a>
          ))}
        </div>

        {/* Social links */}
        <div className="flex justify-center gap-6 reveal delay-500">
          {[
            { icon: <Github size={20} />, href: "https://github.com/albingeorg", label: "GitHub" },
            { icon: <Linkedin size={20} />, href: "https://www.linkedin.com/in/georgealbin", label: "LinkedIn" },
            { icon: <Code2 size={20} />, href: "https://leetcode.com/u/albinwise/", label: "LeetCode" },
          ].map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noreferrer"
              aria-label={s.label}
              className="w-11 h-11 rounded-xl flex items-center justify-center transition-all duration-200 hover:scale-110"
              style={{
                background: "hsl(0 0% 100% / 0.07)",
                color: "hsl(var(--section-dark-fg) / 0.6)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "hsl(var(--brand-orange))";
                e.currentTarget.style.color = "hsl(0 0% 100%)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "hsl(0 0% 100% / 0.07)";
                e.currentTarget.style.color = "hsl(var(--section-dark-fg) / 0.6)";
              }}
            >
              {s.icon}
            </a>
          ))}
        </div>

        {/* Footer */}
        <p
          className="mt-14 text-xs"
          style={{ color: "hsl(var(--section-dark-fg) / 0.3)" }}
        >
          © 2025 Albin George · Designed & built with care
        </p>
      </div>
    </section>
  );
}
