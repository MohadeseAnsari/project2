"use client";

/* eslint-disable react-hooks/incompatible-library -- React Hook Form is not yet React Compiler compatible */
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useMemo, useRef, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft, CheckCircle2, Info, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Checkbox } from "@/components/ui/Checkbox";
import { Field } from "@/components/ui/Field";
import { Input, Select, Textarea } from "@/components/ui/Input";
import { demoContent } from "@/content/demo";
import { cta } from "@/content/site";
import {
  demoRequestSchema,
  normalizePhoneNumber,
  submitDemoRequest,
  type DemoRequestValues,
} from "@/lib/demo-request";
import { toPersianDigits } from "@/lib/format";
import { cn } from "@/lib/utils/cn";

const FIELD_IDS: Record<keyof DemoRequestValues, string> = {
  fullName: "demo-full-name",
  organization: "demo-organization",
  role: "demo-role",
  phone: "demo-phone",
  email: "demo-email",
  teamSize: "demo-team-size",
  problems: "demo-problems",
  products: "demo-products",
  description: "demo-description",
  consent: "demo-consent",
};

const FIELD_LABELS: Record<keyof DemoRequestValues, string> = {
  fullName: "نام و نام خانوادگی",
  organization: "نام سازمان",
  role: "سمت",
  phone: "شماره تماس",
  email: "ایمیل سازمانی",
  teamSize: "تعداد کاربران",
  problems: "مسئله اصلی",
  products: "محصولات موردعلاقه",
  description: "توضیح کوتاه",
  consent: "رضایت برای تماس",
};

function CheckChip({
  id,
  checked,
  onChange,
  children,
}: {
  id: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  children: React.ReactNode;
}) {
  return (
    <label
      htmlFor={id}
      className={cn(
        "inline-flex cursor-pointer select-none items-center gap-2 rounded-pill border px-3.5 py-2 text-body-sm font-medium transition-colors duration-150",
        checked
          ? "border-brand-900 bg-brand-900 text-white"
          : "border-ink-200 bg-white text-ink-700 hover:border-ink-300 hover:bg-canvas-soft",
      )}
    >
      <Checkbox
        id={id}
        checked={checked}
        onCheckedChange={onChange}
        className={cn(
          checked
            ? "border-white bg-white text-brand-900"
            : "border-ink-300 bg-white",
        )}
      />
      <span>{children}</span>
    </label>
  );
}

