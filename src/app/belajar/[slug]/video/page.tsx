"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import Button from "@/components/Button";
import LessonSidebar from "@/components/LessonSidebar";
import styles from "@/components/Learn.module.css";

export default function VideoPage() {
  const params = useParams<{ slug: string }>();
  const slug = params.slug;

  return (
    <div className={`container ${styles.page}`}>
      <div className={styles.head}>
        <h1>Video: Introduction to HR</h1>
        <Link href={`/belajar/${slug}`} className={styles.back}>
          ← Kembali
        </Link>
      </div>

      <div className={styles.layout}>
        <div className={styles.main}>
          <div className={styles.player}>
            <button type="button" className={styles.playButton} aria-label="Putar video">
              ▶
            </button>
            <span className={styles.videoCaption}>Video pembelajaran · 12 Menit</span>
          </div>

          <div className={styles.panel}>
            <h2>Introduction to HR</h2>
            <p>
              Pada video ini kita akan membahas peran sumber daya manusia dalam organisasi, mulai dari proses rekrutmen,
              pengembangan karyawan, hingga evaluasi kinerja.
            </p>
            <div className={styles.actions}>
              <Button href={`/belajar/${slug}/rangkuman`} variant="outline">
                ← Sebelumnya
              </Button>
              <Button href={`/belajar/${slug}/rangkuman`}>Selanjutnya →</Button>
            </div>
          </div>
        </div>

        <LessonSidebar slug={slug} />
      </div>
    </div>
  );
}
