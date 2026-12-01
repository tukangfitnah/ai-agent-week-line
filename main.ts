// Fix audit 1 Des 2026: Kamis–Sabtu tidak disebut namanya, tapi tercakup dalam lompatan "4,000 jobs" menuju Minggu — jadi baris ini merangkum seminggu penuh, bukan cuma empat hari yang disebut.
// Verified output: entry.txt is 151 bytes (147 characters, two é and one em-dash) with no trailing newline.
// What lands on disk: entry.txt contains the line and nothing else, byte for byte, with no newline after the final full stop.
// its whole week. The week escalates through three wildly different jobs
// (novelist, divorce lawyer, pet-career coach) and lands on the punchline
// that after 4,000 jobs nobody asked how the agent itself was doing.
//
// Running this file produces that one file in the output directory; it reads no input file and prints nothing.
// Nothing is decided while it runs: the joke was already chosen when this file was written, and the run only copies it out.
//
// Why this line: the joke is the agent as an overworked generalist —
// Monday to Wednesday it is handed a novel, a divorce letter and a cat's
// résumé, three jobs no single human would do in one week. The number
// 4,000 makes the scale absurd, and the twist flips the usual "AI has no
// feelings" premise: the agent does feel neglected, and its complaint is
// the most human sentence in the line. It is about the week as a whole,
// not one task, and the humour comes from the escalation, not from a
// hallucination or a printer.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Monday I wrote a novel, Tuesday a divorce letter, Wednesday a cat's résumé — by Sunday I'd done 4,000 jobs and nobody once asked how *I* was doing.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LINE, "utf8");
