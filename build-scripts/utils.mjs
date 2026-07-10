import { spawn } from "child_process";
import fs from "fs/promises";
import path from "path";

const run = (command, args) => {
    return new Promise((resolve, reject) => {
        const cmd = spawn(command, args, {
            stdio: ["ignore", "inherit", "inherit"],
        });

        cmd.on("close", (code) => {
            if (!code) {
                resolve();
                return;
            }

            reject(new Error(`Program exited with code ${code}`));
        });

        cmd.on("error", () => {
            reject(new Error("Can't start program"));
        });
    });
};

/**
 * Panda's generated runtime (`src/styled-system`) is excluded from tsc (it's already plain JS + d.ts),
 * so it has to be copied into the output verbatim; same for the generated stylesheet, exposed to
 * consumers as `react-miui/panda.css`. Panda emits ESM-only `.mjs` files, which `require()` can't load,
 * so the CJS output gets them transpiled with babel and renamed to `.js`.
 */
const copyPandaArtifacts = async (outDir, { cjs = false } = {}) => {
    const targetDir = path.join(outDir, "styled-system");
    await fs.cp("src/styled-system", targetDir, { recursive: true });
    await fs.copyFile("src/panda.generated.css", path.join(outDir, "panda.css"));

    if (cjs) {
        const babel = await import("@babel/core");
        const walk = async (dir) => {
            const entries = await fs.readdir(dir, { withFileTypes: true });
            for (const entry of entries) {
                const entryPath = path.join(dir, entry.name);
                if (entry.isDirectory()) {
                    await walk(entryPath);
                    continue;
                }
                if (!entry.name.endsWith(".mjs")) { continue; }
                const result = await babel.transformFileAsync(entryPath, {
                    configFile: false,
                    babelrc: false,
                    presets: [["@babel/preset-env", { modules: "commonjs", targets: { node: "18" } }]],
                });
                const code = result.code.replace(/(require\(["'][^"']+)\.mjs(["']\))/g, "$1.js$2");
                await fs.writeFile(entryPath.replace(/\.mjs$/, ".js"), code);
                await fs.rm(entryPath);
            }
        };
        await walk(targetDir);
    }

    console.info(`Copied panda styled-system runtime${cjs ? " (transpiled to CJS)" : ""} and panda.css into ${outDir}`);
};

export {
    run,
    copyPandaArtifacts,
};
