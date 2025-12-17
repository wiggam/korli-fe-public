'use client';

import {
	Sheet,
	SheetContent,
	SheetDescription,
	SheetHeader,
	SheetTitle,
} from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';

interface InstructionsSettingsProps {
	open: boolean;
	onOpenChange: (open: boolean) => void;
	userInstructions: string;
	onUserInstructionsChange: (instructions: string) => void;
}

export function InstructionsSettings({
	open,
	onOpenChange,
	userInstructions,
	onUserInstructionsChange,
}: InstructionsSettingsProps) {
	return (
		<Sheet open={open} onOpenChange={onOpenChange}>
			<SheetContent side="right" className="w-full sm:max-w-sm">
				<SheetHeader>
					<SheetTitle>Custom Instructions</SheetTitle>
					<SheetDescription>
						Tell the tutor what you&apos;d like to focus on, topics to discuss,
						or how you&apos;d like them to respond. Changes take effect on your
						next message.
					</SheetDescription>
				</SheetHeader>

				<div className="mt-6 space-y-4">
					<Textarea
						value={userInstructions}
						onChange={(e) => onUserInstructionsChange(e.target.value)}
						placeholder="Examples:
• Focus on travel vocabulary
• Speak more casually
• Ask me questions about my hobbies
• Correct my grammar mistakes explicitly"
						className="min-h-[200px] resize-none"
						rows={8}
					/>

					<p className="text-xs text-muted-foreground">
						These instructions help customize how the tutor interacts with you
						during the conversation.
					</p>
				</div>

				<div className="mt-8">
					<Button onClick={() => onOpenChange(false)} className="w-full">
						Done
					</Button>
				</div>
			</SheetContent>
		</Sheet>
	);
}
