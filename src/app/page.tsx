import Opening from "@/components/effects/Opening";
import WeddingPage from "@/components/WeddingPage";

// Trang chung: khói mở đầu chạy ngay (lần đầu vào); link riêng (/m/…) có màn chào trước
export default function Home() {
  return (
    <>
      <Opening />
      <WeddingPage />
    </>
  );
}
