"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import Button from "@/components/Button";
import LessonSidebar from "@/components/LessonSidebar";
import styles from "@/components/Learn.module.css";

export default function SertifikatPage() {
  const params = useParams<{ slug: string }>();
  const slug = params.slug;

  return (
    <div className={`container ${styles.page}`}>
      <div className={styles.head}>
        <h1>Sertifikat Penyelesaian</h1>
        <Link href={`/belajar/${slug}`} className={styles.back}>
          ← Kembali
        </Link>
      </div>

      <div className={styles.layout}>
        <div className={styles.main}>
          <div className={styles.certificate}>
            <p>Sertifikat ini diberikan kepada</p>
            <p className={styles.certificateName}>Jenna Ortega</p>
            <p>atas keberhasilan menyelesaikan seluruh materi dan lulus ujian akhir pada kelas</p>
            <h2>Introduction to HR</h2>
            <p>VideoBelajar · 2026</p>
          </div>
          <div className={styles.actions}>
            <Button onClick={() => window.print()}>Cetak Sertifikat</Button>
            <Button href="/kelas-saya" variant="outline">
              Kembali ke Kelas Saya
            </Button>
          </div>
        </div>

        <LessonSidebar slug={slug} />
      </div>
    </div>
  );
}
