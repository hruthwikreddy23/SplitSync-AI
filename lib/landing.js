import { Bell, CreditCard, PieChart, Receipt, Users } from "lucide-react";

/* ───────────────────────────────────────────── */
/* FEATURES */
/* ───────────────────────────────────────────── */

export const FEATURES = [
  {
    title: "Group Expenses",
    Icon: Users,
    description:
      "Create groups for roommates, trips, or events to keep shared expenses organized and transparent.",
  },
  {
    title: "Smart Settlements",
    Icon: CreditCard,
    description:
      "Our intelligent algorithm minimizes the number of transactions required to settle balances.",
  },
  {
    title: "Expense Analytics",
    Icon: PieChart,
    description:
      "Visualize spending patterns and gain insights into your shared financial activity.",
  },
  {
    title: "Payment Reminders",
    Icon: Bell,
    description:
      "Automated reminders help ensure no one forgets pending payments.",
  },
  {
    title: "Flexible Split Options",
    Icon: Receipt,
    description:
      "Split expenses equally, by percentage, or by custom amounts to match any scenario.",
  },
  {
    title: "Real-time Updates",
    Icon: () => (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="h-6 w-6"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth="2"
      >
        <rect width="18" height="18" x="3" y="3" rx="2" />
        <path d="M9 14v8M15 14v8M9 2v6M15 2v6" />
      </svg>
    ),
    description:
      "Instantly see new expenses and repayments the moment they are added.",
  },
];

/* ───────────────────────────────────────────── */
/* STEPS */
/* ───────────────────────────────────────────── */

export const STEPS = [
  {
    label: "1",
    title: "Create or Join a Group",
    description:
      "Start a group for roommates, trips, or events and invite your friends.",
  },
  {
    label: "2",
    title: "Add Expenses",
    description:
      "Record who paid and choose how the bill should be divided among members.",
  },
  {
    label: "3",
    title: "Settle Up",
    description:
      "Review balances and complete payments with clarity and confidence.",
  },
];

/* ───────────────────────────────────────────── */
/* TESTIMONIALS */
/* ───────────────────────────────────────────── */

export const TESTIMONIALS = [
  {
    quote:
      "SplitSync completely removed the awkwardness of tracking shared expenses. Everything is transparent and easy to manage.",
    name: "Aarav Mehta",
    image: "/testimonials/babubhaiya.png",
    role: "Product Designer",
  },
  {
    quote:
      "The settlement algorithm is incredibly smart. It reduced our group trip payments to just two simple transactions.",
    name: "Riya Sharma",
    image: "/testimonials/raju.jpg",
    role: "Software Engineer",
  },
  {
    quote:
      "I love how intuitive and clean the interface feels. Managing shared costs has never been this stress-free.",
    name: "Karthik Rao",
    image: "/testimonials/shyam.png",
    role: "Startup Founder",
  },
];