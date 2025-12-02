"use client";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { ArrowLeft, Filter, Calendar, Users, Trophy } from "lucide-react";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";

export default function TournamentsPage() {
    return (
        <div className="min-h-screen bg-background">
            <div className="container mx-auto px-4 py-8 max-w-6xl">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
                    <div>
                        <Link href="/" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-4">
                            <ArrowLeft className="h-4 w-4" /> Back to Home
                        </Link>
                        <h1 className="text-3xl font-bold tracking-tight">Tournaments</h1>
                        <p className="text-muted-foreground mt-1">Compete in verified events and win prizes.</p>
                    </div>
                    <div className="flex gap-2">
                        <Button variant="outline" size="sm" className="gap-2">
                            <Filter className="h-4 w-4" /> Filter
                        </Button>
                        <Button size="sm">Create Tournament</Button>
                    </div>
                </div>

                <div className="rounded-xl border bg-card">
                    <Table>
                        <TableHeader>
                            <TableRow className="hover:bg-transparent">
                                <TableHead className="w-[300px]">Tournament Name</TableHead>
                                <TableHead>Game</TableHead>
                                <TableHead>Prize Pool</TableHead>
                                <TableHead>Participants</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead className="text-right">Action</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {[
                                { name: "Nexus Winter Championship", game: "Valorant", prize: "$50,000", players: "128/128", status: "Live", date: "Dec 15" },
                                { name: "Weekly Showdown #42", game: "League of Legends", prize: "$5,000", players: "45/64", status: "Open", date: "Dec 05" },
                                { name: "CS2 Pro League Qualifier", game: "CS2", prize: "$10,000", players: "32/32", status: "Completed", date: "Nov 28" },
                                { name: "Rocket League Duo Cup", game: "Rocket League", prize: "$2,000", players: "120/256", status: "Open", date: "Dec 10" },
                            ].map((tourney) => (
                                <TableRow key={tourney.name} className="cursor-pointer hover:bg-muted/50">
                                    <TableCell className="font-medium">
                                        <div className="flex flex-col">
                                            <span>{tourney.name}</span>
                                            <span className="text-xs text-muted-foreground flex items-center gap-1 mt-0.5">
                                                <Calendar className="h-3 w-3" /> {tourney.date}
                                            </span>
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <Badge variant="secondary" className="font-normal">{tourney.game}</Badge>
                                    </TableCell>
                                    <TableCell className="text-muted-foreground">{tourney.prize}</TableCell>
                                    <TableCell className="text-muted-foreground">{tourney.players}</TableCell>
                                    <TableCell>
                                        <Badge variant={tourney.status === "Live" ? "destructive" : tourney.status === "Open" ? "default" : "outline"}>
                                            {tourney.status}
                                        </Badge>
                                    </TableCell>
                                    <TableCell className="text-right">
                                        <Button variant="ghost" size="sm">Details</Button>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </div>
            </div>
        </div>
    );
}
