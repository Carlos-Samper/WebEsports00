import { useState } from "react";
import { Link, NavLink, Outlet } from "react-router-dom";

const navItems = [
  { label: "Inicio", href: "/" },
  { label: "Roster", href: "/roster" },
  { label: "Talentos", href: "/talentos" },
  { label: "About", href: "/about" },
  { label: "Partners", href: "/partners" },
  { label: "Blog", href: "/blog" },
  { label: "Tryouts / Contacto", href: "/tryouts-contacto" },
  { label: "Player Space", href: "/login" },
];

const socialLinks = [
  { href: "#", key: "x", label: "X" },
  { href: "#", key: "instagram", label: "Instagram" },
  { href: "#", key: "youtube", label: "YouTube" },
  { href: "#", key: "tiktok", label: "TikTok" },
  { href: "#", key: "twitch", label: "Twitch" },
] as const;

const legalLinks = [
  { label: "Aviso Legal", href: "#" },
  { label: "Política de Privacidad", href: "#" },
  { label: "Política de Cookies", href: "#" },
];

const quickLinks = [
  { label: "Inicio", href: "/" },
  { label: "Roster", href: "/roster" },
  { label: "Talentos", href: "/talentos" },
  { label: "About", href: "/about" },
  { label: "Partners", href: "/partners" },
  { label: "Blog", href: "/blog" },
  { label: "Tryouts / Contacto", href: "/tryouts-contacto" },
];

type SocialIconProps = {
  kind: (typeof socialLinks)[number]["key"];
};

function SocialIcon({ kind }: SocialIconProps) {
  if (kind === "x") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true" className="size-4">
        <path d="M4 4L20 20" />
        <path d="M20 4L4 20" />
      </svg>
    );
  }

  if (kind === "instagram") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true" className="size-4">
        <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
        <circle cx="12" cy="12" r="4.2" />
        <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
      </svg>
    );
  }

  if (kind === "youtube") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true" className="size-4">
        <rect x="2.5" y="6.2" width="19" height="11.6" rx="4" />
        <path d="M10 9.3L15.3 12L10 14.7V9.3Z" fill="currentColor" stroke="none" />
      </svg>
    );
  }

  if (kind === "tiktok") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true" className="size-4">
        <path d="M14 4V13.2C14 15.3 12.3 17 10.2 17C8.4 17 7 15.6 7 13.8C7 12 8.4 10.6 10.2 10.6C10.6 10.6 11 10.7 11.4 10.8" />
        <path d="M14 4C14.8 5.6 16.2 6.8 18 7.1V9.8C16.5 9.7 15.1 9.2 14 8.4" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true" className="size-4">
      <path d="M5 4H19V14L14.4 18.5H9.3V14H5V4Z" />
      <path d="M10 8.4V12.6" />
      <path d="M14 8.4V12.6" />
    </svg>
  );
}

export function PublicLayout() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="min-h-screen bg-transparent text-primary">
      <header className="sticky top-0 z-50 border-b border-tech-grey bg-obsidian/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:h-20 sm:px-6 lg:px-8">
          <Link
            to="/"
            className="inline-flex items-center border border-transparent bg-soft-black px-3 py-2 transition-colors duration-300 hover:border-toxic hover:shadow-[0_0_15px_rgba(57,255,20,0.4)]"
          >
            <img
              src="/Logo_White_Line.png"
              alt="Taboo Gaming"
              className="h-5 w-auto object-contain sm:h-6"
            />
          </Link>

          <nav className="hidden items-center gap-6 lg:flex">
            {navItems.map((item) => (
              <NavLink
                key={item.href}
                to={item.href}
                className={({ isActive }) =>
                  [
                    "font-heading text-sm uppercase tracking-[0.12em] transition-colors relative group",
                    isActive
                      ? "text-toxic"
                      : "text-primary hover:text-toxic",
                  ].join(" ")
                }
              >
                {item.label}
                <span className="absolute -bottom-1 left-0 w-full h-[1px] bg-toxic scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300"></span>
              </NavLink>
            ))}
          </nav>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex items-center justify-center border border-tech-grey bg-soft-black px-3 py-2 font-mono text-xs uppercase tracking-[0.12em] transition-colors duration-200 hover:border-toxic lg:hidden"
            aria-label="Abrir menú"
            aria-expanded={mobileOpen}
          >
             {mobileOpen ? "[X] CERRAR" : "[+] MENÚ"}
          </button>
        </div>

        {mobileOpen && (
          <div className="border-t border-tech-grey bg-deep-black lg:hidden">
            <nav className="mx-auto flex max-w-7xl flex-col px-4 py-4 sm:px-6">
              {navItems.map((item) => (
                <NavLink
                  key={item.href}
                  to={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    [
                      "border-b border-tech-grey py-3 font-mono text-sm tracking-[0.12em] transition-colors duration-200 last:border-b-0 before:content-['>_'] before:mr-2",
                      isActive
                        ? "text-toxic"
                        : "text-primary hover:text-toxic",
                    ].join(" ")
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>
          </div>
        )}
      </header>

      <main>
        <Outlet />
      </main>

      <footer className="relative overflow-hidden border-t border-tech-grey bg-obsidian">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[1fr_0.7fr_0.8fr] lg:px-8">
          <div className="space-y-4">
            <Link to="/" className="inline-flex items-center">
              <img
                src="/Logo_White_Line.png"
                alt="Taboo Gaming"
                className="h-7 w-auto object-contain sm:h-8"
              />
            </Link>

            <p className="max-w-xl text-sm leading-7 text-muted sm:text-base font-sans">
              Somos un club que compite con hambre, convive con criterio y crece
              con método. No prometemos humo. Prometemos trabajo y ejecución.
            </p>
          </div>

          <div className="space-y-4">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-toxic sm:text-sm">
              <span className="text-muted mr-2">{"//"}</span>Navegación
            </p>
            <nav className="grid grid-cols-2 gap-x-5 gap-y-2">
              {quickLinks.map((item) => (
                <Link
                  key={item.href}
                  to={item.href}
                  className="font-mono text-xs uppercase tracking-[0.12em] text-muted transition-colors duration-200 hover:text-toxic sm:text-sm relative group w-fit"
                >
                  {item.label}
                  <span className="absolute -bottom-1 left-0 w-full h-[1px] bg-toxic scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300"></span>
                </Link>
              ))}
            </nav>
          </div>

          <div className="space-y-4 lg:justify-self-end">
            <div className="flex flex-wrap gap-2.5">
              {socialLinks.map((social) => (
                <a
                  key={social.key}
                  href={social.href}
                  aria-label={social.label}
                  className="inline-flex size-10 items-center justify-center border border-tech-grey bg-soft-black text-primary transition-colors duration-300 hover:border-toxic hover:text-toxic neon-glow-hover"
                >
                  <SocialIcon kind={social.key} />
                </a>
              ))}
            </div>

            <div className="inline-flex items-center border border-tech-grey bg-soft-black px-3 py-2 mt-4 text-xs font-mono text-muted">
              ESTADO_PROTOCOLO: <span className="text-toxic ml-2 glitch-text-shadow">ACTIVO</span>
            </div>
          </div>
        </div>

        <div className="border-t border-tech-grey">
          <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-4 text-xs text-muted sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8 font-mono">
            <span>SYS.TABOO_GAMING.v1.0 &copy; 2026</span>
            <div className="flex flex-wrap gap-x-4 gap-y-1">
              {legalLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="uppercase tracking-[0.1em] transition-colors duration-200 hover:text-toxic hover:underline decoration-1 underline-offset-4"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
