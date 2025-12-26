import {
  Brain,
  Trophy,
  Zap,
  Users,
  Star,
  Flame,
  Clock,
  Target,
  Medal,
  Crown,
  Sparkles,
  ChevronRight,
  ArrowRight,
  Play,
  Check,
  X,
  Menu,
  LogOut,
  User,
  Settings,
  LayoutDashboard,
  BookOpen,
  Beaker,
  Landmark,
  Film,
  Cpu,
  Globe,
  Plus,
  Trash2,
  Edit,
  Eye,
  EyeOff,
  Mail,
  Lock,
  Type,
  type LucideIcon,
} from "lucide-react"

const icons: Record<string, LucideIcon> = {
  brain: Brain,
  trophy: Trophy,
  zap: Zap,
  users: Users,
  star: Star,
  flame: Flame,
  clock: Clock,
  target: Target,
  medal: Medal,
  crown: Crown,
  sparkles: Sparkles,
  "chevron-right": ChevronRight,
  "arrow-right": ArrowRight,
  play: Play,
  check: Check,
  x: X,
  menu: Menu,
  "log-out": LogOut,
  user: User,
  settings: Settings,
  dashboard: LayoutDashboard,
  "book-open": BookOpen,
  flask: Beaker,
  landmark: Landmark,
  film: Film,
  cpu: Cpu,
  globe: Globe,
  plus: Plus,
  trash: Trash2,
  edit: Edit,
  eye: Eye,
  "eye-off": EyeOff,
  mail: Mail,
  lock: Lock,
  type: Type,
}

interface IconProps {
  name: string
  className?: string
  size?: number
  color?: string
}

export function Icon({ name, className, size = 24, color }: IconProps) {
  const IconComponent = icons[name] || Brain
  return <IconComponent className={className} size={size} color={color} />
}
