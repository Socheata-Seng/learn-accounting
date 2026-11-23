import type { Skill } from "@/lib/types";

export const cashFlow: Skill = {
  id: "cash-flow",
  title: "Cash Flow Statement",
  blurb: "Operating, investing, financing",
  icon: "💧",
  recap: [
    "The statement of cash flows reports a company's cash receipts and cash payments for a period, grouped into operating, investing, and financing activities.",
    "Operating activities come from day-to-day business (customers, suppliers, employees); investing activities involve buying or selling long-term assets like equipment; financing activities involve owners and lenders, such as issuing stock, borrowing, repaying loans, and paying dividends.",
    "Under the indirect method, operating cash flow starts with net income, adds back noncash expenses like depreciation, and adjusts for changes in current assets and current liabilities.",
  ],
  workedExample: {
    title: "Worked example",
    body: "River Co. — For the Year Ended December 31: Net income is $9,000 and depreciation expense is $1,000. Accounts Receivable increased $2,000 (less cash collected) and Accounts Payable increased $500 (cash not yet paid). Operating cash flow = $9,000 + $1,000 − $2,000 + $500 = $8,500. The company bought equipment for $6,000 (investing −$6,000) and paid $1,500 of dividends (financing −$1,500). Net change in cash = $8,500 − $6,000 − $1,500 = $1,000. With beginning cash of $4,000, ending cash is $5,000.",
  },
  questions: [
    {
      id: "cf-1", type: "mcq", concept: "Purpose of the cash flow statement",
      prompt: "What does the statement of cash flows report?",
      options: ["Assets and liabilities at a date", "Cash receipts and cash payments for a period", "Only revenues and expenses", "Only changes in Retained Earnings"], answer: 1,
      explanation: "The statement of cash flows explains how cash changed during a period by showing where cash came from and where it went.",
    },
    {
      id: "cf-2", type: "mcq", concept: "Operating activities",
      prompt: "Collecting cash from customers for services is which type of activity?",
      options: ["Operating", "Investing", "Financing", "Not reported"], answer: 0,
      explanation: "Cash from customers comes from the company's main day-to-day business, so it is an operating activity.",
    },
    {
      id: "cf-3", type: "mcq", concept: "Investing activities",
      prompt: "Buying equipment for $8,000 cash is which type of activity?",
      options: ["Operating", "Financing", "Investing", "Not reported"], answer: 2,
      explanation: "Buying or selling long-term assets such as equipment is an investing activity.",
    },
    {
      id: "cf-4", type: "mcq", concept: "Financing activities",
      prompt: "Paying $1,000 of cash dividends to stockholders is which type of activity?",
      options: ["Operating", "Investing", "Not reported", "Financing"], answer: 3,
      explanation: "Dividends are payments to owners, so they are a financing activity.",
    },
    {
      id: "cf-5", type: "mcq", concept: "Financing activities",
      prompt: "Which transaction is a financing activity?",
      options: ["Paying employee salaries", "Issuing common stock for cash", "Selling old equipment for cash", "Collecting accounts receivable"], answer: 1,
      explanation: "Issuing stock raises cash from owners, so it is financing. Salaries and collections are operating; selling equipment is investing.",
    },
    {
      id: "cf-6", type: "mcq", concept: "Net change in cash",
      scenario: "Net cash provided by operating activities is $8,000. Net cash used by investing activities is $5,000. Net cash provided by financing activities is $2,000.",
      prompt: "What is the net change in cash?",
      options: ["$15,000 increase", "$1,000 increase", "$5,000 increase", "$11,000 decrease"], answer: 2,
      explanation: "$8,000 − $5,000 + $2,000 = $5,000 increase in cash.",
    },
    {
      id: "cf-7", type: "mcq", concept: "Ending cash",
      scenario: "Beginning cash is $3,000 and the net increase in cash for the year is $4,500.",
      prompt: "What is ending cash?",
      options: ["$7,500", "$1,500", "$4,500", "$3,000"], answer: 0,
      explanation: "Ending cash = beginning cash + net increase = $3,000 + $4,500 = $7,500. It should match Cash on the balance sheet.",
    },
    {
      id: "cf-8", type: "mcq", concept: "Indirect method: depreciation",
      scenario: "Net income is $10,000 and includes $2,000 of depreciation expense. There are no changes in current assets or current liabilities.",
      prompt: "What is net cash provided by operating activities?",
      options: ["$8,000", "$10,000", "$2,000", "$12,000"], answer: 3,
      explanation: "Depreciation reduced net income but used no cash, so add it back: $10,000 + $2,000 = $12,000.",
    },
    {
      id: "cf-9", type: "mcq", concept: "Indirect method: receivables",
      scenario: "Net income is $6,000. Accounts Receivable increased by $1,500. There are no other adjustments.",
      prompt: "What is net cash provided by operating activities?",
      options: ["$7,500", "$4,500", "$6,000", "$1,500"], answer: 1,
      explanation: "An increase in Accounts Receivable means some revenue was not collected in cash, so subtract it: $6,000 − $1,500 = $4,500.",
    },
    {
      id: "cf-10", type: "mcq", concept: "Indirect method: payables",
      scenario: "Net income is $5,000. Accounts Payable increased by $700. There are no other adjustments.",
      prompt: "What is net cash provided by operating activities?",
      options: ["$4,300", "$5,000", "$5,700", "$700"], answer: 2,
      explanation: "An increase in Accounts Payable means some expenses were not yet paid in cash, so add it: $5,000 + $700 = $5,700.",
    },
  ],
};
