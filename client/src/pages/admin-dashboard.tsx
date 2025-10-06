import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/app-sidebar";
import { ThemeToggle } from "@/components/ThemeToggle";
import { StatsCard } from "@/components/StatsCard";
import { ReportCard } from "@/components/ReportCard";
import { Inbox, TrendingUp, CheckCircle2, Clock, Search, Filter } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function AdminDashboard() {
  const style = {
    "--sidebar-width": "16rem",
  };

  return (
    <SidebarProvider style={style as React.CSSProperties}>
      <div className="flex h-screen w-full">
        <AppSidebar />
        <div className="flex flex-col flex-1 overflow-hidden">
          <header className="flex items-center justify-between gap-4 border-b border-border p-4">
            <div className="flex items-center gap-2">
              <SidebarTrigger data-testid="button-sidebar-toggle" />
              <h1 className="text-lg font-semibold">Reports Dashboard</h1>
            </div>
            <ThemeToggle />
          </header>

          <main className="flex-1 overflow-y-auto p-6 space-y-6">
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

            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <h2 className="text-xl font-semibold">Recent Reports</h2>
              
              <div className="flex flex-wrap gap-2">
                <div className="relative flex-1 sm:flex-initial sm:w-64">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    placeholder="Search reports..."
                    className="pl-9"
                    data-testid="input-search"
                  />
                </div>
                
                <Select defaultValue="all">
                  <SelectTrigger className="w-32" data-testid="select-filter">
                    <Filter className="h-4 w-4 mr-2" />
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="new">New</SelectItem>
                    <SelectItem value="in-progress">In Progress</SelectItem>
                    <SelectItem value="closed">Closed</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <ReportCard
                id="SR024"
                status="new"
                preview="Confidential information regarding financial irregularities discovered in Q4 2023. Multiple transactions appear to be unaccounted for in the annual audit report. Attachments include spreadsheets and email correspondence."
                timestamp="2 hours ago"
                filesCount={3}
              />
              <ReportCard
                id="SR023"
                status="new"
                preview="Safety concerns in manufacturing facility. Workers are not provided with adequate protective equipment despite repeated requests to management. Situation has been ongoing for several months."
                timestamp="5 hours ago"
                filesCount={1}
              />
              <ReportCard
                id="SR022"
                status="in-progress"
                preview="Workplace harassment incident that occurred on January 10th involving senior management. Multiple witnesses can corroborate the events. HR has been notified but no action has been taken."
                timestamp="1 day ago"
              />
              <ReportCard
                id="SR021"
                status="in-progress"
                preview="Environmental compliance violations observed at the northern production site. Waste disposal procedures do not follow regulatory guidelines. Evidence includes photos and internal memos."
                timestamp="2 days ago"
                filesCount={5}
              />
              <ReportCard
                id="SR020"
                status="closed"
                preview="Data privacy breach affecting customer information. Unauthorized access to customer database was detected on January 5th. IT department has been investigating but communication has been limited."
                timestamp="5 days ago"
                filesCount={2}
              />
              <ReportCard
                id="SR019"
                status="closed"
                preview="Procurement irregularities in vendor selection process. Contract was awarded without proper competitive bidding procedures. Financial impact estimated at over $500,000."
                timestamp="1 week ago"
              />
            </div>

            <div className="flex justify-center pt-4">
              <Button variant="outline" data-testid="button-load-more">
                Load More Reports
              </Button>
            </div>
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}
