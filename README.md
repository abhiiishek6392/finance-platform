
# 💰 Welth - AI-Powered Finance Platform

![Project Banner](https://github.com/user-attachments/assets/1bc50b85-b421-4122-8ba4-ae68b2b61432)

A modern, full-stack financial management platform built with **Next.js 15**. It leverages the power of AI to analyze spending, scan receipts, and provide real-time budget alerts using an event-driven architecture.

## ✨ Key Features

- **🔐 Authentication:** Secure user management via **Clerk**.
- **📊 Interactive Dashboard:** Visualise income, expenses, and trends with **Shadcn UI** & **Recharts**.
- **🧾 AI Receipt Scanner:** Upload receipt images to automatically extract transaction details using **Google Gemini AI**.
- **🤖 Smart Financial Insights:** Monthly AI-generated reports on spending habits.
- **🚨 Real-Time Budget Alerts:** Immediate email notifications when budget thresholds (80%+) are exceeded, powered by **Inngest**.
- **🔄 Recurring Transactions:** Automated background processing for subscriptions and salary inputs.
- **🛡️ Security:** Bot protection and rate limiting provided by **ArcJet**.
- **📧 Email Notifications:** Transaction alerts and monthly reports sent via **Resend**.

## 🛠️ Tech Stack

- **Framework:** [Next.js 15](https://nextjs.org/) (App Router & Turbopack)
- **Database:** [PostgreSQL](https://www.postgresql.org/) (via [Supabase](https://supabase.com/))
- **ORM:** [Prisma](https://www.prisma.io/)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/) & [Shadcn UI](https://ui.shadcn.com/)
- **Authentication:** [Clerk](https://clerk.com/)
- **AI:** [Google Gemini](https://ai.google.dev/) (gemini-1.5-flash)
- **Background Jobs:** [Inngest](https://www.inngest.com/)
- **Security:** [ArcJet](https://arcjet.com/)
- **Email:** [Resend](https://resend.com/)

---

## 🚀 Getting Started

Follow these steps to set up the project locally.

### 1. Clone the Repository

```bash
git clone [https://github.com/your-username/finance-platform.git](https://github.com/your-username/finance-platform.git)
cd finance-platform
````

### 2\. Install Dependencies

```bash
npm install
# or
yarn install
```

### 3\. Configure Environment Variables

Create a `.env` file in the root directory and add the following keys.

> **Note:** You will need to obtain API keys from the respective services.

```env
# Database Connection (Supabase Transaction & Session Poolers)
DATABASE_URL="postgresql://..."
DIRECT_URL="postgresql://..."

# Authentication (Clerk)
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=
CLERK_SECRET_KEY=
NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up
NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL=/dashboard
NEXT_PUBLIC_CLERK_AFTER_SIGN_UP_URL=/dashboard

# AI Integration (Google Gemini)
GEMINI_API_KEY=

# Email Service (Resend)
RESEND_API_KEY=

# Security & Bot Protection (ArcJet)
ARCJET_KEY=
```

### 4\. Setup Database

Initialize the Prisma client and push the schema to your database.

```bash
npx prisma generate
npx prisma db push
```

### 5\. Start the Application

To run the full application, you need two terminals open: one for the Next.js app and one for the Inngest local server (for background jobs).

**Terminal 1: Next.js App**

```bash
npm run dev
```

**Terminal 2: Inngest Dev Server**

```bash
npx inngest-cli@latest dev
```

  - Open [http://localhost:3000](https://www.google.com/search?q=http://localhost:3000) to view the application.
  - Open [http://localhost:8288](https://www.google.com/search?q=http://localhost:8288) to view the Inngest dashboard.

-----

## 📂 Project Structure

```bash
├── actions/             # Server actions (Mutations & Data Fetching)
├── app/                 # Next.js App Router
│   ├── (auth)/          # Authentication routes (Sign-in/Sign-up)
│   ├── (main)/          # Protected routes (Dashboard, Transactions)
│   └── api/             # API routes (Inngest webhook, Seed)
├── components/          # Reusable UI components
├── emails/              # React Email templates
├── inngest/             # Background job definitions
├── lib/                 # Utilities (Prisma, Inngest client, Utils)
├── prisma/              # Database schema
└── public/              # Static assets
```

## 🤝 Contributing

Contributions are welcome\!

1.  Fork the Project
2.  Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3.  Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4.  Push to the Branch (`git push origin feature/AmazingFeature`)
5.  Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](https://www.google.com/search?q=LICENSE) file for details.

```
```