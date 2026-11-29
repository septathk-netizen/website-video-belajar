"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import Button from "@/components/Button";
import LessonSidebar from "@/components/LessonSidebar";
import styles from "@/components/Learn.module.css";

export default function AturanPage() {
  const params = useParams<{ slug: string }>();
  const slug = params.slug;

  return (
    <div className={`container ${styles.page}`}>
      <div className={styles.head}>
        <h1>Aturan Ujian Akhir</h1>
        <Link href={`/belajar/${slug}`} className={styles.back}>
          ← Kembali
        </Link>
      </div>

      <div className={styles.layout}>
        <div className={styles.main}>
          <div className={styles.panel}>
            <div className={styles.notice}>
              Pastikan kamu telah menyelesaikan seluruh materi sebelum mengerjakan ujian akhir. Nilai minimum kelulusan adalah 60%.
            </div>
            <h2>Peraturan Ujian</h2>
            <ol className={styles.rules}>
              <li>Ujian terdiri dari 10 pertanyaan pilihan ganda.</li>
              <li>Waktu pengerjaan maksimal 30 menit.</li>
              <li>Setiap pertanyaan hanya memiliki satu jawaban benar.</li>
              <li>Kamu tidak dapat kembali ke pertanyaan sebelumnya setelah melanjutkan.</li>
              <li>Nilai minimum untuk lulus adalah 60%.</li>
              <li>Jika tidak lulus, kamu dapat mengulang ujian setelah 24 jam.</li>
            </ol>
          </div>

          <div className={styles.actions}>
            <Button href={`/belajar/${slug}/rangkuman`} variant="outline">
              ← Pelajari Lagi
            </Button>
            <Button href={`/belajar/${slug}/kuis`}>Saya Mengerti, Mulai Ujian</Button>
          </div>
        </div>

        <LessonSidebar slug={slug} />
      </div>
    </div>
  );
}
