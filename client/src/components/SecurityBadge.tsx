import { Lock, Eye, Shield } from "lucide-react";

interface SecurityBadgeProps {
  type: "encrypted" | "anonymous" | "secure";
  text: string;
}

export function SecurityBadge({ type, text }: SecurityBadgeProps) {
  const icons = {
    encrypted: Lock,
    anonymous: Eye,
    secure: Shield,
  };

  const Icon = icons[type];

  return (
    <div className="inline-flex items-center gap-2 rounded-md bg-primary/10 px-3 py-1.5 text-sm text-primary">
      <Icon className="h-4 w-4" />
      <span className="font-medium">{text}</span>
    </div>
  );
}
