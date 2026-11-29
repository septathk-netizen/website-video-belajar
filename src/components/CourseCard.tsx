import Image from "next/image";
import Link from "next/link";
import Rating from "./Rating";
import type { Course } from "@/data/courses";
import styles from "./CourseCard.module.css";

export default function CourseCard({ course }: { course: Course }) {
  return (
    <Link href={`/kelas/${course.slug}`} className={styles.card}>
      <div className={styles.thumb}>
        <Image src={course.image} alt="" fill sizes="(max-width: 767px) 100vw, 384px" className={styles.thumbImage} />
      </div>
      <div className={styles.body}>
        <h3 className={styles.title}>{course.title}</h3>
        <p className={styles.desc}>{course.description}</p>
      </div>
      <div className={styles.instructor}>
        <Image src={course.instructorImage} alt="" width={40} height={40} className={styles.avatar} />
        <div>
          <p className={styles.name}>{course.instructor}</p>
          <p className={styles.role}>
            {course.role} <span>di</span> <strong>{course.company}</strong>
          </p>
        </div>
      </div>
      <div className={styles.footer}>
        <Rating value={course.rating} reviews={course.reviews} />
        <span className={styles.price}>{course.price}</span>
      </div>
    </Link>
  );
}
