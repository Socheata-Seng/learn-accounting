import type { Skill } from "@/lib/types";

/**
 * PLACEHOLDER CONTENT ---------------------------------------------------
 * Skills 4-11 are structured but not yet authored. To ship one:
 *  1. Replace `recap` / `workedExample` with real text.
 *  2. Add 8-12 questions using the Question union in src/lib/types.ts.
 *  3. Delete `placeholder: true` — the node unlocks automatically.
 * ----------------------------------------------------------------------
 */
function stub(id: string, title: string, blurb: string, icon: string): Skill {
  return {
    id,
    title,
    blurb,
    icon,
    placeholder: true,
    recap: [`Content for ${title} is coming soon.`],
    questions: [],
  };
}

export const placeholderSkills: Skill[] = [
  stub("t-accounts", "T-Accounts", "Post entries to the ledger", "🅃"),
  stub("trial-balance", "Trial Balance", "Prove debits = credits", "🧾"),
  stub("adjusting-entries", "Adjusting Entries", "Accruals and deferrals", "🛠️"),
  stub("closing-entries", "Closing Entries", "Reset the temporary accounts", "🔒"),
  stub("income-statement", "Income Statement", "Revenues less expenses", "📈"),
  stub("balance-sheet", "Balance Sheet", "Financial position at a date", "🏛️"),
  stub("cash-flow", "Cash Flow Statement", "Operating, investing, financing", "💧"),
  stub("ratio-analysis", "Ratio Analysis", "Liquidity, solvency, profitability", "🔍"),
];
