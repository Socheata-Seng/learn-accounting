# TASKS: Streakbook

Development checklist. Tick each box when it is done and tested.

## Phase 1: Core (must do)
- [ ] Set up the project (React + Vite + TypeScript + Tailwind)
- [ ] Add content data files for skills 1-3 (Accounting Equation, Debit/Credit Rules, Journal Entries), about 10 questions each
- [ ] Add placeholders for skills 4-11
- [ ] Build the skill tree with locked / unlocked / mastered states
- [ ] Build the lesson screen: short recap + one worked example
- [ ] Build the question renderer with a question-type registry
- [ ] Add question types: multiple choice, journal entry, T-account drag, equation drag, scenario, trial balance error spotting
- [ ] Show instant feedback and explanation after each answer
- [ ] Calculate lesson score; 80% or more marks the skill mastered and unlocks the next one
- [ ] Test: only skill 1 is unlocked at the start

## Phase 2: Remembering (must do)
- [ ] Add Leitner boxes 1-5 with intervals 1, 3, 7, 14, 30 days
- [ ] Save box and due date per question in localStorage
- [ ] Build the Daily Review screen (due items, mistakes first)
- [ ] Add the mistake deck (leaves after 3 correct answers in a row)
- [ ] Test: wrong answer goes to Box 1 and into the mistake deck
- [ ] Test: progress is still there after reloading the page

## Phase 3: Motivation (if time allows)
- [ ] XP for correct answers
- [ ] Daily streak counter
- [ ] Skill strength and total mastery calculation
- [ ] Ranks: Bookkeeper 0%, Junior Accountant 15%, Senior Accountant 40%, Controller 70%, CFO 95%
- [ ] Dashboard: streak, rank, total mastery, due today, mistake deck count, 3 weakest skills
- [ ] Optional hearts toggle

## Phase 4: Polish (optional)
- [ ] Celebration animation on correct answers
- [ ] Mascot or icon
- [ ] Check layout on a phone screen

## Before the presentation
- [ ] Run all 10 acceptance tests from PRD.md
- [ ] Write README.md (how to use the app)
- [ ] Ask 3-4 friends for feedback and fix the biggest problem
