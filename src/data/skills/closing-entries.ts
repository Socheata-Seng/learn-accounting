import type { Skill } from "@/lib/types";

const ACCOUNTS = [
  "Cash", "Accounts Receivable", "Common Stock", "Retained Earnings",
  "Dividends", "Service Revenue", "Rent Expense", "Salaries and Wages Expense",
  "Income Summary",
];

export const closingEntries: Skill = {
  id: "closing-entries",
  title: "Closing Entries",
  blurb: "Reset the temporary accounts",
  icon: "🔒",
  recap: [
    "After financial statements are prepared, closing entries reset temporary accounts—revenues, expenses, and Dividends—to zero for the next period.",
    "Under the Income Summary method, revenues and expenses are closed to Income Summary, then its net income or net loss is transferred to Retained Earnings.",
    "Dividends is closed directly to Retained Earnings because dividends are distributions to stockholders, not expenses.",
    "Permanent accounts, including assets, liabilities, Common Stock, and Retained Earnings, carry their balances into the next period.",
  ],
  workedExample: {
    title: "Worked example",
    body: "Service Revenue has an $8,000 credit balance, Rent Expense has a $3,000 debit balance, and Dividends has a $1,000 debit balance. These are the only revenue, expense, and dividend balances. Close revenue: Dr Service Revenue $8,000; Cr Income Summary $8,000. Close expense: Dr Income Summary $3,000; Cr Rent Expense $3,000. Close $5,000 net income: Dr Income Summary $5,000; Cr Retained Earnings $5,000. Close dividends: Dr Retained Earnings $1,000; Cr Dividends $1,000. Retained Earnings increases by $4,000 overall.",
  },
  questions: [
    {
      id: "ce-1", type: "mcq", concept: "Purpose of closing",
      prompt: "What is the main purpose of closing entries?",
      options: ["To reset every ledger account to zero", "To record cash payments for all expenses", "To reset temporary accounts and transfer their balances to Retained Earnings", "To replace the adjusting entries"],
      answer: 2,
      explanation: "Closing prepares temporary accounts for the next period while updating Retained Earnings for net income or loss and dividends.",
    },
    {
      id: "ce-2", type: "mcq", concept: "Temporary and permanent accounts",
      prompt: "Which account is permanent and is NOT closed at year-end?",
      options: ["Service Revenue", "Retained Earnings", "Rent Expense", "Dividends"],
      answer: 1,
      explanation: "Retained Earnings is a permanent equity account. Revenue, expense, and dividend accounts are temporary and are closed.",
    },
    {
      id: "ce-3", type: "journal", concept: "Closing revenue",
      scenario: "After adjustments, Service Revenue has a $9,000 credit balance. Use the Income Summary method.",
      prompt: "Record the entry to close Service Revenue.", accounts: ACCOUNTS,
      answer: { debit: { account: "Service Revenue", amount: 9000 }, credit: { account: "Income Summary", amount: 9000 } },
      explanation: "Debit Service Revenue to remove its credit balance and credit Income Summary for the same amount.",
    },
    {
      id: "ce-4", type: "journal", concept: "Closing an expense",
      scenario: "Rent Expense has a $2,400 debit balance after adjustments. Use the Income Summary method and close this expense individually.",
      prompt: "Record the entry to close Rent Expense.", accounts: ACCOUNTS,
      answer: { debit: { account: "Income Summary", amount: 2400 }, credit: { account: "Rent Expense", amount: 2400 } },
      explanation: "Credit Rent Expense to remove its debit balance and debit Income Summary. Other expenses can be closed in separate entries.",
    },
    {
      id: "ce-5", type: "journal", concept: "Closing net income",
      scenario: "All revenue and expense accounts have been closed. Income Summary contains $12,000 of credits and $7,500 of debits, with no beginning balance.",
      prompt: "Record the entry to close Income Summary.", accounts: ACCOUNTS,
      answer: { debit: { account: "Income Summary", amount: 4500 }, credit: { account: "Retained Earnings", amount: 4500 } },
      explanation: "The $12,000 − $7,500 = $4,500 credit balance represents net income. Debit Income Summary to zero and credit Retained Earnings.",
    },
    {
      id: "ce-6", type: "journal", concept: "Closing a net loss",
      scenario: "After revenues and expenses are closed, Income Summary has a $1,800 debit balance, representing a net loss.",
      prompt: "Record the entry to close Income Summary.", accounts: ACCOUNTS,
      answer: { debit: { account: "Retained Earnings", amount: 1800 }, credit: { account: "Income Summary", amount: 1800 } },
      explanation: "A net loss reduces Retained Earnings with a debit. Credit Income Summary to remove its debit balance.",
    },
    {
      id: "ce-7", type: "journal", concept: "Closing dividends",
      scenario: "Dividends has a $600 debit balance at year-end.",
      prompt: "Record the entry to close Dividends.", accounts: ACCOUNTS,
      answer: { debit: { account: "Retained Earnings", amount: 600 }, credit: { account: "Dividends", amount: 600 } },
      explanation: "Dividends reduces Retained Earnings directly. It is not an expense and does not pass through Income Summary.",
    },
    {
      id: "ce-8", type: "mcq", concept: "Ending retained earnings",
      scenario: "Beginning Retained Earnings is $10,000. Revenue is $8,000, expenses are $5,000, and dividends are $1,200. There are no other changes.",
      prompt: "What is ending Retained Earnings after closing?",
      options: ["$13,000", "$11,800", "$6,800", "$14,200"],
      answer: 1,
      explanation: "Net income is $8,000 − $5,000 = $3,000. Ending Retained Earnings is $10,000 + $3,000 − $1,200 = $11,800.",
    },
    {
      id: "ce-9", type: "mcq", concept: "Post-closing trial balance",
      prompt: "Which pair can have nonzero balances on a post-closing trial balance?",
      options: ["Service Revenue and Rent Expense", "Dividends and Income Summary", "Cash and Accounts Payable", "Service Revenue and Dividends"],
      answer: 2,
      explanation: "The post-closing trial balance includes permanent accounts with balances, such as Cash and Accounts Payable. Temporary accounts have been reset to zero.",
    },
    {
      id: "ce-10", type: "mcq", concept: "Closing sequence",
      prompt: "Under the Income Summary method, which closing sequence is correct?",
      options: ["Close assets, then liabilities, then Common Stock", "Close dividends to Income Summary, then close Cash", "Close Retained Earnings to Service Revenue, then close expenses", "Close revenues and expenses to Income Summary; close Income Summary to Retained Earnings; close Dividends to Retained Earnings"],
      answer: 3,
      explanation: "Income Summary collects revenues and expenses to determine net income or loss. That result goes to Retained Earnings; dividends are closed directly to Retained Earnings.",
    },
  ],
};