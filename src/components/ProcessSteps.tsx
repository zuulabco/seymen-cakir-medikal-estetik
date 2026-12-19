const steps = [
  {
    title: "WhatsApp'tan yazın",
    text: "İlgilendiğiniz uygulamayı ve size uygun zamanı yazın. Sorularınızı da aynı yerden sorabilirsiniz.",
  },
  {
    title: "Ön görüşme",
    text: "Muayenehanede beklentinizi dinleriz; sağlık geçmişiniz ve kullandığınız ilaçlar konuşulur.",
  },
  {
    title: "Analiz ve plan",
    text: "Yüzünüz ve cildiniz değerlendirilir. Ne yapılabileceği, ne kadar süreceği ve olası yan etkiler açıkça anlatılır.",
  },
  {
    title: "Uygulama ve kontrol",
    text: "Karar verdiğinizde uygulama yapılır. Sonucu kontrol ziyaretinde birlikte değerlendiririz.",
  },
];

const roman = ["I", "II", "III", "IV", "V", "VI"];

/** Gerçek bir sıra olduğu için numaralı (Roma rakamı). */
export function ProcessSteps({ items = steps }: { items?: { title: string; text: string }[] }) {
  return (
    <ol className="grid gap-x-10 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((s, i) => (
        <li key={s.title} className="border-t border-charcoal/80 pt-6">
          <span className="serif block text-[3.2rem] leading-none italic" aria-hidden="true">
            {roman[i]}
          </span>
          <h3 className="mt-8 text-[1.9rem] leading-tight">{s.title}</h3>
          <p className="mt-3 text-muted">{s.text}</p>
        </li>
      ))}
    </ol>
  );
}
