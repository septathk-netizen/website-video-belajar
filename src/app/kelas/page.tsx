import CatalogSection from "@/components/CatalogSection";
import { courses } from "@/data/courses";
import styles from "./page.module.css";

export default function KelasPage() {
  return (
    <div className={`container ${styles.page}`}>
      <div className={styles.head}>
        <p className={styles.eyebrow}>Katalog Kelas</p>
        <h1>Semua Video Pembelajaran</h1>
        <p className={styles.sub}>Pilih kelas yang sesuai dengan tujuan belajarmu.</p>
      </div>
      <CatalogSection courses={courses} title="Jelajahi Semua Kelas" subtitle="Belajar dari para ahli di berbagai bidang" />
    </div>
  );
}
