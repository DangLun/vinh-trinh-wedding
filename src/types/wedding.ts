export type Person = {
  /** Tên gọi ngắn hiển thị ở Hero, tiêu đề trang */
  name: string;
  /** Tên hiển thị trên trang (coupleName, Couple, ảnh xem trước): "Tố Trinh" */
  coverName: string;
  fullName: string;
  /** Thứ bậc trong nhà, in dưới tên trên thiệp: "Trưởng Nữ", "Út Nam"… */
  rank: string;
  /** Ảnh chân dung riêng (dọc), ở phần giới thiệu cô dâu chú rể */
  portrait: SizedImage;
};

/** Một họ đứng tên trên thiệp (nhà trai / nhà gái) */
export type Family = {
  /** Phụ huynh đứng tên, theo thứ tự in trên thiệp: "Ông Trần Văn A", "Bà Lê Thị B" */
  parents: string[];
  address: string;
};

/** Mã lễ, dùng để chọn khách được mời dự lễ nào (Guest.events) */
export type EventId = "vu-quy" | "tan-hon";

export type WeddingEvent = {
  id: EventId;
  title: string;
  /** ISO 8601, kèm múi giờ (+07:00) */
  time: string;
  /** Giờ kết thúc (ISO 8601) — dùng cho "Lưu vào lịch"; bỏ trống thì tính 2 tiếng */
  endTime?: string;
  /** Ngày âm lịch hiện dưới ngày dương: "Mùng 9 tháng Giêng" */
  lunar?: string;
  place: string;
  address: string;
  /** Toạ độ nơi làm lễ: dựng bản đồ và nút chỉ đường */
  coords: { lat: number; lng: number };
};

/** Ảnh có khai báo kích thước gốc (px), để xem lớn đúng tỉ lệ khi bấm vào */
export type SizedImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

type GalleryMediaBase = {
  src: string;
  alt: string;
  /** Kích thước gốc — dùng để giữ tỉ lệ khung, tránh nhảy layout */
  width: number;
  height: number;
};

export type GalleryImage = GalleryMediaBase & { type: "image" };

export type GalleryVideo = GalleryMediaBase & {
  type: "video";
  /** Ảnh hiện trong lúc video đang tải */
  poster: string;
};

export type GalleryItem = GalleryImage | GalleryVideo;

export type WeddingConfig = {
  groom: Person;
  bride: Person;
  families: { groom: Family; bride: Family };
  hashtag: string;
  marquee: string[];
  /**
   * Ảnh cô dâu chú rể ở phần đầu trang. `cutout`: ảnh PNG đã xoá nền (chỉ mờ dần ở đáy);
   * bỏ trống thì ảnh thường được làm mờ viền bốn phía cho đỡ cứng khung.
   */
  heroImage: SizedImage & { cutout?: boolean };
  /**
   * Hình giữa bìa thiệp (màn chào ở link riêng): cô dâu, chú rể và thú cưng. Ảnh nền sáng
   * (trắng) là đẹp nhất: nền trắng hoà vào giấy kem; khung 4:5 lấy phần dưới ảnh
   */
  coverArt: SizedImage;
  /** Ba ảnh ở phần "Thư mời": [trái, giữa (lớn), phải], nên là ảnh dọc */
  invitePhotos: [SizedImage, SizedImage, SizedImage];
  /** Thời điểm chính (tiệc cưới), ISO 8601 kèm múi giờ — dùng cho Hero */
  date: string;
  /** Hạn khách hồi âm (RSVP), ISO 8601 kèm múi giờ */
  rsvpBy: string;
  events: WeddingEvent[];
  gallery: GalleryItem[];
  music: string;
};
