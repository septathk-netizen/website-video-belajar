"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import Button from "@/components/Button";
import { courses } from "@/data/courses";
import styles from "./page.module.css";

const methods = [
  { id: "bank", name: "Transfer Bank", detail: "BCA, Mandiri, BNI, BRI" },
  { id: "ewallet", name: "E-Wallet", detail: "GoPay, OVO, DANA, ShopeePay" },
  { id: "card", name: "Kartu Kredit / Debit", detail: "Visa, Mastercard" },
];

type Step = "metode" | "bayar" | "tertunda" | "selesai";

export default function PembayaranPage() {
  const [step, setStep] = useState<Step>("metode");
  const [method, setMethod] = useState("bank");
  const course = courses[4];

  return (
    <div className={`container ${styles.page}`}>
      <div className={styles.head}>
        <h1>Pembayaran</h1>
        <Link href={`/kelas/${course.slug}`} className={styles.back}>
          ← Kembali ke detail kelas
        </Link>
      </div>

      <ol className={styles.stepper}>
        {[
          { key: "metode", label: "Pilih Metode" },
          { key: "bayar", label: "Bayar" },
          { key: "selesai", label: "Selesai" },
        ].map((s, i) => {
          const active = step === s.key || (s.key === "bayar" && step === "tertunda");
          return (
            <li key={s.key} className={`${styles.step} ${active ? styles.stepActive : ""}`}>
              <span className={styles.stepNumber}>{i + 1}</span>
              {s.label}
            </li>
          );
        })}
      </ol>

      <div className={styles.layout}>
        <div className={styles.main}>
          {step === "metode" && (
            <div className={styles.panel}>
              <h2>Pilih Metode Pembayaran</h2>
              <div className={styles.methods}>
                {methods.map((m) => (
                  <label key={m.id} className={`${styles.method} ${method === m.id ? styles.methodSelected : ""}`}>
                    <input type="radio" name="method" checked={method === m.id} onChange={() => setMethod(m.id)} />
                    <span>
                      <strong>{m.name}</strong>
                      <small>{m.detail}</small>
                    </span>
                  </label>
                ))}
              </div>
              <div className={styles.actions}>
                <Button onClick={() => setStep("bayar")}>Lanjutkan ke Pembayaran</Button>
              </div>
            </div>
          )}

          {step === "bayar" && (
            <div className={styles.panel}>
              <h2>Lakukan Pembayaran</h2>
              <p>
                Transfer sebesar <strong>{course.price}</strong> ke nomor virtual account berikut:
              </p>
              <div className={styles.va}>8808 1234 5678 9012</div>
              <p className={styles.note}>Setelah melakukan transfer, konfirmasi pembayaranmu di bawah ini.</p>
              <div className={styles.actions}>
                <Button variant="outline" onClick={() => setStep("metode")}>
                  ← Ubah Metode
                </Button>
                <Button onClick={() => setStep("tertunda")}>Saya Sudah Bayar</Button>
              </div>
            </div>
          )}

          {step === "tertunda" && (
            <div className={`${styles.panel} ${styles.center}`}>
              <div className={styles.icon}>⏳</div>
              <h2>Pembayaran Menunggu Konfirmasi</h2>
              <p>
                Pembayaran kamu sedang diverifikasi. Status pesanan dapat dilihat di menu <strong>Pesanan Saya</strong>.
              </p>
              <div className={styles.actions}>
                <Button variant="outline" onClick={() => setStep("bayar")}>
                  Kembali ke Pembayaran
                </Button>
                <Button onClick={() => setStep("selesai")}>Simulasikan Pembayaran Berhasil</Button>
              </div>
            </div>
          )}

          {step === "selesai" && (
            <div className={`${styles.panel} ${styles.center}`}>
              <div className={styles.icon}>✅</div>
              <h2>Pembayaran Berhasil!</h2>
              <p>Kelas sudah ditambahkan ke akunmu. Selamat belajar!</p>
              <div className={styles.actions}>
                <Button href={`/belajar/${course.slug}`}>Mulai Belajar</Button>
                <Button href="/pesanan" variant="outline">
                  Lihat Pesanan
                </Button>
              </div>
            </div>
          )}
        </div>

        <aside className={styles.summary}>
          <h3>Ringkasan Pesanan</h3>
          <div className={styles.course}>
            <div className={styles.thumb}>
              <Image src={course.image} alt="" fill className={styles.thumbImage} />
            </div>
            <div>
              <p className={styles.courseTitle}>{course.title}</p>
              <p className={styles.courseMeta}>{course.instructor}</p>
            </div>
          </div>
          <div className={styles.line}>
            <span>Harga Kelas</span>
            <span>{course.price}</span>
          </div>
          <div className={styles.line}>
            <span>Biaya Layanan</span>
            <span>Gratis</span>
          </div>
          <div className={`${styles.line} ${styles.total}`}>
            <span>Total</span>
            <span>{course.price}</span>
          </div>
        </aside>
      </div>
    </div>
  );
}
