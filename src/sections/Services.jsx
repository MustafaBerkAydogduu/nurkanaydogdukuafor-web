import React from 'react';

const FEATURED_SERVICE = {
  category: 'FULL BAKIM PAKETİ',
  badgeText: 'EN ÇOK TERCİH EDİLEN',
  title: 'Saç & Sakal Kombin Paket',
  duration: '60 Dk',
  desc: 'Salonumuzun en çok tercih edilen komple seansı. Kişiye özel saç kesimi, ustura ile sakal tasarımı ve ferahlatıcı bakım.',
  features: [
    'Kişiye özel saç ve sakal tasarımı',
    'Sıcak havlu, saç yıkama ve tonik bakımı',
    'Kalıcı profesyonel fön şekillendirme',
  ],
};

const INDIVIDUAL_SERVICES = [
  {
    num: '01',
    category: 'SAÇ TASARIMI',
    title: 'Kişiye Özel Saç Kesimi',
    duration: '45 Dk',
    desc: 'Yüz ve kafa anatomisine uygun stil analizi, detaylı makas ve modern fade geçişleri, yıkama ve fön şekillendirme.',
    features: [
      'Yüz ve kafa yapısına uygun analiz',
      'Detaylı makas ve modern fade geçişleri',
      'Yıkama, tonik masajı ve fön şekillendirme',
    ],
  },
  {
    num: '02',
    category: 'SAKAL BAKIMI',
    title: 'Geleneksel Sakal Tasarımı',
    duration: '30 Dk',
    desc: 'Ustura ile keskin yanak ve boyun çizgileri, geleneksel sıcak havlu terapisi ve cilt yatıştırıcı losyon bakımı.',
    features: [
      'Ustura ile keskin yanak ve boyun hatları',
      'Geleneksel sıcak havlu uygulaması',
      'Cilt yatıştırıcı losyon & sakal bakımı',
    ],
  },
  {
    num: '03',
    category: 'VIP SEANS',
    title: 'Özel Damat Tıraşı & Bakım',
    duration: '90 Dk',
    desc: 'Düğün ve nişan günleriniz için VIP özel hazırlık. Detaylı saç ve sakal tasarımı, yüz maskesi ve canlandırıcı bakım.',
    features: [
      'Özel gün için detaylı saç & sakal tasarımı',
      'Yüz maskesi ve canlandırıcı cilt bakımı',
      'Kulak, burun ve ense detay temizliği',
    ],
  },
];

