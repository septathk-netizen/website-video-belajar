import Link from "next/link";
import { notFound } from "next/navigation";
import LessonSidebar from "@/components/LessonSidebar";
import { courses, modules } from "@/data/courses";
import styles from "@/components/Learn.module.css";

export function generateStaticParams() {
  return courses.map((c) => ({ slug: c.slug }));
}

export default async function BelajarPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const course = courses.find((c) => c.slug === slug);
  if (!course) notFound();

  return (
    <div className={`container ${styles.page}`}>
      <div className={styles.head}>
        <h1>{course.title}</h1>
        <Link href="/kelas-saya" className={styles.back}>
          ← Kembali ke Kelas Saya
        </Link>
      </div>

      <div className={styles.layout}>
        <div className={styles.main}>
          <div className={styles.panel}>
            <h2>Selamat datang di kelas!</h2>
            <p>
              Di kelas ini kamu akan mempelajari {modules.reduce((n, m) => n + m.items.length, 0)} materi yang terdiri dari
              video, rangkuman, kuis, dan ujian akhir. Selesaikan semua materi untuk mendapatkan sertifikat.
            </p>
            <p>Pilih materi di sidebar untuk mulai belajar.</p>
          </div>

          <div className={styles.panel}>
            <h2>Progres Belajar</h2>
            <p>Kamu sudah menyelesaikan 1 dari {modules.reduce((n, m) => n + m.items.length, 0)} materi.</p>
            <Link href={`/belajar/${slug}/video`} className={styles.back}>
              Lanjutkan belajar →
            </Link>
          </div>
        </div>

        <LessonSidebar slug={slug} />
      </div>
    </div>
  );
}
