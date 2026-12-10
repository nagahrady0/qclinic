
export default function Reveal({
  children,
  animation = "fade-up",
  delay = 0,
  className = "",
  once,
}) {
  return (
    <div
      data-aos={animation}
      data-aos-delay={delay}
      {...(once !== undefined ? { "data-aos-once": String(once) } : {})}
      className={className}
      suppressHydrationWarning
    >
      {children}
    </div>
  );
}