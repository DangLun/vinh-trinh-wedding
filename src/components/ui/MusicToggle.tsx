"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";

/** Khách đã tự tắt nhạc thì lần sau vào trang không tự bật lại */
const PREF_KEY = "vt-music";
const VOLUME = 0.6;

function musicOff() {
  try {
    return localStorage.getItem(PREF_KEY) === "off";
  } catch {
    return false;
  }
}

function rememberOff(off: boolean) {
  try {
    if (off) localStorage.setItem(PREF_KEY, "off");
    else localStorage.removeItem(PREF_KEY);
  } catch {
    // Không lưu được thì lần sau nhạc tự bật lại, không sao
  }
}

/**
 * Nhạc nền + nút bật/tắt ở góc trái dưới (đối xứng nút về đầu trang).
 * Trình duyệt chặn nhạc tự phát khi khách chưa chạm vào trang, nên nhạc bắt đầu ở lần bấm
 * (hoặc gõ phím) đầu tiên: trên link riêng thường là nút "Xem thiệp". Chỉ lướt thì chưa
 * tính là chạm, khi đó khách bấm nút này để nghe. File nhạc chỉ tải khi bắt đầu phát.
 */
export function MusicToggle({ src }: { src: string }) {
  const ref = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);

  // Lần chạm đầu tiên ở bất cứ đâu thì phát; nhạc đã từng chạy rồi thì chỉ còn nút điều khiển
  useEffect(() => {
    const audio = ref.current;
    if (!audio) return;
    audio.volume = VOLUME;
    if (musicOff()) return;
    const start = (e: Event) => {
      // Bấm đúng nút nhạc: để nút tự xử lý, không thì vừa bật đã bị nút tắt lại
      if (e.target instanceof Element && e.target.closest("[data-music]")) {
        return;
      }
      // Bị chặn (chưa đủ điều kiện phát) thì chờ lần chạm sau
      audio.play().catch(() => {});
    };
    const disarm = () => {
      window.removeEventListener("click", start, true);
      window.removeEventListener("keydown", start, true);
    };
    window.addEventListener("click", start, true);
    window.addEventListener("keydown", start, true);
    audio.addEventListener("play", disarm, { once: true });
    return () => {
      disarm();
      audio.removeEventListener("play", disarm);
    };
  }, []);

  // Chuyển tab hoặc khoá máy thì dừng, quay lại thì phát tiếp
  useEffect(() => {
    const audio = ref.current;
    if (!audio) return;
    let resume = false;
    const onVisibility = () => {
      if (document.hidden) {
        resume = !audio.paused;
        audio.pause();
      } else if (resume) {
        audio.play().catch(() => {});
      }
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      document.removeEventListener("visibilitychange", onVisibility);
      audio.pause();
    };
  }, []);

  const toggle = () => {
    const audio = ref.current;
    if (!audio) return;
    if (audio.paused) {
      rememberOff(false);
      audio.play().catch(() => {});
    } else {
      rememberOff(true);
      audio.pause();
    }
  };

  return (
    <>
      <audio
        ref={ref}
        src={src}
        loop
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      <button
        type="button"
        data-music
        onClick={toggle}
        aria-pressed={playing}
        aria-label="Nhạc nền"
        title={playing ? "Tắt nhạc" : "Bật nhạc"}
        className="bg-lacquer text-gold focus-visible:outline-gold fixed bottom-[max(1rem,env(safe-area-inset-bottom))] left-4 z-40 grid size-12 cursor-pointer place-items-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 sm:bottom-6 sm:left-6 sm:size-14"
      >
        <svg
          viewBox="0 0 48 48"
          fill="none"
          aria-hidden
          className="absolute inset-0 size-full"
        >
          <circle
            cx={24}
            cy={24}
            r={23}
            stroke="currentColor"
            strokeOpacity={0.25}
          />
        </svg>
        <svg
          viewBox="0 0 20 20"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.2}
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden
          className={cn(
            "size-5 transition-opacity duration-500",
            !playing && "opacity-60",
          )}
        >
          {/* Hai nốt móc đơn nối nhau */}
          <path d="M7.5 15.5V4.5l9-2v11" />
          <ellipse cx={5.25} cy={15.5} rx={2.25} ry={1.75} />
          <ellipse cx={14.25} cy={13.5} rx={2.25} ry={1.75} />
          {/* Đang tắt: gạch chéo */}
          {!playing && <path d="M2.5 2.5l15 15" />}
        </svg>
      </button>
    </>
  );
}
