import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";

interface Player {
    rank: number;
    username: string;
    score: string;
    winRate: string;
    trend: "up" | "down" | "same";
}

interface LeaderboardProps {
    players: Player[];
}

export function Leaderboard({ players }: LeaderboardProps) {
    return (
        <div className="rounded-xl border border-white/10 overflow-hidden bg-card/30 backdrop-blur-sm">
            <Table>
                <TableHeader className="bg-white/5">
                    <TableRow className="hover:bg-transparent border-white/10">
                        <TableHead className="w-[80px]">Rank</TableHead>
                        <TableHead>Player</TableHead>
                        <TableHead>Score</TableHead>
                        <TableHead>Win Rate</TableHead>
                        <TableHead className="text-right">Trend</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {players.map((player) => (
                        <TableRow key={player.username} className="border-white/5 hover:bg-white/5 transition-colors">
                            <TableCell className="font-bold text-lg">
                                #{player.rank}
                            </TableCell>
                            <TableCell>
                                <div className="flex items-center gap-3">
                                    <Avatar className="h-8 w-8 border border-white/10">
                                        <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${player.username}`} />
                                        <AvatarFallback>{player.username[0]}</AvatarFallback>
                                    </Avatar>
                                    <span className="font-medium">{player.username}</span>
                                    {player.rank <= 3 && <Badge variant="neon" className="ml-2">TOP {player.rank}</Badge>}
                                </div>
                            </TableCell>
                            <TableCell className="font-mono text-primary">{player.score}</TableCell>
                            <TableCell>{player.winRate}</TableCell>
                            <TableCell className="text-right">
                                {player.trend === "up" && <TrendingUp className="h-4 w-4 text-green-400 ml-auto" />}
                                {player.trend === "down" && <TrendingDown className="h-4 w-4 text-red-400 ml-auto" />}
                                {player.trend === "same" && <Minus className="h-4 w-4 text-muted-foreground ml-auto" />}
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </div>
    );
}
