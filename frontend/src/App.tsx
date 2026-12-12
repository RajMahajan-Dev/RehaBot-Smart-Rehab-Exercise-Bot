import { useState } from "react";
import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/components/ThemeProvider";
import Home from "@/pages/Home";
import { DemoLogin } from "@/components/DemoLogin";
import NotFound from "@/pages/not-found";

function Router() {
  const [isDemoLoggedIn, setIsDemoLoggedIn] = useState(
    () => sessionStorage.getItem("rehabot-demo-auth") === "1"
  );

  if (!isDemoLoggedIn) {
    return (
      <DemoLogin
        onLogin={() => {
          sessionStorage.setItem("rehabot-demo-auth", "1");
          setIsDemoLoggedIn(true);
        }}
      />
    );
  }

  const handleLogout = () => {
    sessionStorage.removeItem("rehabot-demo-auth");
    setIsDemoLoggedIn(false);
  };

  return (
    <Switch>
      <Route path="/">
        <Home onLogout={handleLogout} />
      </Route>
      <Route component={NotFound} />
    </Switch>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider defaultTheme="dark">
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}
