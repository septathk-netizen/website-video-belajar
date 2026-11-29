"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { courses } from "@/data/courses";
import styles from "./kelas-saya.module.css";

const desktopTabs = ["Semua Kelas", "Sedang Berjalan", "Selesai"] as const;
const mobileTabs = ["Semua Kelas", "Sedang Berjalan", "Selesai", "Personal Development", "Bisnis"] as const;

const classCards = [
  { progress: 100, modules: "12 / 12", status: "Selesai", chip: "chip73", track: "trackShort", title: "titleFull", full: true },
  { progress: 28, modules: "2 / 12", status: "Sedang Berjalan", chip: "chip141", track: "trackLong", title: "titlePartial", full: false },
  { progress: 28, modules: "2 / 12", status: "Sedang Berjalan", chip: "chip141", track: "trackLong", title: "titlePartial", full: false },
];

function AccountIcon({ kind }: { kind: "profile" | "class" | "order" }) {
  const common = {
    className: styles.navIcon,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
  };

  if (kind === "profile") {
    return (
      <svg {...common}>
        <circle cx="12" cy="8" r="3.5" />
        <path d="M5 20c0-3.4 3.1-5.5 7-5.5s7 2.1 7 5.5" />
      </svg>
    );
  }
  if (kind === "class") {
    return (
      <svg {...common}>
        <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H19v16H6.5A2.5 2.5 0 0 0 4 21.5z" />
        <path d="M4 5.5V21.5" />
        <path d="M8 8h7M8 12h5" />
      </svg>
    );
  }
  return (
    <svg {...common}>
      <path d="M6 3h12v18l-3-2-3 2-3-2-3 2z" />
      <path d="M9 8h6M9 12h6M9 16h4" />
    </svg>
  );
}

