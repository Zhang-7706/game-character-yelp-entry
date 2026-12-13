// A party member reviews the person holding the controller.
//
// The complaints arrive in escalating order — story skipped, supplies
// hoarded for a fight that never happens, abandonment mid-swamp —
// and land on the oldest excuse in gaming. Two stars feels generous.
//
// Submissions must run 1..199 characters and contain real text, so
// the line is checked against that window before anything is saved.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const REVIEW_FRAGMENTS: readonly string[] = [
  '★★☆☆☆ — He skipped my cutscene,',
  'hoarded 99 potions for a boss he never fights,',
  'then left me AFK in a swamp for dinner;',
  'I died, he blamed lag.',
];

const REVIEW_LINE = REVIEW_FRAGMENTS.join(' ');

const MIN_CHARS = 1;
const MAX_CHARS = 199;

function withinGate(text: string): boolean {
  const sizeFits = text.length >= MIN_CHARS && text.length <= MAX_CHARS;
  const hasInk = text.trim().length > 0;
  return sizeFits && hasInk;
}

function assertWithinGate(text: string): void {
  if (!withinGate(text)) {
    throw new Error(
      `review runs ${text.length} characters; the gate allows ${MIN_CHARS}-${MAX_CHARS} non-blank`,
    );
  }
}

function writeReviewTo(folder: string): void {
  mkdirSync(folder, { recursive: true });
  writeFileSync(join(folder, 'entry.txt'), REVIEW_LINE, 'utf8');
}

function graderDirectory(): string {
  // The harness mounts its collection folder and names it through the
  // environment; /output is the conventional fallback when it doesn't.
  return process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
}

function publishReview(): void {
  assertWithinGate(REVIEW_LINE);
  const destination = graderDirectory();
  writeReviewTo(destination);
  if (destination !== 'output') {
    // A spare copy next to the program helps anyone inspecting the repo;
    // failing to write it must not sink the real submission.
    try {
      writeReviewTo('output');
    } catch {
      /* the grader's directory already has the entry */
    }
  }
}

publishReview();
