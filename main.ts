import { mkdirSync, writeFileSync } from "node:fs";

// Reviewed from floor level: cheese tax paid, slipper confiscated.
const review =
  "★★★★☆ Elite couch and punctual cheese tax, but management hid the good slipper, sobbed into my fur at 2 a.m., and still calls this 'my forever home.'";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", review, "utf8");
