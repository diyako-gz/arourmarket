"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Plus,
  Trash2,
  Pencil,
  Upload,
  Lock,
  Search,
  Image as ImageIcon,
  Save,
  X,
  ArrowUpRight,
  LogOut,
  FolderPlus,
  Eye,
  EyeOff,
} from "lucide-react";
import { categories as defaultCategories } from "@/data/menu";

type MenuItem = {
  id: number;
  title: string;
  description: string;
  price: string;
  category: string;
  image?: string;
  hidden?: boolean;
};

type MenuData = {
  categories: string[];
  hiddenCategories: string[];
  items: MenuItem[];
};

const FALLBACK_CATS = defaultCategories.filter((c) => c !== "همه");
const PASS_KEY = "afour_admin_pass";
const norm = (s: string) => s.replace(/[\u200c\s]/g, "");
const isCatHidden = (hidden: string[], name: string) =>
  hidden.some((c) => norm(c) === norm(name));

/* Loads the menu straight from the server. Throws on any failure, so callers
   never fall back to stale or built-in data and write it back. */
async function fetchServerMenu(): Promise<MenuData> {
  const res = await fetch("/api/menu", { cache: "no-store" });
  const data = await res.json().catch(() => null);
  if (!res.ok || !data || !Array.isArray(data.items) || !Array.isArray(data.categories)) {
    throw new Error("بارگذاری منو از سرور ناموفق بود. ذخیره‌سازی متوقف شد.");
  }
  return {
    categories: data.categories.filter((c: string) => c !== "همه"),
    hiddenCategories: Array.isArray(data.hiddenCategories) ? data.hiddenCategories : [],
    items: data.items,
  };
}

async function postServerMenu(password: string, payload: unknown): Promise<void> {
  const res = await fetch("/api/menu", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-admin-password": password,
    },
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    const data = (await res.json().catch(() => ({}))) as { error?: string };
    throw new Error(data.error || "خطا در ذخیره تغییرات!");
  }
}

function insertItemInCategory(list: MenuItem[], newItem: MenuItem): MenuItem[] {
  const targetNorm = norm(newItem.category);
  let lastIndexInCat = -1;
  for (let i = list.length - 1; i >= 0; i--) {
    if (norm(list[i].category) === targetNorm) {
      lastIndexInCat = i;
      break;
    }
  }
  if (lastIndexInCat !== -1) {
    const copy = [...list];
    copy.splice(lastIndexInCat + 1, 0, newItem);
    return copy;
  }
  return [...list, newItem];
}

