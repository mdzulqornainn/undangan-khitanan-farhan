import { useState, useEffect, useRef } from "react";
import foto from "./fotofarhan.png";
import music from "./lagu.mp3";

export default function App() {
  // State untuk kontrol tampilan cover
  const [isCoverOpen, setIsCoverOpen] = useState(true);
  const [isAnimatingOut, setIsAnimatingOut] = useState(false);

  // State untuk nama tamu (mengambil dari URL ?to=NamaTamu)
  const [namaTamu, setNamaTamu] = useState("Tamu Undangan");

  // Referensi untuk lagu
  const audioRef = useRef(null);

  // 1. Ambil nama dari URL saat web pertama kali dimuat
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const to = params.get("to");
    if (to) {
      setNamaTamu(to);
    }
  }, []);

  // 2. Logika Animasi Scroll & PPT (Berjalan setelah cover dibuka)
  useEffect(() => {
    if (isCoverOpen) return; // Jangan jalankan jika cover masih tertutup

    const blocks = document.querySelectorAll(".section-block.anim");

    // Animasi masuk bertahap (seperti script.js mu)
    blocks.forEach((block, index) => {
      const dataDelay =
        parseInt(block.getAttribute("data-delay")) || index * 150;
      const BASE_DELAY = 100;
      setTimeout(() => {
        block.classList.add("visible");
      }, BASE_DELAY + dataDelay);
    });

    // Animasi Scroll (Intersection Observer)
    const scrollObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            scrollObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 },
    );

    blocks.forEach((el) => scrollObserver.observe(el));

    return () => scrollObserver.disconnect();
  }, [isCoverOpen]);

  // 3. Fungsi saat tombol "Buka Undangan" diklik
  const handleBukaUndangan = () => {
    setIsAnimatingOut(true); // Memulai animasi transisi cover menghilang

    // Putar lagu di detik ke-22
    if (audioRef.current) {
      audioRef.current.currentTime = 22;
      audioRef.current
        .play()
        .catch((err) => console.log("Autoplay diblokir:", err));
    }

    // Hilangkan elemen cover sepenuhnya setelah animasi CSS selesai (900ms)
    setTimeout(() => {
      setIsCoverOpen(false);
    }, 900);
  };

  return (
    <>
      {/* ===== HALAMAN COVER ===== */}
      {isCoverOpen && (
        <div id="cover-page" className={isAnimatingOut ? "closing" : ""}>
          <div className="cover-card">
            <div className="cover-bg-ornament top"></div>
            <div className="cover-bg-ornament bottom"></div>

            <div className="cover-inner">
              <div className="cover-label">Walimatul Khitan</div>
              <div className="cover-date">Sabtu, 20 Juni 2026</div>

              <div className="cover-photo-ring">
                <div className="cover-photo-frame">
                  {/* src langsung panggil nama file karena ada di folder public */}
                  <img
                    src={foto}
                    alt="Foto Farhan"
                    onError={(e) => (e.target.style.display = "none")}
                  />
                </div>
              </div>

              <div className="cover-name">Farhan Rama Arrizki</div>

              <div className="cover-recipient">
                Kepada Yth :<br />
                <strong>{namaTamu}</strong>
              </div>

              <button id="open-btn" onClick={handleBukaUndangan}>
                <i className="fas fa-envelope-open-text"></i> Buka Undangan
              </button>

              <div className="cover-note">
                mohon maaf apabila ada kesalahan penulisan nama/gelar
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ===== HALAMAN UNDANGAN ===== */}
      <div
        className="mobile-container"
        id="main-content"
        style={{ visibility: isCoverOpen ? "hidden" : "visible" }}
      >
        <div className="ornament-top">
          <div className="ornament-bar"></div>
          <div className="ornament-zigzag"></div>
        </div>

        <div className="content-wrapper">
          <div className="section-block anim" data-delay="0">
            <div className="bismillah">Bismillahirohmanirohim</div>
            <div className="doa">
              Ya ALLAH muliakanlah anak kami ini
              <br />
              panjangkanlah umurnya terangilah hatinya
              <br />
              teguhkanlah imannya perbaikilah amal perbuatannya
            </div>
          </div>

          <div className="section-block anim" data-delay="150">
            <div className="title-khitanan">
              <div className="title-ornament left">
                <i className="fas fa-star"></i>
              </div>
              <span>Khitanan</span>
              <div className="title-ornament right">
                <i className="fas fa-star"></i>
              </div>
            </div>
          </div>

          <div className="section-block anim" data-delay="300">
            <div className="photo-wrapper">
              <div className="photo-ring-outer">
                <div className="photo-ring-inner">
                  <div className="photo-frame">
                    <img
                      src={foto}
                      alt="Foto Farhan"
                      onError={(e) => (e.target.style.display = "none")}
                    />
                  </div>
                </div>
              </div>
              <div className="photo-ribbon left"></div>
              <div className="photo-ribbon right"></div>
            </div>

            <div className="name">Farhan Rama Arrizki</div>
            <div className="parents">
              Putra dari :<br />
              <strong>Bpk. M. Haris Amin & Ibu Marsanah</strong>
            </div>
          </div>

          <div className="section-block anim" data-delay="450">
            <div className="salam">
              Assalamu'alaikum Warahmatullahi Wabarakatuh
            </div>
            <div className="pengantar">
              Dengan memohon Rahmat dan Ridho Allah SWT kami mengundang
              Bapak/Ibu/Saudara/i untuk menghadiri Tasyakuran khitanan anak
              kami, Insya ALLAH di selenggarakan pada :
            </div>
          </div>

          <div className="section-block anim" data-delay="600">
            <div className="event-details">
              <div className="event-grid">
                <div className="event-box">
                  <div className="event-title">HARI/TANGGAL</div>
                  <i className="fas fa-calendar-alt event-icon"></i>
                  <div className="event-value">
                    <strong>SABTU</strong>
                    <br />
                    20 JUNI
                    <br />
                    2026
                  </div>
                </div>
                <div className="event-divider"></div>
                <div className="event-box">
                  <div className="event-title">WAKTU</div>
                  <i className="fas fa-clock event-icon"></i>
                  <div className="event-value">
                    <strong>13.00 WIB</strong>
                    <br />
                    s/d 18.00 WIB
                    <br />
                  </div>
                </div>
              </div>

              <div className="location-box">
                <div className="location-label">
                  <i className="fas fa-map-marker-alt"></i> Bertempat di :
                </div>
                <div className="location-text">
                  Dusun Kenjuru RT003/RW005
                  <br />
                  Desa Merak Belantung, Kec. Kalianda
                </div>
                <a
                  href="https://maps.app.goo.gl/CLit3Bq2ggxYGgU47"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="maps-btn"
                >
                  <i className="fas fa-location-dot"></i> Buka Google Maps
                </a>
              </div>
            </div>
          </div>

          <div className="section-block anim" data-delay="750">
            <div className="footer-block">
              <p>
                Atas kehadiran & doa restu Bapak/Ibu/Saudara/i
                <br />
                kami ucapkan terimakasih.
              </p>
              <div className="salam-penutup">
                Wassalamualaikum Warahmatullahi Wabarakatuh
              </div>
              <p className="ttd-label">kami yang berbahagia</p>
              <p className="ttd-name">
                <strong>Bpk. M. Haris Amin & Ibu Marsanah</strong>
              </p>
            </div>
          </div>
        </div>

        <div className="ornament-bottom">
          <div className="ornament-zigzag bottom"></div>
          <div className="ornament-bar"></div>
        </div>
      </div>

      {/* Elemen Audio */}
      <audio ref={audioRef} id="bg-music" loop>
        <source src={music} type="audio/mpeg" />
      </audio>
    </>
  );
}
