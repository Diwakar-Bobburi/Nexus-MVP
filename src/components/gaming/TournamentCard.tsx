import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar, Users, Trophy } from "lucide-react";

interface TournamentCardProps {
    title: string;
    game: string;
    prizePool: string;
    date: string;
    participants: string;
    status: "Open" | "Live" | "Completed";
}

export function TournamentCard({ title, game, prizePool, date, participants, status }: TournamentCardProps) {
    return (
        <Card className="glass-card group hover:border-primary/50 transition-colors">
            <CardHeader>
                <div className="flex justify-between items-start mb-2">
                    <Badge variant="secondary" className="mb-2">{game}</Badge>
                    <Badge variant={status === "Live" ? "destructive" : status === "Open" ? "default" : "outline"}>
                        {status}
                    </Badge>
                </div>
                <CardTitle className="text-xl group-hover:text-primary transition-colors">{title}</CardTitle>
                <CardDescription className="flex items-center gap-2 text-primary font-medium">
                    <Trophy className="h-4 w-4" /> {prizePool}
                </CardDescription>
            </CardHeader>
            <CardContent className="space-y-2 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4" /> {date}
                </div>
                <div className="flex items-center gap-2">
                    <Users className="h-4 w-4" /> {participants} Teams
                </div>
            </CardContent>
            <CardFooter>
                <Button className="w-full" disabled={status === "Completed"}>
                    {status === "Completed" ? "View Results" : "Join Tournament"}
                </Button>
            </CardFooter>
        </Card>
    );
}
