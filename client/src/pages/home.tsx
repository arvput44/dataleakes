import { PublicHeader } from "@/components/PublicHeader";
import { ReportSubmissionForm } from "@/components/ReportSubmissionForm";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { StatusCheckForm } from "@/components/StatusCheckForm";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <PublicHeader />
      
      <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <Tabs defaultValue="submit" className="space-y-8">
          <div className="flex justify-center">
            <TabsList className="grid w-full max-w-md grid-cols-2">
              <TabsTrigger value="submit" data-testid="tab-submit">
                Submit Report
              </TabsTrigger>
              <TabsTrigger value="check" data-testid="tab-check">
                Check Status
              </TabsTrigger>
            </TabsList>
          </div>

          <TabsContent value="submit" className="space-y-8">
            <ReportSubmissionForm />
          </TabsContent>

          <TabsContent value="check" className="space-y-8">
            <StatusCheckForm />
          </TabsContent>
        </Tabs>

        <footer className="mt-16 border-t border-border pt-8">
          <div className="grid gap-8 md:grid-cols-3">
            <div className="space-y-2">
              <h3 className="font-semibold">Security</h3>
              <p className="text-sm text-muted-foreground">
                All reports are encrypted end-to-end. Your identity is protected.
              </p>
            </div>
            <div className="space-y-2">
              <h3 className="font-semibold">Privacy</h3>
              <p className="text-sm text-muted-foreground">
                We do not log IP addresses or track user sessions.
              </p>
            </div>
            <div className="space-y-2">
              <h3 className="font-semibold">Open Source</h3>
              <p className="text-sm text-muted-foreground">
                Built with transparency. AGPLv3 licensed.
              </p>
            </div>
          </div>
          <div className="mt-8 text-center text-sm text-muted-foreground">
            <p>© 2024 SecureLeak. Powered by open-source security.</p>
          </div>
        </footer>
      </main>
    </div>
  );
}
