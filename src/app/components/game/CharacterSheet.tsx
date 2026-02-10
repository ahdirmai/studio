import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { characterData } from '@/lib/game-data';
import { Heart, Star, Zap } from 'lucide-react';

export function CharacterSheet() {
  const { name, level, xp, xpToNextLevel, stats, avatar } = characterData;
  const xpPercentage = (xp / xpToNextLevel) * 100;

  return (
    <Card className="h-full">
      <CardHeader>
        <div className="flex items-center gap-4">
          <Avatar className="h-20 w-20 border-2 border-primary">
            {avatar && <AvatarImage src={avatar.imageUrl} alt={avatar.description} data-ai-hint={avatar.imageHint} />}
            <AvatarFallback>{name.substring(0, 2)}</AvatarFallback>
          </Avatar>
          <div>
            <CardTitle className="font-headline text-2xl">{name}</CardTitle>
            <p className="text-lg text-accent">Level {level}</p>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        <div>
          <div className="flex justify-between items-center mb-1 text-sm">
            <span className="font-medium">Experience</span>
            <span className="text-muted-foreground">
              {xp} / {xpToNextLevel}
            </span>
          </div>
          <Progress value={xpPercentage} className="h-3" />
        </div>

        <div>
          <h3 className="text-lg font-semibold mb-2 font-headline">Stats</h3>
          <div className="space-y-3">
            <div className="flex items-center">
              <Heart className="w-5 h-5 mr-3 text-red-500" />
              <span className="font-medium flex-1">Health</span>
              <span className="font-mono text-lg">{stats.health}</span>
            </div>
            <div className="flex items-center">
              <Zap className="w-5 h-5 mr-3 text-blue-400" />
              <span className="font-medium flex-1">Mana</span>
              <span className="font-mono text-lg">{stats.mana}</span>
            </div>
            <div className="flex items-center">
              <Star className="w-5 h-5 mr-3 text-yellow-400" />
              <span className="font-medium flex-1">Attack</span>
              <span className="font-mono text-lg">{stats.attack}</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
