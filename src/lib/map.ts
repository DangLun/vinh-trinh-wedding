// Bản đồ Google Maps từ toạ độ nơi làm lễ, không cần khoá API.

type Coords = { lat: number; lng: number };

const point = ({ lat, lng }: Coords) => `${lat},${lng}`;

/** Mở Google Maps chỉ đường từ vị trí hiện tại của khách tới nơi làm lễ */
export const directionsUrl = (c: Coords) =>
  `https://www.google.com/maps/dir/?api=1&destination=${point(c)}`;

/** Bản đồ nhúng (iframe) ghim đúng toạ độ */
export const embedUrl = (c: Coords, zoom = 16) =>
  `https://maps.google.com/maps?q=${point(c)}&z=${zoom}&hl=vi&output=embed`;
