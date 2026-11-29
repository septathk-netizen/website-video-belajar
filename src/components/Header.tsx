"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import styles from "./Header.module.css";

const menu = [
  { label: "Profil Saya", href: "/profil" },
  { label: "Kelas Saya", href: "/kelas-saya" },
  { label: "Pesanan Saya", href: "/pesanan" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link href="/" className={styles.logo} aria-label="VideoBelajar beranda">
          <Image src="/images/logo.svg" alt="VideoBelajar" width={193} height={31} priority />
        </Link>

        <nav className={styles.nav} aria-label="Navigasi utama">
          <Link href="/kelas" className={styles.navLink}>
            Kategori
          </Link>
        </nav>

        <nav className={styles.mobileNav} aria-label="Navigasi akun">
          <Link href="/profil">Profil Saya</Link>
          <Link href="/kelas-saya">Kelas Saya</Link>
          <Link href="/pesanan">Pesanan Saya</Link>
          <Link href="/login">Keluar</Link>
        </nav>

        <div className={styles.userArea}>
          <button
            type="button"
            className={styles.avatarButton}
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label="Buka menu akun"
          >
            <Image src="/images/avatar.png" alt="" width={44} height={44} className={styles.avatar} />
          </button>
          {open && (
            <div className={styles.dropdown} role="menu">
              {menu.map((item) => (
                <Link key={item.href} href={item.href} className={styles.dropdownItem} onClick={() => setOpen(false)}>
                  {item.label}
                </Link>
              ))}
              <Link href="/login" className={styles.dropdownItem} onClick={() => setOpen(false)}>
                Keluar
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
