import {
  Activity, Ear, Calendar, Stethoscope, BookOpen, MonitorPlay, Monitor, Bus, Scissors, Printer, Flame,
  Grid3x3, Gift, Palette, Wrench, WashingMachine, Trophy, Music, GraduationCap, Shirt, Utensils, Heart,
  Building2, ShieldCheck, Sun, Droplets, Briefcase, Footprints, Users, HandHeart, Handshake, Medal,
  type LucideProps,
} from "lucide-react";

const icons = {
  activity: Activity, ear: Ear, calendar: Calendar, stethoscope: Stethoscope, book: BookOpen,
  monitorPlay: MonitorPlay, monitor: Monitor, bus: Bus, scissors: Scissors, printer: Printer, flame: Flame,
  grid: Grid3x3, gift: Gift, palette: Palette, wrench: Wrench, washing: WashingMachine, trophy: Trophy,
  music: Music, graduation: GraduationCap, shirt: Shirt, utensils: Utensils, heart: Heart, building: Building2,
  shield: ShieldCheck, sun: Sun, droplets: Droplets, briefcase: Briefcase, footprints: Footprints, users: Users,
  handHeart: HandHeart, handshake: Handshake, medal: Medal,
} as const;

export type IconName = keyof typeof icons;

export function Icon({ name, ...props }: { name: IconName } & LucideProps) {
  const C = icons[name];
  return <C aria-hidden="true" strokeWidth={1.75} {...props} />;
}
