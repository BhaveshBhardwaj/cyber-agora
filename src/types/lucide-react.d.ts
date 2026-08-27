declare module 'lucide-react' {
  import * as React from 'react';
  export interface LucideProps extends React.SVGProps<SVGSVGElement> {
    size?: string | number;
    color?: string;
    strokeWidth?: string | number;
    className?: string;
    fill?: string;
  }
  export type LucideIcon = React.ForwardRefExoticComponent<LucideProps & React.RefAttributes<SVGSVGElement>>;

  export const Swords: LucideIcon;
  export const Key: LucideIcon;
  export const RotateCcw: LucideIcon;
  export const Scale: LucideIcon;
  export const HelpCircle: LucideIcon;
  export const X: LucideIcon;
  export const Sparkles: LucideIcon;
  export const UserCheck: LucideIcon;
  export const Plus: LucideIcon;
  export const UserPlus: LucideIcon;
  export const Trash2: LucideIcon;
  export const Edit2: LucideIcon;
  export const ShieldAlert: LucideIcon;
  export const BookOpen: LucideIcon;
  export const Sliders: LucideIcon;
  export const Volume2: LucideIcon;
  export const VolumeX: LucideIcon;
  export const Volume1: LucideIcon;
  export const AlertTriangle: LucideIcon;
  export const Quote: LucideIcon;
  export const CheckCircle2: LucideIcon;
  export const MessageSquare: LucideIcon;
  export const Play: LucideIcon;
  export const Pause: LucideIcon;
  export const SkipForward: LucideIcon;
  export const FastForward: LucideIcon;
  export const Trophy: LucideIcon;
  export const Award: LucideIcon;
  export const Download: LucideIcon;
  export const Copy: LucideIcon;
  export const Check: LucideIcon;
  export const AlertCircle: LucideIcon;
  export const Info: LucideIcon;
  export const ShieldCheck: LucideIcon;
  export const Users: LucideIcon;
  export const Lightbulb: LucideIcon;
  export const Microscope: LucideIcon;
  export const Database: LucideIcon;
  export const XCircle: LucideIcon;
  export const ChevronDown: LucideIcon;
  export const ChevronUp: LucideIcon;
  export const Maximize2: LucideIcon;
  export const Minimize2: LucideIcon;
  const icons: Record<string, LucideIcon>;
  export default icons;
}
