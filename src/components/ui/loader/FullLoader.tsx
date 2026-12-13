import React, { forwardRef } from "react";

import type { LoaderProps } from "./Loader";

import { cx } from "../../../styled-system/css";
import { fullloader as fullLoaderRecipe } from "../../../styled-system/recipes";
import { Loader } from "./Loader";

// slot class is deterministic (`className` in FullLoader.recipe.ts), which keeps the selector
// export a plain string instead of a runtime-generated hash
const SELECTORS = {
    root: ".rm-fullloader__root",
};

/**
 * A loader that renders in the middle of available space
 */
const FullLoader = forwardRef<HTMLDivElement, LoaderProps>(({ className, ...props }, ref) => {
    const classes = fullLoaderRecipe();

    return <div ref={ref} className={cx(classes.root, className)}><Loader {...props} /></div>;
});

FullLoader.displayName = "FullLoader";
FullLoader.toString = () => SELECTORS.root;

export { FullLoader };
