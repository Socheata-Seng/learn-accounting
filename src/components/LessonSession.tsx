import { useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import type { Question } from "@/lib/types";
import { recordAnswer, refillHearts, useProgress, XP_PER_CORRECT } from "@/lib/progress";
import { QuestionRenderer, checkAnswer, hasAnswer, initialValue } from "./questions/registry";
import { ProgressBar } from "./StatBar";
import { Mascot } from "./Mascot";
import { LESSON_PASS_THRESHOLD } from "@/config/learning";
import { playSound } from "@/lib/sounds";
import { SoundToggle } from "./SoundToggle";

interface Props {
  title: string;
  questions: Question[];
  skillIdFor: (q: Question) => string;
  emptyMessage?: string;
  /** Called once when the session finishes. */
  onComplete?: (correct: number, total: number) => void;
}

export function LessonSession({ title, questions, skillIdFor, emptyMessage, onComplete }: Props) {
  const progress = useProgress();
  const [index, setIndex] = useState(0);
  const [value, setValue] = useState<unknown>(() =>
    questions[0] ? initialValue(questions[0]) : null,
  );
  const [checked, setChecked] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);
  const [done, setDone] = useState(false);

  const question = questions[index];
  const isCorrect = useMemo(
    () => (question && checked ? checkAnswer(question, value) : false),
    [question, checked, value],
  );

  if (!question || questions.length === 0) {
    return (
      <Shell title={title}>
        <EmptyState message={emptyMessage ?? "Nothing to practice here yet."} />
      </Shell>
    );
  }

  if (progress.heartsEnabled && progress.hearts === 0 && !done) {
    return (
      <Shell title={title}>
        <div className="space-y-4 rounded-3xl border-2 border-border bg-card p-6 text-center">
          <Mascot mood="sad" className="mx-auto" />
          <h2 className="text-xl font-black">Out of hearts</h2>
          <p className="text-sm text-muted-foreground">
            Hearts refill each day — or top them up now and keep going.
          </p>
          <button
            onClick={refillHearts}
            className="btn-pop w-full rounded-2xl bg-primary px-4 py-3 font-extrabold text-primary-foreground"
          >
            Refill hearts
          </button>
          <Link to="/" className="block text-sm font-bold text-muted-foreground underline">
            Back to skill tree
          </Link>
        </div>
      </Shell>
    );
  }

  if (done) {
    return (
      <Shell title={title}>
        <div className="space-y-4 rounded-3xl border-2 border-success bg-success-soft p-8 text-center">
          <Mascot mood="cheer" className="mx-auto" />
          <h2 className="text-2xl font-black text-success">Session complete!</h2>
          <p className="font-bold">
            {correctCount} / {questions.length} correct ({Math.round((correctCount / questions.length) * 100)}%) · +
            {correctCount * XP_PER_CORRECT} XP
          </p>
          {onComplete && (
            <p className="text-sm font-semibold text-foreground/80">
              {correctCount / questions.length >= LESSON_PASS_THRESHOLD
                ? "Skill mastered — the next skill is unlocked!"
                : `Score ${Math.round(LESSON_PASS_THRESHOLD * 100)}% or more to master this skill. Retry anytime.`}
            </p>
          )}
          <Link
            to="/"
            className="btn-pop inline-block rounded-2xl bg-primary px-6 py-3 font-extrabold text-primary-foreground"
          >
            Continue
          </Link>
        </div>
      </Shell>
    );
  }

  const submit = () => {
    if (!checked) {
      const ok = checkAnswer(question, value);
      playSound(ok ? "correct" : "wrong");
      recordAnswer(question.id, skillIdFor(question), ok);
      if (ok) setCorrectCount((c) => c + 1);
      setChecked(true);
      return;
    }
    const next = index + 1;
    if (next >= questions.length) {
      playSound("complete");
      onComplete?.(correctCount, questions.length);
      setDone(true);
      return;
    }
    setIndex(next);
    const nextQ = questions[next];
    setValue(nextQ ? initialValue(nextQ) : null);
    setChecked(false);
  };

  const ready = hasAnswer(question, value);

  return (
    <Shell title={title}>
      <div className="space-y-5">
        <ProgressBar value={index / questions.length} />
        <div className="text-xs font-bold uppercase tracking-wide text-muted-foreground">
          Question {index + 1} of {questions.length} · {question.concept}
        </div>
        <div key={question.id} className="animate-pop-in">
          <QuestionRenderer
            question={question}
            value={value}
            onChange={setValue}
            locked={checked}
          />
        </div>
      </div>

      <div
        className={`sticky bottom-0 -mx-4 mt-6 border-t-2 border-border px-4 py-4 ${
          checked ? (isCorrect ? "bg-success-soft" : "bg-wrong-soft") : "bg-background"
        }`}
      >
        {checked && (
          <div className="mb-3 flex items-start gap-3">
            <Mascot mood={isCorrect ? "cheer" : "sad"} />
            <div>
              <p
                className={`font-black ${isCorrect ? "text-success" : "text-destructive"}`}
              >
                {isCorrect ? "Nice work!" : "Not quite"}
              </p>
              <p className="text-sm font-medium text-foreground/80">{question.explanation}</p>
            </div>
          </div>
        )}
        <button
          onClick={submit}
          disabled={!ready && !checked}
          className="btn-pop w-full rounded-2xl bg-primary px-4 py-3 text-lg font-extrabold text-primary-foreground disabled:cursor-not-allowed disabled:opacity-40"
        >
          {checked ? (index + 1 >= questions.length ? "Finish" : "Continue") : "Check"}
        </button>
      </div>
    </Shell>
  );
}

function Shell({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <main className="mx-auto max-w-2xl px-4 pb-10 pt-6">
      <div className="mb-4 flex items-center gap-3">
        <Link
          to="/"
          className="rounded-xl border-2 border-border px-3 py-1 text-sm font-bold hover:bg-muted"
        >
          ✕
        </Link>
        <h1 className="min-w-0 flex-1 text-lg font-black">{title}</h1>
        <SoundToggle />
      </div>
      {children}
    </main>
  );
}

function EmptyState({ message }: { message: string }) {
  return (
    <div className="space-y-4 rounded-3xl border-2 border-border bg-card p-8 text-center">
      <Mascot className="mx-auto" />
      <p className="font-bold">{message}</p>
      <Link
        to="/"
        className="btn-pop inline-block rounded-2xl bg-primary px-6 py-3 font-extrabold text-primary-foreground"
      >
        Back to skill tree
      </Link>
    </div>
  );
}
