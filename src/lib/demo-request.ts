import { z } from "zod";
import { toEnglishDigits } from "@/lib/format";

/** Normalize Iranian mobile numbers typed with Persian/English digits, spaces, +98 or 0098. */
export function normalizePhoneNumber(raw: string): string {
  let value = toEnglishDigits(raw).replace(/[\s\-()]/g, "");
  if (value.startsWith("+98")) value = `0${value.slice(3)}`;
  else if (value.startsWith("0098")) value = `0${value.slice(4)}`;
  else if (value.startsWith("98") && value.length === 12) value = `0${value.slice(2)}`;
  return value;
}

export const IRAN_MOBILE_PATTERN = /^09\d{9}$/;

export const demoRequestSchema = z.object({
  fullName: z.string().trim().min(3, "نام و نام خانوادگی را کامل وارد کنید."),
  organization: z.string().trim().min(2, "نام سازمان را وارد کنید."),
  role: z.string().trim().min(2, "سمت خود را وارد کنید."),
  phone: z
    .string()
    .trim()
    .min(1, "شماره تماس را وارد کنید.")
    .refine((value) => IRAN_MOBILE_PATTERN.test(normalizePhoneNumber(value)), {
      message: "شماره تماس معتبر نیست؛ نمونه: ۰۹۱۲۱۲۳۴۵۶۷",
    }),
  email: z
    .string()
    .trim()
    .refine((value) => value === "" || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value), {
      message: "ایمیل معتبر نیست.",
    }),
  teamSize: z.string(),
  problems: z.array(z.string()),
  products: z.array(z.string()),
  description: z.string().max(600, "توضیح کوتاه حداکثر می‌تواند ۶۰۰ نویسه باشد."),
  consent: z.boolean().refine((value) => value === true, {
    message: "برای ارسال درخواست، تأیید رضایت برای تماس لازم است.",
  }),
});

export type DemoRequestValues = z.infer<typeof demoRequestSchema>;

export interface DemoRequestPayload extends Omit<DemoRequestValues, "phone"> {
  phone: string;
}

/**
 * Prototype-only submit adapter: no network request is made.
 * Replace this function body with a real API call when a backend endpoint exists.
 */
export async function submitDemoRequest(payload: DemoRequestPayload): Promise<{ ok: true }> {
  void payload;
  const { promise, resolve } = Promise.withResolvers<void>();
  setTimeout(resolve, 650);
  await promise;
  return { ok: true };
}
