"use client";

import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { ArrowLeft, Settings, Share2, Trophy, Target, Crosshair } from "lucide-react";

export default function ProfilePage() {
    const { user } = useAuth();

    if (!user) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <h1 className="text-2xl font-bold mb-4">Please Login to View Profile</h1>
                    <Button asChild><Link href="/login">Login</Link></Button>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-background">
            <div className="container mx-auto px-4 py-8 max-w-5xl">
                <div className="mb-8">
                    <Link href="/" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-4">
                        <ArrowLeft className="h-4 w-4" /> Back to Home
                    </Link>
                </div>

                {/* Profile Header */}
                <div className="flex flex-col md:flex-row items-start md:items-center gap-6 mb-12">
                    <Avatar className="h-24 w-24 border-2 border-border">
                        <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user.gamertag}`} />
                        <AvatarFallback>{user.gamertag[0]}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                            <h1 className="text-3xl font-bold tracking-tight">{user.gamertag}</h1>
                            <Badge variant="secondary" className="rounded-full">PRO</Badge>
                        </div>
                        <p className="text-muted-foreground">Level 42 • Member since 2024</p>
                    </div>
                    <div className="flex gap-3">
                        <Button variant="outline" size="sm" className="gap-2">
                            <Share2 className="h-4 w-4" /> Share
                        </Button>
                        <Button variant="outline" size="sm" className="gap-2">
                            <Settings className="h-4 w-4" /> Edit Profile
                        </Button>
                    </div>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Win Rate</CardTitle>
                            <Trophy className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">68%</div>
                            <p className="text-xs text-muted-foreground">+2.5% from last month</p>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">K/D Ratio</CardTitle>
                            <Crosshair className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">2.4</div>
                            <p className="text-xs text-muted-foreground">Top 5% of players</p>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Headshot %</CardTitle>
                            <Target className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">42%</div>
                            <p className="text-xs text-muted-foreground">+1.2% from last week</p>
                        </CardContent>
                    </Card>
                </div>

                {/* Recent Activity */}
                <div className="space-y-6">
                    <div className="flex items-center justify-between">
                        <h2 className="text-xl font-semibold">Recent Matches</h2>
                        <Button variant="link" className="text-primary">View All</Button>
                    </div>

                    <div className="rounded-xl border bg-card text-card-foreground shadow-sm overflow-hidden">
                        <div className="p-0">
                            {[1, 2, 3].map((i) => (
                                <div key={i} className="flex items-center justify-between p-4 border-b last:border-0 hover:bg-muted/50 transition-colors">
                                    <div className="flex items-center gap-4">
                                        <div className={`h-2 w-2 rounded-full ${i === 1 ? 'bg-green-500' : 'bg-red-500'}`} />
                                        <div>
                                            <p className="font-medium">Ranked Match</p>
                                            <p className="text-sm text-muted-foreground">Valorant • Haven</p>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <p className="font-medium">{i === 1 ? 'Victory' : 'Defeat'}</p>
                                        <p className="text-sm text-muted-foreground">13 - {i === 1 ? '7' : '11'}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
