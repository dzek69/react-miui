import React, { forwardRef } from "react";

import { cx } from "../../styled-system/css";
import { gap as gapRecipe } from "../../styled-system/recipes";

type GapProps = React.ComponentPropsWithoutRef<"div"> & {
    /**
     * Lays the children out in a row instead of a column.
     */
    row?: boolean | undefined;
};

// slot class is deterministic (`className` in Gap.recipe.ts), which keeps the selector
// export a plain string instead of a runtime-generated hash
const SELECTORS = {
    root: ".rm-gap__root",
};

/**
 * Flex container with a 10px gap between its children.
 */
const Gap = forwardRef<HTMLDivElement, GapProps>((props, ref) => {
    const { row, className, ...rest } = props;
    const classes = gapRecipe(row ? { row } : {});

    return <div ref={ref} className={cx(classes.root, className)} {...rest} />;
});

Gap.displayName = "Gap";
Gap.toString = () => SELECTORS.root;

export {
    Gap,
};
export type { GapProps };
