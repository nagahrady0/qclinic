import ContentWrapper from "@/ui/content-wrapper/Content-wrapper";
import Heading from "@/ui/heading/heading";
import Reveal from "@/ui/reval/Reveal";
import Image from "next/image";

const doctors = [
  {
    id: "abdelqawey",
    name: "د. عبدالقوي محمد القياتي",
    role: "طبيب أسنان",
    image: "/doctors/abdelqawey.jpg",
    bio: [
      "خريج كلية طب الأسنان - جامعة الأزهر وعضو لجنة الشباب بالنقابة العامة لأطباء الأسنان بالقاهرة.",
      "بهتم بتقديم رعاية متكاملة لصحة الفم والأسنان وفق أحدث المعايير الطبية، مع الحرص على الجمع بين الدقة العلمية والاهتمام بأدق تفاصيل تجربة المريض.",
    ],
    highlight:
      "يحرص على توفير بيئة علاجية مريحة قائمة على الثقة والاهتمام بكل حالة.",
  },
];

export default function WhoUs() {
  const isSingle = doctors.length === 1;

  return (
    <ContentWrapper id="about">
      <Reveal animation="fade-up">
        <Heading>من نحن</Heading>
      </Reveal>

      <div
        className={
          isSingle
            ? "content mx-auto mt-8 max-w-4xl"
            : "content mt-8 grid grid-cols-1 gap-8 md:grid-cols-2"
        }
      >
        {doctors.map((doctor, i) => (
          <Reveal
            key={doctor.id}
            animation="fade-up"
            delay={i * 50}
            className="flex"
          >
            <article
              className={`group flex w-full flex-col overflow-hidden rounded-2xl border border-border bg-surface/95 shadow-sm backdrop-blur transition-shadow duration-300 hover:shadow-lg ${
                isSingle ? "md:flex-row" : ""
              }`}
            >
              {/* الصورة */}
              <div
                className={`w-full p-3 sm:p-4 ${
                  isSingle ? "md:w-[38%] md:shrink-0 md:pe-0" : ""
                }`}
              >
                <div
                  className={`relative w-full overflow-hidden rounded-xl bg-primary/5 ring-1 ring-border/60 ${
                    isSingle
                      ? "aspect-[4/5] max-h-[460px] md:aspect-auto md:h-full md:max-h-none md:min-h-[400px]"
                      : "aspect-[4/5]"
                  }`}
                >
                    <Image
                      src={doctor.image}
                      alt={doctor.name}
                      fill
                      sizes={
                        isSingle
                          ? "(min-width: 768px) 38vw, 100vw"
                          : "(min-width: 768px) 50vw, 100vw"
                      }
                      className="object-cover object-[25%_15%] transition-transform duration-500 group-hover:scale-105"
                    />
                </div>
              </div>

              {/* المحتوى */}
              <div className="flex flex-1 flex-col gap-4 p-6 sm:p-8">
                <div className="border-b border-border pb-4">
                  <h3 className="text-xl font-bold text-foreground sm:text-2xl">
                    {doctor.name}
                  </h3>
                  <span className="mt-2 inline-block rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
                    {doctor.role}
                  </span>
                </div>

                <div className="flex flex-col gap-3">
                  {doctor.bio.map((text, idx) => (
                    <p
                      key={idx}
                      className="text-sm leading-loose text-muted sm:text-base"
                    >
                      {text}
                    </p>
                  ))}
                </div>

                <p className="mt-auto rounded-xl border-s-4 border-primary bg-background p-4 text-sm leading-relaxed text-foreground sm:text-base">
                  {doctor.highlight}
                </p>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </ContentWrapper>
  );
}