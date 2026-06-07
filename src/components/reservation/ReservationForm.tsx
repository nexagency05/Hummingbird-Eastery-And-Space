"use client";

import { useEffect, useState, type FormEvent } from "react";
import { MessageCircle, CalendarCheck } from "lucide-react";
import { site } from "@/data/site";
import { waLink, cn } from "@/lib/utils";

type Fields = {
  name: string;
  whatsapp: string;
  date: string;
  time: string;
  guests: string;
  requests: string;
};

const empty: Fields = { name: "", whatsapp: "", date: "", time: "", guests: "2", requests: "" };

const timeSlots = (() => {
  const slots: string[] = [];
  for (let h = 7; h <= 21; h++) {
    for (const m of [0, 30]) {
      if (h === 21 && m === 30) continue; // last seating 21:00
      slots.push(`${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`);
    }
  }
  return slots;
})();

const guestOptions = [...Array.from({ length: 12 }, (_, i) => String(i + 1)), "Lebih dari 12"];

const inputBase =
  "w-full rounded-xl border bg-white px-4 py-3 text-ink outline-none transition placeholder:text-ink-300 focus:ring-2 focus:ring-gold-500/30";

export function ReservationForm() {
  const [fields, setFields] = useState<Fields>(empty);
  const [errors, setErrors] = useState<Partial<Record<keyof Fields, string>>>({});
  const [minDate, setMinDate] = useState("");
  const [sent, setSent] = useState(false);

  // Set the earliest selectable date on the client (avoids a stale prerendered date)
  useEffect(() => {
    const d = new Date();
    const iso = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(
      d.getDate()
    ).padStart(2, "0")}`;
    setMinDate(iso);
  }, []);

  const set = (key: keyof Fields) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFields((f) => ({ ...f, [key]: e.target.value }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const validate = () => {
    const next: Partial<Record<keyof Fields, string>> = {};
    if (!fields.name.trim()) next.name = "Mohon isi nama Anda.";
    if (!fields.whatsapp.trim() || fields.whatsapp.replace(/\D/g, "").length < 8)
      next.whatsapp = "Masukkan nomor WhatsApp yang valid.";
    if (!fields.date) next.date = "Pilih tanggal.";
    if (!fields.time) next.time = "Pilih waktu.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const prettyDate = (() => {
      try {
        return new Date(`${fields.date}T00:00:00`).toLocaleDateString("id-ID", {
          weekday: "long",
          day: "numeric",
          month: "long",
          year: "numeric",
        });
      } catch {
        return fields.date;
      }
    })();

    const message = [
      `Halo ${site.name}! Saya ingin membuat reservasi:`,
      "",
      `• Nama: ${fields.name}`,
      `• Tanggal: ${prettyDate}`,
      `• Waktu: ${fields.time}`,
      `• Jumlah tamu: ${fields.guests}`,
      `• Nomor WhatsApp: ${fields.whatsapp}`,
      fields.requests.trim() ? `• Permintaan khusus: ${fields.requests.trim()}` : null,
      "",
      "Terima kasih! 🙏",
    ]
      .filter(Boolean)
      .join("\n");

    window.open(waLink(message), "_blank", "noopener,noreferrer");
    setSent(true);
  };

  if (sent) {
    return (
      <div className="rounded-3xl border border-gold-200 bg-gold-50 p-8 text-center sm:p-10">
        <span className="mx-auto inline-flex h-16 w-16 items-center justify-center rounded-full bg-gold-600 text-ink-950">
          <CalendarCheck size={30} />
        </span>
        <h3 className="mt-5 font-serif text-3xl text-ink">Hampir selesai!</h3>
        <p className="mx-auto mt-3 max-w-md text-ink-600">
          Kami telah membuka WhatsApp dengan detail reservasi Anda yang sudah terisi. Cukup tekan{" "}
          <strong>kirim</strong> dan tim kami akan segera mengonfirmasi meja Anda.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <a
            href={waLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-xs font-semibold uppercase tracking-wider text-cream transition hover:bg-ink-700"
          >
            <MessageCircle size={16} /> Buka WhatsApp lagi
          </a>
          <button
            type="button"
            onClick={() => {
              setSent(false);
              setFields(empty);
            }}
            className="inline-flex items-center gap-2 rounded-full border border-ink/30 px-6 py-3 text-xs font-semibold uppercase tracking-wider text-ink transition hover:bg-ink hover:text-cream"
          >
            Reservasi baru
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="rounded-3xl border border-ink-100 bg-cream p-6 shadow-soft sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Nama Lengkap" error={errors.name} className="sm:col-span-2">
          <input
            type="text"
            value={fields.name}
            onChange={set("name")}
            placeholder="mis. Dewi Anggraini"
            autoComplete="name"
            className={cn(inputBase, errors.name ? "border-clay" : "border-ink-200 focus:border-gold-500")}
          />
        </Field>

        <Field label="Nomor WhatsApp" error={errors.whatsapp}>
          <input
            type="tel"
            value={fields.whatsapp}
            onChange={set("whatsapp")}
            placeholder="mis. 0812 3456 7890"
            autoComplete="tel"
            className={cn(inputBase, errors.whatsapp ? "border-clay" : "border-ink-200 focus:border-gold-500")}
          />
        </Field>

        <Field label="Jumlah Tamu" error={errors.guests}>
          <select
            value={fields.guests}
            onChange={set("guests")}
            className={cn(inputBase, "border-ink-200 focus:border-gold-500")}
          >
            {guestOptions.map((g) => (
              <option key={g} value={g}>
                {g === "Lebih dari 12" ? g : `${g} tamu`}
              </option>
            ))}
          </select>
        </Field>

        <Field label="Tanggal" error={errors.date}>
          <input
            type="date"
            value={fields.date}
            min={minDate}
            onChange={set("date")}
            className={cn(inputBase, errors.date ? "border-clay" : "border-ink-200 focus:border-gold-500")}
          />
        </Field>

        <Field label="Waktu" error={errors.time}>
          <select
            value={fields.time}
            onChange={set("time")}
            className={cn(inputBase, errors.time ? "border-clay" : "border-ink-200 focus:border-gold-500")}
          >
            <option value="">Pilih waktu</option>
            {timeSlots.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </Field>

        <Field label="Permintaan Khusus (opsional)" className="sm:col-span-2">
          <textarea
            value={fields.requests}
            onChange={set("requests")}
            rows={3}
            placeholder="Kursi bayi, perayaan ulang tahun, preferensi tempat duduk, kebutuhan diet…"
            className={cn(inputBase, "resize-none border-ink-200 focus:border-gold-500")}
          />
        </Field>
      </div>

      <button
        type="submit"
        className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gold-600 px-8 py-4 text-sm font-semibold uppercase tracking-wider text-ink-950 shadow-soft transition-all hover:-translate-y-0.5 hover:bg-gold-500 hover:shadow-lift focus-visible:ring-2 focus-visible:ring-gold-600 focus-visible:ring-offset-2"
      >
        <MessageCircle size={18} /> Ajukan Reservasi via WhatsApp
      </button>
      <p className="mt-4 text-center text-xs leading-relaxed text-ink-400">
        Ini akan membuka WhatsApp dengan data Anda yang sudah terisi — cukup tekan kirim dan kami
        akan mengonfirmasi meja Anda. Tanpa akun atau pembayaran.
      </p>
    </form>
  );
}

function Field({
  label,
  error,
  className,
  children,
}: {
  label: string;
  error?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <label className={cn("block", className)}>
      <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-ink-500">
        {label}
      </span>
      {children}
      {error ? <span className="mt-1 block text-xs text-clay-dark">{error}</span> : null}
    </label>
  );
}
