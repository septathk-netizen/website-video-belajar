"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useState } from "react";
import Button from "@/components/Button";
import LessonSidebar from "@/components/LessonSidebar";
import { quizQuestions } from "@/data/courses";
import styles from "@/components/Learn.module.css";

export default function KuisPage() {
  const params = useParams<{ slug: string }>();
  const slug = params.slug;

  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<number[]>(Array(quizQuestions.length).fill(-1));
  const [submitted, setSubmitted] = useState(false);
  const [review, setReview] = useState(false);

  const score = Math.round((quizQuestions.filter((q, i) => q.answer === answers[i]).length / quizQuestions.length) * 100);
  const passed = score >= 60;
  const question = quizQuestions[current];

  function next() {
    if (current < quizQuestions.length - 1) {
      setCurrent((v) => v + 1);
    } else {
      setSubmitted(true);
    }
  }

  function retry() {
    setAnswers(Array(quizQuestions.length).fill(-1));
    setCurrent(0);
    setSubmitted(false);
    setReview(false);
  }

  return (
    <div className={`container ${styles.page}`}>
      <div className={styles.head}>
        <h1>Quiz: Introduction to HR</h1>
        <Link href={`/belajar/${slug}`} className={styles.back}>
          ← Kembali
        </Link>
      </div>

      <div className={styles.layout}>
        <div className={styles.main}>
          {review ? (
            <div className={styles.panel}>
              <h2>Review Jawaban</h2>
              {quizQuestions.map((q, i) => {
                const correct = q.answer === answers[i];
                return (
                  <div key={q.question} style={{ marginBottom: 24 }}>
                    <p className={styles.question}>
                      {i + 1}. {q.question}
                    </p>
                    <p style={{ fontSize: 14, color: correct ? "#1a8f2c" : "var(--color-accent)", margin: 0 }}>
                      {correct ? "✓ Jawabanmu benar" : `✗ Jawaban benar: ${q.options[q.answer]}`}
                    </p>
                  </div>
                );
              })}
              <div className={styles.actions}>
                <Button onClick={() => setReview(false)} variant="outline">
                  ← Kembali ke Hasil
                </Button>
                <Button onClick={retry}>Ulangi Kuis</Button>
              </div>
            </div>
          ) : submitted ? (
            <div className={`${styles.panel} ${styles.result}`}>
              <div className={styles.resultIcon}>{passed ? "🎉" : "😔"}</div>
              <div className={styles.score}>{score}</div>
              <h2>{passed ? "Selamat! Kamu Berhasil" : "Coba Lagi Ya"}</h2>
              <p>
                {passed
                  ? "Kamu telah menyelesaikan kuis dengan nilai di atas minimum kelulusan."
                  : "Nilaimu belum mencapai minimum kelulusan 60%. Pelajari lagi materinya, lalu coba lagi."}
              </p>
              <div className={styles.actions}>
                <Button onClick={() => setReview(true)} variant="outline">
                  Lihat Review
                </Button>
                {passed ? (
                  <Button href={`/belajar/${slug}/sertifikat`}>Lihat Sertifikat</Button>
                ) : (
                  <Button href={`/belajar/${slug}/rangkuman`}>Pelajari Lagi</Button>
                )}
              </div>
            </div>
          ) : (
            <div className={styles.panel}>
              <p className={styles.question}>
                {current + 1}. {question.question}
              </p>
              <div className={styles.options}>
                {question.options.map((option, i) => (
                  <label key={option} className={`${styles.option} ${answers[current] === i ? styles.optionSelected : ""}`}>
                    <input
                      type="radio"
                      name={`q-${current}`}
                      checked={answers[current] === i}
                      onChange={() => {
                        const nextAnswers = [...answers];
                        nextAnswers[current] = i;
                        setAnswers(nextAnswers);
                      }}
                    />
                    <span>{option}</span>
                  </label>
                ))}
              </div>
              <div className={styles.quizFooter}>
                <span className={styles.counter}>
                  Pertanyaan {current + 1} dari {quizQuestions.length}
                </span>
                <Button onClick={next} disabled={answers[current] === -1}>
                  {current === quizQuestions.length - 1 ? "Selesaikan Kuis" : "Selanjutnya →"}
                </Button>
              </div>
            </div>
          )}
        </div>

        <LessonSidebar slug={slug} />
      </div>
    </div>
  );
}
