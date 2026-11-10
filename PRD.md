# PRD: Streakbook

## 1. Overview

Streakbook is a web app that helps business students learn and retain introductory financial accounting, the way Duolingo teaches languages. Students usually understand a concept in class but forget it within a week because their study routine has no active recall or spaced repetition. The app turns the intro accounting syllabus into a skill tree of short lessons, practice questions, and a daily review that brings back what the student is about to forget.

**Idea summary (2-4 sentences):** Business students taking intro accounting understand concepts in class but forget them within a week, because they have no built-in active recall or spaced repetition. Streakbook is a Duolingo-style web app with a skill tree, short practice lessons, a spaced-repetition daily review and streak/XP gamification. It keeps students practicing a little every day so concepts like debits and credits actually stick.

## 2. Target users, problem, and value

| | |
|---|---|
| **Primary user** | First- and second-year business students in an intro financial accounting course (Weygandt/Kimmel/Kieso-style syllabus, US/intl). |
| **Secondary user** | Self-learners and career changers who need accounting basics. |
| **Problem** | Concepts are understood in class but forgotten within about a week. Textbook end-of-chapter problems are done once, right before an exam, with no review schedule. |
| **Value** | Short daily sessions, immediate feedback, automatic resurfacing of weak concepts, and game mechanics that make consistent practice a habit. |

## 3. Scope

### Must-have (Phase 1 MVP)

1. **Skill tree** with 11 skills in fixed order: Accounting Equation, Debit/Credit Rules, Journal Entries, T-Accounts, Trial Balance, Adjusting Entries, Closing Entries, Income Statement, Balance Sheet, Cash Flow Statement (basics), Ratio Analysis (basics).
   - Each node is `locked`, `unlocked`, or `mastered`.
   - A skill unlocks when the student scores 80% or more on the previous skill's lesson.
2. **Lesson flow** per skill: concept recap (2-4 sentences plus one worked example), then 8-12 practice questions.
3. **Question renderer** supporting these types, each as its own plug-in component:
   - Multiple choice (classify account, debit vs credit)
   - Journal entry builder (pick accounts and amounts for Dr/Cr)
   - T-account posting (drag amounts to the correct side)
   - Balance-the-equation drag exercise
   - Scenario to journal entry word problem
   - Trial balance error spotting
4. **Spaced repetition engine:** simplified Leitner boxes (or SM-2) tracking strength per question. A **Daily Review** screen lists items due today, with recently missed items first.
5. **Mistake deck:** any wrong answer enters a high-frequency queue and leaves only after N correct answers in a row (default 3).
6. **Gamification:** XP per correct answer, daily streak counter, rank progression (Bookkeeper, Junior Accountant, Senior Accountant, Controller, CFO) based on total mastery.
7. **Progress dashboard:** skill tree completion %, current streak, weak spots (lowest-mastery concepts), and "due for review today" count.
8. **Content as data:** all lessons and questions live in JSON/TS files, not in components. Initial content for skills 1-3 (about 10 questions each); skills 4-11 are clearly marked placeholders.
9. **Local-only persistence** (localStorage, or lowdb/better-sqlite3). Single deployable app, no separate backend.

### Nice-to-have (optional or later)

- Hearts/lives system with an on/off toggle
- Celebratory micro-animations and sound on correct answers
- Mascot (calculator, ledger, or coin character)
- Content for skills 4-11
- Dark mode, export/import of progress as a file

### Out of scope

User accounts/auth, multi-device sync, payments, native mobile app, AI-generated questions.

## 4. Main user flow

1. **Open app** and land on the **Dashboard** (streak, rank, due-for-review count, skill tree).
2. **Choose an action:**
   - Tap an **unlocked skill** to start the lesson, or
   - Tap **Daily Review** to clear due items.
3. **Lesson:** read the concept recap and worked example, then answer 8-12 questions one at a time. Each answer gives instant feedback (correct/incorrect plus short explanation) and awards XP if correct.
4. **End of lesson:** show score and XP earned. If mastery is 80% or more, the skill is marked mastered and the next skill unlocks. Otherwise offer a retry.
5. **Behind the scenes after every answer:** update the item's Leitner box and next-due date; add wrong answers to the mistake deck; update streak and XP.
6. **Daily Review:** serves items due today, mistake-deck items first. Items move up a box when correct and back to box 1 when wrong.
7. Return to the Dashboard to see updated progress, weak spots, and rank.

## 5. Inputs, outputs, and key rules