/** Demo request form — Persian RTL, validated with Zod, simulated local submit only. */
export function DemoRequestForm() {
  const searchParams = useSearchParams();
  const formTopRef = useRef<HTMLDivElement>(null);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const problemParam = searchParams.get("problem") ?? "";
  const defaultValues = useMemo<DemoRequestValues>(() => {
    const validProblem = demoContent.problemOptions.some((option) => option.id === problemParam);
    return {
      fullName: "",
      organization: "",
      role: "",
      phone: "",
      email: "",
      teamSize: "",
      problems: validProblem ? [problemParam] : [],
      products: [],
      description: "",
      consent: false,
    };
  }, [problemParam]);

  const {
    register,
    control,
    handleSubmit,
    watch,
    reset,
    formState: { errors, isSubmitting, isSubmitted },
  } = useForm<DemoRequestValues>({
    resolver: zodResolver(demoRequestSchema),
    defaultValues,
    mode: "onSubmit",
  });

  const descriptionLength = watch("description")?.length ?? 0;
  const summaryErrors: { key: keyof DemoRequestValues; message: string }[] = [];
  if (isSubmitted) {
    (Object.keys(FIELD_LABELS) as (keyof DemoRequestValues)[]).forEach((key) => {
      const error = errors[key];
      const message =
        error && typeof error === "object" && "message" in error && typeof error.message === "string"
          ? error.message
          : null;
      if (message) summaryErrors.push({ key, message });
    });
  }

  const onSubmit = async (values: DemoRequestValues) => {
    setSubmitError(null);
    try {
      await submitDemoRequest({
        ...values,
        fullName: values.fullName.trim(),
        organization: values.organization.trim(),
        role: values.role.trim(),
        email: values.email.trim(),
        phone: normalizePhoneNumber(values.phone),
      });
      setSubmitted(true);
      formTopRef.current?.scrollIntoView({ block: "start" });
    } catch {
      setSubmitError("ثبت درخواست با خطا روبه‌رو شد. لطفاً دوباره تلاش کنید.");
    }
  };

  const handleReset = () => {
    reset(defaultValues);
    setSubmitted(false);
    setSubmitError(null);
  };

  if (submitted) {
    return (
      <div
        ref={formTopRef}
        role="status"
        className="rounded-panel border border-ink-200 bg-white p-6 shadow-sm sm:p-9"
      >
        <span className="inline-flex size-14 items-center justify-center rounded-full bg-success-soft text-success">
          <CheckCircle2 aria-hidden="true" className="size-7" />
        </span>
        <h2 className="mt-5 text-h2 font-medium text-ink-900">{demoContent.success.title}</h2>
        <p className="mt-3 max-w-xl text-body leading-relaxed text-ink-600">{demoContent.success.body}</p>

        <div className="mt-5 flex items-start gap-2.5 rounded-[14px] border border-brand-200 bg-brand-50 px-4 py-3 text-body-xs leading-relaxed text-brand-700">
          <Info aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
          <span>{demoContent.prototypeNotice}</span>
        </div>

        <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <Button href="/" size="md" variant="secondary">
            بازگشت به خانه
          </Button>
          <Button href={cta.workspace.href} size="md">
            {cta.workspace.label}
          </Button>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex h-11 items-center justify-center gap-2 rounded-pill px-4 text-body-sm font-medium text-ink-600 transition-colors hover:bg-canvas-tint hover:text-ink-900"
          >
            <RotateCcw aria-hidden="true" className="size-4" />
            ثبت درخواست دیگر
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={formTopRef}
      className="rounded-panel border border-ink-200 bg-white p-5 shadow-sm sm:p-8"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-h3 font-medium text-ink-900">فرم درخواست دمو</h2>
        <span className="rounded-pill bg-canvas-tint px-2.5 py-1 text-[11px] font-medium text-ink-600 ring-1 ring-inset ring-ink-200">
          پیش‌نمایش · بدون ارسال واقعی
        </span>
      </div>
      <p className="mt-2 text-body-sm leading-relaxed text-ink-600">
        فیلدهای ستاره‌دار الزامی‌اند. هرچه درباره مسئله سازمانتان دقیق‌تر بنویسید، جلسه دمو مفیدتر خواهد بود.
      </p>

      {summaryErrors.length > 0 ? (
        <div
          role="alert"
          className="mt-5 rounded-[16px] border border-error/30 bg-error-soft px-4 py-3.5"
        >
          <p className="text-body-sm font-medium text-error">
            لطفاً {toPersianDigits(summaryErrors.length)} مورد مشخص‌شده را اصلاح کنید:
          </p>
          <ul className="mt-2 flex list-inside list-disc flex-col gap-1 text-body-xs text-error">
            {summaryErrors.map((item) => (
              <li key={item.key}>
                <a href={`#${FIELD_IDS[item.key]}`} className="underline underline-offset-2">
                  {FIELD_LABELS[item.key]}: {item.message}
                </a>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      <form noValidate onSubmit={handleSubmit(onSubmit)} className="mt-6 flex flex-col gap-6">
        <div className="grid gap-5 sm:grid-cols-2">
          <Field id={FIELD_IDS.fullName} label="نام و نام خانوادگی" required error={errors.fullName?.message}>
            <Input
              autoComplete="name"
              placeholder="مثلاً سارا محمدی"
              aria-invalid={errors.fullName ? true : undefined}
              {...register("fullName")}
            />
          </Field>

          <Field id={FIELD_IDS.organization} label="نام سازمان" required error={errors.organization?.message}>
            <Input
              autoComplete="organization"
              placeholder="نام سازمان شما"
              aria-invalid={errors.organization ? true : undefined}
              {...register("organization")}
            />
          </Field>

          <Field id={FIELD_IDS.role} label="سمت" required error={errors.role?.message}>
            <Input
              autoComplete="organization-title"
              placeholder="مثلاً مدیرعامل یا مدیر مالی"
              aria-invalid={errors.role ? true : undefined}
              {...register("role")}
            />
          </Field>

          <Field
            id={FIELD_IDS.phone}
            label="شماره تماس"
            required
            hint="با ارقام فارسی یا انگلیسی؛ نمونه: ۰۹۱۲۱۲۳۴۵۶۷"
            error={errors.phone?.message}
          >
            <Input
              type="tel"
              dir="ltr"
              inputMode="tel"
              autoComplete="tel"
              placeholder="۰۹۱۲ ۱۲۳ ۴۵۶۷"
              className="text-start"
              aria-invalid={errors.phone ? true : undefined}
              {...register("phone")}
            />
          </Field>

          <Field
            id={FIELD_IDS.email}
            label="ایمیل سازمانی"
            optionalLabel="اختیاری"
            error={errors.email?.message}
          >
            <Input
              type="email"
              dir="ltr"
              inputMode="email"
              autoComplete="email"
              placeholder="name@company.com"
              className="text-start"
              aria-invalid={errors.email ? true : undefined}
              {...register("email")}
            />
          </Field>

          <Field
            id={FIELD_IDS.teamSize}
            label="تعداد کاربران موردنظر"
            optionalLabel="اختیاری"
            error={errors.teamSize?.message}
          >
            <Select aria-invalid={errors.teamSize ? true : undefined} {...register("teamSize")}>
              <option value="">انتخاب کنید…</option>
              {demoContent.teamSizes.map((size) => (
                <option key={size} value={size}>
                  {size}
                </option>
              ))}
            </Select>
          </Field>
        </div>

        <fieldset>
          <legend className="text-body-sm font-medium text-ink-900">
            کدام مسئله برایتان مهم‌تر است؟{" "}
            <span className="font-normal text-ink-500">(چندانتخابی)</span>
          </legend>
          <Controller
            control={control}
            name="problems"
            render={({ field }) => (
              <div className="mt-3 flex flex-wrap gap-2">
                {demoContent.problemOptions.map((option) => {
                  const checked = field.value.includes(option.id);
                  return (
                    <CheckChip
                      key={option.id}
                      id={`problem-${option.id}`}
                      checked={checked}
                      onChange={(next) =>
                        field.onChange(
                          next
                            ? [...field.value, option.id]
                            : field.value.filter((value) => value !== option.id),
                        )
                      }
                    >
                      {option.label}
                    </CheckChip>
                  );
                })}
              </div>
            )}
          />
        </fieldset>

        <fieldset>
          <legend className="text-body-sm font-medium text-ink-900">
            محصولات موردعلاقه{" "}
            <span className="font-normal text-ink-500">(اختیاری · چندانتخابی)</span>
          </legend>
          <Controller
            control={control}
            name="products"
            render={({ field }) => (
              <div className="mt-3 flex flex-wrap gap-2">
                {demoContent.productOptions.map((option) => {
                  const checked = field.value.includes(option.id);
                  return (
                    <CheckChip
                      key={option.id}
                      id={`product-${option.id}`}
                      checked={checked}
                      onChange={(next) =>
                        field.onChange(
                          next
                            ? [...field.value, option.id]
                            : field.value.filter((value) => value !== option.id),
                        )
                      }
                    >
                      {option.label}
                    </CheckChip>
                  );
                })}
              </div>
            )}
          />
        </fieldset>

        <Field
          id={FIELD_IDS.description}
          label="توضیح کوتاه مسئله"
          optionalLabel="اختیاری"
          hint={`${toPersianDigits(descriptionLength)} از ۶۰۰ نویسه`}
          error={errors.description?.message}
        >
          <Textarea
            rows={4}
            maxLength={600}
            placeholder="مثلاً: اطلاعات قراردادها و گزارش‌ها میان چند بخش پراکنده است و تهیه گزارش برای جلسه ماهانه زمان زیادی می‌گیرد."
            aria-invalid={errors.description ? true : undefined}
            {...register("description")}
          />
        </Field>

        <div>
          <div className="flex items-start gap-3">
            <Controller
              control={control}
              name="consent"
              render={({ field }) => (
                <Checkbox
                  id={FIELD_IDS.consent}
                  checked={field.value}
                  onCheckedChange={field.onChange}
                  ariaDescribedBy={errors.consent ? `${FIELD_IDS.consent}-error` : undefined}
                  ariaInvalid={Boolean(errors.consent)}
                  className="mt-0.5"
                />
              )}
            />
            <label htmlFor={FIELD_IDS.consent} className="cursor-pointer text-body-sm leading-relaxed text-ink-700">
              موافقم درخواست من برای هماهنگی جلسه دمو بررسی شود.{" "}
              <span aria-hidden="true" className="text-error">
                *
              </span>
            </label>
          </div>
          {errors.consent?.message ? (
            <p
              id={`${FIELD_IDS.consent}-error`}
              className="mt-2 flex items-center gap-1.5 text-body-xs font-medium text-error"
            >
              {errors.consent.message}
            </p>
          ) : null}
        </div>

        <div className="flex items-start gap-2.5 rounded-[14px] border border-brand-200 bg-brand-50 px-4 py-3 text-body-xs leading-relaxed text-brand-700">
          <Info aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
          <span>{demoContent.prototypeNotice}</span>
        </div>

        {submitError ? (
          <p role="alert" className="rounded-[14px] bg-error-soft px-4 py-3 text-body-sm text-error">
            {submitError}
          </p>
        ) : null}

        <div className="flex flex-col gap-3 border-t border-ink-200 pt-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-body-xs text-ink-500">
            با ثبت این فرم، هیچ اطلاعاتی از مرورگر شما خارج نمی‌شود.
          </p>
          <Button type="submit" size="lg" loading={isSubmitting} className="sm:min-w-[180px]">
            {isSubmitting ? "در حال ثبت…" : "ارسال درخواست"}
            {!isSubmitting ? <ArrowLeft aria-hidden="true" className="size-4" /> : null}
          </Button>
        </div>
      </form>
    </div>
  );
}

/** Non-JS / Suspense placeholder matching form card dimensions. */
export function DemoFormFallback() {
  return (
    <div
      aria-hidden="true"
      className="min-h-[560px] rounded-panel border border-ink-200 bg-white p-6 shadow-sm sm:p-8"
    >
      <div className="h-6 w-48 animate-pulse rounded-md bg-canvas-tint motion-reduce:animate-none" />
      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        {Array.from({ length: 6 }).map((_, index) => (
          <div key={index} className="flex flex-col gap-2">
            <div className="h-4 w-24 animate-pulse rounded bg-canvas-tint motion-reduce:animate-none" />
            <div className="h-11 animate-pulse rounded-input bg-canvas-soft motion-reduce:animate-none" />
          </div>
        ))}
      </div>
    </div>
  );
}

/** Keeps a quiet helper link available inside the success/error context if needed. */
export function DemoFormBackLink() {
  return (
    <Link href="/solutions" className="text-body-sm font-medium text-brand-700 underline-offset-4 hover:underline">
      مشاهده راهکارها
    </Link>
  );
}
