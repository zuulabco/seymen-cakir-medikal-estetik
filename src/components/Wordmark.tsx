import { site } from "@/config/site";

/** Yazı logosu: serif büyük harf, altında künye. */
export function Wordmark({ light = false, className = "" }: { light?: boolean; className?: string }) {
  return (
    <span className={`flex flex-col items-center leading-none ${className}`}>
      <span className="serif text-[1.3rem] tracking-[0.16em] uppercase md:text-[1.45rem]">{site.shortBrand}</span>
      <span className={`t-caps mt-1.5 text-[0.6rem] tracking-[0.3em] ${light ? "text-porcelain/75" : "text-muted"}`}>
        {site.doctor.title} {site.field}
      </span>
    </span>
  );
}
