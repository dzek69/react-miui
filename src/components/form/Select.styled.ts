import { dimensionsPxToRem, styled } from "../../theme";
import { inputContainer, label as inputLabel, wrapper } from "./input/Input.css";

const StyledSelectWrapper = styled("div", {
    ...wrapper,
    padding: 0,
});

const StyledSelectContainer = styled("div", inputContainer);

const StyledSelect = styled("select", {
    "boxSizing": "border-box",
    "height": dimensionsPxToRem(103),
    "color": "$text",
    "display": "flex",
    "alignItems": "center",
    "width": "100%",
    "flex": 1,
    "background": "none",
    "fontFamily": "inherit",
    "padding": `0 ${dimensionsPxToRem(36)}`,
    "border": "none",
    "appearance": "auto",

    "&:disabled, &[data-error=true]": {
        color: "inherit",
    },
});

const StyledLabel = styled("label", inputLabel, {
    left: dimensionsPxToRem(36),
});

// the select keeps its own horizontal padding (unlike Input, where the wrapper pads),
// so prefix/suffix only need an outer margin — the inner gap comes from the select itself
const StyledPrefix = styled("div", {
    display: "flex",
    color: "$text",
    marginInlineStart: dimensionsPxToRem(36),
});

const StyledSuffix = styled("div", {
    display: "flex",
    color: "$text",
    marginInlineEnd: dimensionsPxToRem(36),
});

export {
    StyledSelectWrapper,
    StyledSelectContainer,
    StyledSelect,
    StyledLabel,
    StyledPrefix,
    StyledSuffix,
};
