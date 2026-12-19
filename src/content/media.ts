/**
 * Sitedeki tüm görsel alanları. Fotoğrafı `public/images/` klasörüne buradaki
 * dosya adıyla koyun (WebP veya JPG); bir sonraki `npm run build` sırasında
 * yer tutucunun yerine otomatik olarak geçer.
 *
 * Önerilen boyutlar en-boy oranına göre: 4:5 için 1600×2000, 3:2 için 2400×1600.
 */

export type MediaSlot = {
  /** public/images/ altındaki dosya adı (uzantısız). */
  file: string;
  alt: string;
  /** Genişlik / yükseklik. */
  ratio: "4/5" | "3/4" | "3/2" | "1/1" | "16/9";
  tone?: "sand" | "stone" | "dusk";
};

export const media = {
  hero: { file: "hero", alt: "Muayenehaneden gün ışığı alan bir köşe", ratio: "4/5", tone: "sand" },
  approach: { file: "yaklasim", alt: "Yüz analizi sırasında kullanılan ölçüm çizimi", ratio: "3/4", tone: "dusk" },
  doctor: { file: "hekim", alt: "Uzm. Dr. Seymen Çakır", ratio: "4/5", tone: "stone" },
  clinic: { file: "muayenehane", alt: "Suadiye'deki muayenehanenin bekleme alanı", ratio: "3/2", tone: "sand" },
  "botulinum-toksin": { file: "botulinum-toksin", alt: "Botulinum toksin uygulaması", ratio: "4/5", tone: "stone" },
  "dolgu-uygulamalari": { file: "dolgu-uygulamalari", alt: "Hyaluronik asit dolgu uygulaması", ratio: "4/5", tone: "sand" },
  biyostimulanlar: { file: "biyostimulanlar", alt: "Kollajen uyarıcı uygulama", ratio: "4/5", tone: "stone" },
  "cilt-yenileme": { file: "cilt-yenileme", alt: "Cilt yenileme uygulaması", ratio: "4/5", tone: "sand" },
  "yuz-sekillendirme": { file: "yuz-sekillendirme", alt: "Yüz oranlarının değerlendirilmesi", ratio: "4/5", tone: "stone" },
  "sac-sagligi": { file: "sac-sagligi", alt: "Saç sağlığı uygulaması", ratio: "4/5", tone: "sand" },
  "saglikli-yas-alma": { file: "saglikli-yas-alma", alt: "Cilt bakımı ve sağlıklı yaş alma", ratio: "4/5", tone: "stone" },
} satisfies Record<string, MediaSlot>;

export type MediaKey = keyof typeof media;
