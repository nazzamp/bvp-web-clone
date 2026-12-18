import { Plus_Jakarta_Sans } from "next/font/google";
import "../(content)/globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  weight: ["400", "500", "600", "700", "800"],
  subsets: ["latin"],
});

export const metadata = {
  metadataBase: new URL("https://benhvienphoiquangninh.vn"),
  title: "Đăng ký khám bệnh | Bệnh viện Phổi Quảng Ninh",
  description:
    "Đăng ký khám bệnh và tra cứu kết quả khám trực tuyến tại Bệnh viện Phổi Quảng Ninh.",
  icons: {
    icon: "/images/logo.png",
  },
  openGraph: {
    title: "Đăng ký khám bệnh | Bệnh viện Phổi Quảng Ninh",
    description:
      "Đăng ký khám bệnh và tra cứu kết quả khám trực tuyến tại Bệnh viện Phổi Quảng Ninh.",
    images: ["/images/logo.png"],
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#273C8C",
};

export default function RegistrationLayout({ children }) {
  return (
    <html lang="vi">
      <body className={`${plusJakarta.className} antialiased`}>
        {children}
      </body>
    </html>
  );
}
