"use client";

import { useState, type FormEvent } from "react";
import styles from "./NewsletterForm.module.css";

export default function NewsletterForm() {
  const [message, setMessage] = useState("");

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setMessage("Terima kasih! (demo frontend — belum terhubung ke backend)");
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <input
        className={styles.input}
        type="email"
        placeholder="Masukkan Emailmu"
        aria-label="Masukkan Emailmu"
        required
      />
      <button className={styles.button} type="submit">
        Subscribe
      </button>
      {message && <span className={styles.message}>{message}</span>}
    </form>
  );
}