**Inputs:** taps/clicks on answer choices; dragging amounts or chips; selecting accounts from dropdowns; typing amounts.

**Outputs:** correct/incorrect feedback with explanation, XP, streak count, mastery %, skill states, review queue, rank.

**Rules:**

- **Lesson score (the unlock gate):** correct answers divided by total questions in the student's best attempt of a lesson. 80% or more marks the skill **mastered** and unlocks the next one.
- **Strength (the long-term memory measure):** each question has a strength based on its Leitner box: unseen = 0%, Box 1 = 20%, Box 2 = 40%, Box 3 = 60%, Box 4 = 80%, Box 5 = 100%. A skill's strength is the average of its questions' strengths. It drops when a question is missed or overdue, which is what surfaces weak spots.
- **Total mastery (used for rank):** the average strength across all 11 skills. Skills not yet started count as 0%.
- **Leitner boxes:** Box 1 = review next day, Box 2 = 3 days, Box 3 = 7 days, Box 4 = 14 days, Box 5 = 30 days. Correct moves up one box; wrong returns to Box 1.
- **Mistake deck:** a wrong answer flags the question; it reappears in every session until answered correctly 3 times in a row.
- **Streak:** increments when at least one lesson or review is completed on a calendar day; resets after a missed day.
- **XP:** 10 per correct answer; small bonus for finishing a lesson or review (values tunable in a config file).
- **Hearts (if enabled):** 5 hearts, lose 1 per wrong answer, refill after a timer or by completing a review.
- **Rank thresholds** are based on total mastery: Bookkeeper 0%, Junior Accountant 15%, Senior Accountant 40%, Controller 70%, CFO 95%. Values live in a config file.
- Terminology follows standard intro financial accounting textbooks (assets, liabilities, owner's equity, revenues, expenses, debits and credits).

## 6. Design needs

- Clean, encouraging, game-like UI: bright colors, progress bars, rounded cards, celebratory micro-animation on correct answers.
- Mobile-first responsive layout; drag interactions must also work by tap-to-select as a fallback.
- Optional simple mascot or icon motif (calculator or ledger).
- Accessible: sufficient contrast, keyboard operable, not color-only feedback.

## 7. Technical needs

- **Frontend:** React + Vite + TypeScript, Tailwind CSS.
- **Data/state:** localStorage (or lowdb JSON / better-sqlite3); no backend service.
- **Drag and drop:** a small library such as dnd-kit, with tap fallback.
- **Content:** `src/content/skills/*.ts` (or JSON) with a typed schema; question components registered by a `type` field in a registry so new types plug in without refactoring.
- **Suggested structure:**

```
accounting-streak/
  PRD.md  TASKS.md  README.md  AGENTS.md
  src/
    content/       # skills, lessons, questions (data only)
    components/
      questions/   # one component per question type + registry
      skilltree/  lesson/  review/  dashboard/  ui/
    engine/        # leitner.ts, mastery.ts, xp.ts, streak.ts, ranks.ts
    store/         # persistence + state
    pages/         # Dashboard, Lesson, DailyReview
    config/        # thresholds, XP values, rank cutoffs
```

## 8. Build phases

*Workshop target: complete phases 1 and 2 with content for skills 1-3. Do phases 3 and 4 only if time allows.*

1. **Core:** skill tree, lesson flow, question renderer, content for skills 1-3.
2. **Retention:** Leitner scheduler, Daily Review, mistake deck.
3. **Motivation:** XP, streak, ranks, hearts toggle, dashboard.
4. **Polish:** animations, mascot, responsive tuning.

## 9. Acceptance tests (success criteria)

1. On first launch, only Accounting Equation is unlocked; the other 10 skills show as locked.
2. Completing the Accounting Equation lesson with at least 80% correct marks it mastered and unlocks Debit/Credit Rules; scoring under 80% does not.
3. Every question type used in skills 1-3 renders and accepts an answer on both desktop and a phone-width screen.
4. A wrong answer immediately appears in the mistake deck and in the next Daily Review, and leaves the deck only after 3 correct answers in a row.
5. A question answered correctly moves up a Leitner box and gets a later due date; a wrong answer resets it to Box 1.
6. Daily Review shows the correct due count on the Dashboard and lists mistake-deck items first.
7. Answering correctly awards XP; practicing on consecutive days increases the streak; skipping a day resets it.
8. Rank changes when total mastery crosses a configured threshold.
9. Reloading the page keeps all progress (local persistence).
10. Adding a new question to a content file makes it appear in the app with no component code changes.
