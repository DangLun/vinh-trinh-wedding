"use client";

import {
  AnimatePresence,
  MotionConfig,
  motion,
  useReducedMotion,
} from "motion/react";
import { type ReactNode, useEffect, useState } from "react";
import { palette } from "@/config/theme";
import { cn } from "@/lib/cn";
import {
  hasSeenIntro,
  INTRO_ID,
  INTRO_SEEN_KEY,
  markIntroOpen,
} from "@/lib/intro";
import { easeLuxe } from "@/lib/motion";
import { pauseScroll } from "@/lib/scroll";
import { type Greeting, GreetingCover } from "./GreetingCover";

export type { Greeting };

/** rest: khói nằm yên ở mép (kèm màn chào ở link riêng) · smoke: khói trôi ngang rồi tan · done: gỡ màn */
type Phase = "rest" | "smoke" | "done";

// Nhịp khói (giây): hai làn trôi ngang ngược chiều trong SWEEP, nền kem bắt đầu tan sau
// VEIL_DELAY để trang lộ dần qua làn khói; gỡ màn khi khói đã trôi khỏi màn hình
const SWEEP = 2.6;
const VEIL_DELAY = 0.45;
const VEIL_FADE = 1.5;

// Ẩn màn ngay khi trình duyệt đọc tới, trước lần vẽ đầu, nếu khách đã xem (chỉ trang chung)
const hideIfSeen = `try{if(localStorage.getItem("${INTRO_SEEN_KEY}")==="1")document.getElementById("${INTRO_ID}").hidden=true}catch(e){}`;

/**
 * Một vệt khói: elip dẹt kéo dài theo hướng trôi, lõi đỏ đô đậm (đủ đậm để ra màu đỏ
 * chứ không thành hồng khi chồng lên nền kem), nhạt dần ra mép
 */
const wisp = (alpha: number) => {
  const hex = (a: number) =>
    Math.round(a * 255)
      .toString(16)
      .padStart(2, "0");
  const c = palette.lacquer;
  return `radial-gradient(closest-side, ${c}${hex(alpha)}, ${c}${hex(alpha * 0.55)} 45%, ${c}00)`;
};

// Mỗi làn khói gồm vài vệt chồng lên nhau, lệch vị trí, cỡ và độ đậm cho bớt đều như thật
const WISPS = [
  { left: "0%", top: "30%", w: "80vmax", h: "26vmax", alpha: 0.7 },
  { left: "14%", top: "6%", w: "64vmax", h: "20vmax", alpha: 0.5 },
  { left: "30%", top: "44%", w: "72vmax", h: "24vmax", alpha: 0.62 },
  { left: "48%", top: "16%", w: "58vmax", h: "18vmax", alpha: 0.42 },
  { left: "62%", top: "38%", w: "66vmax", h: "22vmax", alpha: 0.34 },
];

/**
 * Một làn khói trôi ngang. Lúc chờ (màn chào) nằm ở mép màn hình làm khung mờ;
 * khi chạy thì trôi qua giữa màn hình rồi ra hẳn phía bên kia và tan.
 */
function SmokeBand({
  from,
  phase,
  still,
  hidden,
  className,
}: {
  from: "left" | "right";
  phase: Phase;
  still: boolean;
  /** Ẩn lúc nằm yên (bìa thiệp ở link riêng cần nền giấy sạch), chỉ hiện khi trôi qua */
  hidden?: boolean;
  className?: string;
}) {
  const dir = from === "left" ? 1 : -1;
  const sweeping = phase === "smoke";
  return (
    <motion.div
      aria-hidden
      // blur làm mềm thêm mép vệt khói (lớp chỉ dịch chuyển nên trình duyệt không vẽ lại blur)
      className={cn("absolute h-[70vh] w-[160vw] blur-2xl", className)}
      style={{ [from]: "-80vw" }}
      initial={false}
      animate={
        sweeping
          ? still
            ? { opacity: 0 }
            : { x: `${dir * 120}vw`, opacity: [null, 1, 1, 0] }
          : { x: `${dir * 8}vw`, opacity: hidden ? 0 : 0.55 }
      }
      transition={
        sweeping
          ? { duration: still ? 0.6 : SWEEP, ease: [0.45, 0, 0.25, 1] }
          : { duration: 2.4, ease: easeLuxe }
      }
    >
      {WISPS.map((p) => (
        <span
          key={p.left + p.top}
          className="absolute rounded-full"
          style={{
            left: p.left,
            top: p.top,
            width: p.w,
            height: p.h,
            background: wisp(p.alpha),
          }}
        />
      ))}
    </motion.div>
  );
}

