import RotatingEarth from "@/components/ui/wireframe-dotted-globe"

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen grid grid-cols-1 md:grid-cols-2 bg-black text-white">
      {/* LEFT: Globe (Hidden on Mobile) */}
      <div className="hidden md:flex items-center justify-center relative">
        <RotatingEarth width={448} height={448} className="opacity-90" />
      </div>

      {/* RIGHT: Auth Form */}
      <div className="flex items-center justify-center px-6">
        <div className="w-full max-w-md">
          {children}
        </div>
      </div>
    </div>
  )
}