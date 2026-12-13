import React, { forwardRef } from "react";

import { cx } from "../../styled-system/css";
import { spacer as spacerRecipe } from "../../styled-system/recipes";

type SpacerProps = React.ComponentPropsWithoutRef<"div">;

// slot class is deterministic (`className` in Spacer.recipe.ts), which keeps the selector
// export a plain string instead of a runtime-generated hash
const SELECTORS = {
    root: ".rm-spacer__root",
};

/**
 * Takes all the remaining space of a flex container.
 */
const Spacer = forwardRef<HTMLDivElement, SpacerProps>((props, ref) => {
    const { className, ...rest } = props;
    const classes = spacerRecipe();

    return <div ref={ref} className={cx(classes.root, className)} {...rest} />;
});

Spacer.displayName = "Spacer";
Spacer.toString = () => SELECTORS.root;

export { Spacer };
export type { SpacerProps };
