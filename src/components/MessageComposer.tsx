"use client";

import { useId, useMemo, useState } from "react";
import { treatments } from "@/content/treatments";
import { waLink } from "@/lib/whatsapp";

const times = ["Hafta içi sabah", "Hafta içi öğleden sonra", "Hafta içi akşam", "Cumartesi"];
const visitTypes = ["İlk kez geleceğim", "Daha önce geldim"];

/**
 * WhatsApp mesaj hazırlayıcı. Seçimler mesaj önizlemesine dönüşür ve
 * WhatsApp'ta hazır metinle açılır. Hiçbir veri sunucuya gönderilmez.
 */
export function MessageComposer() {
  const [selected, setSelected] = useState<string[]>([]);
  const [time, setTime] = useState<string>("");
  const [visit, setVisit] = useState<string>(visitTypes[0]);
  const [name, setName] = useState("");
  const nameId = useId();

  const message = useMemo(() => {
    const lines = [`Merhaba${name.trim() ? `, ben ${name.trim()}` : ""}.`];
    if (selected.length) {
      const names = selected.map((s) => s.toLocaleLowerCase("tr-TR"));
      lines.push(`${capitalizeTr(joinTr(names))} hakkında bilgi almak ve ön görüşme planlamak istiyorum.`);
    } else {
      lines.push("Uygulamalarınız hakkında bilgi almak ve ön görüşme planlamak istiyorum.");
    }
    lines.push(visit === visitTypes[0] ? "Muayenehanenize ilk kez geleceğim." : "Daha önce muayenehanenize geldim.");
    if (time) lines.push(`Bana uygun zaman: ${time.toLocaleLowerCase("tr-TR")}.`);
    return lines.join(" ");
  }, [selected, time, visit, name]);

  const toggle = (value: string) =>
    setSelected((s) => (s.includes(value) ? s.filter((v) => v !== value) : [...s, value]));

  return (
    <div className="grid gap-14 lg:grid-cols-[1.2fr_1fr] lg:gap-20">
      <div className="space-y-11">
        <Group legend="Hangi uygulamayla ilgileniyorsunuz?">
          {treatments.map((t) => (
            <Chip key={t.slug} on={selected.includes(t.name)} onClick={() => toggle(t.name)}>
              {t.name}
            </Chip>
          ))}
        </Group>

        <Group legend="Size hangi zaman uygun?">
          {times.map((t) => (
            <Chip key={t} on={time === t} onClick={() => setTime(time === t ? "" : t)}>
              {t}
            </Chip>
          ))}
        </Group>

        <div className="grid gap-11 sm:grid-cols-2">
          <Group legend="Daha önce geldiniz mi?">
            {visitTypes.map((v) => (
              <Chip key={v} on={visit === v} onClick={() => setVisit(v)}>
                {v}
              </Chip>
            ))}
          </Group>
          <div>
            <label htmlFor={nameId} className="t-caps mb-5 block text-muted">
              Adınız, isteğe bağlı
            </label>
            <input
              id={nameId}
              type="text"
              autoComplete="given-name"
              value={name}
              maxLength={40}
              onChange={(e) => setName(e.target.value)}
              className="h-12 w-full border-b border-charcoal/40 bg-transparent text-[1.05rem] outline-none placeholder:text-muted/60 focus:border-charcoal"
              placeholder="Adınız"
            />
          </div>
        </div>
      </div>

      <div className="flex flex-col">
        <p className="t-caps mb-5 text-muted" id="preview-label">Mesajınız</p>
        <div aria-labelledby="preview-label" aria-live="polite" className="flex-1 bg-porcelain p-8 md:p-10">
          <p className="serif text-[1.45rem] leading-[1.45] italic">{message}</p>
        </div>
        <a href={waLink(message)} target="_blank" rel="noopener" className="btn btn-solid mt-px w-full" data-event="whatsapp-composer">
          Mesajı WhatsApp&apos;ta açın
        </a>
        <p className="t-small mt-4 text-muted">
          Mesaj yalnızca WhatsApp&apos;ta açılır; göndermeden önce düzenleyebilirsiniz. Bu sayfa hiçbir bilgi kaydetmez.
        </p>
      </div>
    </div>
  );
}

function Group({ legend, children }: { legend: string; children: React.ReactNode }) {
  return (
    <fieldset>
      <legend className="t-caps mb-5 text-muted">{legend}</legend>
      <div className="flex flex-wrap gap-2">{children}</div>
    </fieldset>
  );
}

function Chip({ on, onClick, children }: { on: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={onClick}
      className={`min-h-11 px-4 py-2 text-[0.95rem] transition-colors duration-300 ${
        on ? "bg-charcoal text-porcelain" : "shadow-[inset_0_0_0_1px_var(--color-line)] hover:shadow-[inset_0_0_0_1px_var(--color-charcoal)]"
      }`}
    >
      {children}
    </button>
  );
}

function capitalizeTr(s: string) {
  return s.charAt(0).toLocaleUpperCase("tr-TR") + s.slice(1);
}

function joinTr(items: string[]) {
  if (items.length <= 1) return items[0] ?? "";
  return `${items.slice(0, -1).join(", ")} ve ${items[items.length - 1]}`;
}