/**
 * Màn mở đầu: nền kem với hai làn khói đỏ đô trôi ngang ngược chiều rồi tan, lộ trang cưới
 * phía sau (Hero chờ `markIntroOpen` mới chạy hiệu ứng xuất hiện).
 * - Trang chung: khói chạy ngay khi vào, chỉ lần đầu (localStorage), chạm để bỏ qua.
 * - Link riêng (`greeting`): hiện màn chào trước, khách bấm "Xem thiệp" thì khói mới chạy.
 * Giảm chuyển động: không trôi, màn chỉ mờ dần.
 */
export default function Opening({ greeting }: { greeting?: Greeting }) {
  const still = !!useReducedMotion();
  // Trang chung: đã xem thì inline script đã ẩn màn từ lúc tải (cùng nguồn để hydrate khớp)
  const [seen] = useState(() =>
    greeting || typeof window === "undefined" ? false : hasSeenIntro(),
  );
  const [phase, setPhase] = useState<Phase>("rest");
  const active = !seen && phase !== "done";

  const start = () => {
    if (phase !== "rest") return;
    setPhase("smoke");
  };

  // Trang chung: lần vẽ đầu khói nằm yên (khớp HTML từ server), một nhịp sau mới trôi
  useEffect(() => {
    if (greeting || seen) return;
    const id = setTimeout(() => setPhase("smoke"), 300);
    return () => clearTimeout(id);
  }, [greeting, seen]);

  // Ghi nhận đã xem (trang chung): tải lại giữa chừng cũng không phải xem lại
  useEffect(() => {
    if (greeting || seen) return;
    try {
      localStorage.setItem(INTRO_SEEN_KEY, "1");
    } catch {
      // Không lưu được thì lần sau xem lại, không sao
    }
  }, [greeting, seen]);

  // Khói chạy: báo Hero xuất hiện khi nền kem bắt đầu tan, gỡ màn khi khói đã trôi đi
  useEffect(() => {
    if (seen || phase !== "smoke") return;
    const reveal = setTimeout(markIntroOpen, still ? 0 : VEIL_DELAY * 1000);
    const end = setTimeout(
      () => setPhase("done"),
      (still ? 0.6 : SWEEP) * 1000,
    );
    return () => {
      clearTimeout(reveal);
      clearTimeout(end);
    };
  }, [seen, phase, still]);

  // Khoá cuộn trang phía sau trong lúc màn còn che
  useEffect(() => {
    if (!active) return;
    const html = document.documentElement;
    const prev = html.style.overflow;
    html.style.overflow = "hidden";
    pauseScroll(true);
    return () => {
      html.style.overflow = prev;
      pauseScroll(false);
    };
  }, [active]);

  const skip = () => {
    if (phase === "done") return;
    markIntroOpen();
    setPhase("done");
  };

  let content: ReactNode = null;
  if (greeting && phase === "rest") {
    content = <GreetingCover greeting={greeting} onEnter={start} />;
  }

  return (
    // Giảm chuyển động: các phần của bìa thiệp hiện ngay, không trồi lên
    <MotionConfig reducedMotion="user">
      <AnimatePresence>
        {phase !== "done" && (
          <motion.div
            id={INTRO_ID}
            key="opening"
            role={greeting ? "dialog" : undefined}
            aria-modal={greeting ? true : undefined}
            aria-label={greeting ? `Thiệp mời gửi ${greeting.to}` : undefined}
            // inline script có thể đã đặt hidden trước khi React hydrate: giữ nguyên DOM
            suppressHydrationWarning
            hidden={seen}
            data-lenis-prevent
            onClick={greeting ? undefined : skip}
            className="text-ink fixed inset-0 z-[70] overflow-x-hidden overflow-y-auto"
            exit={{ opacity: 0, transition: { duration: 0.4 } }}
          >
            {/* Nền kem che trang: tan dần trong lúc khói trôi qua */}
            <motion.div
              aria-hidden
              className="bg-ivory fixed inset-0"
              initial={false}
              animate={{ opacity: phase === "smoke" ? 0 : 1 }}
              transition={{
                duration: still ? 0.6 : VEIL_FADE,
                delay: still ? 0 : VEIL_DELAY,
                ease: "easeInOut",
              }}
            />
            <div aria-hidden className="pointer-events-none fixed inset-0">
              <SmokeBand
                from="left"
                phase={phase}
                still={still}
                hidden={!!greeting}
                className="top-[-12vh]"
              />
              <SmokeBand
                from="right"
                phase={phase}
                still={still}
                hidden={!!greeting}
                className="bottom-[-14vh]"
              />
            </div>
            <AnimatePresence>{content}</AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
      {!greeting && (
        <script
          type={
            typeof window === "undefined" ? "text/javascript" : "text/plain"
          }
          suppressHydrationWarning
          dangerouslySetInnerHTML={{ __html: hideIfSeen }}
        />
      )}
    </MotionConfig>
  );
}
