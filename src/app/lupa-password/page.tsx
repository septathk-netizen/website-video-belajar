"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import Button from "@/components/Button";
import styles from "@/components/AuthForm.module.css";

export default function LupaPasswordPage() {
  const [sent, setSent] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSent(true);
  }

  return (
    <div className={styles.page}>
      <div className={styles.card}>
        <div className={styles.desc}>
          <h1 className={styles.title}>Lupa Password?</h1>
          <p className={styles.subtitle}>Masukkan e-mail terdaftar untuk mengatur ulang kata sandi.</p>
        </div>

        <form className={styles.form} onSubmit={handleSubmit}>
          <div className={styles.fields}>
            <div className={styles.field}>
              <label className={styles.label} htmlFor="forgot-email">
                E-mail
              </label>
              <input id="forgot-email" className={styles.input} type="email" placeholder="Contoh: nama@email.com" required />
            </div>
          </div>

          {sent && <p className={styles.message}>Tautan pengaturan ulang telah dikirim (demo frontend).</p>}

          <div className={styles.actions}>
            <Button type="submit" className={styles.actionButton}>
              Kirim Tautan
            </Button>
          </div>
        </form>

        <div className={styles.forgotRow}>
          <Link href="/login" className={styles.forgot}>
            Kembali ke halaman masuk
          </Link>
        </div>
      </div>
    </div>
  );
}
