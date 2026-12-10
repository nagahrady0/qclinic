export default function ContentWrapper({ children, className = '' , id , style={}}) {
  return (
    <section className={`
                    mx-auto 
                    max-w-5xl
                    flex 
                    flex-col 
                    items-center 
                    justify-between 
                    gap-5
                    px-4 
                    py-3
                    mb-3
                    ${className}`}
                    id={id}
                    style={style}
                    >
      {children}
    </section>
  );
}