import type { Skill } from "@/lib/types";

const ACCOUNTS = [
  "Cash", "Accounts Receivable", "Supplies", "Prepaid Insurance",
  "Accumulated Depreciation—Equipment", "Salaries and Wages Payable",
  "Interest Payable", "Unearned Service Revenue", "Service Revenue",
  "Supplies Expense", "Insurance Expense", "Salaries and Wages Expense",
  "Depreciation Expense", "Interest Expense",
];

export const adjustingEntries: Skill = {
  id: "adjusting-entries",
  title: "Adjusting Entries",
  blurb: "Accruals and deferrals",
  icon: "🛠️",
  recap: [
    "Adjusting entries are made at the end of an accounting period so revenues are recorded when earned and expenses when incurred.",
    "Accruals record revenues earned or expenses incurred before the related cash is received or paid; deferrals update amounts previously recorded as assets or liabilities.",
    "A typical adjusting entry affects one income statement account and one balance sheet account, not Cash.",
    "Record and post the adjustments before preparing the adjusted trial balance and financial statements.",
  ],
  workedExample: {
    title: "Worked example",
    body: "Before adjustment, Supplies has a $1,200 debit balance. A count at December 31 shows $350 of supplies still on hand, so $850 has been used. Debit Supplies Expense $850 and credit Supplies $850. Supplies now has a $350 debit balance, and the period includes $850 of supplies expense.",
  },
  questions: [
    {
      id: "adj-1", type: "mcq", concept: "Purpose of adjustments",
      prompt: "Why are adjusting entries made at the end of a period?",
      options: ["To reset Cash to zero", "To record revenues when earned and expenses when incurred", "To record only cash transactions", "To close all asset accounts"],
      answer: 1,
      explanation: "Adjustments bring account balances up to date under accrual accounting before financial statements are prepared.",
    },
    {
      id: "adj-2", type: "journal", concept: "Supplies used",
      scenario: "Supplies has a $1,500 debit balance before adjustment. A year-end count shows $400 of supplies remaining.",
      prompt: "Record the adjustment for supplies used.", accounts: ACCOUNTS,
      answer: { debit: { account: "Supplies Expense", amount: 1100 }, credit: { account: "Supplies", amount: 1100 } },
      explanation: "$1,500 − $400 = $1,100 of supplies were used. Debit the expense and credit the asset, leaving $400 in Supplies.",
    },
    {
      id: "adj-3", type: "journal", concept: "Expired prepaid insurance",
      scenario: "On October 1, the company paid $2,400 for 12 months of insurance and debited Prepaid Insurance. No adjustments have been made. It is now December 31.",
      prompt: "Record the adjustment for three months of expired insurance.", accounts: ACCOUNTS,
      answer: { debit: { account: "Insurance Expense", amount: 600 }, credit: { account: "Prepaid Insurance", amount: 600 } },
      explanation: "Monthly insurance is $2,400 ÷ 12 = $200. Three months have expired: $200 × 3 = $600. Recognize the expense and reduce the prepaid asset.",
    },
    {
      id: "adj-4", type: "journal", concept: "Accrued salaries",
      scenario: "Employees have earned $750 of salaries by December 31. The company has not recorded this amount and will pay it in January.",
      prompt: "Record the year-end adjustment.", accounts: ACCOUNTS,
      answer: { debit: { account: "Salaries and Wages Expense", amount: 750 }, credit: { account: "Salaries and Wages Payable", amount: 750 } },
      explanation: "The expense belongs to December because employees have already worked. Credit a payable because payment will occur later.",
    },
    {
      id: "adj-5", type: "journal", concept: "Accrued service revenue",
      scenario: "The company performed $900 of services in December but has not recorded or billed them. The customer will be billed in January.",
      prompt: "Record the adjustment for the revenue earned.", accounts: ACCOUNTS,
      answer: { debit: { account: "Accounts Receivable", amount: 900 }, credit: { account: "Service Revenue", amount: 900 } },
      explanation: "Services have been performed, so revenue is earned now. Debit Accounts Receivable for the customer's obligation to pay.",
    },
    {
      id: "adj-6", type: "journal", concept: "Earned deferred revenue",
      scenario: "The company previously received $3,000 in advance and credited Unearned Service Revenue. By year-end, it has performed $1,200 of those services. No adjustment has been recorded.",
      prompt: "Record the adjustment for services now earned.", accounts: ACCOUNTS,
      answer: { debit: { account: "Unearned Service Revenue", amount: 1200 }, credit: { account: "Service Revenue", amount: 1200 } },
      explanation: "Reduce the liability by the $1,200 now earned and recognize Service Revenue. The remaining unearned liability is $1,800.",
    },
    {
      id: "adj-7", type: "journal", concept: "Depreciation adjustment",
      scenario: "Equipment depreciation for the current month is $250 and has not yet been recorded.",
      prompt: "Record the depreciation adjustment.", accounts: ACCOUNTS,
      answer: { debit: { account: "Depreciation Expense", amount: 250 }, credit: { account: "Accumulated Depreciation—Equipment", amount: 250 } },
      explanation: "Debit Depreciation Expense and credit the contra-asset Accumulated Depreciation—Equipment. The Equipment account retains its original cost.",
    },
    {
      id: "adj-8", type: "journal", concept: "Accrued interest",
      scenario: "A $6,000 note payable carries 6% annual interest. Exactly two months of interest have accrued and remain unpaid and unrecorded. Use months divided by 12.",
      prompt: "Record the accrued interest adjustment.", accounts: ACCOUNTS,
      answer: { debit: { account: "Interest Expense", amount: 60 }, credit: { account: "Interest Payable", amount: 60 } },
      explanation: "Interest is $6,000 × 6% × 2/12 = $60. Recognize Interest Expense and the liability Interest Payable.",
    },
    {
      id: "adj-9", type: "mcq", concept: "Omitted expense adjustment",
      scenario: "The company forgets to adjust for $500 of supplies used during the period. All other entries are correct.",
      prompt: "How does the missing adjustment affect the statements?",
      options: ["Assets and net income are each understated by $500", "Liabilities are overstated by $500", "Assets and net income are each overstated by $500", "There is no effect because no cash was paid"],
      answer: 2,
      explanation: "Supplies remains $500 too high and Supplies Expense is $500 too low. Understated expenses make net income $500 too high.",
    },
    {
      id: "adj-10", type: "mcq", concept: "Adjustment versus cash payment",
      prompt: "Which entry is a typical period-end adjusting entry?",
      options: ["Debit Insurance Expense; credit Prepaid Insurance", "Debit Cash; credit Common Stock", "Debit Accounts Payable; credit Cash", "Debit Equipment; credit Cash"],
      answer: 0,
      explanation: "Expired insurance transfers a cost from a prepaid asset to an expense without changing Cash. The other entries record cash transactions.",
    },
  ],
};