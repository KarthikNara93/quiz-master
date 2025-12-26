# Quiz Master

A comprehensive quiz application built with modern web technologies, allowing users to take quizzes across various genres and difficulty levels, track scores, and compete on leaderboards.

## Tech Stack

### Frontend
- **Next.js 16** - React framework with App Router
- **React 19** - UI library
- **TypeScript** - Type-safe JavaScript

### Styling & UI
- **Tailwind CSS** - Utility-first CSS framework
- **shadcn/ui** - Component library built on Radix UI primitives
- **Lucide React** - Icon library
- **Next Themes** - Theme management

### Database & ORM
- **Prisma** - Database toolkit and ORM
- **SQLite** - Database (via better-sqlite3)

### Authentication & Backend
- **Firebase** - Authentication and hosting
- **Next.js API Routes** - Server-side API endpoints

### Forms & Validation
- **React Hook Form** - Form handling
- **Zod** - Schema validation

### Additional Libraries
- **Recharts** - Data visualization
- **Sonner** - Toast notifications
- **Date-fns** - Date utilities
- **Class Variance Authority** - Conditional styling

## Prerequisites

- Node.js (version 18 or higher)
- npm or pnpm package manager

## Installation

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd quiz-master
   ```

2. **Install dependencies:**
   ```bash
   npm install
   # or if using pnpm
   pnpm install
   ```

3. **Set up environment variables:**
   Create a `.env.local` file in the root directory with the following variables:
   ```
   DATABASE_URL="file:./dev.db"
   # Add Firebase configuration variables if needed
   ```

4. **Set up the database:**
   ```bash
   npx prisma generate
   npx prisma db push
   ```

5. **Firebase setup (if using Firebase features):**
   - Configure Firebase project
   - Add Firebase config to environment variables

## Running the Project

### Development
Start the development server:
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build
```bash
npm run build
npm run start
```

### Linting
```bash
npm run lint
```

## Project Structure

- `app/` - Next.js app directory with pages and API routes
- `components/` - Reusable UI components
- `Question_bank/` - Quiz questions organized by genre and difficulty
- `prisma/` - Database schema and migrations
- `public/` - Static assets

## Features

- User authentication (sign in/sign up)
- Browse quizzes by genre and difficulty
- Take timed quizzes
- Score tracking and leaderboards
- User profiles and dashboards
- Admin panel for quiz management
- Responsive design with dark/light theme support

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run tests and linting
5. Submit a pull request

## License

This project is licensed under the MIT License.