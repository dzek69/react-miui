import React, { forwardRef } from "react";

import type { LoaderProps } from "./Loader";

import { cx } from "../../../styled-system/css";
import { poploader as popLoaderRecipe } from "../../../styled-system/recipes";
import { Loader } from "./Loader";

// slot class is deterministic (`className` in PopLoader.recipe.ts), which keeps the selector
// export a plain string instead of a runtime-generated hash
const SELECTORS = {
    root: ".rm-poploader__root",
};

/**
 * Loader that renders in the top right corner.
 * Suggested use: indicate data revalidation.
 *
 * Requires a parent with `position: relative`.
 */
const PopLoader = forwardRef<HTMLDivElement, LoaderProps>(({ className, ...props }, ref) => {
    const classes = popLoaderRecipe();

    return (
        <div ref={ref} className={cx(classes.root, className)}>
            <Loader className={classes.loader} size={"1rem"} {...props} />
        </div>
    );
});

PopLoader.displayName = "PopLoader";
PopLoader.toString = () => SELECTORS.root;

export { PopLoader };
