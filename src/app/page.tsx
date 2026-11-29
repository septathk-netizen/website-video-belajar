import Image from "next/image";
import Button from "@/components/Button";
import CatalogSection from "@/components/CatalogSection";
import NewsletterForm from "@/components/NewsletterForm";
import { courses } from "@/data/courses";
import styles from "./page.module.css";

export default function HomePage() {
  return (
    <>
      <section className={styles.heroWrap}>
        <div className={styles.hero}>
          <Image src="/images/hero.jpg" alt="" fill priority className={styles.heroImage} />
          <div className={styles.overlay} />
          <div className={styles.heroContent}>
            <div className={styles.heroText}>
              <h1>Revolusi Pembelajaran: Temukan Ilmu Baru melalui Platform Video Interaktif!</h1>
              <p>
                Temukan ilmu baru yang menarik dan mendalam melalui koleksi video pembelajaran berkualitas tinggi. Tidak hanya itu, Anda juga dapat berpartisipasi dalam latihan interaktif yang akan meningkatkan pemahaman Anda.
              </p>
            </div>
            <Button href="/kelas">Temukan Video Course untuk Dipelajari!</Button>
          </div>
        </div>
      </section>

      <section className={`container ${styles.catalogWrap}`}>
        <CatalogSection courses={courses} />
      </section>

      <section className={`container ${styles.ctaWrap}`}>
        <div className={styles.cta}>
          <Image src="/images/banner-cta.jpg" alt="" fill className={styles.ctaImage} />
          <Image src="/images/banner-cta-2.png" alt="" fill className={styles.ctaImageSecondary} />
          <div className={styles.ctaOverlay} />
          <div className={styles.ctaContent}>
            <div className={styles.newsletter}>
              <p className={styles.ctaEyebrow}>NEWSLETTER</p>
              <div className={styles.ctaDesc}>
                <h2>Mau Belajar Lebih Banyak?</h2>
                <p className={styles.ctaSubtitle}>
                  Daftarkan dirimu untuk mendapatkan informasi terbaru dan penawaran spesial dari program-program terbaik hariesok.id
                </p>
              </div>
            </div>
            <NewsletterForm />
          </div>
        </div>
      </section>
    </>
  );
}
