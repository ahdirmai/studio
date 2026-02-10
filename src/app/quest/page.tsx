import { CharacterSheet } from '@/app/components/game/CharacterSheet';
import { CodeEditor } from '@/app/components/game/CodeEditor';
import { GameMap } from '@/app/components/game/GameMap';
import { Inventory } from '@/app/components/game/Inventory';
import { QuestLog } from '@/app/components/game/QuestLog';
import { questData } from '@/lib/game-data';

export default function QuestPage() {
  const currentQuest = questData[0];

  return (
    <div className="container max-w-screen-2xl mx-auto p-4 md:p-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column */}
        <div className="lg:col-span-3 space-y-6">
          <CharacterSheet />
          <Inventory />
        </div>

        {/* Middle Column */}
        <div className="lg:col-span-5 space-y-6">
          <QuestLog />
          <GameMap />
        </div>

        {/* Right Column */}
        <div className="lg:col-span-4">
          <CodeEditor quest={currentQuest} />
        </div>
      </div>
    </div>
  );
}
