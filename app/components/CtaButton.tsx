export function CtaButton({
  children,
  onClick,
  href,
}: {
  children: React.ReactNode;
  onClick?: () => void;
  href?: string;
}) {
  const className =
    "block w-full rounded-full bg-gradient-to-r from-red-600 to-orange-500 px-6 py-4 text-center text-[15px] font-extrabold uppercase tracking-wide text-white transition-transform active:scale-[0.98] cursor-pointer animate-pulse-glow";

  if (href) {
    return (
      <a href={href} className={className}>
        {children}
      </a>
    );
  }
  return (
    <button type="button" onClick={onClick} className={className}>
      {children}
    </button>
  );
}
