export default function Heading({ children, as: Tag = 'h2', className = '' }) {
  return (
    <Tag
      className={`relative inline-block pb-3
                  text-[length:var(--text-section-title)]
                  font-bold tracking-wide text-[var(--foreground)]
                  after:absolute after:bottom-0 after:left-0
                  after:h-1 after:w-full
                  after:bg-[var(--primary)]
                  ${className}`}
    >
      {children}
    </Tag>
  );
}

