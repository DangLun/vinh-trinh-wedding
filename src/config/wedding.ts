import type { WeddingConfig } from "@/types/wedding";

// Toàn bộ thông tin đám cưới — sửa ở đây, cả trang tự cập nhật.
export const wedding: WeddingConfig = {
  // Thông tin thật theo docs/THÔNG TIN IN THIỆP CƯỚI TRINH & VINH.xlsx
  groom: {
    name: "Vinh",
    coverName: "Thành Vinh",
    fullName: "Lê Thành Vinh",
    rank: "Trưởng Nam",
    // Ảnh thật của chú rể, đã xoá nền
    portrait: {
      src: "/images/couple/chu-re-rmbg.png",
      alt: "Chú rể Thành Vinh",
      width: 760,
      height: 1280,
    },
  },
  bride: {
    name: "Trinh",
    coverName: "Tố Trinh",
    fullName: "Lê Thị Tố Trinh",
    rank: "Trưởng Nữ",
    // Ảnh thật của cô dâu, đã xoá nền
    portrait: {
      src: "/images/couple/co-dau-rmbg.png",
      alt: "Cô dâu Tố Trinh",
      width: 854,
      height: 1280,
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
  // Ảnh thật của cô dâu chú rể, đã xoá nền; đã cắt bớt khoảng trống phía trên đầu
  // (file gốc 854×1280) để ảnh nằm sát tên cặp đôi
  heroImage: {
    src: "/images/hero/main.png",
    alt: "Cô dâu Tố Trinh và chú rể Thành Vinh giơ tay khoe nhẫn cưới",
    width: 854,
    height: 980,
    cutout: true,
  },
  // Bìa thiệp chủ dự án thiết kế: ảnh hai bàn tay đeo nhẫn ở nửa trên, nửa dưới là nền kem
  // có khung chỉ vàng và hoa ở hai góc, để trống cho tên cặp đôi (GreetingCover đặt chữ vào)
  coverArt: {
    src: "/images/cover/bia-thiep.jpg",
    alt: "Bàn tay cô dâu chú rể đeo nhẫn cưới đặt lên nhau",
    width: 1170,
    height: 1280,
  },
  // Ảnh thật: ba ảnh cô dâu chú rể chụp cùng nhau cho phần "Thư mời", ảnh giữa hiện lớn nhất.
  // Ảnh đã xoá nền, cắt về đúng tỉ lệ 3:4 của khung (bỏ khoảng trong suốt trên đầu, chân sát
  // đáy); khung trong Invitation lót nền giấy
  invitePhotos: [
    {
      src: "/images/invite/together-1.png",
      alt: "Cô dâu váy cưới trắng cùng chú rể vẫy tay chào",
      width: 826,
      height: 1101,
    },
    {
      src: "/images/invite/together-2.png",
      alt: "Cô dâu áo dài đỏ cầm quạt, nắm tay chú rể",
      width: 800,
      height: 1067,
    },
    {
      src: "/images/invite/together-3.png",
      alt: "Cô dâu ôm hoa khoác tay chú rể mặc vest kem",
      width: 852,
      height: 1136,
    },
  ],
  // ISO 8601, giờ Việt Nam. Giờ các lễ là giờ mời khách (9:00), file thông tin chưa có giờ làm lễ
  date: "2027-02-13T09:00:00+07:00",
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
  // Nhạc nền: "Em Đồng Ý (I Do)" (Đức Phúc x 911), chủ dự án chọn. Đã cắt bỏ 12,5 giây dạo
  // đầu (file bắt đầu ngay trước câu hát đầu tiên, còn 3 phút 11); đổi mốc thì cắt lại từ
  // file gốc bằng scripts/cut-mp3.mjs
  music: "/music/em-dong-y.mp3",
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
