import { Link } from "react-router-dom";

type ButtonProps = {
  children: React.ReactNode;
  to?: string;
  variant?: "primary" | "secondary" | "premium";
  className?: string;
  type?: "button" | "submit" | "reset";
};

export function Button({
  children,
  to,
  variant = "primary",
  className = "",
  type = "button",
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center min-h-12 border border-transparent px-8 py-3 font-heading text-sm font-semibold uppercase tracking-[0.15em] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-toxic focus-visible:ring-offset-2 focus-visible:ring-offset-obsidian relative group overflow-hidden";

  const variants = {
    primary:
      "bg-toxic text-obsidian hover:bg-[#4aff25] neon-glow-hover",
    secondary:
      "border-toxic text-primary hover:text-toxic neon-glow-hover",
    premium:
      "bg-white/10 text-primary border-white/20 hover:border-white/40",
  };

  if (to) {
    return (
      <Link
        to={to}
        className={[base, variants[variant], className].join(" ")}
      >
        {children}
      </Link>
    );
  }

  return (
    <button
      type={type}
      className={[base, variants[variant], className].join(" ")}
    >
      {children}
    </button>
  );
}
