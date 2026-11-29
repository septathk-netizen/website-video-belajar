"use client";

import Image from "next/image";
import { useState, type FormEvent } from "react";
import Button from "@/components/Button";
import TextField from "@/components/TextField";
import styles from "@/components/Account.module.css";

export default function ProfilPage() {
  const [saved, setSaved] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSaved(true);
  }

  return (
    <div className={`container ${styles.page}`}>
      <div className={styles.head}>
        <h1>Profil Saya</h1>
        <p>Kelola informasi pribadi dan akunmu.</p>
      </div>

      <form className={`${styles.card} ${styles.profileCard}`} onSubmit={handleSubmit}>
        <div className={styles.avatarBlock}>
          <Image src="/images/avatar.png" alt="Foto profil" width={140} height={140} className={styles.avatar} />
          <p className={styles.avatarName}>Jenna Ortega</p>
          <p className={styles.avatarRole}>Member VideoBelajar</p>
        </div>

        <div className={styles.formGrid}>
          <TextField label="Nama Lengkap" defaultValue="Jenna Ortega" />
          <TextField label="E-mail" type="email" defaultValue="jenna@example.com" />
          <TextField label="Nomor Handphone" type="tel" defaultValue="81234567890" />
          <TextField label="Kota" defaultValue="Jakarta" />
          <div className={styles.formActions}>
            <Button type="submit">{saved ? "Tersimpan ✓" : "Simpan Perubahan"}</Button>
          </div>
        </div>
      </form>
    </div>
  );
}
