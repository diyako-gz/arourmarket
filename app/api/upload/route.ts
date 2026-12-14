import { NextRequest, NextResponse } from "next/server";
import fs from "fs/promises";
import path from "path";

const ADMIN_PASS = process.env.ADMIN_PASSWORD || "afour1234";

export async function POST(req: NextRequest) {
  const auth = req.headers.get("x-admin-password");
  if (auth !== ADMIN_PASS) {
    return NextResponse.json({ error: "دسترسی غیرمجاز" }, { status: 401 });
  }

  try {
    const formData = await req.formData();
    const file = formData.get("file") as File | null;
    const itemId = formData.get("itemId") as string | null;

    if (!file || !itemId) {
      return NextResponse.json({ error: "فایل یا شناسه آیتم ارسال نشده است" }, { status: 400 });
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    const rawExt = (file.name.split(".").pop() || "webp").toLowerCase().replace(/[^a-z0-9]/g, "");
    const ext = ["jpg", "jpeg", "png", "webp", "avif"].includes(rawExt) ? rawExt : "webp";
    const fileName = `${itemId}-${Date.now()}.${ext}`;
    const uploadDir = path.join(process.cwd(), "public", "images", "menu");

    await fs.mkdir(uploadDir, { recursive: true });
    await fs.writeFile(path.join(uploadDir, fileName), buffer);

    return NextResponse.json({ url: `/images/menu/${fileName}` });
  } catch {
    return NextResponse.json({ error: "خطا در آپلود تصویر" }, { status: 500 });
  }
}