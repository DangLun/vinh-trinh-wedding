"use client";

import { motion } from "motion/react";
import Image from "next/image";
import { button } from "@/components/ui/button";
import { couple, wedding } from "@/config/wedding";
import { easeLuxe, riseIn } from "@/lib/motion";

/** Lời chào trên link mời riêng, chuỗi đã chuẩn bị ở server */
export type Greeting = {
  /** "Cô Ba và gia đình" */
  to: string;
  /** "Tụi con trân trọng kính mời" */
  verb: string;
  note?: string;
  /** Ngày lễ đầu tiên khách được mời: "13.02.2027" */
  date: string;
  /** Tên các lễ khách được mời: ["Lễ Vu Quy"] */
  events: string[];
};

// Mờ dần ra bốn phía, đáy mờ nhiều hơn để sàn gỗ chìm vào nền
const FADE =
  "radial-gradient(ellipse 62% 60% at 50% 46%, black 60%, transparent 100%)";

/** Nhành lá nhỏ, vẽ sang phải; `flip` để lật sang trái */
function Sprig({ flip }: { flip?: boolean }) {
  const leaves = [
    [14, 9, -35],
    [24, 13, 30],
    [34, 8, -30],
    [44, 12, 28],
    [53, 8, -25],
  ];
  return (
    <svg
      viewBox="0 0 62 20"
      aria-hidden
      className="text-gold-deep h-4 w-14"
      style={flip ? { transform: "scaleX(-1)" } : undefined}
    >
      <path
        d="M2 11 C20 10 40 11 60 9"
        fill="none"
        stroke="currentColor"
        strokeWidth={0.9}
      />
      {leaves.map(([x, y, r]) => (
        <ellipse
          key={x}
          cx={x}
          cy={y}
          rx={4.6}
          ry={1.9}
          fill="currentColor"
          transform={`rotate(${r} ${x} ${y})`}
        />
      ))}
    </svg>
  );
}

function Heart({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 22" aria-hidden className={className}>
      <path
        d="M12 21 C5 16 1.5 12 1.5 7.2 C1.5 3.8 4 1.5 7 1.5 C9.3 1.5 11 2.8 12 4.8 C13 2.8 14.7 1.5 17 1.5 C20 1.5 22.5 3.8 22.5 7.2 C22.5 12 19 16 12 21 Z"
        fill="currentColor"
      />
    </svg>
  );
}

/** Nhành lá hai bên, trái tim ở giữa */
function Ornament() {
  return (
    <div aria-hidden className="flex items-center justify-center gap-2">
      <Sprig flip />
      <Heart className="text-wine size-3.5" />
      <Sprig />
    </div>
  );
}

/**
 * Bìa thiệp khi khách mở link riêng, theo lối thiệp "save the date" minh hoạ: ngày lớn ở
 * đầu, hình cô dâu chú rể và thú cưng ở giữa, tên cặp đôi chữ ký, rồi lời mời đích danh và
 * nút xem thiệp. Các phần hiện lần lượt từ trên xuống.
 */
export function GreetingCover({
  greeting,
  onEnter,
}: {
  greeting: Greeting;
  onEnter: () => void;
}) {
  const [day, month, year] = greeting.date.split(".");
  const art = wedding.coverArt;
  const [first, second] = couple;
  const slash = <span className="text-gold-deep mx-[0.18em]">/</span>;
  return (
    <motion.div
      key="greet"
      exit={{ opacity: 0, y: -12, transition: { duration: 0.5 } }}
      className="text-ink relative mx-auto flex min-h-full max-w-md flex-col items-center justify-center px-6 py-12 text-center"
    >
      <motion.div {...riseIn(0, 0.15)}>
        <p className="font-serif text-sm tracking-[0.28em] uppercase">
          Save the date
        </p>
        <div className="mt-2">
          <Ornament />
        </div>
        <p className="figures mt-4 font-serif text-[clamp(2.4rem,11vw,3.25rem)] leading-none tracking-[0.12em]">
          {day}
          {slash}
          {month}
          {slash}
          {year}
        </p>
      </motion.div>

      <motion.div
        // Khung 4:5 lấy phần dưới ảnh (bỏ trần trống, logo); nền trắng của ảnh hoà vào giấy
        // kem nhờ multiply, mép ảnh mờ dần nên không thấy khung chữ nhật
        className="relative mt-6 aspect-[4/5] h-[38svh] max-h-96 min-h-56 mix-blend-multiply"
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.4, ease: easeLuxe, delay: 0.35 }}
      >
        <Image
          src={art.src}
          alt={art.alt}
          fill
          priority
          sizes="(min-width: 640px) 20rem, 70vw"
          className="object-cover object-bottom"
          style={{ maskImage: FADE, WebkitMaskImage: FADE }}
        />
      </motion.div>

      <motion.div {...riseIn(2, 0.35)} className="mt-6">
        <p className="font-serif text-sm tracking-[0.24em] uppercase">
          Lễ cưới của
        </p>
        <h1 className="font-signature mt-1 text-[clamp(2.5rem,11.5vw,3.5rem)] leading-tight">
          {first.coverName}{" "}
          <span className="text-gold-deep font-serif text-[0.62em] italic">
            &amp;
          </span>{" "}
          {second.coverName}
        </h1>
      </motion.div>

      <motion.div {...riseIn(3, 0.35)} className="mt-5 w-full">
        <div aria-hidden className="flex items-center justify-center gap-3">
          <span className="bg-gold-deep/50 h-px w-16" />
          <Heart className="text-ink/80 size-3" />
          <span className="bg-gold-deep/50 h-px w-16" />
        </div>
        <p className="text-ink/75 mt-5 text-[0.7rem] tracking-[0.22em] uppercase">
          {greeting.verb}
        </p>
        <p className="mt-1.5 font-serif text-3xl italic sm:text-4xl">
          {greeting.to}
        </p>
        <p className="text-ink/80 mt-2 font-serif text-lg">
          đến chung vui trong {greeting.events.join(" và ")}
        </p>
        {greeting.note && (
          <p className="text-ink/70 mx-auto mt-3 max-w-xs font-serif text-base text-balance italic">
            “{greeting.note}”
          </p>
        )}
      </motion.div>

      <motion.div
        {...riseIn(4, 0.35)}
        className="mt-8 flex flex-col items-center"
      >
        <button
          type="button"
          autoFocus
          onClick={onEnter}
          className={button({ tone: "son", className: "px-12" })}
        >
          Xem thiệp
        </button>
        <div className="mt-8">
          <Ornament />
        </div>
      </motion.div>
    </motion.div>
  );
}
