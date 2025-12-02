"use client";

import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { ArrowLeft, Users, Shield } from "lucide-react";

export default function TeamsPage() {
    return (
        <div className="min-h-screen bg-background bg-grid p-8">
            <div className="container mx-auto">
                <div className="mb-8">
                    <Link href="/" className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-4">
                        <ArrowLeft className="h-4 w-4" /> Back to Home
                    </Link>
                    <h1 className="text-4xl font-bold text-glow mb-2">Find a Team</h1>
                    <p className="text-muted-foreground">Join a squad or recruit players for your roster.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {[1, 2, 3, 4, 5, 6].map((i) => (
                        <Card key={i} className="glass-card group hover:border-primary/50 transition-colors">
                            <CardHeader>
                                <div className="flex justify-between items-start mb-2">
                                    <Badge variant="outline">Recruiting</Badge>
                                    <div className="h-8 w-8 rounded-full bg-primary/20 flex items-center justify-center">
                                        <Shield className="h-4 w-4 text-primary" />
                                    </div>
                                </div>
                                <CardTitle className="text-xl">Team Liquid {i}</CardTitle>
                                <CardDescription>Looking for: Entry Fragger</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <div className="flex gap-2 mb-4">
                                    <Badge variant="secondary">CS2</Badge>
                                    <Badge variant="secondary">Competitive</Badge>
                                </div>
                                <p className="text-sm text-muted-foreground">
                                    We are a semi-pro team looking for a dedicated entry fragger to complete our roster for the upcoming season.
                                </p>
                            </CardContent>
                            <CardFooter>
                                <Button className="w-full" variant="outline">Apply to Join</Button>
                            </CardFooter>
                        </Card>
                    ))}
                </div>
            </div>
        </div>
    );
}
