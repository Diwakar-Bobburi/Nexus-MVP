"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import Link from "next/link";
import { Gamepad2, ArrowLeft } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

export default function LoginPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const { login } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    const formData = new FormData(e.currentTarget as HTMLFormElement);
    const email = formData.get("email");
    const password = formData.get("password");

    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Login failed");
      }

      // Success
      login(data.user);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 relative overflow-hidden">
      {/* Dynamic Background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-primary/20 via-background to-background z-0" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-secondary/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="z-10 w-full max-w-md relative">
        <div className="mb-8 text-center">
          <Link href="/" className="inline-flex items-center gap-2 mb-8 text-muted-foreground hover:text-primary transition-colors">
            <ArrowLeft className="h-4 w-4" /> Back to Home
          </Link>
          <div className="flex flex-col items-center justify-center gap-4 mb-2">
            <div className="bg-gradient-to-br from-primary to-secondary p-3 rounded-2xl shadow-lg shadow-primary/20">
              <Gamepad2 className="h-8 w-8 text-white" />
            </div>
            <span className="text-3xl font-bold tracking-tight text-gradient">NEXUS</span>
          </div>
        </div>

        <Card className="glass-card border-white/10">
          <CardHeader className="space-y-1 text-center pb-8">
            <CardTitle className="text-2xl font-bold">Welcome Back</CardTitle>
            <CardDescription className="text-base">Enter your credentials to access your dashboard.</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-5">
              {error && (
                <div className="p-3 text-sm text-red-400 bg-red-500/10 border border-red-500/20 rounded-md">
                  {error}
                </div>
              )}
              <div className="space-y-2">
                <label htmlFor="email" className="text-sm font-medium ml-1">Email</label>
                <Input id="email" name="email" type="email" placeholder="player@nexus.gg" required className="bg-black/20 border-white/10 focus:border-primary/50" />
              </div>
              <div className="space-y-2">
                <label htmlFor="password" className="text-sm font-medium ml-1">Password</label>
                <Input id="password" name="password" type="password" required className="bg-black/20 border-white/10 focus:border-primary/50" />
              </div>
              <Button type="submit" className="w-full h-11 text-base shadow-lg shadow-primary/20 mt-2" disabled={isLoading}>
                {isLoading ? "Signing In..." : "Sign In"}
              </Button>
            </form>
          </CardContent>
          <CardFooter className="flex justify-center text-sm text-muted-foreground pb-8">
            Don't have an account? <Link href="/signup" className="text-primary hover:underline ml-1 font-medium">Sign up</Link>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
