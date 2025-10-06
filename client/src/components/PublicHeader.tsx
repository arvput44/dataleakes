import { Shield } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export function PublicHeader() {
  return (
    <header className="border-b border-border bg-background">
      <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Shield className="h-8 w-8 text-primary" />
            <div>
              <h1 className="text-xl font-semibold tracking-tight text-foreground">
                SecureLeak
              </h1>
              <p className="text-xs text-muted-foreground">Anonymous Reporting Platform</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <Select defaultValue="en">
              <SelectTrigger className="w-32" data-testid="select-language">
                <SelectValue placeholder="Language" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="en">English</SelectItem>
                <SelectItem value="es">Español</SelectItem>
                <SelectItem value="fr">Français</SelectItem>
                <SelectItem value="de">Deutsch</SelectItem>
              </SelectContent>
            </Select>
            
            <Button
              variant="ghost"
              size="sm"
              data-testid="link-admin"
              onClick={() => console.log('Navigate to admin')}
            >
              Admin Login
            </Button>

            <ThemeToggle />
          </div>
        </div>
      </div>
    </header>
  );
}
