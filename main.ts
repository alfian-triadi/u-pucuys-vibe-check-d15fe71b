import { mkdirSync, writeFileSync } from 'node:fs';

// Entry is 122 chars, well under the 199-char one-liner gate.
const LINE = "This codebase smells like a 2am deploy that worked, so nobody ever asked why the config file is named final_FINAL_v3.json.";

mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', LINE + '\n');
