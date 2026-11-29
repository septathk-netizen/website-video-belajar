"use client";

import { categories } from "@/data/courses";
import styles from "./Tabs.module.css";

type Props = {
  active: string;
  onChange: (value: string) => void;
};

export default function Tabs({ active, onChange }: Props) {
  return (
    <div className={styles.tabs} role="tablist" aria-label="Filter kategori kelas">
      {categories.map((category) => (
        <button
          key={category}
          type="button"
          role="tab"
          aria-selected={active === category}
          className={`${styles.tab} ${active === category ? styles.active : ""}`}
          onClick={() => onChange(category)}
        >
          {category}
        </button>
      ))}
    </div>
  );
}
