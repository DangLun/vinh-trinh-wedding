import type { ReactNode } from "react";
import { Address } from "@/components/ui/Address";
import { Section, SectionHeading } from "@/components/ui/Section";
import { HeartLine } from "@/components/ui/SignatureNames";
import { couple, lunarYearName, wedding } from "@/config/wedding";
import { cn } from "@/lib/cn";
import { formatClockWords, formatDateWords } from "@/lib/date";
import type { Family, WeddingEvent } from "@/types/wedding";

/** Chữ in hoa nhỏ giãn rộng, như dòng "TRÂN TRỌNG KÍNH MỜI" trên thiệp giấy */
function Caps({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <p className={cn("text-[0.7rem] tracking-[0.24em] uppercase", className)}>
      {children}
    </p>
  );
}

/**
 * Một họ đứng tên trên thiệp: nhãn, phụ huynh (chữ "Ông"/"Bà" viết tay,
 * họ tên in hoa), địa chỉ nghiêng bên dưới
 */
function FamilyBlock({ label, family }: { label: string; family: Family }) {
  return (
    <div>
      <Caps className="text-linen/75 text-[0.6rem] sm:text-[0.65rem]">
        {label}
      </Caps>
      <div className="mt-1.5 space-y-0.5">
        {family.parents.map((p) => {
          const [title, ...name] = p.split(" ");
          return (
            <p
              key={p}
              className="text-[0.7rem] font-medium tracking-[0.06em] text-balance uppercase sm:text-sm"
            >
              <span className="font-signature mr-1 align-[-0.12em] text-[1.6em] font-normal tracking-normal normal-case">
                {title}
              </span>
              {name.join(" ")}
            </p>
          );
        })}
      </div>
      <p className="text-linen/70 mt-3 text-xs text-balance italic">
        <Address value={family.address} />
      </p>
    </div>
  );
}

/** "Nhằm mùng 9 tháng Giêng năm Đinh Mùi" */
const lunarLine = (e: WeddingEvent) =>
  e.lunar &&
  `Nhằm ${e.lunar[0].toLowerCase()}${e.lunar.slice(1)} năm ${lunarYearName}`;

/** Nơi cử hành, giờ, ngày dương + âm của một lễ, theo thứ tự in trên thiệp giấy */
function EventBlock({ event, named }: { event: WeddingEvent; named: boolean }) {
  return (
    <div>
      <Caps className="text-[0.65rem] sm:text-xs">
        {named ? `${event.title} cử hành tại` : "Hôn lễ được cử hành tại"}
      </Caps>
      <p className="mt-1 text-base font-medium tracking-[0.1em] uppercase sm:text-lg">
        {event.place}
      </p>
      <p className="mt-3 text-xs tracking-[0.12em] uppercase sm:text-sm">
        Vào lúc:{" "}
        <span className="font-medium">{formatClockWords(event.time)}</span>
      </p>
      <p className="figures mt-1.5 text-[0.95rem] tracking-[0.05em] text-balance uppercase sm:text-lg">
        {formatDateWords(event.time)}
      </p>
      {event.lunar && (
        <p className="text-linen/70 mt-1 text-xs italic">
          ({lunarLine(event)})
        </p>
      )}
    </div>
  );
}

/**
 * Thiệp mời đỏ theo mẫu thiệp giấy, nằm ngay trong trang: hai họ đứng tên hai cột,
 * báo tin lễ, tên cô dâu chú rể kiểu chữ ký kẹp dòng thứ bậc, rồi nơi cử hành và giờ.
 * `events` là các lễ người xem được mời (trang chung: mọi lễ); mời hai lễ thì báo tin
 * "lễ thành hôn" và ghi riêng từng lễ.
 */
export default function InvitationCard({ events }: { events: WeddingEvent[] }) {
  const [first, second] = couple;
  const single = events.length === 1;
  return (
    <Section width="sm">
      <SectionHeading className="text-center">Thư mời</SectionHeading>
      <article className="bg-wine text-linen mx-auto flex max-w-[30rem] flex-col gap-7 px-5 py-9 text-center font-serif shadow-[0_24px_60px_-24px_rgba(0,0,0,0.55)] sm:px-9 sm:py-11">
        <div className="grid grid-cols-2 gap-3">
          <FamilyBlock label="Nhà gái" family={wedding.families.bride} />
          <FamilyBlock label="Nhà trai" family={wedding.families.groom} />
        </div>

        <div>
          <Caps className="text-[0.65rem] sm:text-xs">Trân trọng báo tin</Caps>
          <p className="mt-1 text-sm font-medium tracking-[0.1em] uppercase sm:text-base">
            {single ? events[0].title : "Lễ thành hôn"} của con chúng tôi
          </p>
        </div>

        <div className="font-signature text-[clamp(2.25rem,10vw,3.25rem)] leading-[1.15]">
          <p>{first.fullName}</p>
          <div className="text-linen/80 my-0.5 flex items-center justify-center gap-2 font-serif text-xs italic">
            <span className="w-20 text-right">{first.rank}</span>
            <HeartLine className="h-5 w-14 shrink-0" />
            <span className="w-20 text-left">{second.rank}</span>
          </div>
          <p>{second.fullName}</p>
        </div>

        {events.map((e) => (
          <EventBlock key={e.id} event={e} named={!single} />
        ))}
      </article>
    </Section>
  );
}