function ModuleIcon() {
  return (
    <svg className={styles.metaIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M5 4h11a2 2 0 0 1 2 2v14H7a2 2 0 0 1-2-2z" />
      <path d="M5 18a2 2 0 0 1 2-2h11" />
      <path d="M9 8h6M9 12h4" />
    </svg>
  );
}

function ClockIcon() {
  return (
    <svg className={styles.metaIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
  );
}

const course = courses[0];

export default function KelasSayaPage() {
  const [activeTab, setActiveTab] = useState<string>(desktopTabs[0]);
  const [activePage, setActivePage] = useState(1);

  const isStatusFilter = (desktopTabs as readonly string[]).includes(activeTab);
  const visibleCards =
    !isStatusFilter || activeTab === "Semua Kelas"
      ? classCards
      : classCards.filter((card) => card.status === activeTab);

  return (
    <div className={`container ${styles.page}`}>
      <div className={styles.layout}>
        <aside className={styles.sidebar}>
          <div className={styles.intro}>
            <h1>Daftar Kelas</h1>
            <p>Akses Materi Belajar dan Mulailah Meningkatkan Pengetahuan Anda!</p>
          </div>

          <nav className={styles.sideNav} aria-label="Navigasi akun">
            <Link href="/profil" className={styles.navItem}>
              <AccountIcon kind="profile" />
              <span>Profil Saya</span>
            </Link>
            <Link href="/kelas-saya" className={`${styles.navItem} ${styles.navItemActive}`} aria-current="page">
              <AccountIcon kind="class" />
              <span>Kelas Saya</span>
            </Link>
            <Link href="/pesanan" className={styles.navItem}>
              <AccountIcon kind="order" />
              <span>Pesanan Saya</span>
            </Link>
          </nav>
        </aside>

        <section className={styles.panel} aria-label="Daftar kelas">
          <div className={styles.toolbar}>
            <div className={styles.tabsDesktop} role="tablist" aria-label="Filter status kelas">
              {desktopTabs.map((tab) => (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === tab}
                  className={`${styles.tab} ${activeTab === tab ? styles.tabActive : ""}`}
                  onClick={() => setActiveTab(tab)}
                >
                  {tab}
                </button>
              ))}
            </div>

            <div className={styles.tabsMobile} role="tablist" aria-label="Kategori kelas">
              {mobileTabs.map((tab) => (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === tab}
                  className={`${styles.tab} ${activeTab === tab ? styles.tabActive : ""}`}
                  onClick={() => setActiveTab(tab)}
                >
                  {tab}
                </button>
              ))}
            </div>

            <div className={styles.selects}>
              <select className={styles.select} defaultValue="Urutkan" aria-label="Urutkan kelas">
                <option>Urutkan</option>
                <option>Terbaru</option>
                <option>Terlama</option>
              </select>
            </div>
          </div>

          <div className={styles.cards}>
            {visibleCards.map((card, index) => (
              <article key={index} className={styles.card}>
                <div className={`${styles.cardHeader} ${card.full ? styles.headerFull : styles.headerPartial}`}>
                  <span className={`${styles.progressText} ${styles.progressTextDesktop}`}>
                    {card.modules} Modul Terselesaikan
                  </span>
                  <span className={`${styles.progressText} ${styles.progressTextMobile}`}>{card.modules} Modul</span>
                  <span className={`${styles.chip} ${styles[card.chip]} ${card.full ? styles.chipSuccess : styles.chipPending}`}>
                    {card.status}
                  </span>
                </div>

                <div className={styles.cardBody}>
                  <div className={styles.thumb}>
                    <Image src={course.image} alt="" fill className={styles.thumbImage} />
                  </div>
                  <div className={styles.courseInfo}>
                    <h2 className={styles.courseTitle}>{course.title}</h2>
                    <p className={styles.courseDescription}>{course.description}</p>
                    <div className={styles.instructor}>
                      <div className={styles.instructorAvatar}>
                        <Image src={course.instructorImage} alt="" width={40} height={40} className={styles.instructorImage} />
                      </div>
                      <div className={styles.instructorText}>
                        <p className={styles.instructorName}>{course.instructor}</p>
                        <p className={styles.instructorRole}>
                          <span>{course.role}</span>
                          <span className={styles.roleDivider}>di</span>
                          <span>{course.company}</span>
                        </p>
                      </div>
                    </div>
                    <div className={styles.meta}>
                      <span className={styles.metaItem}>
                        <ModuleIcon />
                        <span>12 Modul</span>
                      </span>
                      <span className={styles.metaItem}>
                        <ClockIcon />
                        <span>360 Menit</span>
                      </span>
                    </div>
                  </div>
                </div>

                <div className={`${styles.cardFooter} ${card.full ? styles.footerFull : styles.footerPartial}`}>
                  <div className={styles.progressGroup}>
                    <span className={`${styles.progressTitle} ${styles[card.title]}`}>
                      <span>Progres Kelas:</span>
                      <span className={styles.progressValue}>{card.progress}%</span>
                    </span>
                    <div className={`${styles.progressTrack} ${styles[card.track]}`}>
                      <div className={styles.progressFill} style={{ width: `${card.progress}%` }} />
                    </div>
                  </div>

                  <div className={styles.actions}>
                    {card.full ? (
                      <>
                        <Link href={`/belajar/${course.slug}/sertifikat`} className={`${styles.button} ${styles.buttonPrimary} ${styles.button180}`}>
                          Lihat Sertifikat
                        </Link>
                        <Link href={`/belajar/${course.slug}`} className={`${styles.button} ${styles.buttonSecondary} ${styles.button188}`}>
                          Belajar Lagi
                        </Link>
                      </>
                    ) : (
                      <Link href={`/belajar/${course.slug}`} className={`${styles.button} ${styles.buttonPrimary} ${styles.button243}`}>
                        Lanjut Belajar
                      </Link>
                    )}
                  </div>
                </div>
              </article>
            ))}

            <nav className={styles.pagination} aria-label="Halaman kelas">
              <button type="button" className={styles.pageButton} aria-label="Halaman sebelumnya">
                ‹
              </button>
              {[1, 2, 3, 4, 5, 6].map((page) => (
                <button
                  key={page}
                  type="button"
                  className={`${styles.pageButton} ${page === activePage ? styles.pageActive : ""} ${page === 6 ? styles.extraPage : ""}`}
                  aria-current={page === activePage ? "page" : undefined}
                  onClick={() => setActivePage(page)}
                >
                  {page}
                </button>
              ))}
              <button type="button" className={styles.pageButton} aria-label="Halaman berikutnya">
                ›
              </button>
            </nav>
          </div>
        </section>
      </div>
    </div>
  );
}
