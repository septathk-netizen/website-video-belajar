"use client";

import { useState } from "react";
import CourseCard from "./CourseCard";
import Tabs from "./Tabs";
import type { Course } from "@/data/courses";
import styles from "./CatalogSection.module.css";

export default function CatalogSection({
  courses,
  title = "Koleksi Video Pembelajaran Unggulan",
  subtitle = "Jelajahi Dunia Pengetahuan Melalui Pilihan Kami!",
}: {
  courses: Course[];
  title?: string;
  subtitle?: string;
}) {
  const [active, setActive] = useState("Semua Kelas");
  const filtered = active === "Semua Kelas" ? courses : courses.filter((c) => c.category === active);

  return (
    <section className={styles.section}>
      <div className={styles.heading}>
        <h2>{title}</h2>
        <p>{subtitle}</p>
      </div>
      <Tabs active={active} onChange={setActive} />
      <div className={styles.grid}>
        {filtered.map((course) => (
          <CourseCard key={course.slug} course={course} />
        ))}
      </div>
      {filtered.length === 0 && <p className={styles.empty}>Belum ada kelas pada kategori ini.</p>}
    </section>
  );
}
