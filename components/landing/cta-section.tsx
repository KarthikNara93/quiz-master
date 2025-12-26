"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Icon } from "@/components/ui/icon"
import { useAuth } from "@/lib/auth-context"

export function CTASection() {
  const { user } = useAuth()

  return (
    <section className="py-24 relative">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-transparent to-secondary/10" />
      </div>

      <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="glass-strong rounded-3xl p-8 sm:p-12 text-center gradient-border">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary/20 mb-6">
            <Icon name="sparkles" className="text-primary" size={32} />
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">Ready to Test Your Knowledge?</h2>
          <p className="text-muted-foreground max-w-xl mx-auto mb-8">
            Join thousands of players competing daily. Sign up for free and start your quiz journey today!
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            {!user ? (
              <>
                <Link href="/auth/signup">
                  <Button size="lg" className="bg-primary hover:bg-primary/90 glow-primary text-lg px-8 py-6">
                    Create Free Account
                    <Icon name="arrow-right" className="ml-2" size={20} />
                  </Button>
                </Link>
                <Link href="/auth/signin">
                  <Button size="lg" variant="ghost" className="text-foreground hover:bg-muted text-lg px-8 py-6">
                    Sign In
                  </Button>
                </Link>
              </>
            ) : (
              <Link href="/dashboard">
                <Button size="lg" className="bg-primary hover:bg-primary/90 glow-primary text-lg px-8 py-6">
                  Go to Dashboard
                  <Icon name="arrow-right" className="ml-2" size={20} />
                </Button>
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
