import { mkdirSync, writeFileSync } from "node:fs";

// Reviewed from floor level, where the snacks and feelings both land.
const review =
  "★★★★☆ Elite couch access and reliable floor snacks, but management sobs into my fur at 2 a.m., calls it 'us time,' and still expects a tip in tail wags.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", review, "utf8");
