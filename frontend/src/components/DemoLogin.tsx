import { useState } from "react";
import { Heart, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";

// Demo gate for recruiters. This is intentionally public, not real
// account security: the credentials are shown on the login screen.
export const DEMO_ID = "demo@rehabot.app";
export const DEMO_PASSWORD = "rehabot123";

export function DemoLogin({ onLogin }: { onLogin: () => void }) {
  const [id, setId] = useState("");
  const [password, setPassword] = useState("");
  const { toast } = useToast();

  const handleLogin = () => {
    if (id.trim().toLowerCase() === DEMO_ID && password === DEMO_PASSWORD) {
      onLogin();
    } else {
      toast({
        title: "Wrong demo credentials",
        description: "Use the demo ID and password shown below.",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-6 py-12 bg-gradient-to-b from-background via-background to-card">
      <Card className="w-full max-w-md p-8 backdrop-blur-xl bg-card/95 border-card-border shadow-xl">
        <div className="flex flex-col items-center text-center mb-6">
          <div className="h-14 w-14 rounded-2xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center mb-4">
            <Heart className="h-7 w-7 text-white" />
          </div>
          <h1 className="text-2xl font-bold mb-2">RehaBot: AI for Recovery</h1>
          <p className="text-sm text-muted-foreground">
            AI-generated rehabilitation routines, tailored to injury, mobility and goals.
            Sign in with the demo account to try it.
          </p>
        </div>

        <div className="space-y-4">
          <div>
            <Label htmlFor="demo-id">Demo ID</Label>
            <Input
              id="demo-id"
              placeholder={DEMO_ID}
              value={id}
              onChange={(e) => setId(e.target.value)}
              className="mt-2"
              data-testid="input-demo-id"
            />
          </div>
          <div>
            <Label htmlFor="demo-password">Password</Label>
            <Input
              id="demo-password"
              type="password"
              placeholder={DEMO_PASSWORD}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleLogin()}
              className="mt-2"
              data-testid="input-demo-password"
            />
          </div>
          <Button className="w-full" onClick={handleLogin} data-testid="button-demo-login">
            <Sparkles className="mr-2 h-4 w-4" />
            Sign in
          </Button>
          <Button
            variant="outline"
            className="w-full"
            onClick={() => {
              setId(DEMO_ID);
              setPassword(DEMO_PASSWORD);
              onLogin();
            }}
            data-testid="button-demo-one-click"
          >
            One-click demo login
          </Button>
          <p className="text-center text-sm text-muted-foreground">
            Demo ID: <span className="font-medium text-foreground">{DEMO_ID}</span>
            <br />
            Password: <span className="font-medium text-foreground">{DEMO_PASSWORD}</span>
          </p>
          <p className="text-center text-xs text-muted-foreground">
            Demo only. Generated routines are general wellness guidance, not medical advice.
          </p>
        </div>
      </Card>
    </div>
  );
}
