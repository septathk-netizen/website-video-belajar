"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import Button from "@/components/Button";
import { EyeOffIcon, GoogleIcon } from "@/components/AuthIcons";
import styles from "@/components/AuthForm.module.css";

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState("");

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setMessage("Masuk berhasil! (demo frontend — belum terhubung ke backend)");
  }

  return (
    <div className={styles.page}>
      <div className={styles.card}>
        <div className={styles.desc}>
          <h1 className={styles.title}>Masuk ke Akun</h1>
          <p className={styles.subtitle}>Yuk, lanjutin belajarmu di videobelajar.</p>
        </div>

        <form className={styles.form} onSubmit={handleSubmit}>
          <div className={styles.fields}>
            <div className={styles.field}>
              <label className={styles.label} htmlFor="login-email">
                E-mail
              </label>
              <input id="login-email" className={styles.input} type="email" placeholder="Contoh: nama@email.com" required />
            </div>

            <div className={styles.field}>
              <label className={styles.label} htmlFor="login-password">
                Kata Sandi
              </label>
              <div className={styles.passwordWrap}>
                <input
                  id="login-password"
                  className={`${styles.input} ${styles.passwordInput}`}
                  type={showPassword ? "text" : "password"}
                  placeholder="Masukkan kata sandi"
                  required
                />
                <button
                  type="button"
                  className={styles.eye}
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? "Sembunyikan kata sandi" : "Lihat kata sandi"}
                >
                  <EyeOffIcon />
                </button>
              </div>
            </div>
          </div>

          <div className={styles.forgotRow}>
            <Link href="/lupa-password" className={styles.forgot}>
              Lupa Password?
            </Link>
          </div>

          {message && <p className={styles.message}>{message}</p>}

          <div className={styles.actions}>
            <Button type="submit" className={styles.actionButton}>
              Masuk
            </Button>
            <Button href="/register" variant="outline" className={styles.actionButton}>
              Daftar
            </Button>
          </div>

          <div className={styles.divider}>
            <span>atau</span>
          </div>

          <button type="button" className={styles.google}>
            <GoogleIcon />
            Masuk dengan Google
          </button>
        </form>
      </div>
    </div>
  );
}
