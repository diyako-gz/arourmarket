import { NextRequest, NextResponse } from "next/server";
import fs from "fs/promises";
import path from "path";
import {
  categories as defaultCategories,
  menuItems as defaultItems,
} from "@/data/menu";

const DATA_PATH = path.join(process.cwd(), "data", "menu.json");
const ADMIN_PASS = process.env.ADMIN_PASSWORD || "afour1234";

type MenuItemRecord = {
  id: number;
  category: string;
  title: string;
  description: string;
  price: string;
  image?: string;
  hidden?: boolean;
};

type MenuData = {
  categories: string[];
  hiddenCategories: string[];
  items: MenuItemRecord[];
};

const NO_STORE = { "Cache-Control": "no-store, no-cache, must-revalidate" };

function defaultMenu(): MenuData {
  return {
    categories: defaultCategories.filter((c) => c !== "همه"),
    hiddenCategories: [],
    items: defaultItems,
  };
}

// Every write goes through this chain so two saves can never interleave.
let writeChain: Promise<void> = Promise.resolve();

async function readMenu(): Promise<MenuData> {
  let raw: string;
  try {
    raw = await fs.readFile(DATA_PATH, "utf-8");
  } catch (err) {
    if ((err as NodeJS.ErrnoException).code === "ENOENT") return defaultMenu();
    throw err;
  }

  // A corrupt file is reported as an error, never replaced by defaults.
  const parsed = JSON.parse(raw);
  if (!Array.isArray(parsed.items)) {
    throw new Error("menu.json has no valid items array");
  }
  const fallback = defaultMenu();
  return {
    categories:
      Array.isArray(parsed.categories) && parsed.categories.length > 0
        ? parsed.categories
        : fallback.categories,
    hiddenCategories: Array.isArray(parsed.hiddenCategories)
      ? parsed.hiddenCategories.filter((c: unknown) => typeof c === "string")
      : [],
    items: parsed.items,
  };
}

async function writeMenu(data: MenuData): Promise<void> {
  await fs.mkdir(path.dirname(DATA_PATH), { recursive: true });
  // Write to a temp file, then rename, so readers never see a half-written file.
  const tmp = `${DATA_PATH}.${process.pid}.${Date.now()}.tmp`;
  await fs.writeFile(tmp, JSON.stringify(data, null, 2), "utf-8");
  await fs.rename(tmp, DATA_PATH);
}

type ValidationResult =
  | { ok: true; data: MenuData }
  | { ok: false; error: string };

function validate(body: unknown): ValidationResult {
  if (!body || typeof body !== "object") {
    return { ok: false, error: "ساختار داده‌ها نامعتبر است" };
  }
  const { categories, hiddenCategories, items } = body as Record<string, unknown>;

  if (
    !Array.isArray(categories) ||
    !categories.every((c) => typeof c === "string" && c.trim() !== "")
  ) {
    return { ok: false, error: "لیست دسته‌بندی‌ها نامعتبر است" };
  }
  if (
    hiddenCategories !== undefined &&
    (!Array.isArray(hiddenCategories) ||
      !hiddenCategories.every((c) => typeof c === "string"))
  ) {
    return { ok: false, error: "لیست دسته‌های پنهان نامعتبر است" };
  }
  if (!Array.isArray(items)) {
    return { ok: false, error: "ساختار داده‌ها نامعتبر است" };
  }
  // Refuse an empty menu so a bad request can never wipe the whole menu.
  if (items.length === 0) {
    return { ok: false, error: "منو نمی‌تواند خالی ذخیره شود" };
  }

  const seen = new Set<number>();
  const clean: MenuItemRecord[] = [];
  for (const raw of items) {
    const it = (raw ?? {}) as Record<string, unknown>;
    if (typeof it.id !== "number" || !Number.isInteger(it.id)) {
      return { ok: false, error: "شناسه آیتم نامعتبر است" };
    }
    if (seen.has(it.id)) {
      return { ok: false, error: "شناسه آیتم تکراری است" };
    }
    seen.add(it.id);
    if (typeof it.title !== "string" || it.title.trim() === "") {
      return { ok: false, error: "نام آیتم نمی‌تواند خالی باشد" };
    }
    if (typeof it.category !== "string") {
      return { ok: false, error: "دسته‌بندی آیتم نامعتبر است" };
    }
    clean.push({
      id: it.id,
      category: it.category,
      title: it.title.trim(),
      description: typeof it.description === "string" ? it.description : "",
      price: it.price == null ? "" : String(it.price),
      ...(typeof it.image === "string" && it.image !== ""
        ? { image: it.image }
        : {}),
      ...(it.hidden === true ? { hidden: true } : {}),
    });
  }

  return {
    ok: true,
    data: {
      categories: categories as string[],
      hiddenCategories: (hiddenCategories as string[] | undefined) ?? [],
      items: clean,
    },
  };
}

export async function GET() {
  try {
    const data = await readMenu();
    return NextResponse.json(data, { headers: NO_STORE });
  } catch {
    return NextResponse.json(
      { error: "خطا در خواندن منو" },
      { status: 500, headers: NO_STORE },
    );
  }
}

export async function POST(req: NextRequest) {
  const auth = req.headers.get("x-admin-password");
  if (auth !== ADMIN_PASS) {
    return NextResponse.json({ error: "رمز عبور اشتباه است" }, { status: 401 });
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "ساختار داده‌ها نامعتبر است" }, { status: 400 });
  }

  // Password check only (used at login); nothing is written.
  if (body && typeof body === "object" && (body as { verifyOnly?: unknown }).verifyOnly === true) {
    return NextResponse.json({ ok: true });
  }

  const result = validate(body);
  if (!result.ok) {
    return NextResponse.json({ error: result.error }, { status: 400 });
  }

  try {
    const run = writeChain.then(() => writeMenu(result.data));
    writeChain = run.catch(() => {});
    await run;
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "خطا در ذخیره‌سازی تغییرات" }, { status: 500 });
  }
}
