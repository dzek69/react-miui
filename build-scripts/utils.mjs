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
            reject(new Error(`Can't start program`));
        });
    });
};

const STITCHES_TYPES_SOURCE = "node_modules/@stitches/react/types";
const VENDOR_DIR_NAME = "stitches-types";
const DEEP_IMPORT_RE = /(["'])@stitches\/react\/types\/([^"']+)\1/g;

/**
 * Emitted declarations reference `@stitches/react/types/*` deep paths, but stitches' `exports` map only exposes
 * `.` and `./global`, so consumers on `moduleResolution: "bundler"` / `node16` can't resolve them (types degrade
 * to `any`/error). Ship a copy of stitches' type files (with our pnpm patch applied) inside the output and
 * rewrite the deep imports to relative paths, making the declarations self-contained.
 */
const vendorStitchesTypes = async (outDir) => {
    const vendorDir = path.join(outDir, VENDOR_DIR_NAME);
    await fs.mkdir(vendorDir, { recursive: true });
    const typeFiles = (await fs.readdir(STITCHES_TYPES_SOURCE)).filter((file) => file.endsWith(".d.ts"));
    await Promise.all(typeFiles.map((file) => {
        return fs.copyFile(path.join(STITCHES_TYPES_SOURCE, file), path.join(vendorDir, file));
    }));

    const rewriteDir = async (dir) => {
        const entries = await fs.readdir(dir, { withFileTypes: true });
        let count = 0;
        for (const entry of entries) {
            const entryPath = path.join(dir, entry.name);
            if (entry.isDirectory()) {
                if (entryPath === vendorDir) { continue; }
                count += await rewriteDir(entryPath);
                continue;
            }
            if (!entry.name.endsWith(".d.ts")) { continue; }
            const source = await fs.readFile(entryPath, "utf8");
            const rewritten = source.replace(DEEP_IMPORT_RE, (match, quote, subpath) => {
                let relative = path.relative(path.dirname(entryPath), path.join(vendorDir, subpath));
                relative = relative.split(path.sep).join("/");
                if (!relative.startsWith(".")) { relative = "./" + relative; }
                return quote + relative + quote;
            });
            if (rewritten !== source) {
                await fs.writeFile(entryPath, rewritten);
                count++;
            }
        }
        return count;
    };

    const changed = await rewriteDir(outDir);
    console.info(`Vendored stitches types into ${vendorDir}, rewrote deep imports in ${changed} file(s)`);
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
    vendorStitchesTypes,
    copyPandaArtifacts,
}
