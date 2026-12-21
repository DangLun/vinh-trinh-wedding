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
   * Tấm bìa thiệp (màn chào ở link riêng), hiện nguyên ảnh. Tên cặp đôi được đặt lên phần
   * nền trống ở nửa dưới ảnh (khoảng 56% đến 88% chiều cao): đổi ảnh khác bố cục thì chỉnh
   * lại vị trí chữ trong GreetingCover
   */
  coverArt: SizedImage;
  /**
   * Ba ảnh ở phần "Thư mời": [trái, giữa (lớn), phải], ảnh dọc tỉ lệ 3:4. Ảnh đã xoá nền
   * (PNG) thì hiện trên nền giấy của khung
   */
  invitePhotos: [SizedImage, SizedImage, SizedImage];
  /** Thời điểm chính (tiệc cưới), ISO 8601 kèm múi giờ — dùng cho Hero */
  date: string;
  events: WeddingEvent[];
  /** File nhạc nền trong public (MP3), phát lặp lại; nút bật/tắt là MusicToggle */
  music: string;
};
