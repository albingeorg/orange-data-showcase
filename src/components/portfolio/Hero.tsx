import { useRef } from "react";
import heroBg from "@/assets/hero-bg.jpg";
import profilePhoto from "@/assets/profile.jpg";
import { Github, Linkedin, Mail, ChevronDown, Code2 } from "lucide-react";

export default function Hero() {
  const photoRef = useRef<HTMLDivElement>(null);

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = photoRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    const ry = x * 18;
    const rx = -y * 18;
    el.style.setProperty("--rx", `${rx}deg`);
    el.style.setProperty("--ry", `${ry}deg`);
    el.style.transform = `translateY(-6px) rotateX(${rx}deg) rotateY(${ry}deg) scale(1.03)`;
    el.style.animationPlayState = "paused";
  };

  const handleLeave = () => {
    const el = photoRef.current;
    if (!el) return;
    el.style.setProperty("--rx", `0deg`);
    el.style.setProperty("--ry", `0deg`);
    el.style.transform = "";
    el.style.animationPlayState = "running";
  };

  const scrollDown = () =>
    document.querySelector("#about")?.scrollIntoView({ behavior: "smooth" });

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(135deg, hsl(24 95% 53% / 0.06) 0%, hsl(0 0% 100%) 50%, hsl(38 92% 50% / 0.05) 100%)",
          }}
        />
        <img
          src={heroBg}
          alt=""
          className="absolute bottom-0 left-0 w-full opacity-15 object-cover h-64 pointer-events-none select-none"
        />
      </div>

      <div className="container mx-auto px-6 pt-24 pb-28 relative z-10">
        <div className="flex flex-col-reverse lg:flex-row items-center gap-12 lg:gap-16 max-w-5xl mx-auto">

          {/* ── Left: Text content ── */}
          <div className="flex-1 min-w-0">
            {/* Label */}
            <div
              className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold mb-6 reveal"
              style={{
                background: "hsl(var(--brand-orange-light))",
                color: "hsl(var(--brand-orange-dark))",
                border: "1px solid hsl(var(--brand-orange) / 0.25)",
              }}
            >
              <span
                className="w-2 h-2 rounded-full animate-pulse"
                style={{ background: "hsl(var(--brand-orange))" }}
              />
              Open to Opportunities · AI/ML Engineer
            </div>

            {/* Name */}
            <h1
              className="font-bold mb-4 reveal delay-100"
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "clamp(2.8rem, 5vw, 4.5rem)",
                lineHeight: 1.08,
                letterSpacing: "-0.02em",
              }}
            >
              Albin{" "}
              <span className="gradient-text">George</span>
            </h1>

            {/* Tagline */}
            <p
              className="text-xl md:text-2xl font-light mb-6 reveal delay-200"
              style={{ color: "hsl(var(--muted-foreground))" }}
            >
              Data Scientist · AI/ML Engineer · LLM Builder
            </p>

            {/* Bio */}
            <p
              className="text-base md:text-lg leading-relaxed mb-8 max-w-xl reveal delay-300"
              style={{ color: "hsl(var(--foreground) / 0.7)" }}
            >
              B.Tech CSE student at Bennett University (GPA 9.58 / 10) specialising
              in machine learning, RAG pipelines, and scalable data engineering.
              Previously interned at NIC & Celebel Technology.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4 mb-10 reveal delay-400">
              <a href="#projects" className="btn-primary">
                View Projects
              </a>
              <a
                href="https://github.com/albingeorg"
                target="_blank"
                rel="noreferrer"
                className="btn-outline"
              >
                <Github size={16} /> GitHub
              </a>
            </div>

            {/* Social links */}
            <div className="flex items-center gap-5 reveal delay-500">
              {[
                {
                  icon: <Github size={18} />,
                  href: "https://github.com/albingeorg",
                  label: "GitHub",
                },
                {
                  icon: <Linkedin size={18} />,
                  href: "https://www.linkedin.com/in/georgealbin",
                  label: "LinkedIn",
                },
                {
                  icon: <Mail size={18} />,
                  href: "mailto:georgealbin58@gmail.com",
                  label: "Email",
                },
                {
                  icon: <Code2 size={18} />,
                  href: "https://leetcode.com/u/albinwise/",
                  label: "LeetCode",
                },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={s.label}
                  className="transition-all duration-200 hover:scale-110"
                  style={{ color: "hsl(var(--muted-foreground))" }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.color = "hsl(var(--brand-orange))")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.color = "hsl(var(--muted-foreground))")
                  }
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* ── Right: Profile photo (3D pop) ── */}
          <div className="flex-shrink-0 reveal delay-200 photo-3d-wrap">
            <div
              ref={photoRef}
              className="photo-3d relative"
              onMouseMove={handleMove}
              onMouseLeave={handleLeave}
              style={{ transformStyle: "preserve-3d" }}
            >
              {/* Spinning conic ring behind */}
              <div
                className="photo-ring absolute -inset-4 rounded-3xl opacity-70"
                style={{
                  background:
                    "conic-gradient(from 0deg, hsl(var(--brand-orange)), hsl(var(--brand-amber)), transparent 40%, hsl(var(--brand-orange)) 80%)",
                  filter: "blur(14px)",
                  transform: "translateZ(-40px)",
                }}
              />
              {/* Pulsing orange glow */}
              <div
                className="photo-glow absolute -bottom-6 -right-6 w-32 h-32 rounded-full blur-2xl"
                style={{ background: "hsl(var(--brand-orange))", transform: "translateZ(-20px)" }}
              />
              <div
                className="photo-glow absolute -top-6 -left-6 w-20 h-20 rounded-full blur-xl opacity-70"
                style={{ background: "hsl(var(--brand-amber))", transform: "translateZ(-20px)" }}
              />

              {/* Corner gradient accent */}
              <div
                className="absolute -inset-2 rounded-2xl opacity-50"
                style={{
                  background:
                    "linear-gradient(135deg, hsl(var(--brand-orange)), hsl(var(--brand-amber)), transparent 60%)",
                  transform: "translateZ(10px)",
                }}
              />

              {/* Photo (popped forward) */}
              <div
                className="photo-3d-inner relative w-56 h-64 md:w-72 md:h-80 lg:w-80 lg:h-96 rounded-2xl overflow-hidden"
                style={{
                  boxShadow:
                    "0 30px 60px -20px hsl(var(--brand-orange) / 0.45), 0 18px 40px -15px hsl(0 0% 0% / 0.25)",
                  border: "4px solid hsl(0 0% 100%)",
                }}
              >
                <img
                  src={profilePhoto}
                  alt="Albin George"
                  className="w-full h-full object-cover object-top pointer-events-none select-none"
                  draggable={false}
                />
                {/* Sheen sweep */}
                <div
                  className="absolute inset-0 pointer-events-none opacity-40 mix-blend-overlay"
                  style={{
                    background:
                      "linear-gradient(120deg, transparent 30%, hsl(0 0% 100% / 0.35) 50%, transparent 70%)",
                  }}
                />
              </div>

              {/* Floating badge chips (parallax depth) */}
              <div
                className="absolute -left-6 top-6 rounded-xl px-3 py-1.5 text-xs font-semibold bg-white shadow-lg"
                style={{
                  color: "hsl(var(--brand-orange-dark))",
                  border: "1px solid hsl(var(--brand-orange) / 0.25)",
                  transform: "translateZ(70px)",
                }}
              >
                ⚡ AI / ML
              </div>
              <div
                className="absolute -right-5 bottom-10 rounded-xl px-3 py-1.5 text-xs font-semibold bg-white shadow-lg"
                style={{
                  color: "hsl(var(--brand-orange-dark))",
                  border: "1px solid hsl(var(--brand-orange) / 0.25)",
                  transform: "translateZ(70px)",
                }}
              >
                🧠 LLM · RAG
              </div>
            </div>
          </div>


        </div>
      </div>

      {/* Stats bar */}
      <div className="absolute bottom-0 left-0 right-0 z-10 border-t border-border bg-white/80 backdrop-blur-md">
        <div className="container mx-auto px-6 py-4 grid grid-cols-3 gap-6 text-center">
          {[
            { val: "9.58", label: "GPA / 10" },
            { val: "3+", label: "Projects Shipped" },
            { val: "Dean's List", label: "4× Semesters" },
          ].map((s) => (
            <div key={s.label}>
              <div className="text-xl font-bold gradient-text">{s.val}</div>
              <div
                className="text-xs font-medium"
                style={{ color: "hsl(var(--muted-foreground))" }}
              >
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll cue */}
      <button
        onClick={scrollDown}
        className="absolute right-8 bottom-20 hidden md:flex flex-col items-center gap-1 text-xs font-medium transition-opacity hover:opacity-70"
        style={{ color: "hsl(var(--muted-foreground))" }}
      >
        <span style={{ writingMode: "vertical-lr" }}>Scroll</span>
        <ChevronDown size={14} className="animate-bounce" />
      </button>
    </section>
  );
}
