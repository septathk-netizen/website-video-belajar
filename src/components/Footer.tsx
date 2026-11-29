import Image from "next/image";
import styles from "./Footer.module.css";

const footerColumns = [
  {
    title: "Kategori",
    links: ["Digital & Teknologi", "Pemasaran", "Manajemen Bisnis", "Pengembangan Diri", "Desain"],
  },
  {
    title: "Perusahaan",
    links: ["Tentang Kami", "FAQ", "Kebijakan Privasi", "Ketentuan Layanan", "Bantuan"],
  },
  {
    title: "Komunitas",
    links: ["Tips Sukses", "Blog"],
  },
];

const socials = ["/images/social-1.svg", "/images/social-2.svg", "/images/social-3.svg", "/images/social-4.svg"];

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.brandCol}>
          <div className={styles.logo}>
            <Image src="/images/logo.svg" alt="VideoBelajar" width={193} height={30} className={styles.logoImage} />
          </div>
          <div className={styles.contact}>
            <p className={styles.tagline}>Gali Potensi Anda Melalui Pembelajaran Video di hariesok.id!</p>
            <p>Jl. Usman Effendi No. 50 Lowokwaru, Malang</p>
            <p>+62-877-7123-1234</p>
          </div>
        </div>
        <div className={styles.columns}>
          {footerColumns.map((column) => (
            <div key={column.title} className={styles.column}>
              <p className={styles.columnTitle}>{column.title}</p>
              <div className={styles.columnList}>
                {column.links.map((link) => (
                  <span key={link}>{link}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className={styles.dividerWrap}>
        <div className={styles.divider} />
      </div>

      <div className={styles.bottom}>
        <p className={styles.copyright}>@2023 Gerobak Sayur All Rights Reserved.</p>
        <div className={styles.socials}>
          {socials.map((src) => (
            <Image key={src} src={src} alt="" width={35} height={35} className={styles.social} />
          ))}
        </div>
      </div>
    </footer>
  );
}
