import React from 'react';

const FEATURED_SERVICE = {
  category: 'FULL BAKIM PAKETİ',
  badgeText: 'EN ÇOK TERCİH EDİLEN',
  title: 'Saç & Sakal Kombin Paket',
  duration: '60 DK',
  desc: 'Kişiye özel saç ve sakal tasarımı, sıcak havlu, saç yıkama ve profesyonel fön şekillendirme.',
};

const INDIVIDUAL_SERVICES = [
  {
    id: 'sac-kesimi',
    category: 'SAÇ TASARIMI',
    title: 'Kişiye Özel Saç Kesimi',
    duration: '45 DK',
    desc: 'Yüz ve kafa yapısına uygun stil analizi, detaylı makas ve modern fade geçişleri, yıkama ve fön.',
  },
  {
    id: 'sakal-tasarimi',
    category: 'SAKAL BAKIMI',
    title: 'Geleneksel Sakal Tasarımı',
    duration: '30 DK',
    desc: 'Ustura ile keskin yanak ve boyun çizgileri, geleneksel sıcak havlu uygulaması ve bakım.',
  },
  {
    id: 'damat-tirasi',
    category: 'VIP SEANS',
    title: 'Özel Damat Tıraşı & Bakım',
    duration: '90 DK',
    desc: 'Özel günler için detaylı saç ve sakal tasarımı, yüz maskesi ve canlandırıcı bakım.',
  },
];

