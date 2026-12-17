import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = `Formula: [Name] — noticed [specific gap]; [peer company] fixed it, [measurable result] in [time]
Example: Maya — noticed no guest checkout; Fern & Co fixed it, +18% mobile sales in 30 days
`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
