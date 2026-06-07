"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { Search, X, ChefHat, Leaf, Flame, Baby, UtensilsCrossed } from "lucide-react";
import { Container } from "@/components/ui/primitives";
import { menu, menuGroups, tagLabels, type MenuGroup, type MenuTag } from "@/data/menu";
import { img } from "@/lib/images";
import { cn, formatPrice } from "@/lib/utils";

const tagStyle: Record<MenuTag, { icon: typeof Leaf; className: string }> = {
  recommended: { icon: ChefHat, className: "bg-gold-100 text-gold-800" },
  vegetarian: { icon: Leaf, className: "bg-sage/15 text-sage-dark" },
  spicy: { icon: Flame, className: "bg-clay/15 text-clay-dark" },
  kids: { icon: Baby, className: "bg-ink-100 text-ink-600" },
};

type GroupFilter = "All" | MenuGroup;

/** Indonesian display labels for the food/drinks groups (values stay as data). */
const groupLabels: Record<GroupFilter, string> = {
  All: "Semua",
  Food: "Makanan",
  Drinks: "Minuman",
};

export function MenuExplorer() {
  const [query, setQuery] = useState("");
  const [group, setGroup] = useState<GroupFilter>("All");
  const [category, setCategory] = useState<string | null>(null);

  const q = query.trim().toLowerCase();

  // Categories available for the current group (drives the chips)
  const chips = useMemo(
    () => menu.filter((c) => group === "All" || c.group === group),
    [group]
  );

  const visible = useMemo(() => {
    return menu
      .filter((c) => group === "All" || c.group === group)
      .filter((c) => !category || c.id === category)
      .map((c) => ({
        ...c,
        items: q
          ? c.items.filter(
              (i) =>
                i.name.toLowerCase().includes(q) ||
                (i.description?.toLowerCase().includes(q) ?? false)
            )
          : c.items,
      }))
      .filter((c) => c.items.length > 0);
  }, [group, category, q]);

  const total = visible.reduce((n, c) => n + c.items.length, 0);

  const onGroup = (g: GroupFilter) => {
    setGroup(g);
    setCategory(null);
  };

  return (
    <div>
      {/* Sticky toolbar */}
      <div className="sticky top-[var(--header-h)] z-30 border-y border-ink-100 bg-cream/95 backdrop-blur-md">
        <Container className="py-4">
          <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              {/* Search */}
              <div className="relative flex-1">
                <Search
                  size={18}
                  className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-ink-400"
                />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Cari hidangan, minuman, bahan…"
                  aria-label="Cari menu"
                  className="w-full rounded-full border border-ink-200 bg-white py-3 pl-11 pr-10 text-sm text-ink outline-none transition focus:border-gold-500 focus:ring-2 focus:ring-gold-500/30"
                />
                {query ? (
                  <button
                    type="button"
                    onClick={() => setQuery("")}
                    aria-label="Hapus pencarian"
                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-ink-400 hover:bg-ink-50 hover:text-ink"
                  >
                    <X size={16} />
                  </button>
                ) : null}
              </div>

              {/* Group toggle */}
              <div className="flex rounded-full border border-ink-200 bg-white p-1">
                {(["All", ...menuGroups] as GroupFilter[]).map((g) => (
                  <button
                    key={g}
                    type="button"
                    onClick={() => onGroup(g)}
                    aria-pressed={group === g}
                    className={cn(
                      "rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-wide transition-colors",
                      group === g ? "bg-ink text-cream" : "text-ink-500 hover:text-ink"
                    )}
                  >
                    {groupLabels[g]}
                  </button>
                ))}
              </div>
            </div>

            {/* Category chips */}
            <div className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 pb-1">
              <Chip active={category === null} onClick={() => setCategory(null)}>
                Semua Kategori
              </Chip>
              {chips.map((c) => (
                <Chip
                  key={c.id}
                  active={category === c.id}
                  onClick={() => setCategory(category === c.id ? null : c.id)}
                >
                  {c.name}
                </Chip>
              ))}
            </div>
          </div>
        </Container>
      </div>

      {/* Legend + count */}
      <Container className="flex flex-wrap items-center justify-between gap-4 pt-8">
        <ul className="flex flex-wrap gap-x-5 gap-y-2">
          {(Object.keys(tagLabels) as MenuTag[]).map((t) => {
            const Icon = tagStyle[t].icon;
            return (
              <li key={t} className="flex items-center gap-1.5 text-xs text-ink-500">
                <Icon size={14} className="text-gold-700" /> {tagLabels[t]}
              </li>
            );
          })}
        </ul>
        <p className="text-xs text-ink-400" aria-live="polite">
          {total} menu
        </p>
      </Container>

      {/* Results */}
      <Container className="pb-8 pt-6">
        {visible.length === 0 ? (
          <div className="flex flex-col items-center gap-4 py-24 text-center">
            <UtensilsCrossed size={40} className="text-ink-300" />
            <p className="font-serif text-2xl text-ink">Tidak ada menu yang cocok dengan &ldquo;{query}&rdquo;</p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setCategory(null);
              }}
              className="text-sm font-semibold text-gold-700 hover:underline"
            >
              Hapus filter
            </button>
          </div>
        ) : (
          <div className="space-y-16">
            {visible.map((c) => (
              <section key={c.id} id={c.id} className="scroll-mt-40">
                <div className="grid gap-8 lg:grid-cols-[300px_1fr] lg:gap-14">
                  <div className="lg:sticky lg:top-44 lg:self-start">
                    <p className="font-display text-[0.7rem] uppercase tracking-widest2 text-gold-700">
                      {groupLabels[c.group]}
                    </p>
                    <h2 className="mt-2 font-serif text-3xl text-ink">{c.name}</h2>
                    {c.blurb ? (
                      <p className="mt-3 text-sm leading-relaxed text-ink-500">{c.blurb}</p>
                    ) : null}
                    {c.image ? (
                      <div className="mt-5 hidden overflow-hidden rounded-2xl shadow-soft lg:block">
                        <Image
                          src={img(c.image).src}
                          alt={img(c.image).alt}
                          width={img(c.image).width}
                          height={img(c.image).height}
                          sizes="300px"
                          className="aspect-[5/4] w-full object-cover"
                        />
                      </div>
                    ) : null}
                  </div>

                  <ul className="divide-y divide-ink-100">
                    {c.items.map((item) => (
                      <li key={item.name} className="flex items-start justify-between gap-5 py-5">
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
                            <h3 className="font-serif text-xl text-ink">{item.name}</h3>
                            {item.tags?.map((t) => {
                              const Icon = tagStyle[t].icon;
                              return (
                                <span
                                  key={t}
                                  className={cn(
                                    "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[0.65rem] font-semibold uppercase tracking-wide",
                                    tagStyle[t].className
                                  )}
                                >
                                  <Icon size={11} /> {tagLabels[t]}
                                </span>
                              );
                            })}
                          </div>
                          {item.description ? (
                            <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-ink-500">
                              {item.description}
                            </p>
                          ) : null}
                        </div>
                        <div className="shrink-0 text-right">
                          {item.price != null ? (
                            <span className="font-serif text-lg font-medium text-ink">
                              {formatPrice(item.price)}
                            </span>
                          ) : null}
                          {item.priceNote ? (
                            <span className="mt-0.5 block text-[0.7rem] text-ink-400">
                              {item.priceNote}
                            </span>
                          ) : null}
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </section>
            ))}
          </div>
        )}
      </Container>
    </div>
  );
}

function Chip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "shrink-0 whitespace-nowrap rounded-full border px-4 py-1.5 text-xs font-medium transition-colors",
        active
          ? "border-gold-600 bg-gold-600 text-ink-950"
          : "border-ink-200 bg-white text-ink-500 hover:border-ink-400 hover:text-ink"
      )}
    >
      {children}
    </button>
  );
}
