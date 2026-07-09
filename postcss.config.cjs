// panda css integration for vite-based tooling (storybook) — enables watch/HMR of styles;
// the published stylesheet is still produced by `panda cssgen` during compile
module.exports = {
    plugins: {
        "@pandacss/dev/postcss": {},
    },
};
