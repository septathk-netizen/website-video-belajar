"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import Button from "@/components/Button";
import { EyeOffIcon, GoogleIcon } from "@/components/AuthIcons";
import styles from "@/components/AuthForm.module.css";

export default function RegisterPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState("");

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setMessage("Pendaftaran berhasil! (demo frontend — belum terhubung ke backend)");
  }

  return (
    <div className={`${styles.page} ${styles.pageRegister}`}>
      <div className={styles.card}>
        <div className={styles.desc}>
          <h1 className={`${styles.title} ${styles.titleRegister}`}>Pendaftaran Akun</h1>
          <p className={styles.subtitle}>Yuk, daftarkan akunmu sekarang juga!</p>
        </div>

        <form className={styles.form} onSubmit={handleSubmit}>
          <div className={styles.fields}>
            <div className={styles.field}>
              <label className={styles.label} htmlFor="register-name">
                Nama Lengkap
              </label>
              <input id="register-name" className={styles.input} placeholder="Contoh: Jenna Ortega" required />
            </div>

            <div className={styles.field}>
              <label className={styles.label} htmlFor="register-email">
                E-mail
              </label>
              <input id="register-email" className={styles.input} type="email" placeholder="Contoh: nama@email.com" required />
            </div>

            <div className={styles.field}>
              <label className={styles.label} htmlFor="register-phone">
                Nomor Handphone
              </label>
              <div className={styles.phoneRow}>
                <div className={styles.phoneCode}>
                  <div className={`${styles.input} ${styles.codeControl}`} aria-label="Kode negara">
                    <span className={styles.flag}>🇮🇩</span>
                    <span className={styles.codeText}>+62</span>
                    <span className={styles.chevron}>▾</span>
                  </div>
                </div>
                <input id="register-phone" className={`${styles.input} ${styles.phoneInput}`} type="tel" placeholder="81234567890" required />
              </div>
            </div>

            <div className={styles.field}>
              <label className={styles.label} htmlFor="register-password">
                Kata Sandi
              </label>
              <div className={styles.passwordWrap}>
                <input
                  id="register-password"
                  className={`${styles.input} ${styles.passwordInput}`}
                  type={showPassword ? "text" : "password"}
                  placeholder="Minimal 8 karakter"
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

            <div className={styles.field}>
              <label className={styles.label} htmlFor="register-confirm">
                Konfirmasi Kata Sandi
              </label>
              <input id="register-confirm" className={styles.input} type="password" placeholder="Ulangi kata sandi" required />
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
              Daftar
            </Button>
            <Button href="/login" variant="outline" className={styles.actionButton}>
              Masuk
            </Button>
          </div>

          <div className={styles.divider}>
            <span>atau</span>
          </div>

          <button type="button" className={styles.google}>
            <GoogleIcon />
            Daftar dengan Google
          </button>
        </form>
      </div>
    </div>
  );
}
