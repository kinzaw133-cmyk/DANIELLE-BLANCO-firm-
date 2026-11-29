import {
  Scale,
  Briefcase,
  Shield,
  Cpu,
  Building2,
  HeartHandshake,
} from "lucide-react";

export default function PracticeIcon({ name, size = 20 }) {
  switch (name) {
    case "scales":
      return <Scale size={size} strokeWidth={1.9} aria-hidden="true" />;
    case "briefcase":
      return <Briefcase size={size} strokeWidth={1.9} aria-hidden="true" />;
    case "shield":
      return <Shield size={size} strokeWidth={1.9} aria-hidden="true" />;
    case "cpu":
      return <Cpu size={size} strokeWidth={1.9} aria-hidden="true" />;
    case "building":
      return <Building2 size={size} strokeWidth={1.9} aria-hidden="true" />;
    default:
      return <HeartHandshake size={size} strokeWidth={1.9} aria-hidden="true" />;
  }
}
