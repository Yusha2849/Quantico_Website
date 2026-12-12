import {
  Award,
  BatteryCharging,
  Bell,
  Building2,
  Camera,
  CheckCircle2,
  ClipboardList,
  DoorOpen,
  Headphones,
  KeyRound,
  Lock,
  MessageSquare,
  PhoneCall,
  ShieldAlert,
  ShieldCheck,
  Smartphone,
  Tv,
  Users,
  Wifi,
  Wrench,
  Zap,
} from 'lucide-react';

interface ServiceIconProps {
  name: string;
  className?: string;
}

export function ServiceIcon({ name, className = 'w-6 h-6' }: ServiceIconProps) {
  switch (name) {
    case 'camera':
      return <Camera className={className} aria-hidden="true" />;
    case 'bell':
      return <Bell className={className} aria-hidden="true" />;
    case 'keyRound':
      return <KeyRound className={className} aria-hidden="true" />;
    case 'lock':
      return <Lock className={className} aria-hidden="true" />;
    case 'zap':
      return <Zap className={className} aria-hidden="true" />;
    case 'doorOpen':
      return <DoorOpen className={className} aria-hidden="true" />;
    case 'phoneCall':
      return <PhoneCall className={className} aria-hidden="true" />;
    case 'wifi':
      return <Wifi className={className} aria-hidden="true" />;
    case 'tv':
      return <Tv className={className} aria-hidden="true" />;
    case 'shieldCheck':
      return <ShieldCheck className={className} aria-hidden="true" />;
    case 'wrench':
      return <Wrench className={className} aria-hidden="true" />;
    case 'headphones':
      return <Headphones className={className} aria-hidden="true" />;
    case 'building':
      return <Building2 className={className} aria-hidden="true" />;
    case 'batteryCharging':
      return <BatteryCharging className={className} aria-hidden="true" />;
    case 'award':
      return <Award className={className} aria-hidden="true" />;
    case 'smartphone':
      return <Smartphone className={className} aria-hidden="true" />;
    case 'messageSquare':
      return <MessageSquare className={className} aria-hidden="true" />;
    case 'clipboardList':
      return <ClipboardList className={className} aria-hidden="true" />;
    case 'shieldAlert':
      return <ShieldAlert className={className} aria-hidden="true" />;
    case 'users':
      return <Users className={className} aria-hidden="true" />;
    case 'checkCircle':
      return <CheckCircle2 className={className} aria-hidden="true" />;
    default:
      return <ShieldCheck className={className} aria-hidden="true" />;
  }
}
