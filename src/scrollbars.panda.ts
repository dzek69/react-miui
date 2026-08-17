import { pxToRem } from "./theme";

// panda-format port of scrollbars.css.ts (miuiScrollbars), for spreading into recipes;
// stitches version additionally set `borderRadius: "$1"` on thumbs, but that token was
// never defined (resolved to an undefined css var), so it is omitted here

const thumbStyle = {
    background: "var(--scrollbars-thumb)",
    backgroundClip: "padding-box",
    border: "2px solid var(--scrollbars-bg)",
};

const thumbActive = {
    background: "var(--scrollbars-thumb-active)",
    border: "2px solid var(--scrollbars-bg)",
};

const miuiScrollbars = {
    "--scrollbars-thumb": "token(colors.scrollbarsThumb)",
    "--scrollbars-thumb-active": "token(colors.scrollbarsThumb)",
    "--scrollbars-bg": "transparent",

    "scrollbarColor": "var(--scrollbars-thumb) var(--scrollbars-bg)",
    "scrollbarWidth": "thin !important",

    "&::-webkit-scrollbar": {
        height: pxToRem(7),
        width: pxToRem(7),
        backgroundColor: "transparent",
        borderRadius: pxToRem(7),
    },
    "&::-webkit-scrollbar-thumb:vertical": {
        ...thumbStyle,
        "minHeight": pxToRem(10),
        "marginRight": pxToRem(2),
        "&:active": {
            ...thumbActive,
            minHeight: pxToRem(8),
            marginRight: pxToRem(4),
        },
    },
    "&::-webkit-scrollbar-thumb:horizontal": {
        ...thumbStyle,
        "minWidth": pxToRem(10),
        "marginBottom": pxToRem(2),
        "&:active": {
            ...thumbActive,
            minWidth: pxToRem(8),
            marginBottom: pxToRem(4),
        },
    },
    "&::-webkit-scrollbar-corner": {
        backgroundColor: "transparent",
    },
};

export { miuiScrollbars };
