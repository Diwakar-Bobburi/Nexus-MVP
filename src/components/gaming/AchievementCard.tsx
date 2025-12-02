import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Trophy, Star, Medal, Crown } from "lucide-react";

interface AchievementCardProps {
    title: string;
    description: string;
    rarity: "Common" | "Rare" | "Epic" | "Legendary";
    icon?: "trophy" | "star" | "medal" | "crown";
}

export function AchievementCard({ title, description, rarity, icon = "trophy" }: AchievementCardProps) {
    const rarityColors = {
        Common: "text-muted-foreground border-muted",
        Rare: "text-blue-400 border-blue-400/50 shadow-blue-400/20",
        Epic: "text-purple-400 border-purple-400/50 shadow-purple-400/20",
        Legendary: "text-yellow-400 border-yellow-400/50 shadow-yellow-400/20",
    };

    const Icon = {
        trophy: Trophy,
        star: Star,
        medal: Medal,
        crown: Crown,
    }[icon];

    return (
        <Card className={`glass-card border-l-4 transition-all hover:scale-105 ${rarityColors[rarity].replace("text-", "border-l-")}`}>
            <CardHeader className="flex flex-row items-center gap-4">
                <div className={`p-3 rounded-full bg-background/50 border ${rarityColors[rarity]}`}>
                    <Icon className="h-6 w-6" />
                </div>
                <div className="flex-1">
                    <div className="flex justify-between items-start">
                        <CardTitle className="text-lg">{title}</CardTitle>
                        <Badge variant="outline" className={`${rarityColors[rarity]}`}>{rarity}</Badge>
                    </div>
                    <CardDescription>{description}</CardDescription>
                </div>
            </CardHeader>
        </Card>
    );
}
