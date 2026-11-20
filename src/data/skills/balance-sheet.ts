import type { Skill } from "@/lib/types";

export const balanceSheet: Skill = {
  id: "balance-sheet",
  title: "Balance Sheet",
  blurb: "Financial position at a date",
  icon: "🏛️",
  recap: [
    "A balance sheet reports a company's assets, liabilities, and stockholders' equity at a specific date.",
    "Assets must equal liabilities plus stockholders' equity; for a simple corporation, equity includes Common Stock and ending Retained Earnings.",
    "A classified balance sheet separates current assets and current liabilities from long-term items; current items are generally expected to be used, collected, or settled within one year or the operating cycle, whichever is longer.",
    "Equipment is reported at cost less accumulated depreciation, and ending Retained Earnings reflects net income or loss and dividends rather than listing revenue and expense accounts separately.",
  ],
  workedExample: {
    title: "Worked example",
    body: "Maple Services — Balance Sheet — December 31: Cash $6,000, Accounts Receivable $3,000, and Supplies $1,000 give current assets of $10,000. Equipment costs $12,000 with Accumulated Depreciation—Equipment of $2,000, giving net equipment of $10,000 and total assets of $20,000. Accounts Payable $3,000 plus a long-term Notes Payable balance of $5,000 give total liabilities of $8,000. Common Stock $7,000 plus ending Retained Earnings $5,000 give equity of $12,000. These are all balances: assets $20,000 = liabilities $8,000 + equity $12,000.",
  },
  questions: [
    {
      id: "bs-1", type: "mcq", concept: "Purpose of the balance sheet",
      prompt: "What does a balance sheet report?",
      options: ["Revenues and expenses for a year", "Only changes in Cash", "Assets, liabilities, and stockholders' equity at a date", "Only dividends paid during a period"], answer: 2,
      explanation: "The balance sheet is a snapshot of financial position: resources, obligations, and stockholders' equity at one date.",
    },
    {
      id: "bs-2", type: "mcq", concept: "Balance sheet date",
      prompt: "Which time heading is appropriate for a year-end balance sheet?",
      options: ["December 31, 2026", "For the Year Ended December 31, 2026", "For the Month Ended December 31, 2026", "For All Years Since Formation"], answer: 0,
      explanation: "A balance sheet reports balances at a specific date, not activity over a month or year.",
    },
    {
      id: "bs-3", type: "mcq", concept: "Current assets",
      scenario: "The company has a one-year operating cycle. Accounts Receivable will be collected in 30 days, and Equipment will be used for five years.",
      prompt: "Which item is a current asset?", options: ["Equipment", "Accounts Payable", "Common Stock", "Accounts Receivable"], answer: 3,
      explanation: "Accounts Receivable will be collected within one year. Equipment is a long-term asset, Accounts Payable is a liability, and Common Stock is equity.",
    },
    {
      id: "bs-4", type: "mcq", concept: "Current liabilities",
      scenario: "The company has a one-year operating cycle. Salaries and Wages Payable is due next month. A note payable is due in three years, with no amount due in the next year.",
      prompt: "Which item is a current liability?",
      options: ["Prepaid Insurance", "Salaries and Wages Payable", "The three-year note payable", "Retained Earnings"], answer: 1,
      explanation: "Salaries and Wages Payable must be settled within one year. The note is long-term; prepaid insurance is an asset and Retained Earnings is equity.",
    },
    {
      id: "bs-5", type: "mcq", concept: "Equipment carrying amount",
      scenario: "Equipment cost is $15,000 and Accumulated Depreciation—Equipment has a $4,000 credit balance.",
      prompt: "What is the equipment's carrying amount on the balance sheet?", options: ["$19,000", "$4,000", "$11,000", "$15,000"], answer: 2,
      explanation: "Accumulated depreciation is a contra-asset deducted from equipment cost. The carrying amount is $15,000 − $4,000 = $11,000, not necessarily market value.",
    },
    {
      id: "bs-6", type: "mcq", concept: "Total assets",
      scenario: "Cash is $4,000; Accounts Receivable is $2,000; Supplies is $500; Equipment cost is $10,000; Accumulated Depreciation—Equipment is $2,500. These are all asset and contra-asset balances.",
      prompt: "What are total assets?", options: ["$14,000", "$16,500", "$19,000", "$7,500"], answer: 0,
      explanation: "Net equipment is $10,000 − $2,500 = $7,500. Total assets are $4,000 + $2,000 + $500 + $7,500 = $14,000.",
    },
    {
      id: "bs-7", type: "mcq", concept: "Finding retained earnings",
      scenario: "Total assets are $25,000, total liabilities are $9,000, and Common Stock is $10,000. Retained Earnings is the only other equity account.",
      prompt: "What is ending Retained Earnings?", options: ["$16,000", "$6,000", "$15,000", "$44,000"], answer: 1,
      explanation: "Equity is $25,000 − $9,000 = $16,000. Retained Earnings is $16,000 − $10,000 = $6,000.",
    },
    {
      id: "bs-8", type: "mcq", concept: "Ending retained earnings on the balance sheet",
      scenario: "Beginning Retained Earnings is $3,000, net income is $2,000, and dividends are $500. There are no other changes to Retained Earnings.",
      prompt: "What Retained Earnings amount belongs on the ending balance sheet?", options: ["$5,500", "$2,500", "$3,000", "$4,500"], answer: 3,
      explanation: "Ending Retained Earnings is $3,000 + $2,000 − $500 = $4,500. Net income increases it and dividends decrease it.",
    },
    {
      id: "bs-9", type: "mcq", concept: "Cash collection and asset totals",
      scenario: "A customer pays $1,200 of an existing Accounts Receivable balance. The company records the collection correctly.",
      prompt: "What happens to total assets?",
      options: ["Total assets increase by $1,200", "Total assets decrease by $1,200", "Total assets stay the same", "Total assets increase by $2,400"], answer: 2,
      explanation: "Cash increases by $1,200 and Accounts Receivable decreases by $1,200. One asset replaces another, so total assets do not change.",
    },
    {
      id: "bs-10", type: "mcq", concept: "Unearned revenue classification",
      scenario: "The company receives $1,800 cash in advance for services to be performed next month. No services have been performed yet.",
      prompt: "How is the receipt reported on the balance sheet now?",
      options: ["Cash increases $1,800 and current liabilities increase $1,800", "Cash increases $1,800 and Retained Earnings increases $1,800", "Accounts Receivable increases $1,800 and liabilities decrease $1,800", "Cash and current liabilities both decrease $1,800"], answer: 0,
      explanation: "The receipt increases Cash and Unearned Service Revenue. The unearned amount is a current liability because the company owes services next month; it is not yet earned revenue.",
    },
  ],
};