import fs from "node:fs";
import path from "node:path";
import { media, type MediaKey } from "@/content/media";

const exts = ["avif", "webp", "jpg", "jpeg", "png"];

/** Build sırasında public/images/ altında dosyayı arar. */
function findImage(file: string): string | null {
  for (const ext of exts) {
    const rel = `/images/${file}.${ext}`;
    if (fs.existsSync(path.join(process.cwd(), "public", rel))) return rel;
  }
  return null;
}

type Props = {
  slot: MediaKey;
  className?: string;
  /** Sayfanın ilk ekranındaki ana görsel ise öncelikli yüklenir. */
  priority?: boolean;
  sizes?: string;
  unveil?: boolean;
};

/**
 * Görsel alanı. Fotoğraf varsa onu, yoksa düz tonlu yer tutucuyu gösterir.
 * Oran sabit olduğu için fotoğraf eklense de sayfa kaymaz (CLS = 0).
 */
export function Media({ slot, className = "", priority = false, sizes = "(min-width: 1024px) 45vw, 100vw", unveil = false }: Props) {
  const m = media[slot];
  const src = findImage(m.file);
  const style = { aspectRatio: m.ratio };

  if (src) {
    return (
      <div className={`relative overflow-hidden bg-veil ${unveil ? "unveil" : ""} ${className}`} style={style}>
        {/* Statik çıktıda görsel optimizasyon sunucusu yok; dosyayı önceden boyutlandırın. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt={m.alt}
          sizes={sizes}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : "auto"}
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover"
        />
      </div>
    );
  }

  return (
    <div
      className={`placeholder tone-${m.tone ?? "sand"} ${unveil ? "unveil" : ""} ${className}`}
      style={style}
      role="img"
      aria-label={m.alt}
    />
  );
}
