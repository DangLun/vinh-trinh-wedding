"use client";

import { MotionConfig, motion } from "motion/react";
import Image from "next/image";
import { Lightbox } from "@/components/ui/Lightbox";
import { HeartLine } from "@/components/ui/SignatureNames";
import { coupleName, lunarYearName, wedding } from "@/config/wedding";
import { cn } from "@/lib/cn";
import { formatDotDate, formatTime, formatWeekday } from "@/lib/date";
import { LIGHTBOX_FOCUS, lightboxImage } from "@/lib/lightbox";
import { easeLuxe } from "@/lib/motion";
import type { SizedImage, WeddingEvent } from "@/types/wedding";

const WEEKDAYS = ["T2", "T3", "T4", "T5", "T6", "T7", "CN"];

/** "13.02.2027" → [13, 2, 2027] */
const dateParts = (iso: string) => formatDotDate(iso).split(".").map(Number);
const pad = (n: number) => String(n).padStart(2, "0");

/** "(Tức mùng 8 tháng Giêng năm Đinh Mùi)" */
const lunarLine = (e: WeddingEvent) =>
  e.lunar &&
  `(Tức ${e.lunar[0].toLowerCase()}${e.lunar.slice(1)} năm ${lunarYearName})`;

/**
 * Ba ảnh: ảnh giữa lớn đứng trên, hai ảnh nhỏ thấp hơn nép sau hai bên. Khi cuộn tới,
 * hai ảnh bên trượt ra từ sau ảnh giữa (chuyển động duy nhất của phần này). Ảnh đã xoá
 * nền nên mỗi khung lót nền giấy.
 */
function PhotoTrio({ photos }: { photos: SizedImage[] }) {
  const [left, center, right] = photos;
  const side = (from: 1 | -1) => ({
    initial: { opacity: 0, x: `${from * 45}%` },
    whileInView: { opacity: 1, x: 0 },
    viewport: { once: true, amount: 0.35 },
    transition: { duration: 1.4, ease: easeLuxe, delay: 0.25 },
  });
  const frame = (photo: SizedImage, sizes: string) => (
    <>
      <Image
        src={photo.src}
        alt={photo.alt}
        fill
        sizes={sizes}
        className="object-cover"
      />
      <span className="sr-only">Xem ảnh lớn</span>
    </>
  );
  return (
    <Lightbox className="mx-auto mt-12 flex max-w-xl items-start justify-center sm:mt-14">
      <motion.a
        {...lightboxImage(left)}
        {...side(1)}
        className={cn(
          "bg-paper relative z-0 mt-[16%] -mr-[5%] block aspect-[3/4] w-[31%] overflow-hidden",
          LIGHTBOX_FOCUS,
        )}
      >
        {frame(left, "(min-width: 640px) 11rem, 31vw")}
      </motion.a>
      <motion.a
        {...lightboxImage(center)}
        initial={{ opacity: 0, scale: 0.96 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 1.2, ease: easeLuxe }}
        // Viền kem tách ảnh giữa khỏi hai ảnh nép phía sau
        className={cn(
          "border-ivory bg-paper relative z-10 block aspect-[3/4] w-[42%] overflow-hidden border-[5px] shadow-[0_18px_40px_-22px_rgba(42,37,34,0.55)]",
          LIGHTBOX_FOCUS,
        )}
      >
        {frame(center, "(min-width: 640px) 15rem, 42vw")}
      </motion.a>
      <motion.a
        {...lightboxImage(right)}
        {...side(-1)}
        className={cn(
          "bg-paper relative z-0 mt-[22%] -ml-[5%] block aspect-[3/4] w-[31%] overflow-hidden",
          LIGHTBOX_FOCUS,
        )}
      >
        {frame(right, "(min-width: 640px) 11rem, 31vw")}
      </motion.a>
    </Lightbox>
  );
}

/**
 * Lễ chính: giờ | thứ, ngày lớn, tháng | năm. Hai ô bên có nét kẻ trên dưới như ngoặc
 * ôm lấy ngày ở giữa, theo lối thiệp giấy
 */
function MainEvent({ event }: { event: WeddingEvent }) {
  const [day, month, year] = dateParts(event.time);
  const [h, m] = formatTime(event.time).split(":");
  const bracket = "border-wine/30 border-y py-2.5 text-base sm:text-lg";
  return (
    <div>
      <h3 className="text-wine font-serif text-xl font-medium tracking-[0.18em] uppercase sm:text-2xl">
        {event.title}
      </h3>
      <p className="text-ink/70 mt-1 font-serif text-lg italic">Vào lúc</p>
      <p className="sr-only">
        {formatTime(event.time)}, {formatWeekday(event.time)}{" "}
        {formatDotDate(event.time)}
      </p>
      <div
        aria-hidden
        className="figures mx-auto mt-3 grid max-w-sm grid-cols-[1fr_auto_1fr] items-center font-serif"
      >
        <p className={bracket}>
          {h} giờ {m}
        </p>
        <div className="px-5 sm:px-7">
          <p className="text-ink/80 text-base first-letter:uppercase">
            {formatWeekday(event.time)}
          </p>
          <p className="text-wine text-6xl leading-none font-light sm:text-7xl">
            {pad(day)}
          </p>
          <p className="text-ink/80 mt-1 text-base">Tháng {pad(month)}</p>
        </div>
        <p className={bracket}>Năm {year}</p>
      </div>
      {event.lunar && (
        <p className="text-ink/70 mt-3 font-serif italic">{lunarLine(event)}</p>
      )}
      <p className="mt-3 font-serif text-lg">Tại {event.place.toLowerCase()}</p>
    </div>
  );
}

