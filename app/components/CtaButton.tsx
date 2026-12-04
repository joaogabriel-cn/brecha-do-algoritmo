export function CtaButton({
  children,
  onClick,
  href,
  compact = false,
}: {
  children: React.ReactNode;
  onClick?: () => void;
  href?: string;
  compact?: boolean; // barra fixa da oferta: uma linha só, ao lado do preço
}) {
  // Botão primário do Instagram: azul sólido, sem brilho nem pulsação.
  const className = `flex min-h-12 w-full items-center justify-center rounded-xl bg-ig-blue py-3 text-center font-bold text-white transition-[background-color,transform] duration-150 hover:bg-ig-blue-press active:scale-[0.97] active:bg-ig-blue-press cursor-pointer ${
    compact ? "whitespace-nowrap px-3 text-[13px] tracking-normal" : "px-5 text-[15px] tracking-wide"
  }`;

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
