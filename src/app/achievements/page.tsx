"use client";

import { AchievementCard } from "@/components/gaming/AchievementCard";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function AchievementsPage() {
    return (
        <div className="min-h-screen bg-background bg-grid p-8">
            <div className="container mx-auto">
                <div className="mb-8">
                    <Link href="/" className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-4">
                        <ArrowLeft className="h-4 w-4" /> Back to Home
                    </Link>
                    <h1 className="text-4xl font-bold text-glow mb-2">Achievements</h1>
                    <p className="text-muted-foreground">Track your progress and show off your trophies.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <AchievementCard
                        title="First Blood"
                        description="Get the first kill in a match"
                        rarity="Common"
                        icon="medal"
                    />
                    <AchievementCard
                        title="Unstoppable"
                        description="Win 10 matches in a row"
                        rarity="Rare"
                        icon="star"
                    />
                    <AchievementCard
                        title="Clutch King"
                        description="Win a 1v5 situation"
                        rarity="Epic"
                        icon="trophy"
                    />
                    <AchievementCard
                        title="Global Elite"
                        description="Reach the highest rank in competitive"
                        rarity="Legendary"
                        icon="crown"
                    />
                    <AchievementCard
                        title="Team Player"
                        description="Get 100 assists"
                        rarity="Common"
                        icon="medal"
                    />
                    <AchievementCard
                        title="Sniper Elite"
                        description="50 headshots with sniper rifles"
                        rarity="Rare"
                        icon="star"
                    />
                </div>
            </div>
        </div>
    );
}
