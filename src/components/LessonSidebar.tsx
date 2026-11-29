import Link from "next/link";
import { modules } from "@/data/courses";
import styles from "@/components/Learn.module.css";

export default function LessonSidebar({ slug }: { slug: string }) {
  return (
    <aside className={styles.sidebar}>
      <div className={styles.sidebarHead}>Daftar Materi</div>
      {modules.map((mod) => (
        <div key={mod.title} className={styles.sidebarGroup}>
          <div className={styles.groupTitle}>{mod.title}</div>
          {mod.items.map((item) => (
            <Link key={item.name} href={`/belajar/${slug}/${item.href}`} className={styles.item}>
              <span className={styles.itemIcon}>▶</span>
              <span className={styles.itemType}>{item.type}</span>
              <span className={styles.itemName}>{item.name}</span>
              <span className={styles.itemMeta}>{item.meta}</span>
            </Link>
          ))}
        </div>
      ))}
    </aside>
  );
}
