import { Icon } from "@/components/ui/icon"

const features = [
  {
    icon: "brain",
    title: "Multiple Genres",
    description: "From Science to Sports, explore quizzes across 6 diverse categories.",
    color: "text-primary",
    bgColor: "bg-primary/10",
  },
  {
    icon: "trophy",
    title: "Global Leaderboards",
    description: "Compete with players worldwide and climb the rankings to become #1.",
    color: "text-yellow-500",
    bgColor: "bg-yellow-500/10",
  },
  {
    icon: "flame",
    title: "Hot Quizzes",
    description: "Daily, weekly, and monthly challenges with bonus point multipliers.",
    color: "text-orange-500",
    bgColor: "bg-orange-500/10",
  },
  {
    icon: "zap",
    title: "XP & Leveling",
    description: "Earn experience points, level up, and unlock exclusive badges.",
    color: "text-accent",
    bgColor: "bg-accent/10",
  },
  {
    icon: "target",
    title: "Streak System",
    description: "Maintain daily streaks for bonus rewards and special achievements.",
    color: "text-secondary",
    bgColor: "bg-secondary/10",
  },
  {
    icon: "users",
    title: "Community",
    description: "Join a thriving community of knowledge seekers and quiz enthusiasts.",
    color: "text-pink-500",
    bgColor: "bg-pink-500/10",
  },
]

export function FeaturesSection() {
  return (
    <section className="py-24 relative">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] rounded-full bg-primary/5 blur-[120px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">Why Choose QuizMaster?</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Everything you need for an engaging quiz experience, all in one platform.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="glass rounded-2xl p-6 hover:border-primary/30 transition-all duration-300 group"
            >
              <div
                className={`inline-flex items-center justify-center w-12 h-12 rounded-xl ${feature.bgColor} mb-4 group-hover:scale-110 transition-transform`}
              >
                <Icon name={feature.icon} className={feature.color} size={24} />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">{feature.title}</h3>
              <p className="text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
