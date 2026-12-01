import { mkdirSync, writeFileSync } from "node:fs";

const bio = "Single, round, emotionally available; I clean up after myself and only bump into furniture, not feelings.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", bio + "\n", "utf8");
