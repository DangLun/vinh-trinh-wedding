import { weddingGallery } from "@/data/gallery";
import type { WeddingConfig } from "@/types/wedding";

// Toàn bộ thông tin đám cưới — sửa ở đây, cả trang tự cập nhật.
export const wedding: WeddingConfig = {
  // Thông tin thật theo docs/THÔNG TIN IN THIỆP CƯỚI TRINH & VINH.xlsx
  groom: {
    name: "Vinh",
    coverName: "Thành Vinh",
    fullName: "Lê Thành Vinh",
    rank: "Trưởng Nam",
    // ẢNH THỬ (ảnh mẫu trên mạng đã xoá nền), chưa phải ảnh của chú rể
    portrait: {
      src: "/images/couple/groom.png",
      alt: "Chú rể",
      width: 800,
      height: 1200,
    },
  },
  bride: {
    name: "Trinh",
    coverName: "Tố Trinh",
    fullName: "Lê Thị Tố Trinh",
    rank: "Trưởng Nữ",
    // ẢNH THỬ (ảnh mẫu trên mạng đã xoá nền), chưa phải ảnh của cô dâu
    portrait: {
      src: "/images/couple/bride.png",
      alt: "Cô dâu",
      width: 1829,
      height: 2560,
    },
  },
  // Tên phụ huynh, địa chỉ và thứ bậc ở trên in lên mặt trong thiệp mời
  families: {
    bride: {
      parents: ["Ông Lê Văn Tùng", "Bà Phan Thị Bích Hạnh"],
      address: "183B ấp Tây, xã Tân Thạnh, tỉnh Đồng Tháp",
    },
    groom: {
      parents: ["Ông Lê Văn Tâm", "Bà Phạm Thị Ngọc Huyền"],
      address: "518 ấp Trung, xã Tân Thạnh, tỉnh Đồng Tháp",
    },
  },
  hashtag: "#TrinhVinhForever",
  marquee: [
    "Tố Trinh & Thành Vinh",
    "Xuân Đinh Mùi",
    "Lễ Vu Quy",
    "Lễ Tân Hôn",
  ],
  // ẢNH GIỮ CHỖ: chờ ảnh cô dâu chú rể đã xoá nền (PNG, ảnh dọc). Có ảnh thì đặt vào
  // public/images, sửa src/width/height và thêm `cutout: true`
  heroImage: {
    // ẢNH THỬ (ảnh mẫu trên mạng đã xoá nền), chưa phải ảnh của cô dâu chú rể
    src: "/images/hero/couple-cutout.png",
    alt: "Cô dâu chú rể",
    width: 1707,
    height: 2560,
    cutout: true,
  },
  // ẢNH THỬ (ảnh mẫu studio trên mạng): hình bìa thiệp, cô dâu chú rể ôm hai chú corgi.
  // Ảnh nền trắng: hoà vào nền kem bằng multiply, khung cắt bớt phần trên (logo studio)
  coverArt: {
    src: "/images/cover/pet-wedding.jpg",
    alt: "Cô dâu chú rể và hai chú corgi",
    width: 2000,
    height: 3000,
  },
  // ẢNH THỬ (ảnh mẫu trên mạng): ba ảnh cưới dọc cho phần "Thư mời", ảnh giữa hiện lớn nhất
  invitePhotos: [
    {
      src: "/images/invite/left.jpg",
      alt: "Ảnh cưới",
      width: 681,
      height: 960,
    },
    {
      src: "/images/invite/center.jpg",
      alt: "Ảnh cưới bên bờ nước",
      width: 1125,
      height: 1500,
    },
    {
      src: "/images/invite/right.jpg",
      alt: "Ảnh cưới",
      width: 452,
      height: 678,
    },
  ],
  // ISO 8601, giờ Việt Nam. Giờ các lễ là giờ mời khách (9:00), file thông tin chưa có giờ làm lễ
  date: "2027-02-13T09:00:00+07:00",
  // Hạn hồi âm: đủ sớm để chốt số bàn với nhà hàng / người nấu
  rsvpBy: "2027-01-31T23:59:00+07:00",
  events: [
    {
      id: "vu-quy",
      title: "Lễ Vu Quy",
      time: "2027-02-13T09:00:00+07:00",
      lunar: "Mùng 8 tháng Giêng",
      place: "Tư gia nhà gái",
      address: "183B ấp Tây, xã Tân Thạnh, tỉnh Đồng Tháp",
      // Toạ độ lấy từ link Google Maps nhà gái gửi (link gốc là link chỉ đường có kèm điểm
      // xuất phát của người gửi, không dùng nguyên). Chỉ đường từ vị trí hiện tại của khách.
      coords: { lat: 10.563719, lng: 105.444009 },
    },
    {
      id: "tan-hon",
      title: "Lễ Tân Hôn",
      time: "2027-02-14T09:00:00+07:00",
      lunar: "Mùng 9 tháng Giêng",
      place: "Tư gia nhà trai",
      address: "518 ấp Trung, xã Tân Thạnh, tỉnh Đồng Tháp",
      // File thông tin chỉ có toạ độ. Chỉ đường từ vị trí hiện tại của khách.
      coords: { lat: 10.5676098, lng: 105.4570301 },
    },
  ],
  // Ảnh khai báo trong src/data/gallery.ts (đang là ảnh thử)
  gallery: weddingGallery,
  music: "/music/bg.mp3",
};

/** Thứ tự hiển thị tên cặp đôi: cô dâu trước, chú rể sau */
export const couple = [wedding.bride, wedding.groom] as const;

/** Tên cặp đôi hiển thị ở mọi nơi (chủ dự án chọn tên đầy đủ): "Tố Trinh & Thành Vinh" */
export const coupleName = `${couple[0].coverName} & ${couple[1].coverName}`;

/** Năm âm lịch của đám cưới (Tết Đinh Mùi là 6/2/2027) */
export const lunarYearName = "Đinh Mùi";
export const lunarYear = `Xuân ${lunarYearName}`;

/** Ngày âm lịch của một mốc giờ, lấy từ lễ trùng thời điểm đó */
export const lunarOf = (iso: string) =>
  wedding.events.find((e) => e.time === iso)?.lunar;
