import type { Skill } from "@/lib/types";

export const incomeStatement: Skill = {
  id: "income-statement",
  title: "Income Statement",
  blurb: "Revenues less expenses",
  icon: "📈",
  recap: [
    "An income statement reports a company's revenues and expenses for a period, such as a month or a year.",
    "Revenues minus expenses equals net income; if expenses exceed revenues, the result is a net loss.",
    "Use adjusted revenue and expense balances so amounts are reported in the period when earned or incurred, not simply when cash changes hands.",
    "Assets, liabilities, stockholder investments, and dividends are not revenues or expenses; dividends reduce Retained Earnings, not net income.",
  ],
  workedExample: {
    title: "Worked example",
    body: "Maple Services — Income Statement — For the Month Ended December 31: Service Revenue $12,000; Salaries and Wages Expense $4,000; Rent Expense $2,000; Utilities Expense $500; Depreciation Expense $500. These are all adjusted revenues and expenses. Total expenses are $7,000, so net income is $12,000 − $7,000 = $5,000. A $1,000 dividend paid during the month is not an expense and does not change this net income.",
  },
  questions: [
    {
      id: "is-1", type: "mcq", concept: "Purpose of the income statement",
      prompt: "What does an income statement report?",
      options: ["Assets and liabilities at one date", "Revenues, expenses, and net income or loss for a period", "Only cash received and paid", "Only investments by stockholders"], answer: 1,
      explanation: "The income statement measures performance over a period by comparing revenues with expenses.",
    },
    {
      id: "is-2", type: "mcq", concept: "Reporting period",
      prompt: "Which time heading is appropriate for a monthly income statement?",
      options: ["At December 31", "For the Month Ended December 31", "At the Start of December", "For December 31 Only"], answer: 1,
      explanation: "An income statement covers activity over time. 'For the Month Ended December 31' identifies the full monthly period.",
    },
    {
      id: "is-3", type: "mcq", concept: "Revenue and expense accounts",
      prompt: "Which pair belongs on an income statement?",
      options: ["Cash and Accounts Payable", "Common Stock and Dividends", "Service Revenue and Rent Expense", "Equipment and Retained Earnings"], answer: 2,
      explanation: "Service Revenue is revenue and Rent Expense is an expense. The other pairs contain balance sheet or dividend accounts.",
    },
    {
      id: "is-4", type: "mcq", concept: "Calculating net income",
      scenario: "Adjusted balances are Service Revenue $15,000, Salaries and Wages Expense $6,000, Rent Expense $2,000, and Utilities Expense $1,000. There are no other revenues or expenses.",
      prompt: "What is net income?", options: ["$9,000", "$24,000", "$6,000", "$8,000"], answer: 2,
      explanation: "Total expenses are $6,000 + $2,000 + $1,000 = $9,000. Net income is $15,000 − $9,000 = $6,000.",
    },
    {
      id: "is-5", type: "mcq", concept: "Calculating a net loss",
      scenario: "Revenue is $4,500. Rent Expense is $2,000 and Salaries and Wages Expense is $3,200. These are all adjusted revenues and expenses.",
      prompt: "What is the result for the period?", options: ["Net income of $700", "Net loss of $700", "Net loss of $5,200", "Net income of $4,500"], answer: 1,
      explanation: "Expenses total $5,200, exceeding revenue of $4,500 by $700. The company reports a $700 net loss.",
    },
    {
      id: "is-6", type: "mcq", concept: "Dividends versus expenses",
      scenario: "Revenue is $10,000, expenses are $6,000, and cash dividends are $1,500. There are no other revenues or expenses.",
      prompt: "What net income should be reported?", options: ["$2,500", "$5,500", "$8,500", "$4,000"], answer: 3,
      explanation: "Net income is $10,000 − $6,000 = $4,000. Dividends are distributions to stockholders, not expenses.",
    },
    {
      id: "is-7", type: "mcq", concept: "Accrual revenue recognition",
      scenario: "In December, the company performs $2,000 of services on account. The customer will pay in January. The services are properly recorded.",
      prompt: "How does this affect December's income statement?",
      options: ["Service Revenue increases by $2,000", "No revenue is reported until January", "Expenses increase by $2,000", "Service Revenue decreases by $2,000"], answer: 0,
      explanation: "Revenue is recognized when services are performed, even if cash is collected later. December revenue increases by $2,000.",
    },
    {
      id: "is-8", type: "mcq", concept: "Depreciation in net income",
      scenario: "Before recording $500 of depreciation for the period, revenue is $8,000 and other expenses are $3,000. There are no other adjustments.",
      prompt: "What is net income after recording depreciation?", options: ["$5,500", "$5,000", "$4,500", "$3,500"], answer: 2,
      explanation: "Depreciation is an expense even though it is not a current cash payment. Net income is $8,000 − $3,000 − $500 = $4,500.",
    },
    {
      id: "is-9", type: "mcq", concept: "Finding missing expenses",
      scenario: "Total revenue is $9,000 and net income is $2,500. Rent Expense is $1,500, Utilities Expense is $500, and Salaries and Wages Expense is the only other expense.",
      prompt: "What is Salaries and Wages Expense?", options: ["$6,500", "$4,500", "$2,500", "$7,000"], answer: 1,
      explanation: "Total expenses are $9,000 − $2,500 = $6,500. Salaries and Wages Expense is $6,500 − $1,500 − $500 = $4,500.",
    },
    {
      id: "is-10", type: "mcq", concept: "Omitted accrued expense",
      scenario: "The company omits a required adjustment for $800 of salaries earned by employees but not yet paid. All other amounts are correct.",
      prompt: "How does this error affect reported net income?",
      options: ["Net income is understated by $800", "Net income is unchanged", "Net income is overstated by $1,600", "Net income is overstated by $800"], answer: 3,
      explanation: "Omitting the adjustment understates Salaries and Wages Expense by $800. Expenses are too low, so net income is $800 too high.",
    },
  ],
};