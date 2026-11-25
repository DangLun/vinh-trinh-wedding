"use client";

import { MotionConfig, motion } from "motion/react";
import Image from "next/image";
import { Lightbox } from "@/components/ui/Lightbox";
import { palette } from "@/config/theme";
import { coupleName, lunarOf, lunarYearName, wedding } from "@/config/wedding";
import { cn } from "@/lib/cn";
import { formatDotDate, formatTime, formatWeekday } from "@/lib/date";
import { useIntroOpen } from "@/lib/intro";
import { LIGHTBOX_FOCUS, lightboxImage } from "@/lib/lightbox";
import { easeLuxe, riseIn } from "@/lib/motion";

// Viền ảnh: ảnh đã xoá nền chỉ mờ dần ở đáy (chìm vào khối ngày giờ); ảnh thường còn khung
// chữ nhật thì mờ cả bốn phía cho đỡ cứng
const CUTOUT_MASK = "linear-gradient(to bottom, black 72%, transparent 98%)";
const PHOTO_MASK =
  "radial-gradient(ellipse 70% 68% at 50% 46%, black 42%, transparent 88%)";

/** Quầng khói đỏ đô nằm yên ở hai góc, nối tiếp làn khói của màn mở đầu */
function Haze() {
  const wisp = (alpha: string) =>
    `radial-gradient(closest-side, ${palette.lacquer}${alpha}, ${palette.lacquer}00)`;
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
      <span
        className="absolute -top-[18vmax] -left-[22vmax] size-[60vmax] rounded-full"
        style={{ background: wisp("1f") }}
      />
      <span
        className="absolute -right-[24vmax] -bottom-[16vmax] size-[64vmax] rounded-full"
        style={{ background: wisp("24") }}
      />
    </div>
  );
}

/**
 * "13.02" lớn ở giữa, giờ + thứ bên trái, năm xếp hai dòng bên phải, ngăn bằng vạch mảnh;
 * dòng ngày âm bên dưới
 */
function DateRow({ date }: { date: string }) {
  const [day, month, year] = formatDotDate(date).split(".");
  const lunar = lunarOf(date);
  const rule = <span aria-hidden className="bg-wine/35 h-14 w-px sm:h-16" />;
  return (
    <div className="font-serif">
      <p className="sr-only">
        {formatTime(date)}, {formatWeekday(date)} {formatDotDate(date)}
      </p>
      <div
        aria-hidden
        className="grid grid-cols-[1fr_auto_auto_auto_1fr] items-center gap-x-4 sm:gap-x-6"
      >
        <div className="text-right leading-tight">
          <p className="figures text-2xl sm:text-3xl">{formatTime(date)}</p>
          <p className="text-ink/75 text-sm first-letter:uppercase sm:text-base">
            {formatWeekday(date)}
          </p>
        </div>
        {rule}
        <p className="figures text-wine text-[clamp(2.75rem,12vw,4rem)] leading-none font-light">
          {day}.{month}
        </p>
        {rule}
        <p className="figures text-left text-2xl leading-[1.05] sm:text-3xl">
          {year.slice(0, 2)}
          <br />
          {year.slice(2)}
        </p>
      </div>
      {lunar && (
        <p className="text-ink/70 mt-3 text-sm italic sm:text-base">
          (Tức {lunar[0].toLowerCase()}
          {lunar.slice(1)} năm {lunarYearName})
        </p>
      )}
    </div>
  );
}

/**
 * Phần đầu trang theo bố cục thiệp "Save the date": chữ ký "Save the Date", tên trên bìa
 * thiệp, ảnh cô dâu chú rể (đã xoá nền), khối ngày giờ đè lên chân ảnh. Nền kem với quầng
 * khói đỏ đô ở hai góc. Chờ màn mở đầu tan (`useIntroOpen`) rồi mới xuất hiện lần lượt.
 * Bấm ảnh để xem lớn.
 */
export default function Hero({
  guestName,
  date = wedding.date,
}: {
  /** Link mời riêng: tên khách hiện đầu trang ("Thân mời …"), trang chung không có */
  guestName?: string;
  /** Ngày hiện ở Hero; link mời riêng dùng ngày lễ đầu tiên khách được mời */
  date?: string;
}) {
  const play = useIntroOpen();
  const photo = wedding.heroImage;
  const mask = photo.cutout ? CUTOUT_MASK : PHOTO_MASK;

  return (
    <MotionConfig reducedMotion="user">
      <section className="bg-ivory text-ink relative isolate flex min-h-svh flex-col items-center justify-center overflow-hidden px-5 pt-12 pb-12 text-center sm:pt-16">
        <Haze />

        {guestName && (
          <motion.p {...riseIn(0, 0.2, play)} className="mb-5 sm:mb-7">
            <span className="text-gold-deep block text-xs tracking-[0.18em]">
              Thân mời
            </span>
            <span className="text-ink mt-1 block font-serif text-2xl text-balance italic sm:text-3xl">
              {guestName}
            </span>
          </motion.p>
        )}

        <motion.h1
          {...riseIn(guestName ? 1 : 0, 0.2, play)}
          className="leading-none"
        >
          <span className="font-signature text-wine block text-[clamp(3.5rem,15vw,6.25rem)]">
            Save the Date
          </span>
          <span className="font-signature text-ink/85 mt-1 block text-[clamp(1.9rem,7.5vw,2.9rem)]">
            {coupleName}
          </span>
        </motion.h1>

        <motion.div
          className="relative mt-4 w-[min(80vw,24rem)] sm:mt-6"
          style={{ aspectRatio: `${photo.width} / ${photo.height}` }}
          initial={{ opacity: 0, scale: 1.04 }}
          animate={
            play ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 1.04 }
          }
          transition={{ duration: 1.8, ease: easeLuxe, delay: 0.45 }}
        >
          <Lightbox className="absolute inset-0">
            <a
              {...lightboxImage(photo)}
              className={cn("block size-full", LIGHTBOX_FOCUS)}
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                priority
                sizes="(min-width: 640px) 24rem, 80vw"
                className={photo.cutout ? "object-contain" : "object-cover"}
                style={{ maskImage: mask, WebkitMaskImage: mask }}
              />
              <span className="sr-only">Xem ảnh lớn</span>
            </a>
          </Lightbox>
        </motion.div>

        {/* Khối ngày giờ đè lên chân ảnh như thiệp mẫu */}
        <motion.div
          {...riseIn(3, 0.5, play)}
          className="relative z-10 -mt-14 sm:-mt-16"
        >
          <DateRow date={date} />
        </motion.div>
      </section>
    </MotionConfig>
  );
}
