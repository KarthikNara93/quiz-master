"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Icon } from "@/components/ui/icon"
import { useAuth } from "@/lib/auth-context"

export function HeroSection() {
  const { user } = useAuth()

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Background effects */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 -left-32 w-96 h-96 rounded-full bg-primary/20 blur-[120px]" />
        <div className="absolute bottom-1/4 -right-32 w-96 h-96 rounded-full bg-secondary/20 blur-[120px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-accent/10 blur-[150px]" />
      </div>

      {/* Floating elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-32 left-[10%] animate-float" style={{ animationDelay: "0s" }}>
          <div className="glass rounded-2xl p-4 glow-primary">
            <Icon name="brain" className="text-primary" size={32} />
          </div>
        </div>
        <div className="absolute top-48 right-[15%] animate-float" style={{ animationDelay: "1s" }}>
          <div className="glass rounded-2xl p-4 glow-secondary">
            <Icon name="trophy" className="text-secondary" size={32} />
          </div>
        </div>
        <div className="absolute bottom-32 left-[20%] animate-float" style={{ animationDelay: "2s" }}>
          <div className="glass rounded-2xl p-4 glow-accent">
            <Icon name="zap" className="text-accent" size={32} />
          </div>
        </div>
        <div className="absolute bottom-48 right-[10%] animate-float" style={{ animationDelay: "0.5s" }}>
          <div className="glass rounded-2xl p-4">
            <Icon name="star" className="text-yellow-400" size={32} />
          </div>
        </div>
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex items-center gap-2 rounded-full glass px-4 py-2 mb-8">
          <Icon name="sparkles" className="text-primary" size={16} />
          <span className="text-sm text-muted-foreground">Over 1,000+ quizzes across 6 genres</span>
        </div>

        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-foreground mb-6 text-balance">
          Test Your Knowledge, <span className="text-primary text-glow">Compete</span> with the{" "}
          <span className="text-secondary">World</span>
        </h1>

        <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 text-pretty">
          Challenge yourself with daily quizzes, climb the leaderboards, and earn badges as you master topics from
          science to sports. Join thousands of quiz enthusiasts today.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          {user ? (
            <>
              <Link href="/dashboard">
                <Button size="lg" className="bg-primary hover:bg-primary/90 glow-primary text-lg px-8 py-6">
                  <Icon name="dashboard" className="mr-2" size={20} />
                  Go to Dashboard
                </Button>
              </Link>
              <Link href="/genres">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-primary/50 text-foreground hover:bg-primary/10 text-lg px-8 py-6 bg-transparent"
                >
                  <Icon name="play" className="mr-2" size={20} />
                  Start a Quiz
                </Button>
              </Link>
            </>
          ) : (
            <>
              <Link href="/auth/signup">
                <Button size="lg" className="bg-primary hover:bg-primary/90 glow-primary text-lg px-8 py-6">
                  Get Started Free
                  <Icon name="arrow-right" className="ml-2" size={20} />
                </Button>
              </Link>
              <Link href="/auth/signin">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-primary/50 text-foreground hover:bg-primary/10 text-lg px-8 py-6 bg-transparent"
                >
                  <Icon name="log-in" className="mr-2" size={20} />
                  Sign In
                </Button>
              </Link>
            </>
          )}
        </div>

        {/* Stats */}
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { value: "50K+", label: "Active Players" },
            { value: "1000+", label: "Quizzes" },
            { value: "6", label: "Genres" },
            { value: "10M+", label: "Questions Answered" },
          ].map((stat, index) => (
            <div key={index} className="glass rounded-2xl p-6">
              <div className="text-3xl sm:text-4xl font-bold text-primary mb-1">{stat.value}</div>
              <div className="text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
