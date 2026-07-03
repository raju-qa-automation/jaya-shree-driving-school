import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";
const attempts = new Map<string, { count: number; resetAt: number }>();
const lessons = new Set(["Beginner's Course", "Private Lesson", "Adult Refresher"]);
const times = new Set(["Morning", "Afternoon", "Evening"]);

function clean(value: unknown, max: number) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

function limited(ip: string) {
  const now = Date.now();
  const current = attempts.get(ip);
  if (!current || current.resetAt < now) {
    attempts.set(ip, { count: 1, resetAt: now + 15 * 60_000 });
    return false;
  }
  current.count += 1;
  return current.count > 5;
}

export async function POST(request: NextRequest) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (limited(ip)) return NextResponse.json({ error: "Too many requests. Please call us directly." }, { status: 429 });

  let input: Record<string, unknown>;
  try { input = await request.json(); }
  catch { return NextResponse.json({ error: "Invalid request." }, { status: 400 }); }

  if (clean(input.website, 100)) return NextResponse.json({ ok: true });

  const name = clean(input.name, 80);
  const phone = clean(input.phone, 20);
  const lesson = clean(input.lesson, 40);
  const time = clean(input.time, 20);
  if (name.length < 2 || !/^[+()\-\s\d]{8,20}$/.test(phone) || !lessons.has(lesson) || !times.has(time)) {
    return NextResponse.json({ error: "Please check the booking details and try again." }, { status: 422 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const recipient = process.env.BOOKING_EMAIL;
  if (!apiKey || !recipient) {
    console.error("Booking email environment variables are not configured.");
    return NextResponse.json({ error: "Online booking is temporarily unavailable. Please call 087900 48148." }, { status: 503 });
  }

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.BOOKING_FROM_EMAIL ?? "Jaya Shree Bookings <onboarding@resend.dev>",
      to: [recipient],
      subject: `New driving lesson request from ${name}`,
      text: `New lesson request\n\nName: ${name}\nPhone: ${phone}\nLesson: ${lesson}\nPreferred time: ${time}`,
    }),
  });

  if (!response.ok) {
    console.error("Email provider rejected booking:", response.status);
    return NextResponse.json({ error: "We could not send your request. Please call 087900 48148." }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
