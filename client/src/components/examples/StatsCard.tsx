import { StatsCard } from '../StatsCard';
import { Inbox, TrendingUp, CheckCircle2, Clock } from 'lucide-react';

export default function StatsCardExample() {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <StatsCard
        title="Total Reports"
        value={145}
        icon={Inbox}
        trend={{ value: 12, isPositive: true }}
      />
      <StatsCard
        title="New Reports"
        value={23}
        icon={TrendingUp}
        trend={{ value: 5, isPositive: true }}
      />
      <StatsCard
        title="In Progress"
        value={18}
        icon={Clock}
        trend={{ value: -8, isPositive: false }}
      />
      <StatsCard
        title="Closed"
        value={104}
        icon={CheckCircle2}
        trend={{ value: 15, isPositive: true }}
      />
    </div>
  );
}
