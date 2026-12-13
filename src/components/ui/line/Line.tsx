import React, { forwardRef } from "react";

import { cx } from "../../../styled-system/css";
import { line as lineRecipe } from "../../../styled-system/recipes";

type LineProps = React.ComponentPropsWithoutRef<"hr"> & {
    vertical?: boolean;
};

// slot class is deterministic (`className` in Line.recipe.ts), which keeps the selector
// export a plain string instead of a runtime-generated hash
const SELECTORS = {
    root: ".rm-line__root",
};

/**
 * A visual separator
 */
const Line = forwardRef<HTMLHRElement, LineProps>((props, ref) => {
    const { vertical, className, ...rest } = props;

    const classes = lineRecipe(vertical ? { vertical } : {});

    return <hr {...rest} className={cx(classes.root, className)} ref={ref} />;
});

Line.displayName = "Line";
Line.toString = () => SELECTORS.root;

export {
    Line,
};
export type { LineProps };
