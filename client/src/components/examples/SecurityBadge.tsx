import { SecurityBadge } from '../SecurityBadge';

export default function SecurityBadgeExample() {
  return (
    <div className="flex flex-wrap gap-4">
      <SecurityBadge type="encrypted" text="End-to-end encrypted" />
      <SecurityBadge type="anonymous" text="No IP addresses logged" />
      <SecurityBadge type="secure" text="Secure submission" />
    </div>
  );
}