/** Lễ còn lại, trong khung bo tròn như tấm thiệp nhỏ kẹp kèm */
function OtherEvent({ event }: { event: WeddingEvent }) {
  return (
    <div className="border-wine/25 mx-auto max-w-sm rounded-[1.75rem] border px-6 py-7">
      <h3 className="text-wine font-serif text-lg font-medium tracking-[0.18em] uppercase">
        {event.title}
      </h3>
      <p className="figures text-ink/80 mt-2 font-serif text-lg first-letter:uppercase">
        {formatTime(event.time)}, {formatWeekday(event.time)}
      </p>
      <p className="figures text-wine mt-1 font-serif text-3xl tracking-[0.12em]">
        {formatDotDate(event.time)}
      </p>
      {event.lunar && (
        <p className="text-ink/70 mt-2 font-serif italic">{lunarLine(event)}</p>
      )}
      <p className="mt-2 font-serif text-lg">Tại {event.place.toLowerCase()}</p>
    </div>
  );
}

/** Trái tim viền quanh ngày cưới trên lịch */
function HeartMark() {
  return (
    <svg
      viewBox="0 0 48 44"
      aria-hidden
      className="text-wine absolute inset-0 m-auto size-11 sm:size-12"
    >
      <path
        d="M24 41 C10 31 3 23 3 14 C3 7.5 8 3 14 3 C18.5 3 22 5.5 24 9.5 C26 5.5 29.5 3 34 3 C40 3 45 7.5 45 14 C45 23 38 31 24 41 Z"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.4}
      />
    </svg>
  );
}

/** Lịch tháng cưới, các ngày lễ khách được mời được khoanh tim */
function MonthCalendar({ events }: { events: WeddingEvent[] }) {
  const [, month, year] = dateParts(events[0].time);
  const marked = new Set(
    events
      .map((e) => dateParts(e.time))
      .filter(([, m, y]) => m === month && y === year)
      .map(([d]) => d),
  );
  // Thứ của ngày 1 (Chủ Nhật = 0) → số ô trống đầu tuần, tuần bắt đầu từ thứ Hai
  const lead = (new Date(Date.UTC(year, month - 1, 1)).getUTCDay() + 6) % 7;
  const days = new Date(Date.UTC(year, month, 0)).getUTCDate();
  const cells = [
    ...Array<null>(lead).fill(null),
    ...Array.from({ length: days }, (_, i) => i + 1),
  ];
  const weeks = Array.from({ length: Math.ceil(cells.length / 7) }, (_, w) =>
    cells.slice(w * 7, w * 7 + 7),
  );

  return (
    <div className="mx-auto max-w-sm">
      <p className="font-serif text-2xl tracking-[0.16em] uppercase">
        Save the date
      </p>
      <p className="text-ink/75 font-serif text-lg">
        Tháng {month}, {year}
      </p>
      <table className="figures mt-5 w-full table-fixed border-collapse font-serif text-lg">
        <caption className="sr-only">
          Lịch tháng {month} năm {year}, ngày cưới được khoanh tim
        </caption>
        <thead>
          <tr className="bg-wine/10">
            {WEEKDAYS.map((d, i) => (
              <th
                key={d}
                scope="col"
                className={cn(
                  "text-wine py-1.5 text-sm font-medium",
                  i === 0 && "rounded-l-full",
                  i === 6 && "rounded-r-full",
                )}
              >
                {d}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {weeks.map((week, w) => (
            <tr key={w}>
              {week.map((d, i) => (
                <td
                  key={i}
                  className={cn(
                    "relative h-12 text-center sm:h-14",
                    i === 6 && "text-wine font-medium",
                    d !== null && marked.has(d) && "text-wine font-medium",
                  )}
                >
                  {d && marked.has(d) && <HeartMark />}
                  {d && (
                    <span className="relative">
                      {d}
                      {marked.has(d) && (
                        <span className="sr-only"> (ngày cưới)</span>
                      )}
                    </span>
                  )}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <HeartLine className="text-wine/70 mx-auto mt-4 h-6 w-32" />
    </div>
  );
}

/**
 * Thư mời: tiêu đề chữ ký, ba ảnh cưới, lễ chính (giờ, ngày, nơi), lễ còn lại trong khung
 * nhỏ, rồi lịch tháng khoanh tim ngày cưới. `events` là các lễ người xem được mời
 * (trang chung: mọi lễ), lễ đầu tiên là lễ chính.
 */
export default function Invitation({ events }: { events: WeddingEvent[] }) {
  const [main, ...others] = events;
  return (
    <MotionConfig reducedMotion="user">
      <section className="mx-auto max-w-2xl overflow-x-clip px-5 py-24 text-center sm:px-10 sm:py-32">
        <div className="flex items-center justify-center gap-4">
          <span aria-hidden className="bg-gold-deep/45 h-px w-12 sm:w-20" />
          <h2 className="font-signature text-wine text-[clamp(3rem,13vw,4.5rem)] leading-none">
            Thư mời
          </h2>
          <span aria-hidden className="bg-gold-deep/45 h-px w-12 sm:w-20" />
        </div>
        <p className="text-ink/75 mt-3 font-serif text-lg italic sm:text-xl">
          Tham dự lễ cưới của {coupleName}
        </p>

        <PhotoTrio photos={wedding.invitePhotos} />

        <div className="mt-14 space-y-10 sm:mt-16">
          <MainEvent event={main} />
          {others.map((e) => (
            <OtherEvent key={e.id} event={e} />
          ))}
        </div>

        <div className="mt-16 sm:mt-20">
          <MonthCalendar events={events} />
        </div>
      </section>
    </MotionConfig>
  );
}
