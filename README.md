# Sensai - AI Career Coach

Sensai is an AI-powered platform for career development, featuring intelligent resume building, cover letter generation, and adaptive interview preparation. It provides personalized, industry-specific guidance and tools to help you achieve your professional goals.

## Features

- **AI Resume Builder:** Generate ATS-optimized resumes with AI assistance
- **Cover Letter Generator:** Create tailored cover letters for your job and industry
- **Interview Preparation:** Practice with AI-powered mock interviews and get feedback
- **Industry Insights:** Access salary ranges, growth rates, and top skills for your field
- **Markdown Editor & PDF Export:** Edit and download your resume easily
- **User Authentication:** Secure login with Clerk

## Tech Stack

- **Frontend:** Next.js, React, Tailwind CSS
- **Backend:** Next.js API Routes, Prisma ORM, PostgreSQL
- **Authentication:** Clerk
- **AI Integration:** Google Generative AI

## Getting Started

### 1. Install Dependencies

```sh
npm install
```

### 2. Configure Environment

Create a `.env.local` file in the root directory:

```env
DATABASE_URL=postgresql://username:password@localhost:5432/sensai_db
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
CLERK_SECRET_KEY=your_clerk_secret_key
GOOGLE_AI_API_KEY=your_google_ai_api_key
```

### 3. Set Up Database

```sh
npx prisma generate
npx prisma migrate dev
```

### 4. Start Development Server

```sh
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) to view the app.

## Project Structure

- `app/` - Next.js app directory (routes, pages, styles)
- `components/` - Reusable UI components
- `actions/` - Server actions
- `lib/` - Utilities and configuration
- `hooks/` - Custom React hooks
- `prisma/` - Database schema and migrations
- `public/` - Static assets

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## Resources

- [Next.js Docs](https://nextjs.org/docs)
- [Prisma Docs](https://www.prisma.io/docs)
- [Clerk Docs](https://clerk.com/docs)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)

---
