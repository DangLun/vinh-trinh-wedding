"use client";

import { MotionConfig, motion } from "motion/react";
import Image from "next/image";
import { Address } from "@/components/ui/Address";
import { Lightbox } from "@/components/ui/Lightbox";
import { couple, wedding } from "@/config/wedding";
import { cn } from "@/lib/cn";
import { LIGHTBOX_FOCUS, lightboxImage } from "@/lib/lightbox";
import { easeLuxe } from "@/lib/motion";
import type { Family, Person } from "@/types/wedding";

const inView = { once: true, amount: 0.3 } as const;

/**
 * Một người: ảnh chân dung lướt vào từ mép màn hình phía mình, bên cạnh là họ nhà mình
 * (nhãn, phụ huynh, địa chỉ), vai trò và tên trên bìa thiệp.
 */
function PersonRow({
  person,
  family,
  side,
  role,
  photoSide,
  className,
}: {
  person: Person;
  family: Family;
  /** "Nhà gái" */
  side: string;
  /** "Cô dâu" */
  role: string;
  photoSide: "left" | "right";
  className?: string;
}) {
  const fromLeft = photoSide === "left";
  return (
    <div
      className={cn(
        // Hàng ảnh trái: chữ canh trên; hàng ảnh phải (gối lên hàng trước): chữ canh dưới,
        // để chữ không lấn vào ảnh của hàng trên
        "grid grid-cols-[1.15fr_1fr] gap-4 sm:gap-8",
        fromLeft ? "items-start" : "grid-cols-[1fr_1.15fr] items-end",
        className,
      )}
    >
      <motion.a
        {...lightboxImage(person.portrait)}
        className={cn(
          // Nền giấy làm khung cho ảnh đã xoá nền
          "bg-paper relative block overflow-hidden",
          !fromLeft && "order-2",
          LIGHTBOX_FOCUS,
        )}
        style={{
          aspectRatio: `${person.portrait.width} / ${person.portrait.height}`,
        }}
        initial={{ opacity: 0, x: fromLeft ? "-55%" : "55%" }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={inView}
        transition={{ duration: 1.3, ease: easeLuxe }}
      >
        <Image
          src={person.portrait.src}
          alt={person.portrait.alt}
          fill
          sizes="(min-width: 640px) 22rem, 55vw"
          className="object-cover"
        />
        <span className="sr-only">Xem ảnh lớn</span>
      </motion.a>

      <motion.div
        className={cn(
          "relative z-10 text-center",
          fromLeft ? "pt-6 sm:pt-12" : "pb-6 sm:pb-12",
        )}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={inView}
        transition={{ duration: 1.1, ease: easeLuxe, delay: 0.35 }}
      >
        <p className="text-wine text-[0.65rem] tracking-[0.24em] uppercase sm:text-xs">
          {side}
        </p>
        <div className="mt-2 space-y-0.5">
          {family.parents.map((p) => (
            <p
              key={p}
              className="text-[0.7rem] font-medium tracking-[0.06em] text-balance uppercase sm:text-sm"
            >
              {p}
            </p>
          ))}
        </div>
        <p className="text-ink/70 mt-2 text-xs text-balance sm:text-sm">
          <Address value={family.address} />
        </p>
        <p className="text-gold-deep mt-5 font-serif text-base italic sm:text-lg">
          {role}
        </p>
        <p className="font-signature text-wine text-[clamp(2rem,8vw,2.75rem)] leading-tight">
          {person.coverName}
        </p>
      </motion.div>
    </div>
  );
}

/**
 * Giới thiệu cô dâu chú rể trước thư mời: câu dẫn, rồi hai hàng so le (ảnh một bên, họ nhà
 * và tên bên kia, hàng sau đổi phía và gối lên hàng trước). Ảnh lướt vào khi cuộn tới,
 * bấm ảnh để xem lớn. Thứ tự theo `couple`: cô dâu trước, chú rể sau.
 */
export default function Couple() {
  const [first, second] = couple;
  const families = [wedding.families.bride, wedding.families.groom];
  return (
    <MotionConfig reducedMotion="user">
      <section className="mx-auto max-w-3xl overflow-x-clip px-5 pt-24 pb-4 sm:px-10 sm:pt-32 sm:pb-8">
        <p className="text-ink/70 mx-auto max-w-sm text-center font-serif text-lg leading-snug text-balance italic sm:text-xl">
          Gặp được nhau là duyên,
          <br />
          nắm tay nhau đi hết đời là phận.
        </p>
        <Lightbox className="mt-14 sm:mt-20">
          <PersonRow
            person={first}
            family={families[0]}
            side="Nhà gái"
            role="Cô dâu"
            photoSide="left"
          />
          <PersonRow
            person={second}
            family={families[1]}
            side="Nhà trai"
            role="Chú rể"
            photoSide="right"
            // Điện thoại: chữ hàng này cao gần bằng ảnh, gối lên sẽ bị ảnh hàng trên che
            className="mt-4 sm:-mt-16"
          />
        </Lightbox>
      </section>
    </MotionConfig>
  );
}
