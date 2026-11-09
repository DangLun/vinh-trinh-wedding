import { Address } from "@/components/ui/Address";
import { Section, SectionHeading } from "@/components/ui/Section";
import { button } from "@/components/ui/button";
import { wedding } from "@/config/wedding";
import { cn } from "@/lib/cn";
import { formatDotDate, formatTime, formatWeekday } from "@/lib/date";
import { directionsUrl, embedUrl } from "@/lib/map";
import type { WeddingEvent } from "@/types/wedding";

/**
 * Bản đồ đứng yên: iframe Google Maps không nhận chạm (khỏi kẹt cuộn trang trên điện thoại),
 * cả khung là một link mở chỉ đường. Chỉ tải khi sắp cuộn tới.
 */
function MapFrame({ event: e }: { event: WeddingEvent }) {
  return (
    <a
      href={directionsUrl(e.coords)}
      target="_blank"
      rel="noreferrer"
      className="group border-gold/60 bg-paper focus-visible:outline-gold relative block border p-1.5 focus-visible:outline-1 focus-visible:outline-offset-4"
    >
      <span className="relative block aspect-[4/3] overflow-hidden">
        <iframe
          src={embedUrl(e.coords)}
          title={`Bản đồ ${e.place}`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          tabIndex={-1}
          aria-hidden
          className="pointer-events-none absolute inset-0 size-full border-0 grayscale-[35%] sepia-[15%] transition-[filter] duration-500 group-hover:grayscale-0 group-hover:sepia-0"
        />
      </span>
      {/* Góc trên: góc dưới là dòng ghi nguồn của Google, phải luôn thấy được */}
      <span
        className={button({
          tone: "son",
          className:
            "absolute top-4 right-4 min-h-10 px-4 shadow-[0_8px_20px_-10px_rgba(42,37,34,0.7)]",
        })}
      >
        Chỉ đường
      </span>
      <span className="sr-only">, mở Google Maps tới {e.place}</span>
    </a>
  );
}

/** Một nơi làm lễ: tên lễ, giờ ngày, nơi, địa chỉ, bản đồ */
function Venue({ event: e }: { event: WeddingEvent }) {
  return (
    <article className="text-center">
      <h3 className="font-serif text-3xl font-light sm:text-4xl">{e.title}</h3>
      <p className="figures text-ink/75 mt-2 first-letter:uppercase">
        <time dateTime={e.time}>
          {formatTime(e.time)}, {formatWeekday(e.time)} {formatDotDate(e.time)}
        </time>
      </p>
      <p className="mt-4 font-normal">{e.place}</p>
      <p className="text-ink/70 mt-0.5 text-balance">
        <Address value={e.address} />
      </p>
      <div className="mt-6">
        <MapFrame event={e} />
      </div>
    </article>
  );
}

/** Địa điểm tổ chức các lễ khách được mời (link riêng), mặc định mọi lễ */
export default function EventInfo({
  events = wedding.events,
}: {
  events?: WeddingEvent[];
}) {
  return (
    <Section width="lg">
      <SectionHeading className="text-center">Địa điểm tổ chức</SectionHeading>
      <ul
        className={cn(
          "grid gap-16 sm:gap-10",
          events.length > 1 ? "sm:grid-cols-2" : "mx-auto max-w-md",
        )}
      >
        {events.map((e) => (
          <li key={e.id}>
            <Venue event={e} />
          </li>
        ))}
      </ul>
    </Section>
  );
}
