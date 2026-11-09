import type { GalleryItem } from "@/types/wedding";

/**
 * Album ảnh cưới (public/images/gallery/wedding). ẢNH THỬ: ảnh mẫu của các studio trên mạng,
 * một số còn logo studio; thay bằng ảnh cưới của cô dâu chú rể trước khi ra mắt.
 * Kích thước là cỡ gốc của file (px), cần đúng để xem lớn không bị méo.
 */
const photo = (
  n: string,
  alt: string,
  width: number,
  height: number,
): GalleryItem => ({
  type: "image",
  src: `/images/gallery/wedding/${n}.jpg`,
  alt,
  width,
  height,
});

export const weddingGallery: GalleryItem[] = [
  photo("01", "Cô dâu chú rể bên bờ nước lấp lánh", 1125, 1500),
  photo("02", "Cô dâu tựa tay lên đầu chú rể", 1707, 2560),
  photo("03", "Cô dâu ngồi giữa hoa khô, chú rể đứng phía sau", 681, 960),
  photo("04", "Cô dâu ôm bó hoa trắng", 1829, 2560),
  photo("05", "Cô dâu chú rể trên sân thượng có hàng cột", 452, 678),
  photo("06", "Cô dâu đọc lời thề trước chú rể", 1440, 1800),
  photo("07", "Chú rể trong bộ vest đen", 800, 1200),
  photo("08", "Cô dâu chú rể ngồi trước ngôi nhà gỗ trắng", 608, 960),
  photo("09", "Chú rể hôn tay cô dâu dưới đèn chùm", 452, 678),
  photo("10", "Cô dâu chú rể cười đùa trước cửa gỗ", 791, 1200),
  photo("11", "Cô dâu quay lại nhìn chú rể trên lễ đài", 452, 678),
];
