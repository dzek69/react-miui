import React, { forwardRef } from "react";

import { cx } from "../../../styled-system/css";
import { loader as loaderRecipe } from "../../../styled-system/recipes";
import { useTailSpin } from "../../../utils";

// slot class is deterministic (`className` in Loader.recipe.ts), which keeps the selector
// export a plain string instead of a runtime-generated hash
const SELECTORS = {
    root: ".rm-loader__root",
};

interface Props {
    /**
     * Time in ms for a full spin
     */
    speed?: number;
    /**
     * Color of the spinner, defaults to currentColor
     */
    color?: string;
    /**
     * Size of the spinner, can be unitless, defaults to 2rem
     */
    size?: string | number;
    /**
     * Whether to show the spinner or not
     */
    show?: boolean | undefined | null;
    className?: string;
}

const DEFAULT_SPEED = 400;
const DEFAULT_SIZE = "2rem";

/**
 * Basic spinner.
 *
 * Based on MIT licensed code by Sam Herbert
 * https://github.com/SamHerbert/SVG-Loaders/blob/master/svg-loaders/tail-spin.svg
 */
const Loader = forwardRef<HTMLDivElement, Props>(({
    color = "currentColor", speed = DEFAULT_SPEED, size = DEFAULT_SIZE,
    className, show,
    ...props
}, ref) => {
    const spinnerBg = useTailSpin({ size, color, speed });

    if (show === false) {
        return null;
    }

    return (
        <div
            ref={ref}
            className={cx(loaderRecipe().root, className)}
            style={{ width: size, height: size, backgroundImage: `url('${spinnerBg}')` }}
        />
    );
});

Loader.displayName = "Loader";
Loader.toString = () => SELECTORS.root;

export { Loader };
export type { Props as LoaderProps };
