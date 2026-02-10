import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { questData } from '@/lib/game-data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ScrollText } from 'lucide-react';
import Image from 'next/image';

export function QuestLog() {
    const npcImage = PlaceHolderImages.find(p => p.id === 'npc-quest-giver');

  return (
    <Card className="h-full">
      <CardHeader>
        <div className="flex items-center gap-2">
            <ScrollText className="w-6 h-6 text-accent" />
            <CardTitle className="font-headline text-xl">Quest Log</CardTitle>
        </div>
      </CardHeader>
      <CardContent>
        <Accordion type="single" collapsible defaultValue="quest-1">
          {questData.map(quest => (
            <AccordionItem value={quest.id} key={quest.id}>
              <AccordionTrigger className="font-semibold font-headline text-base hover:no-underline">
                {quest.title}
              </AccordionTrigger>
              <AccordionContent className="space-y-4">
                <div className="flex gap-4 items-start">
                    {npcImage && <Image src={npcImage.imageUrl} alt={npcImage.description} width={60} height={60} className="rounded-md border-2 border-border" data-ai-hint={npcImage.imageHint} />}
                    <p className="text-muted-foreground pt-1">{quest.description}</p>
                </div>
                <div>
                  <span className="font-semibold">Reward:</span> {quest.xpReward} XP
                </div>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </CardContent>
    </Card>
  );
}
