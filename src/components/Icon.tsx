import {
  Camera,
  CarFront,
  Check,
  Clock3,
  CreditCard,
  Gauge,
  Hammer,
  MapPin,
  MessageCircle,
  Navigation,
  Palette,
  ScanSearch,
  ShieldCheck,
  Sparkles,
  SprayCan,
  Wrench,
  type LucideIcon,
} from 'lucide-react';
import type { IconName } from '../config/siteData';
import { BrandIcon, type BrandIconName } from './BrandIcon';

type BrandName = BrandIconName;

const registry: Record<Exclude<IconName, BrandName>, LucideIcon> = {
  spray: SprayCan,
  car: CarFront,
  hammer: Hammer,
  sparkles: Sparkles,
  wrench: Wrench,
  gauge: Gauge,
  palette: Palette,
  creditCard: CreditCard,
  camera: Camera,
  scan: ScanSearch,
  message: MessageCircle,
  shield: ShieldCheck,
  mapPin: MapPin,
  route: Navigation,
  clock: Clock3,
  check: Check,
};

interface IconProps {
  name: IconName;
  size?: number | string;
  strokeWidth?: number;
  className?: string;
}

/** Один вход для всех иконок: Lucy для UI + брендовые глифы. */
export function Icon({ name, size = 20, strokeWidth = 1.8, className = '' }: IconProps) {
  if (name === 'whatsapp' || name === 'instagram' || name === 'tiktok') {
    return <BrandIcon name={name} size={size} className={className} />;
  }

  const Component = registry[name];
  return (
    <Component
      size={size}
      strokeWidth={strokeWidth}
      className={className}
      aria-hidden="true"
    />
  );
}
