import { defineConfig } from "@pandacss/dev";

import { reactMiuiPreset } from "./src/panda-preset";

export default defineConfig({
    presets: ["@pandacss/preset-base", reactMiuiPreset],
    preflight: false,
    include: ["./src/**/*.{ts,tsx}"],
    exclude: ["./src/styled-system"],
    outdir: "src/styled-system",
    // the shipped `react-miui/panda.css` fallback must contain every recipe regardless of
    // what panda can statically find in this repo; apps running panda themselves (with the
    // preset) get usage-driven css instead and can ignore that file
    staticCss: {
        recipes: "*",
    },
});
