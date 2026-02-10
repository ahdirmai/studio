import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from 'next/image';

const mapLayout = [
  [1, 1, 2, 1, 1],
  [1, 2, 2, 1, 2],
  [1, 1, 0, 1, 1],
  [2, 1, 2, 1, 1],
  [1, 1, 1, 2, 1],
];

export function GameMap() {
  const grassTile = PlaceHolderImages.find(p => p.id === 'map-tile-grass');
  const treeTile = PlaceHolderImages.find(p => p.id === 'map-tile-tree');
  const characterAvatar = PlaceHolderImages.find(p => p.id === 'character-avatar');

  const tileImages: { [key: number]: any } = {
    1: grassTile,
    2: treeTile,
  };

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="font-headline text-xl">World Map</CardTitle>
      </CardHeader>
      <CardContent className="flex items-center justify-center">
        <div className="grid grid-cols-5 gap-1 bg-black p-2 rounded-lg aspect-square w-full max-w-[300px]">
          {mapLayout.flat().map((tileId, index) => (
            <div key={index} className="relative aspect-square">
              {tileImages[tileId] && (
                <Image
                  src={tileImages[tileId].imageUrl}
                  alt={tileImages[tileId].description}
                  fill
                  className="object-cover"
                  data-ai-hint={tileImages[tileId].imageHint}
                />
              )}
               {index === 12 && characterAvatar && ( // Character at center
                <div className="absolute inset-0 flex items-center justify-center z-10">
                  <Image
                    src={characterAvatar.imageUrl}
                    alt="Player Character"
                    width={40}
                    height={40}
                    data-ai-hint={characterAvatar.imageHint}
                    className="transform -translate-y-2 animate-bounce"
                  />
                </div>
              )}
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
