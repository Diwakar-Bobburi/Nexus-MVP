"use client";

import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowLeft, Play } from "lucide-react";

export default function DemoPage() {
    return (
        <div className="min-h-screen flex flex-col items-center justify-center p-4 relative overflow-hidden bg-black text-white">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/20 via-background to-background z-0" />

            <div className="z-10 w-full max-w-4xl text-center">
                <Link href="/" className="inline-flex items-center gap-2 mb-8 text-muted-foreground hover:text-primary transition-colors">
                    <ArrowLeft className="h-4 w-4" /> Back to Home
                </Link>

                <h1 className="text-4xl md:text-6xl font-bold mb-6">Experience Nexus</h1>
                <p className="text-xl text-muted-foreground mb-12 max-w-2xl mx-auto">
                    Watch how Nexus automatically captures your best moments and verifies your identity across platforms.
                </p>

                <div className="relative aspect-video bg-muted rounded-xl overflow-hidden border border-border/50 shadow-2xl group cursor-pointer">
                    <div className="absolute inset-0 flex items-center justify-center bg-black/50 group-hover:bg-black/40 transition-colors">
                        <div className="h-20 w-20 bg-primary/90 rounded-full flex items-center justify-center pl-2 group-hover:scale-110 transition-transform">
                            <Play className="h-10 w-10 text-white fill-white" />
                        </div>
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent text-left">
                        <h3 className="text-xl font-bold">Nexus Platform Walkthrough</h3>
                        <p className="text-sm text-gray-300">Duration: 2:15</p>
                    </div>
                    {/* Placeholder for actual video embed */}
                    <div className="w-full h-full bg-gray-900 flex items-center justify-center">
                        <span className="text-muted-foreground">Video Placeholder</span>
                    </div>
                </div>

                <div className="mt-12">
                    <Button size="lg" asChild>
                        <Link href="/signup">Get Started Now</Link>
                    </Button>
                </div>
            </div>
        </div>
    );
}
