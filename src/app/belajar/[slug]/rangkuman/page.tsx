"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import Button from "@/components/Button";
import LessonSidebar from "@/components/LessonSidebar";
import styles from "@/components/Learn.module.css";

export default function RangkumanPage() {
  const params = useParams<{ slug: string }>();
  const slug = params.slug;

  return (
    <div className={`container ${styles.page}`}>
      <div className={styles.head}>
        <h1>Rangkuman: Introduction to HR</h1>
        <Link href={`/belajar/${slug}`} className={styles.back}>
          ← Kembali
        </Link>
      </div>

      <div className={styles.layout}>
        <div className={styles.main}>
          <div className={styles.panel}>
            <h2>Poin Penting</h2>
            <ul className={styles.rules}>
              <li>Human Resource (HR) bertanggung jawab atas pengelolaan orang dalam organisasi.</li>
              <li>Proses rekrutmen yang baik dimulai dari analisis kebutuhan jabatan.</li>
              <li>Pelatihan dan pengembangan bertujuan meningkatkan kompetensi karyawan.</li>
              <li>Evaluasi kinerja dilakukan secara berkala dan berindikator jelas.</li>
              <li>Kesejahteraan karyawan berdampak langsung pada retensi dan produktivitas.</li>
            </ul>
          </div>

          <div className={styles.panel}>
            <h2>Kesimpulan</h2>
            <p>
              Manajemen SDM yang efektif selaras dengan tujuan bisnis dan memastikan setiap orang berada di peran yang
              tepat. Gunakan rangkuman ini sebagai referensi sebelum mengerjakan kuis.
            </p>
            <div className={styles.actions}>
              <Button href={`/belajar/${slug}/video`} variant="outline">
                ← Sebelumnya
              </Button>
              <Button href={`/belajar/${slug}/kuis`}>Kerjakan Kuis →</Button>
            </div>
          </div>
        </div>

        <LessonSidebar slug={slug} />
      </div>
    </div>
  );
}
