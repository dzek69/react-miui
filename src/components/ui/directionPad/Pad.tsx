import React, { forwardRef } from "react";

import { cx } from "../../../styled-system/css";
import { directionpad as directionPadRecipe } from "../../../styled-system/recipes";
import { PadButton as Button, PadButtonDotSelector } from "./Button";
import { PadMiddle as Middle } from "./Middle";

type DirectionPadProps = {
    onUpPress?: () => void;
    onDownPress?: () => void;
    onLeftPress?: () => void;
    onRightPress?: () => void;
    onMiddlePress?: () => void;
    middleLabel?: string;
    className?: string;
};

// slot classes are deterministic (`className` in Pad.recipe.ts), which keeps the selector
// exports plain strings instead of runtime-generated hashes
const SELECTORS = {
    root: ".rm-directionpad__root",
    line: ".rm-directionpad__line",
};

const Pad = forwardRef<HTMLDivElement, DirectionPadProps>((props, ref) => {
    const classes = directionPadRecipe();

    return (
        <div className={cx(classes.root, props.className)} ref={ref}>
            <div className={classes.line}>
                <Button onClick={props.onUpPress} />
            </div>
            <div className={classes.line}>
                <Button onClick={props.onLeftPress} />
                <Middle onClick={props.onMiddlePress} label={props.middleLabel} />
                <Button onClick={props.onRightPress} />
            </div>
            <div className={classes.line}>
                <Button onClick={props.onDownPress} />
            </div>
        </div>
    );
});

Pad.displayName = "DirectionPad";
Pad.toString = () => SELECTORS.root;

const DirectionPadLineSelector = SELECTORS.line;
const DirectionPadButtonSelector = Button.toString();
const DirectionPadMiddleSelector = Middle.toString();

export {
    Pad as DirectionPad,
    DirectionPadLineSelector,
    DirectionPadButtonSelector,
    DirectionPadMiddleSelector,
    PadButtonDotSelector as DirectionPadButtonDotSelector,
};
export type { DirectionPadProps };