export default function Services() {
  const getWhatsAppLink = (serviceTitle) => {
    return `https://wa.me/905522742383?text=Merhaba%20Nurkan%20Bey%2C%20"${encodeURIComponent(serviceTitle)}"%20hizmetiniz%20i%C3%A7in%20randevu%20almak%20istiyorum.`;
  };

  return (
    <section
      id="services"
      className="py-20 sm:py-28 lg:py-32 bg-[#F5F6F8] text-[#161719] relative border-t border-gray-200/80"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Asymmetric Editorial Masthead */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-10 sm:pb-14">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3 mb-4">
              <span aria-hidden="true" className="w-8 h-[1.5px] bg-[#9E7A3B] shrink-0" />
              <span className="text-xs font-bold uppercase tracking-[0.26em] text-[#9E7A3B]">
                HİZMETLERİMİZ & MENÜ
              </span>
            </div>
            <h2 className="font-sans font-extrabold text-3xl sm:text-5xl lg:text-[3.25rem] text-[#161719] tracking-[-0.025em] uppercase leading-[1.04] [text-wrap:balance]">
              ERKEK <span className="text-[#9E7A3B]">KUAFÖRLÜĞÜ</span> HİZMETLERİ
            </h2>
          </div>

          <div className="lg:col-span-5 lg:flex lg:justify-end">
            <p className="text-sm sm:text-[0.9375rem] text-gray-600 leading-relaxed max-w-md lg:text-right [text-wrap:pretty]">
              Her saç ve sakal tipi için anatomik analizle uygulanan, geleneksel ustalığın modern stille buluştuğu kişisel bakım seansları.
            </p>
          </div>
        </div>

        {/* Part A: Full-Width Signature Feature Strip */}
        <article className="relative overflow-hidden bg-[#161719] text-white border-t-2 border-[#C5A059] rounded-sm">
          <span
            aria-hidden="true"
            className="pointer-events-none select-none absolute -right-6 -bottom-10 font-signature text-[7rem] sm:text-[10rem] lg:text-[12rem] text-white/[0.035] leading-none whitespace-nowrap"
          >
            Nurkan Aydoğdu
          </span>

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 p-7 sm:p-10 lg:p-12 items-center">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[0.6875rem] font-bold uppercase tracking-[0.22em]">
                <span className="text-[#C5A059]">{FEATURED_SERVICE.category}</span>
                <span aria-hidden="true" className="text-white/25">
                  ·
                </span>
                <span className="text-gray-300">{FEATURED_SERVICE.badgeText}</span>
                <span aria-hidden="true" className="text-white/25">
                  ·
                </span>
                <span className="font-mono tabular-nums text-gray-400 tracking-[0.12em]">
                  {FEATURED_SERVICE.duration}
                </span>
              </div>

              <h3 className="mt-3 font-sans font-extrabold text-2xl sm:text-3xl lg:text-[2.125rem] text-white tracking-[-0.02em] leading-[1.12] [text-wrap:balance]">
                {FEATURED_SERVICE.title}
              </h3>

              <p className="mt-3.5 text-sm sm:text-[0.9375rem] text-gray-300 leading-relaxed max-w-xl [text-wrap:pretty]">
                {FEATURED_SERVICE.desc}
              </p>
            </div>

            <div className="lg:col-span-5 lg:border-l lg:border-white/10 lg:pl-10 flex flex-col justify-between gap-7">
              <ul className="space-y-2.5">
                {FEATURED_SERVICE.features.map((f, i) => (
                  <li
                    key={i}
                    className="flex items-baseline gap-3 text-xs sm:text-[0.8125rem] text-gray-200 leading-relaxed"
                  >
                    <span aria-hidden="true" className="text-[#C5A059] shrink-0">
                      —
                    </span>
                    <span>{f}</span>
                  </li>
                ))}
              </ul>

              <a
                href={getWhatsAppLink(FEATURED_SERVICE.title)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${FEATURED_SERVICE.title} için WhatsApp üzerinden randevu al`}
                className="group/feat w-full sm:w-auto sm:self-start inline-flex items-center justify-between gap-6 px-7 py-3.5 rounded-sm bg-[#9E7A3B] hover:bg-[#B38D4B] text-white text-xs font-bold uppercase tracking-[0.16em] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] focus-visible:ring-offset-2 focus-visible:ring-offset-[#161719]"
              >
                <span>Randevu Al</span>
                <span
                  aria-hidden="true"
                  className="inline-block transition-transform duration-200 group-hover/feat:translate-x-1"
                >
                  →
                </span>
              </a>
            </div>
          </div>
        </article>

        {/* Part B: Crisp White Architectural Service Ledger */}
        <ul className="mt-6 bg-white border border-gray-200/90 rounded-sm divide-y divide-gray-200/90">
          {INDIVIDUAL_SERVICES.map((s) => (
            <li
              key={s.num}
              className="group grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-center px-6 sm:px-9 lg:px-12 py-7 sm:py-9 transition-colors duration-200 hover:bg-[#FAF9F7]"
            >
              {/* Col 1: Service Number (+ Mobile Duration) */}
              <div className="lg:col-span-1 flex items-center justify-between lg:block">
                <span className="font-mono tabular-nums text-2xl sm:text-3xl font-light text-[#9E7A3B]/75 group-hover:text-[#9E7A3B] transition-colors leading-none">
                  {s.num}
                </span>
                <span className="lg:hidden font-mono tabular-nums text-xs font-semibold uppercase tracking-[0.12em] text-gray-500">
                  {s.duration}
                </span>
              </div>

              {/* Col 2: Category & Title */}
              <div className="lg:col-span-4 min-w-0">
                <span className="block text-[0.6875rem] font-bold uppercase tracking-[0.22em] text-[#9E7A3B] mb-1.5">
                  {s.category}
                </span>
                <h3 className="font-sans font-extrabold text-xl sm:text-2xl text-[#161719] tracking-[-0.015em] leading-snug [text-wrap:balance]">
                  {s.title}
                </h3>
              </div>

              {/* Col 3: Description & Inline Features */}
              <div className="lg:col-span-4 min-w-0">
                <p className="text-sm text-gray-600 leading-relaxed [text-wrap:pretty]">
                  {s.desc}
                </p>
                <p className="mt-2.5 text-xs text-gray-500 font-medium leading-relaxed">
                  {s.features.join('  ·  ')}
                </p>
              </div>

              {/* Col 4: Duration (Desktop) & Crisp Action Button */}
              <div className="lg:col-span-3 flex items-center lg:justify-end gap-5 pt-4 lg:pt-0 border-t lg:border-t-0 border-gray-100">
                <span className="hidden lg:inline-block font-mono tabular-nums text-xs font-semibold uppercase tracking-[0.12em] text-gray-500 whitespace-nowrap">
                  {s.duration}
                </span>
                <a
                  href={getWhatsAppLink(s.title)}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${s.title} için WhatsApp üzerinden randevu al`}
                  className="group/btn w-full sm:w-auto inline-flex items-center justify-between sm:justify-center gap-3 px-5 py-3 rounded-sm border border-[#161719] text-[#161719] text-[0.6875rem] font-bold uppercase tracking-[0.16em] whitespace-nowrap transition-colors duration-200 group-hover:bg-[#161719] group-hover:text-white hover:!bg-[#9E7A3B] hover:!border-[#9E7A3B] hover:!text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9E7A3B] focus-visible:ring-offset-2"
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

        {/* Part C: Prominent Architectural Pricing & Info Strip */}
        <div className="mt-6 bg-[#FBF8F1] border border-[#9E7A3B]/40 border-l-[3px] border-l-[#9E7A3B] rounded-sm px-6 sm:px-9 lg:px-12 py-6 sm:py-7 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div>
            <span className="block text-[0.6875rem] font-extrabold uppercase tracking-[0.24em] text-[#9E7A3B] mb-1">
              FİYAT & BİLGİ
            </span>
            <h3 className="font-sans font-extrabold text-base sm:text-lg text-[#161719] tracking-[-0.01em] leading-snug">
              Güncel Fiyatlar & Özel Talepleriniz İçin
            </h3>
            <p className="mt-1 text-xs sm:text-sm text-gray-700 leading-relaxed [text-wrap:pretty]">
              Güncel fiyatlar ve özel talepleriniz için WhatsApp üzerinden doğrudan bilgi alabilirsiniz.
            </p>
          </div>

          <a
            href="https://wa.me/905522742383?text=Merhaba%20Nurkan%20Bey%2C%20fiyatlar%20hakk%C4%B1nda%20bilgi%20almak%20istiyorum."
            target="_blank"
            rel="noopener noreferrer"
            className="group/info w-full sm:w-auto inline-flex items-center justify-between sm:justify-center gap-4 px-7 py-3.5 rounded-sm bg-[#161719] hover:bg-[#9E7A3B] text-white text-xs font-bold uppercase tracking-[0.16em] whitespace-nowrap transition-colors duration-200 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9E7A3B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FBF8F1]"
          >
            <span>Fiyat Bilgisi Al</span>
            <span
              aria-hidden="true"
              className="inline-block transition-transform duration-200 group-hover/info:translate-x-1"
            >
              →
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
