import { Icon } from "@/components/ui/icon"

const steps = [
  {
    step: "1",
    title: "Sign Up & Choose",
    description: "Create your free account and browse through our extensive collection of quizzes across multiple genres and difficulty levels.",
    icon: "user-plus",
  },
  {
    step: "2",
    title: "Take the Quiz",
    description: "Answer questions within the time limit, earn points for correct answers, and climb the leaderboards.",
    icon: "play-circle",
  },
  {
    step: "3",
    title: "Compete & Learn",
    description: "Track your progress, maintain streaks, unlock badges, and compete with players worldwide while expanding your knowledge.",
    icon: "trophy",
  },
]

export function HowItWorksSection() {
  return (
    <section className="py-24 relative">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] rounded-full bg-secondary/5 blur-[120px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">How It Works</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Get started with QuizMaster in just three simple steps and begin your journey to becoming a quiz champion.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="text-center group">
              <div className="relative">
                {/* Step number */}
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary text-primary-foreground text-xl font-bold mb-6 group-hover:scale-110 transition-transform">
                  {step.step}
                </div>
                {/* Connecting line */}
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-8 left-full w-full h-0.5 bg-primary/30 -translate-y-1/2" />
                )}
              </div>
              <div className="glass rounded-2xl p-6">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10 mb-4">
                  <Icon name={step.icon} className="text-primary" size={24} />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2">{step.title}</h3>
                <p className="text-muted-foreground">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}