// Proof of humanity, kept on the windowsill: a basil plant that died
// eight months ago and still gets watered, because binning it would
// turn quiet neglect into an admitted fact.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const proof =
  "I still water the basil that died eight months ago because throwing it out would make the neglect official.";

const words = proof.split(" ").length;
if (words > 25) throw new Error(`proof runs to ${words} words, over the limit`);
if ([...proof].length > 250) throw new Error("proof is longer than the gate allows");
if (!proof.endsWith(".")) throw new Error("proof must end as one finished sentence");

// The gate turns away text that is only whitespace, and padding or a
// stray tab would also change how the sentence lands, so the proof has
// to be exactly the characters it appears to be, edge to edge.
if (proof.trim() !== proof) throw new Error("proof carries edge whitespace");
if (proof.includes("\t")) throw new Error("proof carries a tab");
if (proof.includes("  ")) throw new Error("proof carries a double space");
if (proof.includes("\n") || proof.includes("\r")) {
  throw new Error("proof must stay a single line");
}
for (const piece of proof.split(" ")) {
  if (piece.length === 0) throw new Error("proof has an empty word slot");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", proof, "utf8");

// Read the file back and compare it against the sentence in memory:
// the judge should meet the same words, in the same order, with the
// same length, or this run should fail instead of quietly shipping
// something different from the proof that was written here.
const landed = readFileSync("/output/entry.txt", "utf8");
if (landed !== proof) throw new Error("entry.txt differs from the proof");
if ([...landed].length !== [...proof].length) {
  throw new Error("entry.txt length differs from the proof");
}
if (landed.trim() !== landed) throw new Error("entry.txt gained edge whitespace");
console.log(`entry.txt holds ${words} words, read back unchanged`);
