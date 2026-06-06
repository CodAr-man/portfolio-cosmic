import { cn } from "../lib/cn";

type PillButtonProps = {
  label: string;
  onClick?: () => void;
  href?: string;
  icon?: string;
  variant?: "solid" | "outline";
  className?: string;
};

export function PillButton({
  label,
  onClick,
  href,
  icon,
  variant = "outline",
  className,
}: PillButtonProps) {
  const content = (
    <>
      <span className="absolute inset-[-2px] rounded-full accent-gradient opacity-0 transition duration-300 group-hover:opacity-100" />
      <span
        className={cn(
          "relative inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm transition duration-300",
          variant === "solid"
            ? "bg-text-primary text-bg group-hover:bg-bg group-hover:text-text-primary"
            : "border-2 border-stroke bg-bg text-text-primary group-hover:border-transparent",
          className,
        )}
      >
        {label}
        {icon ? <span aria-hidden="true">{icon}</span> : null}
      </span>
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        className="group relative inline-flex transition duration-300 hover:scale-105"
        target={href.startsWith("http") ? "_blank" : undefined}
        rel={href.startsWith("http") ? "noreferrer" : undefined}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      className="group relative inline-flex transition duration-300 hover:scale-105"
    >
      {content}
    </button>
  );
}
