"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { ReactNode, RefObject } from "react";
import {
  ArrowUp,
  Beef,
  Bookmark,
  ChevronDown,
  ChevronLeft,
  ChevronUp,
  Clock3,
  Coffee,
  Cookie,
  CupSoda,
  GlassWater,
  Grid2X2,
  Info,
  Leaf,
  LayoutDashboard,
  List,
  MapPin,
  Phone,
  Pizza,
  Rows3,
  Salad,
  Search,
  Send,
  Soup,
  Utensils,
  X,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import {
  categories as defaultCategories,
  menuItems as defaultMenuItems,
  type MenuItem,
} from "@/data/menu";

type Tab = "menu" | "saved" | "cafe";
type ViewMode = "large" | "grid" | "list" | "mosaic";

const HEADER_OFFSET = 84;
const SAVED_STORAGE_KEY = "afour_saved_items";
const VIEW_STORAGE_KEY = "afour_view_mode";

const GRAIN = `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.8' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 .06 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>")`;

const norm = (s: string) => s.replace(/[\u200c\s]/g, "");

const iconMap: Record<string, LucideIcon> = {
  پیشغذا: Utensils,
  سالاد: Salad,
  پاستا: Soup,
  غذایاصلی: Beef,
  پیتزا: Pizza,
  عصرانه: Cookie,
  اسپرسوبار: Coffee,
  نوشیدنیگرم: Coffee,
  سردکافئیندار: CupSoda,
  شیکواسموتی: GlassWater,
  دمیبار: Leaf,
  چایودمنوشبار: Leaf,
  نوشیدنیهایسردکافئیندار: CupSoda,
  نوشیدنیهایسرد: CupSoda,
  شیکها: GlassWater,
  اسموتیها: GlassWater,
  سالادها: Salad,
  برگروساندویچها: Beef,
  چاشت: Cookie,
  غذایایرانی: Soup,
};

const iconFor = (name: string): LucideIcon => iconMap[norm(name)] ?? Utensils;

const fa = (n: number) => new Intl.NumberFormat("fa-IR").format(n);

function formatPrice(value: string) {
  const n = Number(value);
  return Number.isFinite(n) ? fa(n) : value;
}

const viewModes: { id: ViewMode; label: string; Icon: LucideIcon }[] = [
  { id: "large", label: "کارت بزرگ", Icon: Rows3 },
  { id: "grid", label: "دو ستونه", Icon: Grid2X2 },
];

function isViewMode(v: string | null): v is ViewMode {
  return v === "large" || v === "grid" || v === "list" || v === "mosaic";
}

export default function HomePage() {
  const [tab, setTab] = useState<Tab>("menu");
  const [menuCategories, setMenuCategories] = useState<string[]>([
    ...defaultCategories,
  ]);
  const [items, setItems] = useState<MenuItem[]>(defaultMenuItems);
  const [hiddenCats, setHiddenCats] = useState<string[]>([]);

  const [saved, setSaved] = useState<number[]>([]);
  const [ready, setReady] = useState(false);
  const [query, setQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [viewMode, setViewMode] = useState<ViewMode>("grid");
  const [selectedCat, setSelectedCat] = useState<string | null>(null);
  const [panelOpen, setPanelOpen] = useState(true);
  const [sheetOpen, setSheetOpen] = useState(false);
  const [barVisible, setBarVisible] = useState(false);
  const [showTop, setShowTop] = useState(false);

  const activeCat = selectedCat ?? "";
  const panelRef = useRef<HTMLDivElement>(null);
  const chipRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const searchInputRef = useRef<HTMLInputElement>(null);
  const resultsRef = useRef<HTMLElement>(null);
  const prevSearchingRef = useRef(false);

  const normalizedQuery = query.trim().toLocaleLowerCase("fa");
  const searching = normalizedQuery.length > 0;

  useEffect(() => {
    let cancelled = false;
    fetch("/api/menu", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (cancelled || !data) return;
        if (Array.isArray(data.items) && data.items.length > 0) {
          setItems(data.items);
        }
        if (Array.isArray(data.categories) && data.categories.length > 0) {
          setMenuCategories(data.categories);
        }
        if (Array.isArray(data.hiddenCategories)) {
          setHiddenCats(data.hiddenCategories);
        }
      })
      .catch(() => {});

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(SAVED_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          setSaved(parsed.filter((x): x is number => typeof x === "number"));
        }
      }
      const mode = localStorage.getItem(VIEW_STORAGE_KEY);
      if (isViewMode(mode)) {
        setViewMode(mode);
      }
    } catch {
      setSaved([]);
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(SAVED_STORAGE_KEY, JSON.stringify(saved));
      localStorage.setItem(VIEW_STORAGE_KEY, viewMode);
    } catch {}
  }, [saved, viewMode, ready]);

  useEffect(() => {
    let raf = 0;
    const run = () => {
      raf = 0;
      setShowTop(window.scrollY > 500);
      if (tab !== "menu") {
        setBarVisible(false);
        return;
      }
      const panel = panelRef.current;
      if (panel) {
        setBarVisible(panel.getBoundingClientRect().bottom < 70);
      }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(run);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    run();
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [tab]);

  useEffect(() => {
    if (!barVisible || searchOpen || !activeCat) return;
    chipRefs.current[activeCat]?.scrollIntoView({
      inline: "center",
      block: "nearest",
      behavior: "smooth",
    });
  }, [activeCat, barVisible, searchOpen]);

  useEffect(() => {
    document.body.style.overflow = sheetOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [sheetOpen]);

  const hiddenCatSet = useMemo(
    () => new Set(hiddenCats.map(norm)),
    [hiddenCats],
  );

  const visibleItems = useMemo(
    () => items.filter((i) => !i.hidden && !hiddenCatSet.has(norm(i.category))),
    [items, hiddenCatSet],
  );

  const groups = useMemo(() => {
    const known = menuCategories.filter(
      (c) => c !== "همه" && !hiddenCatSet.has(norm(c)),
    );
    const extra = Array.from(
      new Set(
        visibleItems
          .map((i) => i.category)
          .filter((c) => c && !known.includes(c)),
      ),
    );
    const allCats = [...known, ...extra];

    return allCats
      .map((name) => ({
        name,
        items: visibleItems.filter(
          (item) => norm(item.category) === norm(name),
        ),
      }))
      .filter((g) => g.items.length > 0);
  }, [menuCategories, visibleItems, hiddenCatSet]);

  // When the search starts from the floating bar, bring the results to the top.
  useEffect(() => {
    const was = prevSearchingRef.current;
    prevSearchingRef.current = searching;
    if (!searching || was || tab !== "menu" || !barVisible) return;
    const t = window.setTimeout(() => {
      const el = resultsRef.current;
      if (!el) return;
      const top =
        el.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET;
      window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
    }, 380);
    return () => window.clearTimeout(t);
  }, [searching, tab, barVisible]);

  const scrollToPanel = () => {
    const el = panelRef.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY - 12;
    window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
  };

  const searchResults = useMemo(
    () =>
      visibleItems.filter((item) =>
        `${item.title} ${item.description} ${item.category}`
          .toLocaleLowerCase("fa")
          .includes(normalizedQuery),
      ),
    [visibleItems, normalizedQuery],
  );

  const savedItems = useMemo(
    () =>
      visibleItems.filter(
        (item) =>
          saved.includes(item.id) &&
          (!normalizedQuery ||
            `${item.title} ${item.description} ${item.category}`
              .toLocaleLowerCase("fa")
              .includes(normalizedQuery)),
      ),
    [visibleItems, saved, normalizedQuery],
  );

  const activeGroup = useMemo(
    () => groups.find((x) => x.name === selectedCat) ?? null,
    [groups, selectedCat],
  );

  const toggleSaved = (id: number) => {
    setSaved((cur) =>
      cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id],
    );
  };

  const changeTab = (next: Tab) => {
    setTab(next);
    setQuery("");
    setSearchOpen(false);
    setSheetOpen(false);
    setSelectedCat(null);
    setPanelOpen(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const scrollToMenu = () => {
    const el = document.getElementById("menu-start");
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY - 8;
    window.scrollTo({ top, behavior: "smooth" });
  };

  const goToCategory = (name: string) => {
    setSheetOpen(false);
    setSelectedCat(name);
    setPanelOpen(false);
    if (searching) {
      setQuery("");
      setSearchOpen(false);
    }
    requestAnimationFrame(() => {
      window.setTimeout(() => {
        const el = document.getElementById("items-start");
        if (!el) return;
        const targetTop =
          el.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET;
        window.scrollTo({ top: Math.max(0, targetTop), behavior: "smooth" });
      }, 220);
    });
  };

  const closeSearch = () => {
    setQuery("");
    setSearchOpen(false);
  };

  const barOn = tab === "menu" && (barVisible || searchOpen);

  return (
    <main dir="rtl" className="min-h-[100svh] bg-[#E8E2D5] text-[#14382E]">
      <div className="relative mx-auto min-h-[100svh] w-full max-w-[600px] overflow-x-clip bg-[#F6F2EA] shadow-[0_0_80px_rgba(20,56,46,0.18)]">
        <div
          style={{ top: "max(env(safe-area-inset-top), 10px)" }}
          className={`fixed left-1/2 z-50 w-[calc(100%-20px)] max-w-[580px] -translate-x-1/2 transition-all duration-300 ${
            barOn
              ? "translate-y-0 opacity-100"
              : "pointer-events-none -translate-y-6 opacity-0"
          }`}
        >
          <div className="flex items-center gap-2 rounded-full border border-[#CD9E6A]/35 bg-[#FAFAF8]/80 p-1.5 shadow-[0_16px_44px_rgba(20,56,46,0.16),inset_0_1px_0_rgba(255,255,255,0.9)] backdrop-blur-2xl backdrop-saturate-150">
            {searchOpen ? (
              <>
                <SearchField
                  value={query}
                  onChange={setQuery}
                  autoFocus
                  className="flex-1"
                />
                <button
                  type="button"
                  onClick={closeSearch}
                  aria-label="بستن جست‌وجو"
                  className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-[#CD9E6A]/50 bg-white text-[#B98652] transition active:scale-95"
                >
                  <X size={18} />
                </button>
              </>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => setSheetOpen(true)}
                  aria-label="باز کردن دسته‌بندی‌ها"
                  className="flex h-11 shrink-0 items-center gap-2 rounded-full border border-[#CD9E6A]/35 bg-white px-3.5 text-[12px] font-bold text-[#14382E] transition active:scale-95"
                >
                  دسته‌بندی‌ها
                  <Grid2X2 size={16} className="text-[#CD9E6A]" />
                </button>

                <div className="no-scrollbar -my-2 flex min-w-0 flex-1 items-center gap-1.5 overflow-x-auto px-1 py-2">
                  {groups.map((g) => {
                    const Icon = iconFor(g.name);
                    const active = activeCat === g.name;
                    return (
                      <button
                        key={g.name}
                        type="button"
                        ref={(el) => {
                          chipRefs.current[g.name] = el;
                        }}
                        onClick={() => goToCategory(g.name)}
                        aria-pressed={active}
                        className={`flex h-11 shrink-0 items-center gap-2 rounded-full px-3.5 text-[12px] font-bold transition-all duration-300 ${
                          active
                            ? "bg-gradient-to-b from-[#EBCB9A] to-[#CD9E6A] text-[#14382E] shadow-[0_8px_18px_rgba(205,158,106,0.45),inset_0_1px_0_rgba(255,255,255,0.55)]"
                            : "text-[#14382E]/65 active:bg-[#CD9E6A]/10"
                        }`}
                      >
                        <Icon
                          size={16}
                          strokeWidth={1.8}
                          className={active ? "" : "text-[#CD9E6A]"}
                        />
                        <span className="whitespace-nowrap">{g.name}</span>
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={() => setSearchOpen(true)}
                  aria-label="جست‌وجو"
                  className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-[#CD9E6A]/35 bg-white text-[#CD9E6A] transition active:scale-95"
                >
                  <Search size={18} />
                </button>
              </>
            )}
          </div>
        </div>

        {sheetOpen && (
          <div
            className="fixed inset-0 z-[70] flex justify-center bg-[#1c140b]/55 backdrop-blur-sm"
            onClick={() => setSheetOpen(false)}
          >
            <div
              role="dialog"
              aria-modal="true"
              aria-label="دسته‌بندی‌ها"
              onClick={(e) => e.stopPropagation()}
              style={{ marginTop: "max(env(safe-area-inset-top), 12px)" }}
              className="fade-in h-fit max-h-[85svh] w-[calc(100%-24px)] max-w-[576px] overflow-y-auto rounded-[30px] border border-[#E9E1D1] bg-[#FAFAF8] p-5 shadow-[0_24px_60px_rgba(0,0,0,0.35)]"
            >
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-[19px] font-bold tracking-tight">
                  دسته‌بندی‌ها
                </h2>
                <button
                  type="button"
                  onClick={() => setSheetOpen(false)}
                  aria-label="بستن"
                  className="grid h-11 w-11 place-items-center rounded-full bg-[#1D4D3F] text-white"
                >
                  <X size={18} />
                </button>
              </div>
              <CategoryTiles
                groups={groups}
                active={activeCat}
                onPick={goToCategory}
              />
            </div>
          </div>
        )}

        {tab === "menu" && (
          <>
            <section className="relative flex min-h-[100svh] flex-col overflow-hidden px-4 pb-[calc(env(safe-area-inset-bottom)+120px)] pt-[max(env(safe-area-inset-top),14px)] text-[#f5f2ed]">
              <div
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: "url('/images/head-photo.jpg')" }}
              />
              <div className="absolute inset-0 bg-gradient-to-b from-[#081a14]/75 via-[#10291f]/55 to-[#081a14]/95" />
              <div className="pointer-events-none absolute -right-24 top-24 h-72 w-72 rounded-full bg-[#CD9E6A]/20 blur-[100px]" />
              <div className="pointer-events-none absolute -left-24 bottom-40 h-72 w-72 rounded-full bg-[#CD9E6A]/15 blur-[100px]" />
              <div
                className="pointer-events-none absolute inset-0 opacity-30"
                style={{ backgroundImage: GRAIN }}
              />

              <header className="relative z-10 flex items-center justify-between rounded-full border border-white/20 bg-black/25 px-5 py-3 shadow-[0_8px_30px_rgba(0,0,0,0.2)] backdrop-blur-xl">
                <div className="flex items-center gap-2">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#CD9E6A] opacity-50" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-[#CD9E6A]" />
                  </span>
                  <span dir="ltr" className="text-[11px] font-bold text-white">
                    16 - 24
                  </span>
                </div>

                <div className="flex items-center gap-2.5" dir="ltr">
                  <span className="text-[11px] font-bold uppercase tracking-[2px] text-[#f5dfba]">
                    A . fourfoodmarket
                  </span>
                </div>
              </header>

              <div className="relative z-10 mt-4 flex flex-1 flex-col items-center justify-center overflow-hidden rounded-[36px] border border-white/15 bg-black/10 px-6 py-12 shadow-[inset_0_1px_0_rgba(255,255,255,0.15)] backdrop-blur-[2px]">
                <img
                  src="/images/A.Four-09.png"
                  alt="AFOUR"
                  className="absolute left-1/2 top-1/2 z-10 w-[min(400px,82vw)] h-[280px] max-w-none -translate-x-1/2 -translate-y-1/2 object-contain"
                />
              </div>

              <button
                type="button"
                onClick={() => changeTab("cafe")}
                className="relative z-10 mt-4 flex items-center gap-4 rounded-[28px] border border-white/20 bg-black/35 p-3.5 text-right shadow-[0_12px_35px_rgba(0,0,0,0.25)] backdrop-blur-xl transition active:scale-[0.99]"
              >
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl border border-[#CD9E6A]/30 bg-[#CD9E6A]/20 text-[#f5dba9]">
                  <Info size={20} />
                </span>

                <span className="min-w-0 flex-1">
                  <span className="block text-[14px] font-bold text-white">
                    درباره A . Fourfoodmarket
                  </span>
                  <span className="mt-0.5 block text-[11px] font-medium text-white/80">
                    آدرس، ساعت کاری و راه‌های ارتباطی اینجاست
                  </span>
                </span>

                <ChevronLeft size={18} className="shrink-0 text-[#e6c99d]" />
              </button>

              <button
                type="button"
                onClick={scrollToMenu}
                className="relative z-10 mt-8 flex flex-col items-center gap-1 text-center"
              >
                <span className="mb-1 grid h-11 w-11 place-items-center rounded-full border border-[#CD9E6A]/60 bg-black/25 shadow-lg backdrop-blur-md">
                  <ChevronUp
                    size={22}
                    className="animate-bounce text-[#f5dba9]"
                  />
                </span>

                {/* <span className="text-[26px] font-bold tracking-tight text-white [text-shadow:0_2px_8px_rgba(0,0,0,0.9)]">
                  مشاهده منو
                </span> */}

                {/* <span className="text-[12px] font-medium text-white/85 [text-shadow:0_2px_5px_rgba(0,0,0,0.9)]">
                  دسته‌ها و محصولات را در ادامه ببینید
                </span> */}
              </button>
            </section>

            <div
              id="menu-start"
              className="relative -mt-8 rounded-t-[36px] bg-[#F6F2EA] px-3 pt-7"
            >
              <div
                ref={panelRef}
                className="rounded-[32px] border border-[#E9E1D1] bg-[#FAFAF8] p-5 shadow-[0_18px_50px_rgba(20,56,46,0.08)]"
              >
                <div className="flex items-center justify-between">
                  <h2 className="text-[21px] font-bold tracking-tight">
                    دسته‌بندی‌ها
                  </h2>
                  <span className="text-[11px] font-light text-[#14382E]/55">
                    {fa(visibleItems.length)} آیتم
                  </span>
                </div>

                <div className="mt-4">
                  <SearchField
                    value={query}
                    onChange={setQuery}
                    inputRef={searchInputRef}
                    onFocus={scrollToPanel}
                    className="w-full"
                  />
                </div>

                <div
                  className={`grid transition-[grid-template-rows] duration-500 ease-out ${
                    panelOpen && !searching
                      ? "grid-rows-[1fr]"
                      : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="pt-5">
                      <CategoryTiles
                        groups={groups}
                        active={activeCat}
                        onPick={goToCategory}
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-center gap-3 pt-3">
                {!searching && (
                  <button
                    type="button"
                    onClick={() => setPanelOpen((v) => !v)}
                    aria-label={
                      panelOpen ? "جمع کردن دسته‌بندی‌ها" : "نمایش دسته‌بندی‌ها"
                    }
                    aria-expanded={panelOpen}
                    className="grid h-10 w-24 place-items-center rounded-full border border-[#CD9E6A]/55 bg-white text-[#CD9E6A] shadow-[0_8px_20px_rgba(20,56,46,0.08)] transition active:scale-95"
                  >
                    {panelOpen ? (
                      <ChevronUp size={20} />
                    ) : (
                      <ChevronDown size={20} />
                    )}
                  </button>
                )}
                <ViewSwitch value={viewMode} onChange={setViewMode} />
              </div>

              <section ref={resultsRef} className="scroll-mt-[84px] pb-44 pt-6">
                {searching ? (
                  <div key={`s-${normalizedQuery}`}>
                    <SectionHead
                      title="نتایج جست‌وجو"
                      count={searchResults.length}
                    />
                    {searchResults.length === 0 ? (
                      <EmptyState
                        saved={false}
                        onBack={() => changeTab("menu")}
                      />
                    ) : (
                      <ItemsLayout
                        items={searchResults}
                        mode={viewMode}
                        saved={saved}
                        onToggle={toggleSaved}
                        showCategory
                      />
                    )}
                  </div>
                ) : activeGroup ? (
                  <section
                    key={activeGroup.name}
                    id="items-start"
                    className="scroll-mt-[84px]"
                  >
                    <SectionHead
                      title={activeGroup.name}
                      count={activeGroup.items.length}
                    />
                    <ItemsLayout
                      items={activeGroup.items}
                      mode={viewMode}
                      saved={saved}
                      onToggle={toggleSaved}
                    />
                  </section>
                ) : (
                  <p className="py-10 text-center text-[13px] font-light text-[#14382E]/55">
                    یکی از دسته‌بندی‌ها را انتخاب کنید تا آیتم‌هایش نمایش داده
                    شود.
                  </p>
                )}

                {(searching || activeGroup) && (
                  <div className="mt-14 flex flex-col items-center">
                    <div className="mb-3 flex items-center gap-3">
                      <span className="h-px w-10 bg-[#CD9E6A]/50" />
                    </div>
                  </div>
                )}
              </section>
            </div>
          </>
        )}

        {tab === "saved" && (
          <section className="min-h-[100svh] px-3 pb-44 pt-[calc(max(env(safe-area-inset-top),14px)+16px)]">
            <SectionHead title="انتخاب‌های شما" count={savedItems.length} />
            <div className="mb-6 flex justify-center">
              <ViewSwitch value={viewMode} onChange={setViewMode} />
            </div>
            {savedItems.length === 0 ? (
              <EmptyState
                saved={saved.length === 0}
                onBack={() => changeTab("menu")}
              />
            ) : (
              <div key={`saved-${normalizedQuery}`}>
                <ItemsLayout
                  items={savedItems}
                  mode={viewMode}
                  saved={saved}
                  onToggle={toggleSaved}
                  showCategory
                />
              </div>
            )}
          </section>
        )}

        {tab === "cafe" && <CafeInfo />}

        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="بازگشت به بالای صفحه"
          style={{ bottom: "calc(env(safe-area-inset-bottom) + 88px)" }}
          className={`fixed left-[max(16px,calc(50%-284px))] z-40 grid h-12 w-12 place-items-center rounded-full border border-[#CD9E6A]/50 bg-[#1D4D3F] text-[#F3E3C3] shadow-[0_10px_28px_rgba(20,56,46,0.35)] transition-all duration-300 active:scale-95 ${
            showTop
              ? "translate-y-0 opacity-100"
              : "pointer-events-none translate-y-4 opacity-0"
          }`}
        >
          <ArrowUp size={20} strokeWidth={2} />
        </button>

        <nav
          aria-label="ناوبری اصلی"
          style={{ bottom: "max(env(safe-area-inset-bottom), 12px)" }}
          className="fixed left-1/2 z-50 flex w-[calc(100%-24px)] max-w-[380px] -translate-x-1/2 items-center justify-between rounded-full border border-white/70 bg-[#FAFAF8]/88 p-1.5 shadow-[0_16px_44px_rgba(60,40,15,0.25)] backdrop-blur-2xl backdrop-saturate-150"
        >
          <NavButton
            active={tab === "menu"}
            label="منو"
            icon={<Utensils size={19} strokeWidth={1.8} />}
            onClick={() => changeTab("menu")}
          />
          <NavButton
            active={tab === "saved"}
            label="علاقه‌مندی‌ها"
            icon={<Bookmark size={19} strokeWidth={1.8} />}
            count={saved.length}
            onClick={() => changeTab("saved")}
          />
          <NavButton
            active={tab === "cafe"}
            label="درباره ما"
            icon={<Coffee size={19} strokeWidth={1.8} />}
            onClick={() => changeTab("cafe")}
          />
        </nav>
      </div>
    </main>
  );
}

function CategoryTiles({
  groups,
  active,
  onPick,
}: {
  groups: { name: string; items: MenuItem[] }[];
  active: string;
  onPick: (name: string) => void;
}) {
  return (
    <div className="grid grid-cols-3 gap-3">
      {groups.map((g) => {
        const Icon = iconFor(g.name);
        const on = active === g.name;
        return (
          <button
            key={g.name}
            type="button"
            onClick={() => onPick(g.name)}
            className={`flex min-h-[126px] flex-col items-center justify-center gap-2 rounded-[24px] border px-1.5 py-3 transition active:scale-95 ${
              on
                ? "border-[#CD9E6A] bg-[#1D4D3F] text-white shadow-[0_10px_24px_rgba(29,77,63,0.35)]"
                : "border-[#E9E1D1] bg-[#F3EEE4] text-[#14382E] hover:border-[#CD9E6A]"
            }`}
          >
            <span
              className={`grid h-12 w-12 place-items-center rounded-full ring-1 transition ${
                on
                  ? "bg-white/90 text-[#CD9E6A] ring-white/60"
                  : "bg-white text-[#CD9E6A] ring-[#E8D5BC]"
              }`}
            >
              <Icon size={24} strokeWidth={1.5} />
            </span>
            <span className="text-center text-[12.5px] font-bold leading-5">
              {g.name}
            </span>
          </button>
        );
      })}
    </div>
  );
}

function ViewSwitch({
  value,
  onChange,
}: {
  value: ViewMode;
  onChange: (mode: ViewMode) => void;
}) {
  return (
    <div className="flex items-center gap-1 rounded-full border border-[#E9E1D1] bg-white p-1.5 shadow-[0_8px_22px_rgba(20,56,46,0.08)]">
      {viewModes.map(({ id, label, Icon }) => {
        const on = value === id;
        return (
          <button
            key={id}
            type="button"
            onClick={() => onChange(id)}
            aria-label={label}
            aria-pressed={on}
            className={`grid h-11 w-12 place-items-center rounded-full transition-all duration-300 ${
              on
                ? "bg-[#1D4D3F] text-[#F3E3C3] shadow-[0_6px_14px_rgba(29,77,63,0.3)]"
                : "text-[#14382E]/45"
            }`}
          >
            <Icon size={20} strokeWidth={1.8} />
          </button>
        );
      })}
    </div>
  );
}

function SearchField({
  value,
  onChange,
  autoFocus,
  className = "",
  inputRef,
  onFocus,
}: {
  value: string;
  onChange: (v: string) => void;
  autoFocus?: boolean;
  className?: string;
  inputRef?: RefObject<HTMLInputElement | null>;
  onFocus?: () => void;
}) {
  return (
    <label
      className={`flex h-12 items-center gap-2.5 rounded-full border border-[#E9E1D1] bg-[#FAFAF8] px-4 text-[#14382E] shadow-[0_6px_18px_rgba(20,56,46,0.06)] focus-within:border-[#CD9E6A] ${className}`}
    >
      <Search size={17} className="shrink-0 text-[#CD9E6A]" />
      <input
        ref={inputRef}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onFocus={onFocus}
        autoFocus={autoFocus}
        placeholder="دنبال چه طعمی می‌گردی؟"
        className="h-full min-w-0 flex-1 bg-transparent text-[13px] outline-none placeholder:font-light placeholder:text-[#14382E]/40"
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange("")}
          aria-label="پاک کردن جست‌وجو"
          className="grid h-7 w-7 shrink-0 place-items-center rounded-full text-[#14382E]/60"
        >
          <X size={15} />
        </button>
      )}
    </label>
  );
}

function SectionHead({ title, count }: { title: string; count: number }) {
  return (
    <div className="mb-5 flex items-center gap-3">
      <h2 className="text-[25px] font-bold tracking-tight">{title}</h2>
      <div className="h-px flex-1 bg-gradient-to-l from-[#CD9E6A]/60 to-transparent" />
      {/* <span className="rounded-full border border-[#CD9E6A]/40 bg-[#CD9E6A]/15 px-3 py-1 text-[11px] font-medium text-[#1D4D3F]">
        {fa(count)} آیتم
      </span> */}
    </div>
  );
}

function ItemsLayout({
  items,
  mode,
  saved,
  onToggle,
  showCategory,
}: {
  items: MenuItem[];
  mode: ViewMode;
  saved: number[];
  onToggle: (id: number) => void;
  showCategory?: boolean;
}) {
  const wrap =
    mode === "large"
      ? "grid grid-cols-1 gap-4"
      : mode === "list"
        ? "flex flex-col gap-3"
        : "grid grid-cols-2 gap-3";

  return (
    <div key={mode} className={wrap}>
      {items.map((item, i) => (
        <MenuCard
          key={item.id}
          item={item}
          mode={mode}
          index={i}
          wide={false}
          saved={saved.includes(item.id)}
          onToggle={() => onToggle(item.id)}
          showCategory={showCategory}
        />
      ))}
    </div>
  );
}

function Thumb({ item }: { item: MenuItem }) {
  const [failed, setFailed] = useState(false);
  const src = item.image || `/images/menu/${item.id}.webp`;

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (failed) {
    return (
      <div className="absolute inset-0 grid place-items-center bg-gradient-to-br from-[#F3EEE4] to-[#E9E1D1]">
        <Coffee size={34} strokeWidth={1} className="text-[#CD9E6A]/70" />
      </div>
    );
  }
  return (
    <img
      src={src}
      alt={item.title}
      loading="lazy"
      onError={() => setFailed(true)}
      className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
    />
  );
}

function Price({
  value,
  small,
  onPhoto,
}: {
  value: string;
  small?: boolean;
  onPhoto?: boolean;
}) {
  return (
    <div
      className={`shrink-0 text-left ${
        onPhoto
          ? "rounded-2xl bg-[#1c140b]/55 px-3 py-1.5 ring-1 ring-[#CD9E6A]/40 backdrop-blur-md"
          : ""
      }`}
    >
      <span
        className={`block font-bold tabular-nums ${
          small ? "text-[14px]" : "text-[17px]"
        } ${onPhoto ? "text-[#f0d4a6]" : "text-[#1D4D3F]"}`}
      >
        {formatPrice(value)}
      </span>
      <span
        className={`block text-[10px] font-light ${
          onPhoto ? "text-white/70" : "text-[#14382E]/50"
        }`}
      >
        تومان
      </span>
    </div>
  );
}

function SaveButton({
  saved,
  onToggle,
  onPhoto,
  className = "",
}: {
  saved: boolean;
  onToggle: () => void;
  onPhoto?: boolean;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={saved ? "حذف از علاقه‌مندی‌ها" : "افزودن به علاقه‌مندی‌ها"}
      aria-pressed={saved}
      className={`grid h-11 w-11 place-items-center rounded-full border transition active:scale-90 ${
        saved
          ? "border-[#CD9E6A] bg-[#1D4D3F] text-white shadow-[0_6px_18px_rgba(29,77,63,0.45)]"
          : onPhoto
            ? "border-white/70 bg-white/75 text-[#14382E] backdrop-blur-xl"
            : "border-[#E9E1D1] bg-[#F3EEE4] text-[#14382E]"
      } ${className}`}
    >
      <Bookmark
        size={17}
        strokeWidth={1.8}
        fill={saved ? "currentColor" : "none"}
      />
    </button>
  );
}

function MenuCard({
  item,
  mode,
  index,
  wide,
  saved,
  onToggle,
  showCategory,
}: {
  item: MenuItem;
  mode: ViewMode;
  index: number;
  wide?: boolean;
  saved: boolean;
  onToggle: () => void;
  showCategory?: boolean;
}) {
  const enterStyle = { animationDelay: `${Math.min(index, 10) * 40}ms` };
  const desc = item.description || "یک انتخاب خوش‌طعم از منوی A.Four";

  if (mode === "list") {
    return (
      <article
        style={enterStyle}
        className="fade-in group flex items-center gap-3 rounded-[26px] border border-[#E9E1D1]/70 bg-[#FAFAF8] p-2.5 shadow-[0_8px_22px_rgba(60,40,15,0.06)]"
      >
        <div className="relative h-[92px] w-[92px] shrink-0 overflow-hidden rounded-[18px] bg-[#F1ECE1]">
          <Thumb item={item} />
        </div>
        <div className="min-w-0 flex-1">
          {showCategory && (
            <span className="text-[10px] font-medium text-[#1D4D3F]">
              {item.category}
            </span>
          )}
          <h3 className="line-clamp-1 text-[14px] font-bold leading-7">
            {item.title}
          </h3>
          <p className="line-clamp-2 text-[11px] font-light leading-5 text-[#14382E]/60">
            {desc}
          </p>
        </div>
        <div className="flex shrink-0 flex-col items-end gap-1">
          <SaveButton saved={saved} onToggle={onToggle} />
          <Price value={item.price} small />
        </div>
      </article>
    );
  }

  if (mode === "grid") {
    return (
      <article
        style={enterStyle}
        className="fade-in group flex min-w-0 flex-col overflow-hidden rounded-[28px] border border-[#E9E1D1]/70 bg-[#FAFAF8] shadow-[0_12px_30px_rgba(60,40,15,0.09)]"
      >
        <div className="relative aspect-square overflow-hidden bg-[#F1ECE1]">
          <Thumb item={item} />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/10 to-transparent" />
          <SaveButton
            saved={saved}
            onToggle={onToggle}
            onPhoto
            className="absolute left-2 top-2"
          />
          {showCategory && (
            <span className="absolute right-2 top-2 rounded-full bg-[#1c140b]/60 px-2.5 py-1 text-[10px] font-medium text-white backdrop-blur-md">
              {item.category}
            </span>
          )}
        </div>
        <div className="flex flex-1 flex-col p-3">
          <h3 className="line-clamp-1 text-[13.5px] font-bold leading-6">
            {item.title}
          </h3>
          <p className="mt-0.5 line-clamp-2 min-h-[40px] text-[11px] font-light leading-5 text-[#14382E]/60">
            {desc}
          </p>
          <div className="mt-2 flex items-end justify-between border-t border-[#E9E1D1]/70 pt-2.5">
            <span className="text-[10px] text-[#14382E]/45">قیمت</span>
            <Price value={item.price} small />
          </div>
        </div>
      </article>
    );
  }

  return (
    <article
      style={enterStyle}
      className="fade-in group flex min-w-0 flex-col overflow-hidden rounded-[32px] border border-[#E9E1D1]/70 bg-[#FAFAF8] shadow-[0_18px_44px_rgba(60,40,15,0.1)]"
    >
      <div className="px-2.5 pt-2.5">
        <div className="relative aspect-square overflow-hidden rounded-[24px] bg-[#F1ECE1]">
          <Thumb item={item} />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-black/10 to-transparent" />
          <SaveButton
            saved={saved}
            onToggle={onToggle}
            onPhoto
            className="absolute left-3 top-3"
          />
          {showCategory && (
            <span className="absolute right-3 top-3 rounded-full bg-[#1c140b]/55 px-2.5 py-1 text-[10px] font-medium text-white backdrop-blur-md">
              {item.category}
            </span>
          )}
        </div>
      </div>

      <div className="flex flex-col gap-1.5 bg-gradient-to-b from-[#FAFAF8] to-[#F4EFE5] px-4 pb-3.5 pt-3">
        <h3 className="line-clamp-1 text-[17px] font-bold leading-7 tracking-tight text-[#14382E]">
          {item.title}
        </h3>
        <p className="line-clamp-1 text-[12px] font-light leading-5 text-[#14382E]/60">
          {desc}
        </p>
        <div className="mt-1 flex items-center justify-between gap-3 border-t border-[#CD9E6A]/25 pt-3.5">
          <span className="inline-flex items-center gap-2.5 text-[14px] font-bold tracking-[1px] text-[#14382E]">
            <span className="h-2 w-2 rounded-full bg-[#CD9E6A]" />
            قیمت
          </span>
          <div className="flex items-baseline gap-1.5 rounded-2xl bg-[#1D4D3F]/[0.06] px-4 py-2.5">
            <span className="text-[22px] font-bold leading-none tabular-nums text-[#1D4D3F]">
              {formatPrice(item.price)}
            </span>
            <span className="text-[13px] font-light text-[#14382E]/60">
              تومان
            </span>
          </div>
        </div>
      </div>
    </article>
  );
}

function EmptyState({ saved, onBack }: { saved: boolean; onBack: () => void }) {
  return (
    <div className="fade-in flex min-h-[300px] flex-col items-center justify-center rounded-[28px] border border-[#E9E1D1] bg-[#FAFAF8] px-6 text-center">
      <div className="grid h-16 w-16 place-items-center rounded-2xl bg-[#CD9E6A]/15 text-[#1D4D3F]">
        {saved ? <Bookmark size={27} /> : <Search size={27} />}
      </div>
      <h3 className="mt-5 text-[16px] font-bold">
        {saved ? "هنوز آیتمی ذخیره نکرده‌اید" : "موردی پیدا نشد"}
      </h3>
      <p className="mt-2 max-w-[250px] text-[12px] font-light leading-7 text-[#14382E]/60">
        {saved
          ? "روی نشانک هر آیتم بزنید تا اینجا نگهش داریم."
          : "عبارت دیگری را جست‌وجو کنید یا از دسته‌بندی‌ها انتخاب کنید."}
      </p>
      {saved && (
        <button
          type="button"
          onClick={onBack}
          className="mt-5 flex items-center gap-2 rounded-full bg-[#1D4D3F] px-6 py-3 text-[12px] font-bold text-white"
        >
          مشاهده منو
          <ChevronLeft size={15} />
        </button>
      )}
    </div>
  );
}

// function CafeInfo() {
//   return (
//     <section className="min-h-[100svh] px-3 pb-44 pt-[calc(max(env(safe-area-inset-top),14px)+16px)]">
//       <div className="relative isolate overflow-hidden rounded-[32px] bg-gradient-to-br from-[#245746] via-[#1D4D3F] to-[#102F26] px-6 py-12 text-center shadow-[0_20px_50px_rgba(20,56,46,0.25)]">
//         {/* Ambient glow */}
//         <div className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full bg-[#E8C99A]/20 blur-[80px]" />
//         <div className="pointer-events-none absolute -bottom-24 -left-12 h-52 w-52 rounded-full bg-[#D9B27A]/10 blur-[70px]" />

//         <div className="relative flex flex-col items-center">
//           {/* Glass Logo Container */}
//           <div className="relative flex h-36 w-52 items-center justify-center overflow-hidden rounded-[28px] border border-white/[0.16] bg-white/[0.07] shadow-[0_12px_35px_rgba(0,0,0,0.15),inset_0_1px_1px_rgba(255,255,255,0.18)] backdrop-blur-xl">
//             {/* Glass reflection */}
//             <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/[0.12] via-transparent to-[#D9B27A]/[0.08]" />

//             {/* Logo glow */}
//             <div className="pointer-events-none absolute h-24 w-32 rounded-full bg-[#F3D9AE]/20 blur-[35px]" />

//             <img
//               src="/images/A.Four-09.png"
//               alt="A.Four"
//               className="relative z-10 h-24 w-auto max-w-[80%] object-contain drop-shadow-[0_3px_12px_rgba(255,235,200,0.18)]"
//             />
//           </div>

//           <div className="my-6 flex items-center justify-center gap-3">
//             <span className="h-px w-8 bg-[#CD9E6A]/50" />
//             <span className="h-1.5 w-1.5 rotate-45 bg-[#CD9E6A]" />
//             <span className="h-px w-8 bg-[#CD9E6A]/50" />
//           </div>

//           <p className="text-[14px] font-light tracking-wide text-[#f5f2ed]/80">
//             جایی برای همه
//           </p>
//         </div>
//       </div>

//       <h2 className="mb-4 mt-8 text-[21px] font-bold tracking-tight">
//         اطلاعات کافه
//       </h2>

//       <div className="overflow-hidden rounded-[26px] border border-[#E9E1D1] bg-[#FAFAF8] px-5">
//         <InfoRow
//           icon={<MapPin size={19} strokeWidth={1.6} />}
//           label="آدرس"
//           value="زیباشهر منطقه 1، بلوار مطهری، شقایق ۷"
//         />
//         <InfoRow
//           icon={<Clock3 size={19} strokeWidth={1.6} />}
//           label="ساعت کاری"
//           value="۱۶:۰۰ تا ۲۴:۰۰، همه روزه"
//         />
//         <InfoRow
//           icon={<Clock3 size={19} strokeWidth={1.6} />}
//           label="telegram"
//           value=""
//         />
//         <InfoRow
//           icon={<Clock3 size={19} strokeWidth={1.6} />}
//           label="instagram"
//           value=""
//         />
//         <InfoRow
//           icon={<Clock3 size={19} strokeWidth={1.6} />}
//           label="whatsapp"
//           value=""
//         />
//         <InfoRow
//           icon={<Phone size={19} strokeWidth={1.6} />}
//           label="تماس با ما"
//           value="0283 254 4444"
//           ltr
//           href="tel:02832544444"
//           last
//         />
//       </div>

//       <div className="mt-5 grid grid-cols-2 gap-3">
//         <a
//           href="https://instagram.com/A.fourcenter"
//           target="_blank"
//           rel="noreferrer"
//           className="flex h-14 items-center justify-center rounded-full border border-[#2D6A55] text-[13px] font-bold text-[#1D4D3F] transition active:scale-95"
//         >
//           اینستاگرام
//         </a>
//         <a
//           href="https://t.me/Afourcenter"
//           target="_blank"
//           rel="noreferrer"
//           className="flex h-14 items-center justify-center gap-2 rounded-full bg-[#1D4D3F] text-[13px] font-bold text-white shadow-[0_8px_20px_rgba(29,77,63,0.3)] transition active:scale-95"
//         >
//           <Send size={16} strokeWidth={1.8} />
//           تلگرام
//         </a>
//       </div>

//       <p className="mt-10 text-center text-[12px] font-light text-[#14382E]/50">
//         خوشحالیم که انتخابمان کرده‌اید.
//       </p>
//     </section>
//   );
// }
const CAFE_LINKS = {
  instagram: "https://www.instagram.com/a.fourfoodmarket/",
  telegram: "https://t.me/Afourfoodmarket",
  whatsapp: "https://wa.me/989002854000",
};

const CAFE_PHONE = { display: "0283 254 4444", href: "tel:02832544444" };
const CAFE_PHONES = [
  { label: "ثابت", display: "0283 254 4444", href: "tel:02832544444" },
  { label: "همراه", display: "0900 285 4000", href: "tel:09002854000" },
];
const CAFE_HOURS = { open: "۱۶:۰۰", close: "۲۴:۰۰", label: "همه روزه" };

function InstagramGlyph({ size = 20 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.3" cy="6.7" r="0.6" fill="currentColor" />
    </svg>
  );
}

function TelegramGlyph({ size = 20 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M21.5 3.5 2.8 10.7c-.8.3-.8 1.4 0 1.7l4.6 1.6 1.8 5.4c.2.6.9.8 1.4.4l2.6-2.1 4.7 3.5c.6.4 1.4.1 1.6-.6L22.6 4.6c.2-.9-.6-1.5-1.1-1.1Z" />
      <path d="m7.4 13.9 9.8-6" />
    </svg>
  );
}

function WhatsAppGlyph({ size = 20 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M3.5 20.5l1.2-4.1A8.5 8.5 0 1 1 8 19.3l-4.5 1.2Z" />
      <path d="M9 9.2c0 3 2.8 5.8 5.8 5.8l1-1.2-1.8-1-.8.8c-1-.4-2.4-1.8-2.8-2.8l.8-.8-1-1.8Z" />
    </svg>
  );
}

function InfoItem({
  icon,
  label,
  children,
  href,
  last,
}: {
  icon: ReactNode;
  label: string;
  children: ReactNode;
  href?: string;
  last?: boolean;
}) {
  const inner = (
    <>
      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#14382E] text-[#E9C895]">
        {icon}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-[10.5px] font-semibold uppercase tracking-[2px] text-[#A07840]">
          {label}
        </span>
        <span className="mt-1 block text-[14.5px] font-semibold leading-6 text-[#14382E]">
          {children}
        </span>
      </span>
    </>
  );
  const cls = `flex items-center gap-4 py-5 ${last ? "" : "border-b border-[#14382E]/8"}`;
  return href ? (
    <a href={href} className={`${cls} transition active:opacity-70`}>
      {inner}
    </a>
  ) : (
    <div className={cls}>{inner}</div>
  );
}

function SocialOrb({
  href,
  label,
  icon,
}: {
  href: string;
  label: string;
  icon: ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="group flex flex-col items-center gap-2.5 transition active:scale-95"
    >
      <span className="grid h-16 w-16 place-items-center rounded-full border border-[#CD9E6A]/40 bg-gradient-to-b from-[#FAFAF8] to-[#F1EBDF] text-[#A07840] shadow-[0_12px_28px_-10px_rgba(60,40,15,0.35)] transition group-hover:border-[#CD9E6A]">
        {icon}
      </span>
      <span className="text-[12px] font-semibold text-[#14382E]/80">
        {label}
      </span>
    </a>
  );
}

function CafeInfo() {
  const socials = [
    {
      key: "instagram",
      label: "اینستاگرام",
      href: CAFE_LINKS.instagram,
      icon: <InstagramGlyph />,
    },
    {
      key: "telegram",
      label: "تلگرام",
      href: CAFE_LINKS.telegram,
      icon: <TelegramGlyph />,
    },
    {
      key: "whatsapp",
      label: "واتساپ",
      href: CAFE_LINKS.whatsapp,
      icon: <WhatsAppGlyph />,
    },
  ].filter((s) => s.href);

  return (
    <section className="min-h-[100svh] pb-44 pt-[max(env(safe-area-inset-top),14px)] text-[#14382E]">
      {/* <div className="relative mx-3 overflow-hidden rounded-[40px] bg-[#143A30] px-6 pb-16 pt-14 text-center shadow-[0_40px_80px_-30px_rgba(14,42,34,0.75)]">
        <div className="pointer-events-none absolute -right-28 -top-32 h-96 w-96 rounded-full bg-[#CD9E6A]/25 blur-[120px]" />
        <div className="pointer-events-none absolute -bottom-32 -left-24 h-80 w-80 rounded-full bg-[#CD9E6A]/15 blur-[110px]" />
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.12]"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, #CD9E6A 1px, transparent 0)",
            backgroundSize: "22px 22px",
          }}
        />
        <div className="pointer-events-none absolute inset-3 rounded-[32px] border border-[#CD9E6A]/20" />

        <div className="relative flex flex-col items-center">
          <img
            src="/images/A.Four-09.png"
            alt="A.Four"
            className="w-[min(230px,64vw)] object-contain drop-shadow-[0_12px_30px_rgba(0,0,0,0.5)]"
          />

          <div className="mt-7 inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/10 px-4 py-2 backdrop-blur-md">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#CD9E6A] opacity-50" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#CD9E6A]" />
            </span>
            <span className="text-[12px] font-medium text-white/90">
              {CAFE_HOURS.open} تا {CAFE_HOURS.close} · {CAFE_HOURS.label}
            </span>
          </div>
        </div>
      </div> */}

      <div className="mt-14 px-6">
        <p className="text-[10.5px] font-semibold uppercase tracking-[3px] text-[#A07840]">
          درباره ما
        </p>
        <h2 className="mt-2 text-[28px] font-bold leading-tight tracking-tight">
          اطلاعات کافه
        </h2>
      </div>

      <div className="mx-3 mt-6 rounded-[32px] border border-[#E8D5BC]/70 bg-[#FAFAF8] px-6 shadow-[0_24px_60px_-24px_rgba(60,40,15,0.22)]">
        <InfoItem icon={<MapPin size={17} strokeWidth={1.6} />} label="آدرس">
          زیباشهر، منطقه ۱، بلوار مطهری، شقایق ۷
        </InfoItem>
        <InfoItem
          icon={<Clock3 size={17} strokeWidth={1.6} />}
          label="ساعت کاری"
        >
          <span dir="ltr" className="inline-block">
            {CAFE_HOURS.open} – {CAFE_HOURS.close}
          </span>{" "}
          · {CAFE_HOURS.label}
        </InfoItem>
        <InfoItem
          icon={<Phone size={17} strokeWidth={1.6} />}
          label="تماس"
          last
        >
          <span className="flex flex-col items-start gap-2">
            {CAFE_PHONES.map((phone) => (
              <a
                key={phone.href}
                href={phone.href}
                className="inline-flex items-center gap-2.5 transition active:opacity-70"
              >
                {/* <span className="text-[11px] font-light text-[#14382E]/55">
                  {phone.label}
                </span> */}
                <span dir="ltr">{phone.display}</span>
              </a>
            ))}
          </span>
        </InfoItem>
      </div>

      {socials.length > 0 && (
        <>
          <div className="mt-14 px-6">
            <p className="text-[10.5px] font-semibold uppercase tracking-[3px] text-[#A07840]">
              ارتباط
            </p>
            <h2 className="mt-2 text-[24px] font-bold leading-tight tracking-tight">
              ما را دنبال کنید
            </h2>
          </div>

          <div className="mt-7 flex justify-center gap-7 px-6">
            {socials.map((s) => (
              <SocialOrb
                key={s.key}
                href={s.href}
                label={s.label}
                icon={s.icon}
              />
            ))}
          </div>
        </>
      )}

      {/* ───── CTA ───── */}
      <div className="mx-3 mt-14">
        <a
          href={CAFE_PHONE.href}
          className="flex h-16 items-center justify-center gap-3 rounded-full bg-[#14382E] text-[14px] font-bold tracking-wide text-[#F3E3C3] shadow-[0_20px_40px_-14px_rgba(20,56,46,0.6)] transition active:scale-[0.98]"
        >
          <span className="grid h-9 w-9 place-items-center rounded-full bg-[#CD9E6A]/20 text-[#E9C895]">
            <Phone size={16} strokeWidth={1.8} />
          </span>
          تماس با کافه
        </a>
      </div>
    </section>
  );
}

function InfoRow({
  icon,
  label,
  value,
  ltr,
  href,
  last,
}: {
  icon: ReactNode;
  label: string;
  value: string;
  ltr?: boolean;
  href?: string;
  last?: boolean;
}) {
  const body = (
    <>
      <div className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-[#A07840]/12 text-[#A07840]">
        {icon}
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-[11px] font-light text-[#14382E]/55">{label}</p>
        <p
          dir={ltr ? "ltr" : undefined}
          className={`mt-0.5 text-[14px] font-bold leading-7 ${
            ltr ? "text-right" : ""
          }`}
        >
          {value}
        </p>
      </div>
    </>
  );
  const cls = `flex items-center gap-4 py-4 ${
    last ? "" : "border-b border-[#E8D5BC]/70"
  }`;
  return href ? (
    <a href={href} className={cls}>
      {body}
    </a>
  ) : (
    <div className={cls}>{body}</div>
  );
}

function NavButton({
  active,
  label,
  icon,
  count,
  onClick,
}: {
  active: boolean;
  label: string;
  icon: ReactNode;
  count?: number;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-current={active ? "page" : undefined}
      className={`relative flex h-12 flex-1 items-center justify-center gap-2 rounded-full px-2 text-[12px] transition-all duration-300 ${
        active
          ? "bg-[#1D4D3F] font-bold text-[#F3E3C3] shadow-[0_6px_16px_rgba(29,77,63,0.4)]"
          : "font-medium text-[#14382E]/55"
      }`}
    >
      {icon}
      {active ? (
        <span className="whitespace-nowrap">{label}</span>
      ) : (
        <span className="sr-only">{label}</span>
      )}
      {!!count && count > 0 && (
        <span className="absolute -top-1 right-1 grid h-[18px] min-w-[18px] place-items-center rounded-full border-2 border-[#FAFAF8] bg-[#14382E] px-1 text-[10px] font-bold tabular-nums text-white">
          {fa(count)}
        </span>
      )}
    </button>
  );
}
