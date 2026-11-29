import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Button from "@/components/Button";
import Rating from "@/components/Rating";
import { courses, modules } from "@/data/courses";
import styles from "./page.module.css";

export function generateStaticParams() {
  return courses.map((c) => ({ slug: c.slug }));
}

export default async function DetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const course = courses.find((c) => c.slug === slug);
  if (!course) notFound();

  return (
    <div className={`container ${styles.page}`}>
      <nav className={styles.breadcrumb} aria-label="Breadcrumb">
        <Link href="/">Beranda</Link> <span>/</span> <Link href="/kelas">Kelas</Link> <span>/</span>
        <span className={styles.current}>{course.title}</span>
      </nav>

      <div className={styles.top}>
        <div className={styles.thumb}>
          <Image src={course.image} alt="" fill priority className={styles.thumbImage} />
        </div>
        <div className={styles.info}>
          <span className={styles.category}>{course.category}</span>
          <h1>{course.title}</h1>
          <Rating value={course.rating} reviews={course.reviews} />
          <div className={styles.instructor}>
            <Image src={course.instructorImage} alt="" width={48} height={48} className={styles.avatar} />
            <div>
              <p className={styles.name}>{course.instructor}</p>
              <p className={styles.role}>
                {course.role} di <strong>{course.company}</strong>
              </p>
            </div>
          </div>
          <div className={styles.actions}>
            <span className={styles.price}>{course.price}</span>
            <Button href="/pembayaran">Beli Kelas Ini</Button>
          </div>
        </div>
      </div>

      <div className={styles.columns}>
        <section className={styles.about}>
          <h2>Tentang Kelas Ini</h2>
          <p>{course.description}</p>
          <p>
            Kelas ini dirancang untuk membantumu memahami konsep dasar hingga penerapan praktis. Kamu akan mendapatkan
            video pembelajaran, dokumen rangkuman, kuis, serta sertifikat setelah menyelesaikan seluruh materi.
          </p>

          <h2 className={styles.sectionTitle}>Materi Kelas</h2>
          <div className={styles.modules}>
            {modules.map((mod, i) => (
              <div key={mod.title} className={styles.module}>
                <div className={styles.moduleHead}>
                  <span className={styles.moduleNumber}>{i + 1}</span>
                  <strong>{mod.title}</strong>
                </div>
                <ul>
                  {mod.items.map((item) => (
                    <li key={item.name}>
                      <span>{item.type}</span>
                      <span className={styles.itemName}>{item.name}</span>
                      <span className={styles.meta}>{item.meta}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <aside className={styles.side}>
          <h3>Mulai Belajar</h3>
          <p>Akses seluruh materi setelah kamu bergabung di kelas ini.</p>
          <ul className={styles.benefits}>
            <li>Video pembelajaran berkualitas</li>
            <li>Dokumen rangkuman materi</li>
            <li>Kuis dan ujian akhir</li>
            <li>Sertifikat penyelesaian</li>
          </ul>
          <Button href={`/belajar/${course.slug}`} variant="outline">
            Lihat Daftar Materi
          </Button>
        </aside>
      </div>
    </div>
  );
}