export default function Services() {
  const getWhatsAppLink = (serviceTitle) => {
    return `https://wa.me/905522742383?text=Merhaba%20Nurkan%20Bey%2C%20"${encodeURIComponent(serviceTitle)}"%20hizmetiniz%20i%C3%A7in%20randevu%20almak%20istiyorum.`;
  };

  return (
    <section
      id="services"
      className="relative overflow-hidden py-16 sm:py-24 lg:py-28 bg-[#F7F6F3] text-[#1A1A1A] border-t border-[#E6E2DA]"
    >
      {/* Subtle Calligraphic Flourish Watermark */}
      <span
        aria-hidden="true"
        className="pointer-events-none select-none absolute -right-10 -bottom-12 font-signature text-[10rem] sm:text-[14rem] lg:text-[18rem] text-[#9E7A3B]/[0.06] leading-none whitespace-nowrap"
      >
        Nurkan Aydoğdu
      </span>

      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8">
        {/* Top Editorial Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-end pb-10 sm:pb-12">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3 mb-3.5">
              <span aria-hidden="true" className="w-10 h-px bg-[#B59A6B] shrink-0" />
              <span className="text-[0.6875rem] font-semibold uppercase tracking-[0.22em] text-[#9E7A3B]">
                HİZMETLERİMİZ & MENÜ
              </span>
            </div>
            <h2 className="font-['Playfair_Display',Georgia,serif] font-bold text-3xl sm:text-5xl lg:text-[3.35rem] text-[#1A1A1A] tracking-[-0.01em] uppercase leading-[1.06] [text-wrap:balance]">
              ERKEK <span className="text-[#A4834A]">KUAFÖRLÜĞÜ</span>
              <br />
              HİZMETLERİ
            </h2>
          </div>

          <div className="lg:col-span-5 lg:border-l lg:border-[#C9B798] lg:pl-7 lg:py-2 self-center">
            <p className="text-sm sm:text-[0.9375rem] text-[#57534E] leading-relaxed max-w-xs [text-wrap:pretty]">
              Saç ve sakal bakımında kişisel tarzınıza uygun, özenli ve profesyonel hizmet.
            </p>
          </div>
        </div>

        {/* Featured Banner: Saç & Sakal Kombin Paket */}
        <article className="bg-[#EFE8DC] grid grid-cols-1 lg:grid-cols-12 items-stretch overflow-hidden">
          <div className="lg:col-span-4 relative min-h-[200px] sm:min-h-[240px] lg:min-h-[196px] bg-[#C8AE82] lg:[clip-path:polygon(0_0,100%_0,88%_100%,0_100%)]">
            <img
              src="/services-combo.jpg"
              alt="Saç ve Sakal Kombin Paket - Nurkan Aydoğdu Erkek Kuaförü"
              width="800"
              height="450"
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover object-center block lg:[clip-path:polygon(0_0,calc(100%-2px)_0,calc(88%-2px)_100%,0_100%)]"
            />
          </div>

          <div className="lg:col-span-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6 px-6 sm:px-8 lg:pl-6 lg:pr-9 py-6 sm:py-8">
            <div className="flex-1 min-w-0">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[0.6875rem] font-semibold uppercase tracking-[0.2em] text-[#9E7A3B]">
                <span>{FEATURED_SERVICE.category}</span>
                <span aria-hidden="true">•</span>
                <span>{FEATURED_SERVICE.badgeText}</span>
              </div>

              <h3 className="mt-1.5 font-['Playfair_Display',Georgia,serif] font-bold text-xl sm:text-2xl lg:text-[1.625rem] text-[#1A1A1A] leading-snug [text-wrap:balance]">
                {FEATURED_SERVICE.title}
              </h3>

              <p className="mt-2 text-xs sm:text-sm text-[#4F4A43] leading-relaxed max-w-md [text-wrap:pretty]">
                {FEATURED_SERVICE.desc}
              </p>
            </div>

            <div className="flex items-center justify-between lg:justify-end gap-6 sm:gap-7 shrink-0 pt-4 lg:pt-0 border-t lg:border-t-0 lg:border-l border-[#D7CBB8] lg:pl-8">
              <span className="font-sans font-bold text-xs sm:text-[0.8125rem] tracking-[0.16em] text-[#1A1A1A] uppercase tabular-nums whitespace-nowrap">
                {FEATURED_SERVICE.duration}
              </span>
              <a
                href={getWhatsAppLink(FEATURED_SERVICE.title)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${FEATURED_SERVICE.title} için WhatsApp üzerinden randevu al`}
                className="group/btn inline-flex items-center gap-3 px-6 py-3.5 rounded-none bg-[#1E1F21] hover:bg-[#9E7A3B] text-white text-[0.6875rem] font-semibold uppercase tracking-[0.18em] whitespace-nowrap transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9E7A3B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#EFE8DC]"
              >
                <span>Randevu Al</span>
                <span
                  aria-hidden="true"
                  className="inline-block transition-transform duration-200 group-hover/btn:translate-x-0.5"
                >
                  →
                </span>
              </a>
            </div>
          </div>
        </article>

        {/* 3 Individual Service Rows (No Leading Numbers) */}
        <ul className="mt-2 divide-y divide-[#E3DED5] border-b border-[#E3DED5]">
          {INDIVIDUAL_SERVICES.map((s) => (
            <li
              key={s.id}
              className="grid grid-cols-1 lg:grid-cols-12 items-center gap-4 lg:gap-0 py-7 sm:py-8 transition-colors duration-200 hover:bg-[#EFECE5]/45 px-2 -mx-2"
            >
              <div className="lg:col-span-4 lg:pr-8 min-w-0">
                <span className="block text-[0.6875rem] font-semibold uppercase tracking-[0.2em] text-[#9E7A3B] mb-1">
                  {s.category}
                </span>
                <h3 className="font-sans font-bold text-lg sm:text-xl text-[#1A1A1A] tracking-[-0.01em] leading-snug [text-wrap:balance]">
                  {s.title}
                </h3>
              </div>

              <div className="lg:col-span-4 lg:border-l lg:border-[#E0D9CE] lg:px-8 min-w-0">
                <p className="text-xs sm:text-sm text-[#57534E] leading-relaxed [text-wrap:pretty]">
                  {s.desc}
                </p>
              </div>

              <div className="lg:col-span-4 lg:border-l lg:border-[#E0D9CE] lg:pl-8 flex items-center justify-between lg:justify-end gap-6 sm:gap-8 pt-3 lg:pt-0 border-t lg:border-t-0 border-[#E8E3DA]">
                <span className="font-sans font-bold text-xs sm:text-[0.8125rem] tracking-[0.16em] text-[#1A1A1A] uppercase tabular-nums whitespace-nowrap">
                  {s.duration}
                </span>
                <a
                  href={getWhatsAppLink(s.title)}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${s.title} için WhatsApp üzerinden randevu al`}
                  className="group/btn inline-flex items-center gap-3 px-6 py-3.5 rounded-none bg-[#1E1F21] hover:bg-[#9E7A3B] text-white text-[0.6875rem] font-semibold uppercase tracking-[0.18em] whitespace-nowrap transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9E7A3B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F7F6F3]"
                >
                  <span>Randevu Al</span>
                  <span
                    aria-hidden="true"
                    className="inline-block transition-transform duration-200 group-hover/btn:translate-x-0.5"
                  >
                    →
                  </span>
                </a>
              </div>
            </li>
          ))}
        </ul>

        {/* Bottom Pricing & Info Strip */}
        <div className="pt-8 sm:pt-10 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div className="flex items-start sm:items-center gap-5 sm:gap-7">
            <span aria-hidden="true" className="hidden sm:block w-11 h-px bg-[#B59A6B] shrink-0" />
            <div>
              <h3 className="font-sans font-bold text-base sm:text-lg text-[#1A1A1A] tracking-[-0.01em] leading-snug">
                Güncel Fiyatlar & Özel Talepleriniz
              </h3>
              <p className="mt-1 text-xs sm:text-sm text-[#6B655D] leading-relaxed [text-wrap:pretty]">
                Güncel hizmet fiyatları ve özel talepleriniz için WhatsApp üzerinden doğrudan bilgi alabilirsiniz.
              </p>
            </div>
          </div>

          <a
            href="https://wa.me/905522742383?text=Merhaba%20Nurkan%20Bey%2C%20fiyatlar%20hakk%C4%B1nda%20bilgi%20almak%20istiyorum."
            target="_blank"
            rel="noopener noreferrer"
            className="group/info w-full sm:w-auto inline-flex items-center justify-between sm:justify-center gap-3 px-7 py-3.5 rounded-none bg-[#1E1F21] hover:bg-[#9E7A3B] text-white text-[0.6875rem] font-semibold uppercase tracking-[0.18em] whitespace-nowrap transition-colors duration-200 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9E7A3B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F7F6F3]"
          >
            <span>Fiyat Bilgisi Al</span>
            <span
              aria-hidden="true"
              className="inline-block transition-transform duration-200 group-hover/info:translate-x-0.5"
            >
              →
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
