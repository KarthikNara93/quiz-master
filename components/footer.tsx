"use client"

import Link from "next/link"
import { Icon } from "@/components/ui/icon"
import { useAuth } from "@/lib/auth-context"

export function Footer() {
  const { user } = useAuth()

  return (
    <footer className="border-t border-border py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary">
              <Icon name="brain" className="text-primary-foreground" size={24} />
            </div>
            <span className="text-xl font-bold text-foreground">
              Quiz<span className="text-primary">Master</span>
            </span>
          </div>

          <div className="flex items-center gap-6 text-sm text-muted-foreground">
            <Link href="/genres" className="hover:text-foreground transition-colors">
              Genres
            </Link>
            <Link href="/leaderboard" className="hover:text-foreground transition-colors">
              Leaderboard
            </Link>
            {!user && (
              <Link href="/auth/signin" className="hover:text-foreground transition-colors">
                Sign In
              </Link>
            )}
          </div>

          <p className="text-sm text-muted-foreground">© {new Date().getFullYear()} QuizMaster. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
