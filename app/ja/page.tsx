import Image from "next/image";
import Link from "next/link";

export default function SakuraJapanesePage() {
  const lineUrl = "https://line.me/ti/p/NBvMuW5ehT";

  const courses = [
    {
      name: "Aコース",
      time: "60分",
      price: "2,500,000 VND",
      description:
        "シャワーとマッサージが含まれる基本コースです。",
    },
    {
      name: "Bコース",
      time: "60分",
      price: "4,000,000 VND",
      description:
        "ゆったりとご利用いただける60分コースです。",
    },
    {
      name: "Cコース",
      time: "80分",
      price: "4,200,000 VND",
      description:
        "ゆっくりとお過ごしいただけるおすすめの80分コースです。",
      best: true,
    },
    {
      name: "Dコース",
      time: "80分",
      price: "6,400,000 VND",
      description:
        "プレミアムな内容をご利用いただける80分コースです。",
    },
    {
      name: "Eコース",
      time: "70分",
      price: "2,800,000 VND",
      description:
        "シャワーとマッサージが含まれる70分コースです。",
    },
    {
      name: "Fコース",
      time: "70分",
      price: "3,100,000 VND",
      description:
        "リラックスしてお過ごしいただける70分コースです。",
    },
  ];

  const faqs = [
    {
      question: "営業時間を教えてください。",
      answer:
        "午後2時から営業しております。最終受付は午後11時です。",
    },
    {
      question: "予約方法を教えてください。",
      answer:
        "LINEでご希望の来店日、時間、人数、コースをお知らせください。予約可能な時間をご案内いたします。",
    },
    {
      question: "各コースの詳しい内容を確認できますか？",
      answer:
        "はい。各コースの詳細やご利用方法については、LINEでお気軽にお問い合わせください。",
    },
    {
      question: "送迎サービスはありますか？",
      answer:
        "はい。送迎サービスをご利用いただけます。対応エリアや時間については、ご予約時にお問い合わせください。",
    },
    {
      question: "当日予約は可能ですか？",
      answer:
        "当日予約も可能ですが、予約状況によってご案内できる時間が異なります。事前予約をおすすめいたします。",
    },
    {
      question: "LINEで問い合わせできますか？",
      answer:
        "はい。LINE ID「danangking」またはQRコードから友だち追加してお問い合わせください。",
    },
    {
      question: "店舗はどこにありますか？",
      answer:
        "99 Chính Hữu, An Hải, Đà Nẵng 05000にございます。",
    },
  ];

  const gallery = [
    {
      src: "/sakura-interior-1.jpg",
      alt: "ダナンDLGサクラの待合スペース",
    },
    {
      src: "/sakura-interior-2.jpg",
      alt: "ダナンDLGサクラの店内",
    },
    {
      src: "/sakura-interior-3.jpg",
      alt: "ダナンDLGサクラの受付",
    },
    {
      src: "/sakura-interior-4.jpg",
      alt: "ダナンDLGサクラの施術スペース",
    },
  ];

  return (
    <main
      lang="ja"
      className="min-h-screen bg-[#fff9f9] text-[#342728]"
    >

      {/* HEADER */}
      <header className="sticky top-0 z-50 border-b border-[#efd3da] bg-white/95 backdrop-blur">

        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-4 md:px-6">

          <a
            href="#top"
            className="text-lg font-black tracking-tight sm:text-xl md:text-2xl"
          >
            <span className="text-[#a5233f]">
              DLG SAKURA
            </span>
          </a>

          <div className="flex items-center gap-3">

            <nav className="hidden gap-5 text-sm font-bold text-gray-600 lg:flex">

              <a href="#about" className="hover:text-[#a5233f]">
                店舗紹介
              </a>

              <a href="#price" className="hover:text-[#a5233f]">
                料金
              </a>

              <a href="#gallery" className="hover:text-[#a5233f]">
                店内写真
              </a>

              <a href="#location" className="hover:text-[#a5233f]">
                アクセス
              </a>

              <a href="#faq" className="hover:text-[#a5233f]">
                FAQ
              </a>

            </nav>

            {/* LANGUAGE SELECTOR */}
            <div className="flex items-center rounded-full border border-[#e9cad1] bg-[#fff2f4] p-1 text-xs font-black">

              <Link
                href="/"
                lang="ko"
                hrefLang="ko"
                className="rounded-full px-3 py-2 text-gray-500 transition hover:text-[#a5233f]"
              >
                한국어
              </Link>

              <Link
                href="/zh"
                lang="zh-CN"
                hrefLang="zh-CN"
                className="rounded-full px-3 py-2 text-gray-500 transition hover:text-[#a5233f]"
              >
                中文
              </Link>

              <Link
                href="/ja"
                lang="ja"
                aria-current="page"
                className="rounded-full bg-[#a5233f] px-3 py-2 text-white"
              >
                日本語
              </Link>

            </div>
          </div>
        </div>
      </header>

      {/* HERO */}
      <section
        id="top"
        className="relative overflow-hidden bg-gradient-to-br from-[#6f081d] via-[#a5233f] to-[#d56b7f]"
      >

        <div className="absolute -left-16 top-10 h-56 w-56 rounded-full bg-white/10 blur-3xl" />

        <div className="absolute -right-16 bottom-0 h-64 w-64 rounded-full bg-[#ffb7c5]/20 blur-3xl" />

        <div className="relative mx-auto max-w-6xl px-5 py-20 text-center text-white md:px-6 md:py-28">

          <p className="text-xs font-black tracking-[0.35em] text-[#ffd9e1]">
            DANANG DLG KOREAN SAKURA
          </p>

          <h1 className="mt-5 text-4xl font-black leading-tight md:text-6xl">
            ダナン DLG サクラ

            <span className="mt-2 block text-[#ffe4ea]">
              公式サイト
            </span>

          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-white/85 md:text-lg">
            コース別のご利用時間・料金、営業時間、
            アクセス、送迎サービス、ご予約情報をご案内します。
          </p>

          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">

            <a
              href="#price"
              className="rounded-xl bg-white px-7 py-4 font-black text-[#a5233f]"
            >
              コース・料金を見る
            </a>

            <a
              href={lineUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl bg-[#06C755] px-7 py-4 font-black text-white transition hover:bg-[#05b34c]"
            >
              LINEで予約する
            </a>

          </div>

          <div className="mx-auto mt-12 grid max-w-4xl grid-cols-2 gap-3 md:grid-cols-4">

            <div className="rounded-2xl bg-white/10 p-4 backdrop-blur">
              <p className="text-xs text-white/70">
                営業開始
              </p>

              <p className="mt-1 font-black">
                14:00
              </p>
            </div>

            <div className="rounded-2xl bg-white/10 p-4 backdrop-blur">
              <p className="text-xs text-white/70">
                最終受付
              </p>

              <p className="mt-1 font-black">
                23:00
              </p>
            </div>

            <div className="rounded-2xl bg-white/10 p-4 backdrop-blur">
              <p className="text-xs text-white/70">
                ご予約
              </p>

              <p className="mt-1 font-black">
                LINE対応
              </p>
            </div>

            <div className="rounded-2xl bg-white/10 p-4 backdrop-blur">
              <p className="text-xs text-white/70">
                アクセス
              </p>

              <p className="mt-1 font-black">
                送迎サービスあり
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="scroll-mt-32">

        <div className="mx-auto max-w-6xl px-5 py-16 md:px-6 md:py-20">

          <div className="grid gap-8 md:grid-cols-2 md:items-center">

            <div>

              <p className="text-xs font-black tracking-[0.3em] text-[#a5233f]">
                ABOUT SAKURA
              </p>

              <h2 className="mt-3 text-3xl font-black md:text-4xl">
                ダナン DLG サクラについて
              </h2>

              <p className="mt-5 leading-8 text-gray-600">
                ダナン旅行中に快適にご利用いただけるよう、
                各コースの料金やご利用方法をご案内しております。
                ご予約やお問い合わせはLINEをご利用ください。
                ご来店前の事前予約をおすすめいたします。
              </p>

              <div className="mt-7 space-y-3 rounded-2xl bg-[#fff1f4] p-5 text-sm font-semibold text-gray-700">

                <p>
                  🕐 営業時間：14:00～最終受付23:00
                </p>

                <p>
                  📍 住所：99 Chính Hữu, An Hải, Đà Nẵng 05000
                </p>

                <p>
                  💬 LINEでご予約・お問い合わせ
                </p>

                <p>
                  🚗 送迎サービスあり
                </p>

              </div>
            </div>

            <div className="rounded-3xl bg-gradient-to-br from-[#a5233f] to-[#701226] p-8 text-white shadow-xl">

              <p className="text-xs font-black tracking-[0.25em] text-white/70">
                RESERVATION GUIDE
              </p>

              <h3 className="mt-3 text-2xl font-black md:text-3xl">
                コースの詳細について
              </h3>

              <p className="mt-4 leading-7 text-white/85">
                各コースの詳しい内容やご利用方法については、
                LINEでお気軽にお問い合わせください。
                ご希望の来店日、時間、人数をお知らせいただくと、
                スムーズにご案内できます。
              </p>

              <a
                href={lineUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-block rounded-xl bg-[#06C755] px-6 py-3 font-black text-white transition hover:bg-[#05b34c]"
              >
                LINEで問い合わせる
              </a>

            </div>
          </div>
        </div>
      </section>

      {/* PICKUP */}
      <section className="bg-[#fff0f3]">

        <div className="mx-auto max-w-6xl px-5 py-14 md:px-6">

          <div className="rounded-3xl border border-[#ebccd4] bg-white p-7 shadow-sm md:flex md:items-center md:justify-between md:gap-6 md:p-10">

            <div>

              <p className="text-xs font-black tracking-[0.25em] text-[#a5233f]">
                PICK-UP SERVICE
              </p>

              <h2 className="mt-3 text-2xl font-black md:text-3xl">
                送迎サービスのご案内
              </h2>

              <p className="mt-4 max-w-2xl leading-7 text-gray-600">
                ご予約時に、ご宿泊先のホテル名または
                ご希望のお迎え場所をお知らせください。
                送迎可能なエリアや時間については、
                予約状況に応じてご案内いたします。
              </p>

            </div>

            <a
              href={lineUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-block w-full shrink-0 rounded-xl bg-[#06C755] px-6 py-4 text-center font-black text-white transition hover:bg-[#05b34c] md:mt-0 md:w-auto"
            >
              送迎について問い合わせる
            </a>

          </div>
        </div>
      </section>

      {/* PRICE */}
      <section id="price" className="scroll-mt-32">

        <div className="mx-auto max-w-6xl px-5 py-16 md:px-6 md:py-20">

          <div className="text-center">

            <p className="text-xs font-black tracking-[0.3em] text-[#a5233f]">
              COURSE & PRICE
            </p>

            <h2 className="mt-3 text-3xl font-black md:text-4xl">
              コース・料金のご案内
            </h2>

            <p className="mx-auto mt-4 max-w-2xl leading-7 text-gray-500">
              A～Fの全6種類のコースをご用意しております。
              各コースの詳細はLINEでお気軽にお問い合わせください。
            </p>

          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">

            {courses.map((course) => (

              <div
                key={course.name}
                className="relative flex h-full flex-col rounded-3xl border border-[#ebced5] bg-white p-6 shadow-sm"
              >

                {course.best && (
                  <span className="absolute right-4 top-4 rounded-full bg-[#a5233f] px-3 py-1 text-xs font-black text-white">
                    おすすめ
                  </span>
                )}

                <p className="text-xs font-black tracking-[0.2em] text-[#a5233f]">
                  {course.time}
                </p>

                <h3 className="mt-3 text-3xl font-black">
                  {course.name}
                </h3>

                <p className="mt-5 text-xl font-black text-[#a5233f]">
                  {course.price}
                </p>

                <p className="mt-4 min-h-[70px] text-sm leading-6 text-gray-500">
                  {course.description}
                </p>

                <a
                  href={lineUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-auto rounded-xl bg-[#a5233f] px-5 py-3 text-center font-black text-white transition hover:bg-[#861b33]"
                >
                  コース詳細・予約
                </a>

              </div>

            ))}

          </div>

          <div className="mx-auto mt-8 max-w-3xl rounded-2xl bg-[#fff0f3] p-5 text-center">

            <p className="font-black text-[#a5233f]">
              コースの詳しい内容を知りたい方へ
            </p>

            <p className="mt-2 text-sm leading-6 text-gray-600">
              各コースの詳細やご利用方法については、
              LINEでお気軽にお問い合わせください。
            </p>

          </div>

          <p className="mt-5 text-center text-xs leading-6 text-gray-500">
            ※ コース内容および料金は変更される場合がございます。
            ご予約前に最新情報をご確認ください。
          </p>

        </div>
      </section>

      {/* GALLERY */}
      <section
        id="gallery"
        className="scroll-mt-32 bg-[#fff0f3]"
      >

        <div className="mx-auto max-w-6xl px-5 py-16 md:px-6 md:py-20">

          <p className="text-xs font-black tracking-[0.3em] text-[#a5233f]">
            GALLERY
          </p>

          <h2 className="mt-3 text-3xl font-black md:text-4xl">
            店内・施設のご紹介
          </h2>

          <p className="mt-4 max-w-2xl leading-7 text-gray-500">
            ダナンDLGサクラの実際の店内写真をご覧ください。
          </p>

          <div className="mt-8 grid grid-cols-2 gap-3 md:gap-5">

            {gallery.map((image) => (

              <div
                key={image.src}
                className="relative h-64 overflow-hidden rounded-2xl md:h-96"
              >

                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(max-width: 768px) 50vw, 550px"
                  className="object-cover"
                />

              </div>

            ))}

          </div>
        </div>
      </section>

      {/* LOCATION */}
      <section id="location" className="scroll-mt-32">

        <div className="mx-auto max-w-6xl px-5 py-16 md:px-6 md:py-20">

          <p className="text-xs font-black tracking-[0.3em] text-[#a5233f]">
            LOCATION
          </p>

          <h2 className="mt-3 text-3xl font-black md:text-4xl">
            店舗情報・アクセス
          </h2>

          <div className="mt-8 rounded-3xl border border-[#efd4da] bg-white p-6 shadow-sm md:p-8">

            <p className="text-sm font-bold text-gray-500">
              ADDRESS
            </p>

            <p className="mt-3 text-xl font-black leading-8">
              99 Chính Hữu, An Hải,
              <br className="sm:hidden" />
              {" "}Đà Nẵng 05000
            </p>

            <div className="mt-6 grid gap-3 sm:grid-cols-3">

              <div className="rounded-xl bg-[#fff1f4] p-4">

                <p className="text-xs text-gray-500">
                  営業開始
                </p>

                <p className="mt-1 font-black">
                  14:00
                </p>

              </div>

              <div className="rounded-xl bg-[#fff1f4] p-4">

                <p className="text-xs text-gray-500">
                  最終受付
                </p>

                <p className="mt-1 font-black">
                  23:00
                </p>

              </div>

              <div className="rounded-xl bg-[#fff1f4] p-4">

                <p className="text-xs text-gray-500">
                  送迎サービス
                </p>

                <p className="mt-1 font-black">
                  ご予約時にお問い合わせ
                </p>

              </div>

            </div>

            <a
              href="https://www.google.com/maps/search/?api=1&query=99+Chinh+Huu+Da+Nang"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-block rounded-xl border border-[#a5233f]/30 bg-[#fff1f4] px-6 py-3 text-center font-black text-[#a5233f] transition hover:bg-[#ffe1e8]"
            >
              Googleマップで住所を確認する
            </a>

          </div>
        </div>
      </section>

      {/* FAQ */}
      <section
        id="faq"
        className="scroll-mt-32 bg-[#fff0f3]"
      >

        <div className="mx-auto max-w-6xl px-5 py-16 md:px-6 md:py-20">

          <p className="text-xs font-black tracking-[0.3em] text-[#a5233f]">
            FAQ
          </p>

          <h2 className="mt-3 text-3xl font-black md:text-4xl">
            よくあるご質問
          </h2>

          <div className="mt-8 space-y-4">

            {faqs.map((faq) => (

              <div
                key={faq.question}
                className="rounded-2xl border border-[#efd5dc] bg-white p-5 md:p-6"
              >

                <h3 className="font-black text-[#a5233f]">
                  Q. {faq.question}
                </h3>

                <p className="mt-3 text-sm leading-7 text-gray-600">
                  A. {faq.answer}
                </p>

              </div>

            ))}

          </div>
        </div>
      </section>

      {/* RESERVATION */}
      <section id="reservation" className="scroll-mt-32">

        <div className="mx-auto max-w-6xl px-5 py-16 md:px-6 md:py-20">

          <div className="rounded-3xl bg-gradient-to-br from-[#7d1027] to-[#b82949] p-7 text-center text-white shadow-xl md:p-12">

            <p className="text-xs font-black tracking-[0.3em] text-white/70">
              RESERVATION
            </p>

            <h2 className="mt-3 text-3xl font-black md:text-4xl">
              DLGサクラ ご予約・お問い合わせ
            </h2>

            <p className="mx-auto mt-4 max-w-xl leading-7 text-white/85">
              ご希望の来店日、時間、人数、コースをお知らせください。
              コースの詳細や送迎サービスについても
              LINEでお問い合わせいただけます。
            </p>

            <div className="mx-auto mt-8 max-w-md rounded-3xl bg-white p-6 text-[#342728] shadow-xl md:p-8">

              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#06C755] text-lg font-black text-white">
                LINE
              </div>

              <h3 className="mt-4 text-2xl font-black">
                LINE予約
              </h3>

              <p className="mt-3 text-sm text-gray-500">
                LINE ID
              </p>

              <p className="mt-1 select-all text-2xl font-black text-[#a5233f]">
                danangking
              </p>

              <div className="mx-auto mt-5 w-fit rounded-2xl border border-gray-200 bg-white p-3">

                <Image
                  src="/line-qr.png"
                  alt="ダナンDLGサクラ LINE友だち追加用QRコード"
                  width={200}
                  height={200}
                  className="object-contain"
                />

              </div>

              <p className="mt-4 text-sm leading-7 text-gray-600">
                QRコードを読み取るか、
                LINE IDを検索して友だち追加してください。
              </p>

              <a
                href={lineUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 block w-full rounded-xl bg-[#06C755] px-6 py-4 text-center font-black text-white transition hover:bg-[#05b34c]"
              >
                LINEで友だち追加・予約
              </a>

            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-[#efd5db] bg-white px-5 pb-28 pt-8 text-center text-sm text-gray-400 md:pb-8">

        <div className="mb-5 flex flex-wrap items-center justify-center gap-4">

          <Link
            href="/"
            lang="ko"
            hrefLang="ko"
            className="font-bold text-[#a5233f] hover:underline"
          >
            한국어
          </Link>

          <span>|</span>

          <Link
            href="/zh"
            lang="zh-CN"
            hrefLang="zh-CN"
            className="font-bold text-[#a5233f] hover:underline"
          >
            中文
          </Link>

          <span>|</span>

          <Link
            href="/ja"
            lang="ja"
            aria-current="page"
            className="font-bold text-[#a5233f] hover:underline"
          >
            日本語
          </Link>

        </div>

        <p>
          © 2026 ダナン DLG サクラ. All Rights Reserved.
        </p>

      </footer>

      {/* FLOATING LINE BUTTON */}
      <a
        href={lineUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="LINEで予約・お問い合わせ"
        className="fixed bottom-5 right-4 z-50 flex items-center gap-2 rounded-full bg-[#06C755] px-4 py-3 font-black text-white shadow-xl transition hover:scale-105 md:bottom-7 md:right-7"
      >

        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-[10px] font-black text-[#06C755]">
          LINE
        </span>

        <span className="text-sm">
          LINEで予約
        </span>

      </a>

    </main>
  );
}