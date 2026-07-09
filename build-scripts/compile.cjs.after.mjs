import fs from "fs/promises";

import { copyPandaArtifacts, run, vendorStitchesTypes } from "./utils.mjs";

const contents = `{"type": "commonjs"}`;

(async () => {
    console.info("[CJS compile post-processing started]");
    await fs.writeFile("./dist/package.json", contents);
    console.info("Written dist/package.json with commonjs type fix");
    await run("resolve-tspaths", ["--project", "tsconfig.cjs.json"]);

    console.info("Resolved TypeScript import paths");

    await vendorStitchesTypes("./dist");
    await copyPandaArtifacts("./dist", { cjs: true });

    console.info("[CJS compile post-processing ended]");
})();
