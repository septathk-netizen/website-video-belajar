"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { orders } from "@/data/courses";
import styles from "./pesanan.module.css";

const desktopTabs = ["Semua Pesanan", "Menunggu", "Berhasil", "Gagal"] as const;
const mobileTabs = ["Semua Kelas", "Pemasaran", "Desain", "Personal Development", "Bisnis"] as const;

const cards = [
  { ...orders[0], status: "Menunggu", chip: "chip80" },
  { ...orders[0], status: "Berhasil", chip: "chip63" },
  { ...orders[0], status: "Menunggu Pembayaran", chip: "chip113" },
  { ...orders[0], status: "Menunggu", chip: "chip80" },
  { ...orders[0], status: "Menunggu", chip: "chip80" },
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

function statusTone(status: string) {
  if (status.startsWith("Menunggu")) return styles.chipPending;
  if (status === "Berhasil") return styles.chipSuccess;
  return styles.chipFailed;
}

export default function PesananPage() {
  const [activeTab, setActiveTab] = useState<string>(desktopTabs[0]);
  const [activePage, setActivePage] = useState(1);

  const isStatusFilter = (desktopTabs as readonly string[]).includes(activeTab);
  const visibleCards =
    !isStatusFilter || activeTab === "Semua Pesanan"
      ? cards
      : cards.filter((card) => card.status === activeTab);

  return (
    <div className={`container ${styles.page}`}>
      <div className={styles.layout}>
        <aside className={styles.sidebar}>
          <div className={styles.intro}>
            <h1>Daftar Pesanan</h1>
            <p>Informasi terperinci mengenai pembelian</p>
          </div>

          <nav className={styles.sideNav} aria-label="Navigasi akun">
            <Link href="/profil" className={styles.navItem}>
              <AccountIcon kind="profile" />
              <span>Profil Saya</span>
            </Link>
            <Link href="/kelas-saya" className={styles.navItem}>
              <AccountIcon kind="class" />
              <span>Kelas Saya</span>
            </Link>
            <Link href="/pesanan" className={`${styles.navItem} ${styles.navItemActive}`} aria-current="page">
              <AccountIcon kind="order" />
              <span>Pesanan Saya</span>
            </Link>
          </nav>
        </aside>

        <section className={styles.panel} aria-label="Daftar pesanan">
          <div className={styles.toolbar}>
            <div className={styles.tabsDesktop} role="tablist" aria-label="Filter status pesanan">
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

            <div className={styles.tabsMobile} role="tablist" aria-label="Kategori pesanan">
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
              <select className={styles.select} defaultValue="Urutkan" aria-label="Urutkan pesanan">
                <option>Urutkan</option>
                <option>Terbaru</option>
                <option>Terlama</option>
              </select>
              <select className={`${styles.select} ${styles.selectSmall}`} defaultValue="Tampilkan" aria-label="Tampilkan pesanan">
                <option>Tampilkan</option>
                <option>5 Pesanan</option>
                <option>10 Pesanan</option>
              </select>
            </div>
          </div>

          <div className={styles.cards}>
            {visibleCards.map((card, index) => (
              <article key={index} className={styles.card}>
                <div className={styles.cardHeader}>
                  <div className={styles.metaGroup}>
                    <span className={`${styles.metaLabel} ${styles.invoiceLabel}`}>No. Invoice:</span>
                    <span className={styles.metaValue}>{card.invoice}</span>
                  </div>
                  <div className={styles.metaGroup}>
                    <span className={`${styles.metaLabel} ${styles.timeLabel}`}>Waktu Pembayaran:</span>
                    <span className={styles.metaValue}>{card.time}</span>
                  </div>
                  <span className={`${styles.chip} ${styles[card.chip]} ${statusTone(card.status)}`}>{card.status}</span>
                </div>

                <div className={styles.cardBody}>
                  <div className={styles.courseCell}>
                    <div className={styles.thumb}>
                      <Image src="/images/course-1.png" alt="" width={52} height={52} className={styles.thumbImage} />
                    </div>
                    <p className={styles.courseName}>{card.course}</p>
                  </div>
                  <div className={styles.vDivider} aria-hidden="true" />
                  <div className={styles.priceCell}>
                    <p className={styles.priceLabel}>Harga</p>
                    <p className={styles.priceValue}>{card.price}</p>
                  </div>
                </div>

                <div className={styles.cardFooter}>
                  <span className={styles.footerLabel}>Total Pembayaran</span>
                  <div className={styles.footerDivider} aria-hidden="true" />
                  <span className={styles.footerValue}>{card.price}</span>
                </div>
              </article>
            ))}

            <nav className={styles.pagination} aria-label="Halaman pesanan">
              <button type="button" className={styles.pageButton} aria-label="Halaman sebelumnya">
                ‹
              </button>
              {[1, 2, 3, 4, 5, 6].map((page) => (
                <button
                  key={page}
                  type="button"
                  className={`${styles.pageButton} ${page === activePage ? styles.pageActive : ""} ${page > 3 ? styles.extraPage : ""}`}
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
