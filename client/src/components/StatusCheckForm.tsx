import { useState } from "react";
import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export function StatusCheckForm() {
  const [token, setToken] = useState("");
  const [result, setResult] = useState<{
    status: string;
    submittedAt: string;
    lastUpdate: string;
  } | null>(null);

  const handleCheck = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate status check
    setResult({
      status: "in-progress",
      submittedAt: "2024-01-15 14:30:00 UTC",
      lastUpdate: "2024-01-16 09:15:00 UTC",
    });
  };

  const getStatusBadge = (status: string) => {
    const variants = {
      new: { variant: "default" as const, label: "New" },
      "in-progress": { variant: "secondary" as const, label: "In Progress" },
      closed: { variant: "outline" as const, label: "Closed" },
    };

    const config = variants[status as keyof typeof variants] || variants.new;
    return <Badge variant={config.variant}>{config.label}</Badge>;
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="space-y-2">
        <h2 className="text-2xl font-semibold tracking-tight">Check Report Status</h2>
        <p className="text-muted-foreground">
          Enter your access token to view the status of your report.
        </p>
      </div>

      <form onSubmit={handleCheck} className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="access-token">Access Token</Label>
          <div className="flex gap-2">
            <Input
              id="access-token"
              data-testid="input-access-token"
              placeholder="SR-XXXXXXXXXX"
              className="font-mono"
              value={token}
              onChange={(e) => setToken(e.target.value)}
              required
            />
            <Button type="submit" data-testid="button-check-status">
              <Search className="h-4 w-4 mr-2" />
              Check
            </Button>
          </div>
        </div>
      </form>

      {result && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span>Report Status</span>
              {getStatusBadge(result.status)}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Submitted</p>
                <p className="text-base">{result.submittedAt}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">Last Updated</p>
                <p className="text-base">{result.lastUpdate}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">Status Note</p>
                <p className="text-sm">
                  Your report is being reviewed by our team. You will be notified of any updates.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
