import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { inventoryData } from '@/lib/game-data';
import { cn } from '@/lib/utils';
import Image from 'next/image';

export function Inventory() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">Inventory</CardTitle>
      </CardHeader>
      <CardContent>
        <TooltipProvider>
          <div className="grid grid-cols-4 gap-3">
            {inventoryData.map((item, index) => (
              <div
                key={index}
                className={cn(
                  'aspect-square rounded-md flex items-center justify-center bg-muted/30 border-2 border-dashed border-border',
                  item ? 'border-solid border-accent/50 bg-muted/60' : ''
                )}
              >
                {item && item.image ? (
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Image
                        src={item.image.imageUrl}
                        alt={item.name}
                        width={48}
                        height={48}
                        className="object-contain"
                        data-ai-hint={item.image.imageHint}
                      />
                    </TooltipTrigger>
                    <TooltipContent>
                      <p className="font-semibold">{item.name}</p>
                      <p className="text-sm text-muted-foreground">{item.type}</p>
                    </TooltipContent>
                  </Tooltip>
                ) : null}
              </div>
            ))}
          </div>
        </TooltipProvider>
      </CardContent>
    </Card>
  );
}
