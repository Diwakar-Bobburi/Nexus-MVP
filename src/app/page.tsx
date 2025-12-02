import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Trophy, Video, Users, ShieldCheck, ArrowRight, Gamepad2, Zap, BarChart3 } from "lucide-react";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative py-24 md:py-32 overflow-hidden border-b border-border/40">
          <div className="container mx-auto px-4 relative z-10 text-center">
            <div className="inline-flex items-center rounded-full border border-border bg-secondary/50 px-3 py-1 text-sm font-medium text-secondary-foreground mb-8 backdrop-blur-sm">
              <span className="flex h-2 w-2 rounded-full bg-primary mr-2"></span>
              v1.0 Public Beta is Live
            </div>

            <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-8 text-balance max-w-4xl mx-auto">
              The Definitive Identity for <span className="text-primary">Professional Gamers</span>
            </h1>

            <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-10 text-balance">
              Auto-generated highlights, unified cross-platform stats, and verified esports recruitment. Join the platform built for the next generation of pros.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-20">
              <Button size="lg" className="h-12 px-8 rounded-full text-base" asChild>
                <Link href="/signup">
                  Claim Your Gamertag <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="h-12 px-8 rounded-full text-base" asChild>
                <Link href="/demo">
                  View Demo
                </Link>
              </Button>
            </div>

            {/* Abstract Dashboard Visual */}
            <div className="relative max-w-5xl mx-auto">
              <div className="absolute -inset-1 bg-gradient-to-r from-primary to-purple-600 rounded-2xl blur opacity-20" />
              <div className="relative rounded-xl border bg-card/50 shadow-2xl overflow-hidden aspect-[16/9]">
                <div className="absolute inset-0 bg-grid-white/[0.02] [mask-image:linear-gradient(0deg,transparent,black)]" />
                <div className="h-full w-full flex items-center justify-center">
                  <div className="text-center space-y-4">
                    <div className="h-20 w-20 bg-primary/20 rounded-2xl mx-auto flex items-center justify-center">
                      <BarChart3 className="h-10 w-10 text-primary" />
                    </div>
                    <p className="text-muted-foreground font-medium">Interactive Dashboard Preview</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Grid */}
        <section id="features" className="py-24 bg-zinc-900/20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold mb-4">Everything You Need to Go Pro</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Stop managing spreadsheets and manual recordings. Nexus handles the boring stuff so you can focus on the game.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <Card className="bg-background border-border/50 hover:border-primary/50 transition-colors">
                <CardHeader>
                  <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                    <Video className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-xl">AI Auto-Clips</CardTitle>
                  <CardDescription className="text-base mt-2">
                    Never miss a clutch moment. Our AI watches your stream and automatically clips multi-kills and objective steals.
                  </CardDescription>
                </CardHeader>
              </Card>

              <Card className="bg-background border-border/50 hover:border-primary/50 transition-colors">
                <CardHeader>
                  <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                    <ShieldCheck className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-xl">Verified Identity</CardTitle>
                  <CardDescription className="text-base mt-2">
                    Connect Steam, Riot, and PSN accounts. We verify your rank and achievements so no one can fake their stats.
                  </CardDescription>
                </CardHeader>
              </Card>

              <Card className="bg-background border-border/50 hover:border-primary/50 transition-colors">
                <CardHeader>
                  <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                    <Users className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-xl">Team Recruitment</CardTitle>
                  <CardDescription className="text-base mt-2">
                    Get discovered by collegiate and pro teams. Your Nexus profile is your resume, complete with verified VODs.
                  </CardDescription>
                </CardHeader>
              </Card>
            </div>
          </div>
        </section>
      </main>

      <footer className="py-12 border-t border-border/40 bg-background">
        <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2 font-bold text-lg">
            <div className="bg-primary/20 p-1 rounded">
              <Gamepad2 className="h-4 w-4 text-primary" />
            </div>
            NEXUS
          </div>
          <p className="text-sm text-muted-foreground">&copy; 2025 Nexus Gaming. All rights reserved.</p>
          <div className="flex gap-6 text-sm text-muted-foreground">
            <Link href="#" className="hover:text-foreground">Privacy</Link>
            <Link href="#" className="hover:text-foreground">Terms</Link>
            <Link href="#" className="hover:text-foreground">Twitter</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