export default function AdminPage() {
  const [password, setPassword] = useState("");
  const [authenticated, setAuthenticated] = useState(false);
  const [authError, setAuthError] = useState("");
  const [checkingAuth, setCheckingAuth] = useState(false);

  const [categories, setCategories] = useState<string[]>([...FALLBACK_CATS]);
  const [hiddenCategories, setHiddenCategories] = useState<string[]>([]);
  const [items, setItems] = useState<MenuItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState<{ text: string; error?: boolean } | null>(
    null,
  );

  const [selectedCat, setSelectedCat] = useState("همه");
  const [query, setQuery] = useState("");

  const [newCatOpen, setNewCatOpen] = useState(false);
  const [newCatName, setNewCatName] = useState("");

  const [editingItem, setEditingItem] = useState<MenuItem | null>(null);
  const [isNew, setIsNew] = useState(false);
  const [uploading, setUploading] = useState(false);

  const showToast = (text: string, error = false) => {
    setToast({ text, error });
    setTimeout(() => setToast(null), 3200);
  };

  const applyMenu = (data: MenuData) => {
    setCategories(data.categories.length > 0 ? data.categories : [...FALLBACK_CATS]);
    setHiddenCategories(data.hiddenCategories);
    setItems(data.items);
    setLoadError(null);
  };

  const refreshMenu = async () => {
    setLoading(true);
    try {
      applyMenu(await fetchServerMenu());
    } catch (err) {
      setLoadError(err instanceof Error ? err.message : "خطا در بارگذاری منو");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const savedPass = sessionStorage.getItem(PASS_KEY);
    if (savedPass) {
      setPassword(savedPass);
      setAuthenticated(true);
    }
    refreshMenu();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* Every change: read the latest server copy, apply the change to it, save.
     The admin never saves its own possibly-stale copy of the menu. */
  const mutateMenu = async (
    change: (current: MenuData) => MenuData,
    successText = "تغییرات با موفقیت ذخیره شد",
  ): Promise<boolean> => {
    setSaving(true);
    try {
      const current = await fetchServerMenu();
      const next = change(current);
      await postServerMenu(password, next);
      applyMenu(next);
      showToast(successText);
      return true;
    } catch (err) {
      showToast(err instanceof Error ? err.message : "خطا در ذخیره تغییرات!", true);
      return false;
    } finally {
      setSaving(false);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setCheckingAuth(true);
    setAuthError("");
    try {
      const res = await fetch("/api/menu", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-admin-password": password,
        },
        body: JSON.stringify({ verifyOnly: true }),
      });
      if (res.ok) {
        sessionStorage.setItem(PASS_KEY, password);
        setAuthenticated(true);
      } else if (res.status === 401) {
        setAuthError("رمز عبور وارد شده صحیح نیست.");
      } else {
        setAuthError("خطا در برقراری ارتباط با سرور.");
      }
    } catch {
      setAuthError("خطا در برقراری ارتباط با سرور.");
    } finally {
      setCheckingAuth(false);
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem(PASS_KEY);
    setAuthenticated(false);
    setPassword("");
  };

  const handleAddCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    const clean = newCatName.trim();
    if (!clean) return;
    const ok = await mutateMenu(
      (cur) => {
        if (cur.categories.includes(clean)) {
          throw new Error("این دسته‌بندی از قبل وجود دارد");
        }
        return { ...cur, categories: [...cur.categories, clean] };
      },
      "دسته‌بندی اضافه شد",
    );
    if (ok) {
      setNewCatName("");
      setNewCatOpen(false);
      setSelectedCat(clean);
    }
  };

  const availableCats = categories.length > 0 ? categories : [...FALLBACK_CATS];

  const toggleItemHidden = (item: MenuItem) => {
    mutateMenu(
      (cur) => ({
        ...cur,
        items: cur.items.map((i) =>
          i.id === item.id ? { ...i, hidden: !i.hidden } : i,
        ),
      }),
      item.hidden ? "آیتم دوباره نمایش داده شد" : "آیتم پنهان شد",
    );
  };

  const toggleCategoryHidden = (name: string) => {
    const nowHidden = isCatHidden(hiddenCategories, name);
    mutateMenu(
      (cur) => ({
        ...cur,
        hiddenCategories: nowHidden
          ? cur.hiddenCategories.filter((c) => norm(c) !== norm(name))
          : [...cur.hiddenCategories, name],
      }),
      nowHidden ? "دسته دوباره نمایش داده شد" : "دسته پنهان شد",
    );
  };

  const openAddModal = () => {
    const nextId =
      items.length > 0 ? Math.max(...items.map((i) => i.id)) + 1 : 1;
    const defaultCat =
      selectedCat !== "همه" && availableCats.includes(selectedCat)
        ? selectedCat
        : availableCats[0] || "اسپرسو بار";

    setIsNew(true);
    setEditingItem({
      id: nextId,
      title: "",
      description: "",
      price: "",
      category: defaultCat,
      image: `/images/menu/${nextId}.webp`,
      hidden: false,
    });
  };

  const openEditModal = (item: MenuItem) => {
    setIsNew(false);
    setEditingItem({
      ...item,
      category: item.category || availableCats[0] || "اسپرسو بار",
    });
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !editingItem) return;

    setUploading(true);
    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("itemId", String(editingItem.id));

      const res = await fetch("/api/upload", {
        method: "POST",
        headers: { "x-admin-password": password },
        body: formData,
      });

      const data = await res.json();
      if (res.ok && data.url) {
        setEditingItem({ ...editingItem, image: data.url });
        showToast("تصویر آپلود شد");
      } else {
        showToast(data.error || "خطا در آپلود تصویر", true);
      }
    } catch {
      showToast("خطا در آپلود تصویر", true);
    } finally {
      setUploading(false);
    }
  };

  const handleSaveItem = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingItem || !editingItem.title.trim()) return;
    const draft = editingItem;
    const savedCategory = draft.category || availableCats[0] || FALLBACK_CATS[0];

    const ok = await mutateMenu((cur) => {
      const category = draft.category || cur.categories[0] || FALLBACK_CATS[0];
      const base = {
        title: draft.title.trim(),
        description: draft.description.trim(),
        price: draft.price.trim(),
        category,
        hidden: draft.hidden === true,
      };

      if (isNew) {
        // Pick the id from the latest server copy, so two admins never collide.
        const id = cur.items.length > 0 ? Math.max(...cur.items.map((i) => i.id)) + 1 : 1;
        const image =
          draft.image === `/images/menu/${draft.id}.webp`
            ? `/images/menu/${id}.webp`
            : draft.image;
        const newItem: MenuItem = { id, ...base, image };
        return { ...cur, items: insertItemInCategory(cur.items, newItem) };
      }

      if (!cur.items.some((i) => i.id === draft.id)) {
        throw new Error("این آیتم دیگر در منو وجود ندارد");
      }
      return {
        ...cur,
        items: cur.items.map((i) =>
          i.id === draft.id ? { ...draft, ...base } : i,
        ),
      };
    });

    if (ok) {
      setSelectedCat(savedCategory);
      setEditingItem(null);
    }
  };

  const handleDelete = (id: number, title: string) => {
    if (!window.confirm(`آیا از حذف «${title}» مطمئن هستید؟`)) return;
    mutateMenu(
      (cur) => ({ ...cur, items: cur.items.filter((i) => i.id !== id) }),
      "آیتم حذف شد",
    );
  };

  const handleQuickPriceChange = (id: number, newPrice: string) => {
    const trimmed = newPrice.trim();
    const current = items.find((i) => i.id === id);
    if (!current || current.price === trimmed) return;
    mutateMenu((cur) => ({
      ...cur,
      items: cur.items.map((i) => (i.id === id ? { ...i, price: trimmed } : i)),
    }));
  };

  const filteredItems = items.filter((item) => {
    const matchCat =
      selectedCat === "همه" || norm(item.category) === norm(selectedCat);
    const q = query.trim().toLocaleLowerCase("fa");
    const matchQuery =
      !q ||
      `${item.title} ${item.description} ${item.category}`
        .toLocaleLowerCase("fa")
        .includes(q);
    return matchCat && matchQuery;
  });

  const selectedCatHidden =
    selectedCat !== "همه" && isCatHidden(hiddenCategories, selectedCat);

  if (!authenticated) {
    return (
      <main
        dir="rtl"
        className="grid min-h-[100svh] place-items-center bg-[#EBE4D6] px-4 text-[#14382E]"
      >
        <form
          onSubmit={handleLogin}
          className="w-full max-w-[380px] rounded-[32px] border border-[#E8D5BC] bg-[#FAFAF8] p-7 shadow-[0_20px_50px_rgba(60,40,15,0.12)]"
        >
          <div className="mx-auto mb-4 grid h-14 w-14 place-items-center rounded-2xl bg-[#A07840]/15 text-[#A07840]">
            <Lock size={24} />
          </div>
          <h1 className="text-center text-[20px] font-bold">
            مدیریت منوی A.Four
          </h1>
          <p className="mt-1 text-center text-[12px] text-[#14382E]/60">
            برای دسترسی به پنل مدیریت، رمز عبور را وارد کنید
          </p>

          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="رمز عبور ادمین"
            autoFocus
            className="mt-6 h-12 w-full rounded-2xl border border-[#E8D5BC] bg-[#F5F2ED] px-4 text-[14px] outline-none focus:border-[#A07840]"
          />

          {authError && (
            <p className="mt-2 text-[12px] font-medium text-red-600">
              {authError}
            </p>
          )}

          <button
            type="submit"
            disabled={checkingAuth}
            className="mt-5 h-12 w-full rounded-full bg-[#A07840] text-[14px] font-bold text-white shadow-[0_8px_20px_rgba(160,120,64,0.3)] transition active:scale-95 disabled:opacity-60"
          >
            {checkingAuth ? "در حال بررسی..." : "ورود به پنل"}
          </button>

          <Link
            href="/"
            className="mt-4 flex items-center justify-center gap-1 text-[12px] text-[#14382E]/60 hover:text-[#A07840]"
          >
            بازگشت به منوی مشتریان
            <ArrowUpRight size={14} />
          </Link>
        </form>
      </main>
    );
  }

  return (
    <main dir="rtl" className="min-h-[100svh] bg-[#DCD2BD] text-[#14382E]">
      <div className="mx-auto min-h-[100svh] max-w-[760px] bg-[#EBE4D6] px-4 pb-24 pt-6 shadow-[0_0_80px_rgba(60,40,15,0.2)]">
        {toast && (
          <div
            className={`fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-full px-5 py-3 text-[13px] font-bold text-white shadow-xl ${
              toast.error ? "bg-red-700" : "bg-[#14382E]"
            }`}
          >
            {toast.text}
          </div>
        )}

        <header className="rounded-[28px] border border-[#E8D5BC] bg-[#FAFAF8] p-5 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h1 className="text-[20px] font-bold">پنل مدیریت منو</h1>
              <p className="mt-0.5 text-[12px] text-[#14382E]/60">
                مجموع {items.length} آیتم در {availableCats.length} دسته‌بندی
                {hiddenCategories.length > 0 &&
                  ` · ${hiddenCategories.length} دسته پنهان`}
              </p>
            </div>

            <div className="flex items-center gap-2">
              <Link
                href="/"
                target="_blank"
                className="flex h-10 items-center gap-1.5 rounded-full border border-[#E8D5BC] bg-[#F5F2ED] px-4 text-[12px] font-bold text-[#14382E] transition active:scale-95"
              >
                مشاهده منو
                <ArrowUpRight size={15} className="text-[#A07840]" />
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                aria-label="خروج"
                title="خروج از پنل"
                className="grid h-10 w-10 place-items-center rounded-full border border-[#E8D5BC] bg-[#F5F2ED] text-[#14382E]/70 transition active:scale-95"
              >
                <LogOut size={16} />
              </button>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap gap-2 border-t border-[#E8D5BC]/70 pt-4">
            <button
              type="button"
              onClick={openAddModal}
              disabled={loading || saving}
              className="flex h-11 flex-1 items-center justify-center gap-2 rounded-full bg-[#A07840] px-5 text-[13px] font-bold text-white shadow-[0_8px_20px_rgba(160,120,64,0.35)] transition active:scale-95 disabled:opacity-50"
            >
              <Plus size={18} />
              افزودن آیتم جدید
            </button>
            <button
              type="button"
              onClick={() => setNewCatOpen((v) => !v)}
              className="flex h-11 items-center justify-center gap-2 rounded-full border border-[#A07840] bg-[#FAFAF8] px-4 text-[12px] font-bold text-[#A07840] transition active:scale-95"
            >
              <FolderPlus size={16} />
              دسته جدید
            </button>
          </div>

          {newCatOpen && (
            <form onSubmit={handleAddCategory} className="mt-3 flex gap-2">
              <input
                value={newCatName}
                onChange={(e) => setNewCatName(e.target.value)}
                placeholder="نام دسته‌بندی جدید (مثلاً: کیک و دسر)"
                className="h-10 flex-1 rounded-xl border border-[#E8D5BC] bg-[#F5F2ED] px-3 text-[13px] outline-none focus:border-[#A07840]"
              />
              <button
                type="submit"
                disabled={saving}
                className="h-10 rounded-xl bg-[#14382E] px-4 text-[12px] font-bold text-white"
              >
                افزودن
              </button>
            </form>
          )}
        </header>

        {loadError && (
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-[24px] border border-red-200 bg-red-50 p-4 text-[12px] font-medium text-red-700">
            <span>{loadError}</span>
            <button
              type="button"
              onClick={refreshMenu}
              className="rounded-full bg-red-700 px-4 py-2 text-[12px] font-bold text-white"
            >
              تلاش دوباره
            </button>
          </div>
        )}

        <div className="mt-4 space-y-3">
          <div className="flex h-11 items-center gap-2 rounded-full border border-[#E8D5BC] bg-[#FAFAF8] px-4">
            <Search size={17} className="text-[#A07840]" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="جست‌وجوی نام آیتم یا توضیحات..."
              className="h-full flex-1 bg-transparent text-[13px] outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                className="text-[#14382E]/50"
              >
                <X size={15} />
              </button>
            )}
          </div>

          <div className="no-scrollbar flex gap-1.5 overflow-x-auto pb-1">
            {["همه", ...availableCats].map((cat) => {
              const hidden = cat !== "همه" && isCatHidden(hiddenCategories, cat);
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCat(cat)}
                  className={`flex shrink-0 items-center gap-1.5 rounded-full px-4 py-2 text-[12px] font-bold transition ${
                    selectedCat === cat
                      ? "bg-[#A07840] text-white"
                      : hidden
                        ? "border border-dashed border-[#14382E]/25 bg-transparent text-[#14382E]/40"
                        : "border border-[#E8D5BC] bg-[#FAFAF8] text-[#14382E]/75"
                  }`}
                >
                  {hidden && <EyeOff size={12} />}
                  {cat}
                </button>
              );
            })}
          </div>

          {selectedCat !== "همه" && (
            <div className="flex items-center justify-between gap-3 rounded-[20px] border border-[#E8D5BC] bg-[#FAFAF8] px-4 py-3">
              <p className="text-[12px] text-[#14382E]/70">
                {selectedCatHidden
                  ? "این دسته در منوی مشتری پنهان است."
                  : "این دسته در منوی مشتری نمایش داده می‌شود."}
              </p>
              <button
                type="button"
                onClick={() => toggleCategoryHidden(selectedCat)}
                disabled={saving}
                className={`flex h-9 shrink-0 items-center gap-1.5 rounded-full px-4 text-[12px] font-bold transition active:scale-95 disabled:opacity-50 ${
                  selectedCatHidden
                    ? "bg-[#14382E] text-white"
                    : "border border-[#14382E]/30 bg-[#F5F2ED] text-[#14382E]"
                }`}
              >
                {selectedCatHidden ? <Eye size={14} /> : <EyeOff size={14} />}
                {selectedCatHidden ? "نمایش دسته" : "پنهان کردن دسته"}
              </button>
            </div>
          )}
        </div>

        <div className="mt-5 space-y-3">
          {loading ? (
            <div className="rounded-[24px] border border-[#E8D5BC] bg-[#FAFAF8] p-8 text-center text-[13px] text-[#14382E]/60">
              در حال بارگذاری منو...
            </div>
          ) : filteredItems.length === 0 ? (
            <div className="rounded-[24px] border border-[#E8D5BC] bg-[#FAFAF8] p-8 text-center text-[13px] text-[#14382E]/60">
              آیتمی با این فیلتر پیدا نشد.
            </div>
          ) : (
            filteredItems.map((item) => {
              const catHidden = isCatHidden(hiddenCategories, item.category);
              const dimmed = item.hidden || catHidden;
              return (
                <div
                  key={item.id}
                  className={`flex items-center gap-3 rounded-[24px] border border-[#E8D5BC] bg-[#FAFAF8] p-3 shadow-sm transition ${
                    dimmed ? "opacity-55" : ""
                  }`}
                >
                  <img
                    src={item.image || `/images/menu/${item.id}.webp`}
                    alt={item.title}
                    onError={(e) => {
                      (e.currentTarget as HTMLImageElement).src =
                        "/images/A.Four-09.png";
                    }}
                    className="h-20 w-20 shrink-0 rounded-[16px] bg-[#EDE7DE] object-cover"
                  />

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-bold text-[#A07840]">
                        {item.category}
                      </span>
                      {dimmed && (
                        <span className="rounded-full bg-[#14382E]/10 px-2 py-0.5 text-[9px] font-bold text-[#14382E]/70">
                          {catHidden && !item.hidden ? "دسته پنهان" : "پنهان"}
                        </span>
                      )}
                    </div>
                    <h3 className="truncate text-[15px] font-bold">{item.title}</h3>
                    <p className="line-clamp-1 text-[11px] text-[#14382E]/60">
                      {item.description || "بدون توضیحات"}
                    </p>

                    <div className="mt-2 flex items-center gap-1.5">
                      <span className="text-[11px] text-[#14382E]/60">قیمت:</span>
                      <input
                        key={`${item.id}-${item.price}`}
                        defaultValue={item.price}
                        onKeyDown={(e) => {
                          if (e.key === "Enter") {
                            (e.currentTarget as HTMLInputElement).blur();
                          }
                        }}
                        onBlur={(e) =>
                          handleQuickPriceChange(item.id, e.target.value)
                        }
                        className="w-20 rounded-lg border border-[#E8D5BC] bg-[#F5F2ED] px-2 py-0.5 text-center text-[13px] font-bold text-[#A07840] outline-none focus:border-[#A07840]"
                      />
                      <span className="text-[10px] text-[#14382E]/50">
                        هزار تومان
                      </span>
                    </div>
                  </div>

                  <div className="flex shrink-0 flex-col gap-2">
                    <button
                      type="button"
                      onClick={() => toggleItemHidden(item)}
                      disabled={saving}
                      aria-label={item.hidden ? "نمایش آیتم" : "پنهان کردن آیتم"}
                      title={item.hidden ? "نمایش در منوی مشتری" : "پنهان کردن از منوی مشتری"}
                      className={`grid h-10 w-10 place-items-center rounded-full transition active:scale-90 disabled:opacity-50 ${
                        item.hidden
                          ? "bg-[#14382E] text-white"
                          : "bg-[#EDE7DE] text-[#14382E]"
                      }`}
                    >
                      {item.hidden ? <Eye size={16} /> : <EyeOff size={16} />}
                    </button>
                    <button
                      type="button"
                      onClick={() => openEditModal(item)}
                      aria-label="ویرایش کامل"
                      title="ویرایش نام، عکس و قیمت"
                      className="grid h-10 w-10 place-items-center rounded-full bg-[#EDE7DE] text-[#14382E] transition active:scale-90"
                    >
                      <Pencil size={16} />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(item.id, item.title)}
                      aria-label="حذف"
                      title="حذف آیتم"
                      className="grid h-10 w-10 place-items-center rounded-full bg-red-50 text-red-600 transition active:scale-90"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {editingItem && (
          <div
            onClick={() => setEditingItem(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-sm"
          >
            <form
              onClick={(e) => e.stopPropagation()}
              onSubmit={handleSaveItem}
              className="max-h-[92svh] w-full max-w-[460px] overflow-y-auto rounded-[30px] border border-[#E8D5BC] bg-[#FAFAF8] p-6 shadow-2xl"
            >
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-[18px] font-bold">
                  {isNew ? "افزودن آیتم جدید" : "ویرایش آیتم"}
                </h2>
                <button
                  type="button"
                  onClick={() => setEditingItem(null)}
                  className="grid h-9 w-9 place-items-center rounded-full bg-[#EDE7DE]"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="mb-4 flex items-center gap-4 rounded-2xl border border-[#E8D5BC] bg-[#F5F2ED] p-3">
                <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-[#EDE7DE]">
                  {editingItem.image ? (
                    <img
                      src={editingItem.image}
                      alt="پیش‌نمایش"
                      onError={(e) => {
                        (e.currentTarget as HTMLImageElement).src =
                          "/images/A.Four-09.png";
                      }}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="grid h-full w-full place-items-center text-[#A07840]">
                      <ImageIcon size={24} />
                    </div>
                  )}
                </div>

                <div className="flex-1">
                  <label className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#A07840] px-4 py-2 text-[12px] font-bold text-white transition active:scale-95">
                    <Upload size={15} />
                    {uploading ? "در حال آپلود..." : "انتخاب / تغییر عکس"}
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      disabled={uploading}
                      className="hidden"
                    />
                  </label>
                  <p className="mt-1.5 text-[10px] text-[#14382E]/55">
                    فرمت‌های پیشنهادی: WebP، JPG یا PNG مربعی
                  </p>
                </div>
              </div>

              <div className="space-y-3">
                <div>
                  <label className="mb-1 block text-[12px] font-bold">
                    نام آیتم
                  </label>
                  <input
                    required
                    value={editingItem.title}
                    onChange={(e) =>
                      setEditingItem({ ...editingItem, title: e.target.value })
                    }
                    placeholder="مثلاً: لاته کارامل"
                    className="h-11 w-full rounded-xl border border-[#E8D5BC] bg-[#F5F2ED] px-3 text-[13px] outline-none focus:border-[#A07840]"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="mb-1 block text-[12px] font-bold">
                      دسته‌بندی
                    </label>
                    <select
                      value={editingItem.category}
                      onChange={(e) =>
                        setEditingItem({
                          ...editingItem,
                          category: e.target.value,
                        })
                      }
                      className="h-11 w-full rounded-xl border border-[#E8D5BC] bg-[#F5F2ED] px-3 text-[13px] outline-none focus:border-[#A07840]"
                    >
                      {availableCats.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="mb-1 block text-[12px] font-bold">
                      قیمت (هزار تومان)
                    </label>
                    <input
                      required
                      value={editingItem.price}
                      onChange={(e) =>
                        setEditingItem({ ...editingItem, price: e.target.value })
                      }
                      placeholder="مثلاً: 145"
                      className="h-11 w-full rounded-xl border border-[#E8D5BC] bg-[#F5F2ED] px-3 text-[13px] outline-none focus:border-[#A07840]"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1 block text-[12px] font-bold">
                    توضیحات / ترکیبات
                  </label>
                  <textarea
                    rows={2}
                    value={editingItem.description}
                    onChange={(e) =>
                      setEditingItem({
                        ...editingItem,
                        description: e.target.value,
                      })
                    }
                    placeholder="توضیح کوتاه درباره ترکیبات یا طعم آیتم"
                    className="w-full rounded-xl border border-[#E8D5BC] bg-[#F5F2ED] p-3 text-[13px] outline-none focus:border-[#A07840]"
                  />
                </div>

                <label className="flex cursor-pointer items-center justify-between gap-3 rounded-xl border border-[#E8D5BC] bg-[#F5F2ED] px-3 py-3">
                  <span className="text-[13px] font-bold">
                    نمایش در منوی مشتری
                  </span>
                  <input
                    type="checkbox"
                    checked={!editingItem.hidden}
                    onChange={(e) =>
                      setEditingItem({ ...editingItem, hidden: !e.target.checked })
                    }
                    className="h-5 w-5 accent-[#14382E]"
                  />
                </label>
              </div>

              <button
                type="submit"
                disabled={saving || uploading}
                className="mt-5 flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#A07840] text-[14px] font-bold text-white shadow-[0_8px_20px_rgba(160,120,64,0.35)] transition active:scale-95 disabled:opacity-50"
              >
                <Save size={17} />
                {saving ? "در حال ذخیره..." : "ذخیره تغییرات"}
              </button>
            </form>
          </div>
        )}
      </div>
    </main>
  );
}
