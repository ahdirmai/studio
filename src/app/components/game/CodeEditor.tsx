'use client';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import type { Quest } from '@/lib/game-data';
import { Lightbulb, Play } from 'lucide-react';

interface CodeEditorProps {
  quest: Quest;
}

export function CodeEditor({ quest }: CodeEditorProps) {
  return (
    <Card className="h-full flex flex-col">
      <CardHeader>
        <CardTitle className="font-headline text-xl">Coding Challenge</CardTitle>
        <CardDescription>{quest.challenge.prompt}</CardDescription>
      </CardHeader>
      <CardContent className="flex-grow flex flex-col gap-4">
        <Textarea
          defaultValue={quest.challenge.starterCode}
          className="font-code text-sm flex-grow w-full h-full bg-background/50 resize-none"
          aria-label="Code Input"
        />
        <div className="p-4 bg-muted/50 rounded-lg min-h-[80px]">
          <p className="text-sm font-code text-muted-foreground">// Output will be shown here...</p>
        </div>
      </CardContent>
      <CardFooter className="flex gap-2 justify-end">
        <Button variant="secondary">
          <Lightbulb className="mr-2 h-4 w-4" />
          Get AI Hint
        </Button>
        <Button>
          <Play className="mr-2 h-4 w-4" />
          Run Code
        </Button>
      </CardFooter>
    </Card>
  );
}
