/**
 * Yüz oranları çizimi: yatayda üçte birler, dikeyde beşte birler.
 * İnce kalem çizimi gibi; koyu ve açık zeminde kullanılabilir.
 */
export function FaceDiagram({ className = "", dark = false, animate = true }: { className?: string; dark?: boolean; animate?: boolean }) {
  const d = (n: number) => ({ style: { ["--d" as string]: n } as React.CSSProperties, pathLength: 1 });
  const ink = dark ? "var(--color-porcelain)" : "var(--color-charcoal)";
  const guide = dark ? "rgb(246 244 241 / 0.22)" : "var(--color-line)";
  const thirds = [
    { y1: 90, y2: 200, label: "Üst yüz" },
    { y1: 200, y2: 310, label: "Orta yüz" },
    { y1: 310, y2: 420, label: "Alt yüz" },
  ];
  const fifths = [70, 122, 174, 226, 278, 330];

  return (
    <svg
      viewBox="10 40 490 410"
      className={`h-auto w-full ${animate ? "draw" : ""} ${className}`}
      role="img"
      aria-labelledby="face-title"
    >
      <title id="face-title">
        Yüz oranları çizimi: saç çizgisinden çeneye üç eşit bölüm ve göz genişliğine göre beş bölüm
      </title>

      <g stroke={guide} strokeWidth="0.75" fill="none">
        {fifths.map((x, i) => (
          <line key={x} x1={x} y1={58} x2={x} y2={440} {...d(i)} />
        ))}
        {[90, 200, 310, 420].map((y, i) => (
          <line key={y} x1={24} y1={y} x2={362} y2={y} {...d(i + 1)} />
        ))}
      </g>

      <g stroke={ink} strokeWidth="1" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path
          {...d(2)}
          d="M78 150C74 110 120 70 200 66C280 70 326 110 322 150C330 210 326 260 314 300C300 350 270 395 232 414C215 422 185 422 168 414C130 395 100 350 86 300C74 260 70 210 78 150Z"
        />
        <path {...d(4)} d="M116 204Q146 188 178 197" />
        <path {...d(4)} d="M222 197Q254 188 284 204" />
        <path {...d(5)} d="M124 226Q148 210 172 226Q148 238 124 226Z" />
        <path {...d(5)} d="M228 226Q252 210 276 226Q252 238 228 226Z" />
        <path {...d(6)} d="M194 236C192 268 182 292 180 300" />
        <path {...d(6)} d="M178 302Q186 313 200 313Q214 313 222 302" />
        <path {...d(7)} d="M164 350Q181 340 192 344Q200 338 208 344Q219 340 236 350" />
        <path {...d(7)} d="M164 350Q200 358 236 350" />
        <path {...d(8)} d="M169 352Q200 376 231 352" />
      </g>

      <g stroke={ink} strokeWidth="0.75" fill="none">
        {thirds.map((t, i) => (
          <path key={t.label} {...d(6 + i)} d={`M380 ${t.y1 + 6}V${t.y2 - 6}M374 ${t.y1 + 6}H386M374 ${t.y2 - 6}H386`} />
        ))}
      </g>
      <g fill={ink} fontSize="13" letterSpacing="2.4" fontFamily="var(--font-jost)">
        {thirds.map((t, i) => (
          <text key={t.label} className="label" style={{ ["--d" as string]: 6 + i } as React.CSSProperties} x={398} y={(t.y1 + t.y2) / 2 + 4}>
            {t.label.toLocaleUpperCase("tr-TR")}
          </text>
        ))}
      </g>
    </svg>
  );
}
