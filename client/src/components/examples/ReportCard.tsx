import { ReportCard } from '../ReportCard';

export default function ReportCardExample() {
  return (
    <div className="space-y-4 max-w-2xl">
      <ReportCard
        id="SR001"
        status="new"
        preview="Confidential information regarding financial irregularities discovered in Q4 2023. Multiple transactions appear to be unaccounted for..."
        timestamp="2 hours ago"
        filesCount={3}
      />
      <ReportCard
        id="SR002"
        status="in-progress"
        preview="Safety concerns in manufacturing facility. Workers are not provided with adequate protective equipment..."
        timestamp="1 day ago"
        filesCount={1}
      />
      <ReportCard
        id="SR003"
        status="closed"
        preview="Workplace harassment incident that occurred on January 10th involving senior management..."
        timestamp="5 days ago"
      />
    </div>
  );
}
