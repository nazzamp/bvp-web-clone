import Image from "next/image";
import {
  ArrowRight,
  ChevronRight,
  FileText,
  Globe2,
  ShieldCheck,
} from "lucide-react";
import { FaApple, FaGooglePlay } from "react-icons/fa";

const WEB_VERSION_URL =
  "https://m3service.benhvienphoiquangninh.vn/cloud/phr/index.html";

const GUIDE_URL =
  "https://admin.benhvienphoiquangninh.vn/uploads/2_Huong_dan_dang_ky_kham_benh_va_tra_ket_qua_truc_tuyen_Benh_vien_Phoi_Quang_Ninh_15641b1de3.pdf";

const APP_STORES = [
  {
    key: "android",
    platform: "Android",
    platformIcon: <FaGooglePlay size={15} className="text-[#00A0FF]" />,
    caption: "Tải ứng dụng trên Playstore",
    qr: "/images/qr-playstore.png",
    qrAlt: "Mã QR tải ứng dụng Hồ sơ sức khoẻ trên Google Play",
    href: "https://play.google.com/store/apps/details?id=com.vn.hissoft.ehealvn&pcampaignid=web_share",
  },
  {
    key: "iphone",
    platform: "iPhone",
    platformIcon: <FaApple size={17} />,
    caption: "Tải ứng dụng trên AppStore",
    qr: "/images/qr-appstore.png",
    qrAlt: "Mã QR tải ứng dụng Hồ sơ sức khoẻ trên App Store",
    href: "https://apps.apple.com/vn/app/eheal/id6478948474",
  },
];

export default function DangKyPage() {
  return (
    <main className="relative flex min-h-dvh w-full justify-center overflow-hidden bg-[#e9f3ff] sm:px-6 sm:py-10">
      {/* Decorative background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[430px] bg-gradient-to-b from-[#d5e8ff] via-[#edf5ff] to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-28 size-64 rounded-full bg-[#8ec5ff]/35 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 top-80 size-56 rounded-full bg-[#7fe0ff]/30 blur-3xl"
      />

      <section className="relative z-10 flex w-full max-w-[460px] flex-col bg-white px-5 pb-[calc(1.75rem+env(safe-area-inset-bottom))] pt-[max(2rem,env(safe-area-inset-top))] shadow-[0_30px_70px_-40px_rgba(39,60,140,0.45)] sm:min-h-0 sm:rounded-[32px] sm:px-8 sm:pb-8 sm:pt-8">
        <header className="flex flex-col items-center text-center">
          <div className="grid size-[84px] place-items-center rounded-[26px] bg-white shadow-[0_18px_35px_-22px_rgba(39,60,140,0.65)] ring-1 ring-[#dbe8ff]">
            <Image
              src="/images/logo.png"
              alt="Logo Bệnh viện Phổi Quảng Ninh"
              width={72}
              height={72}
              priority
              className="size-[72px] object-contain"
            />
          </div>
          <h1 className="mt-4 text-[22px] font-extrabold leading-tight text-[#273C8C]">
            Bệnh viện Phổi Quảng Ninh
          </h1>
          <p className="mt-0.5 text-[17px] font-semibold text-[#0066B1]">
            Hồ sơ sức khoẻ
          </p>
        </header>

        <a
          href={WEB_VERSION_URL}
          className="group mt-6 flex min-h-[64px] w-full items-center gap-3 rounded-2xl bg-gradient-to-r from-[#273C8C] via-[#1b4a9c] to-[#0066B1] px-3.5 py-3 text-white shadow-[0_18px_35px_-20px_rgba(39,60,140,0.95)] transition-all duration-200 hover:shadow-[0_20px_40px_-18px_rgba(39,60,140,0.85)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#1F8FFF]/40 active:scale-[0.99]"
        >
          <span className="grid size-10 shrink-0 place-items-center rounded-full bg-white/15 ring-1 ring-white/25">
            <Globe2 size={20} />
          </span>
          <span className="min-w-0 flex-1 text-left">
            <span className="block text-[15px] font-bold leading-snug">
              Tiếp tục với phiên bản web
            </span>
            <span className="mt-0.5 block text-[11.5px] font-medium text-white/75">
              Không cần cài đặt ứng dụng
            </span>
          </span>
          <ArrowRight
            size={18}
            className="shrink-0 text-white/80 transition-transform duration-200 group-hover:translate-x-0.5"
          />
        </a>

        <div className="my-6 flex items-center gap-3">
          <span className="h-px flex-1 bg-slate-200" />
          <span className="text-[11px] font-bold uppercase tracking-widest text-slate-400">
            hoặc
          </span>
          <span className="h-px flex-1 bg-slate-200" />
        </div>

        <div className="text-center">
          <h2 className="text-[15px] font-bold text-[#273C8C]">
            Tải ứng dụng để có trải nghiệm tốt nhất
          </h2>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-3">
          {APP_STORES.map((store) => (
            <a
              key={store.key}
              href={store.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${store.caption} (${store.platform})`}
              className="group flex flex-col items-center rounded-2xl border border-slate-200 bg-white p-3 shadow-[0_10px_25px_-20px_rgba(15,23,42,0.5)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#b9d7ff] hover:shadow-[0_16px_30px_-20px_rgba(39,60,140,0.6)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#1F8FFF]/30 active:scale-[0.98]"
            >
              <span className="flex items-center gap-1.5 text-[13px] font-bold text-[#273C8C]">
                {store.platformIcon}
                {store.platform}
              </span>
              <span className="mt-0.5 text-center text-[10.5px] leading-tight text-slate-500">
                {store.caption}
              </span>
            </a>
          ))}
        </div>

        <a
          href={GUIDE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="group mt-5 flex min-h-[60px] w-full items-center gap-3 rounded-2xl border border-[#cfe3ff] bg-[#f3f9ff] px-3.5 py-3 transition-all duration-200 hover:border-[#9fc9ff] hover:bg-[#eaf4ff] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#1F8FFF]/30 active:scale-[0.99]"
        >
          <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-white text-[#0066B1] shadow-sm ring-1 ring-[#dbe8ff]">
            <FileText size={18} />
          </span>
          <span className="min-w-0 flex-1 text-left">
            <span className="block text-[13px] font-bold text-[#273C8C]">
              Hướng dẫn kết nối và sử dụng
            </span>
          </span>
          <ChevronRight
            size={18}
            className="shrink-0 text-[#0066B1] transition-transform duration-200 group-hover:translate-x-0.5"
          />
        </a>

        <div className="mt-5 flex flex-col items-center gap-1.5">
          <p className="flex items-center gap-1.5 text-center text-[10.5px] font-medium text-slate-400">
            <ShieldCheck size={13} className="text-[#14a37f]" />
            Thông tin của Quý khách được bảo mật
          </p>
        </div>
      </section>
    </main>
  );
}
