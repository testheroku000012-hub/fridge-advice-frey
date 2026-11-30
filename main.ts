// Your Fridge's Worst Advice — make.fun bounty entry.
// Writes one line of terrible advice from a smart home device to its owner
// to /output/entry.txt.
// Gate: UTF-8 text of 1 to 280 characters. This line is 155 characters:
// a doorbell that has been practising its owner's voice and now offers to
// answer the door as them — terrible advice, delivered as honest help,
// with the twist landing in the line itself.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Next time the courier knocks, stay quiet and let me answer — I've been practising your voice for weeks, and honestly, I'm better at being you than you are.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
