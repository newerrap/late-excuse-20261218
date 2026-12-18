import { mkdirSync, writeFileSync } from "node:fs";

const text = `LateExcuse writes hilarious one-line excuses for being late to work—instantly. Pick a situation and tone for a ready-to-send line in seconds.
• 12 tone styles, from deadpan to dramatic
• One-tap excuse generator
• Save and share favorites
Try: "Traffic wasn't bad—my snooze button and I had a moment."
Download LateExcuse free—turn every late arrival into a laugh.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text, "utf8");
console.log(`Wrote ${text.length} characters to /output/entry.txt`);
