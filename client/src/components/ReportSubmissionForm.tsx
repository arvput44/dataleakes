import { useState } from "react";
import { Upload, FileText, X, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { SecurityBadge } from "./SecurityBadge";
import { Progress } from "@/components/ui/progress";

export function ReportSubmissionForm() {
  const [content, setContent] = useState("");
  const [files, setFiles] = useState<Array<{ name: string; size: number }>>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [accessToken, setAccessToken] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate submission
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setAccessToken("SR-" + Math.random().toString(36).substring(2, 15).toUpperCase());
    }, 2000);
  };

  const handleFileAdd = () => {
    const newFile = {
      name: `document-${files.length + 1}.pdf`,
      size: Math.floor(Math.random() * 5000000) + 100000,
    };
    setFiles([...files, newFile]);
  };

  const handleFileRemove = (index: number) => {
    setFiles(files.filter((_, i) => i !== index));
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
  };

  if (isSuccess) {
    return (
      <Card className="p-8 max-w-2xl mx-auto">
        <div className="text-center space-y-6">
          <div className="flex justify-center">
            <div className="rounded-full bg-success/10 p-4">
              <CheckCircle2 className="h-12 w-12 text-success" />
            </div>
          </div>
          
          <div className="space-y-2">
            <h2 className="text-2xl font-semibold">Report Submitted Successfully</h2>
            <p className="text-muted-foreground">
              Your report has been securely submitted and encrypted.
            </p>
          </div>

          <Card className="p-6 bg-muted/50 border-2 border-primary/20">
            <div className="space-y-4">
              <div className="space-y-2">
                <Label className="text-sm font-medium">Your Access Token</Label>
                <p className="text-xs text-muted-foreground">
                  Save this token to check the status of your report. It will only be shown once.
                </p>
              </div>
              
              <div className="flex items-center gap-2">
                <code className="flex-1 rounded-md bg-background px-4 py-3 font-mono text-lg font-semibold tracking-wider text-foreground border">
                  {accessToken}
                </code>
                <Button
                  size="sm"
                  onClick={() => {
                    navigator.clipboard.writeText(accessToken);
                    console.log('Token copied');
                  }}
                  data-testid="button-copy-token"
                >
                  Copy
                </Button>
              </div>

              <div className="rounded-md bg-warning/10 border border-warning/20 p-3">
                <p className="text-sm text-warning-foreground">
                  <strong>Important:</strong> Store this token securely. You cannot retrieve it later.
                </p>
              </div>
            </div>
          </Card>

          <Button
            variant="outline"
            onClick={() => {
              setIsSuccess(false);
              setContent("");
              setFiles([]);
              setAccessToken("");
            }}
            data-testid="button-submit-another"
          >
            Submit Another Report
          </Button>
        </div>
      </Card>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-2xl mx-auto space-y-8">
      <div className="space-y-4">
        <div className="space-y-2">
          <h2 className="text-2xl font-semibold tracking-tight">Submit a Secure Report</h2>
          <p className="text-muted-foreground">
            Your submission is anonymous and encrypted. We do not track IP addresses or any identifying information.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <SecurityBadge type="encrypted" text="End-to-end encrypted" />
          <SecurityBadge type="anonymous" text="No IP logging" />
          <SecurityBadge type="secure" text="Tor compatible" />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="report-content" className="text-base font-medium">
          Report Details
        </Label>
        <p className="text-sm text-muted-foreground">
          Describe the issue you want to report. Include as much detail as possible.
        </p>
        <Textarea
          id="report-content"
          data-testid="input-report-content"
          placeholder="Enter your report here..."
          className="min-h-40 resize-none"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          required
        />
        <p className="text-xs text-muted-foreground">
          {content.length} characters
        </p>
      </div>

      <div className="space-y-4">
        <div className="space-y-2">
          <Label className="text-base font-medium">Attachments (Optional)</Label>
          <p className="text-sm text-muted-foreground">
            Upload supporting documents. All metadata will be stripped for your protection.
          </p>
        </div>

        <div
          className="rounded-lg border-2 border-dashed border-border bg-muted/30 p-8 text-center hover-elevate cursor-pointer"
          onClick={handleFileAdd}
          data-testid="button-file-upload"
        >
          <Upload className="mx-auto h-10 w-10 text-muted-foreground" />
          <p className="mt-2 text-sm font-medium">Click to upload files</p>
          <p className="text-xs text-muted-foreground">PDF, DOC, JPG up to 50MB</p>
        </div>

        {files.length > 0 && (
          <div className="space-y-2">
            {files.map((file, index) => (
              <div
                key={index}
                className="flex items-center gap-3 rounded-md border border-border bg-card p-3"
              >
                <FileText className="h-5 w-5 text-muted-foreground" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">{file.name}</p>
                  <p className="text-xs text-muted-foreground">{formatFileSize(file.size)}</p>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => handleFileRemove(index)}
                  data-testid={`button-remove-file-${index}`}
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            ))}
          </div>
        )}
      </div>

      {isSubmitting && (
        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Encrypting and submitting...</span>
            <span className="font-medium">65%</span>
          </div>
          <Progress value={65} />
        </div>
      )}

      <Button
        type="submit"
        size="lg"
        className="w-full"
        disabled={!content || isSubmitting}
        data-testid="button-submit-report"
      >
        {isSubmitting ? "Submitting..." : "Submit Secure Report"}
      </Button>

      <p className="text-xs text-center text-muted-foreground">
        By submitting, you agree that this report is truthful to the best of your knowledge.
      </p>
    </form>
  );
}
