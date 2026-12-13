import React, { forwardRef } from "react";

import { cx } from "../../../styled-system/css";
import { modal as modalRecipe } from "../../../styled-system/recipes";

type RemovePaddingProps = React.ComponentPropsWithoutRef<"div">;

// slot class is deterministic (`className` in Modal.recipe.ts), which keeps the selector
// export a plain string instead of a runtime-generated hash
const RemovePaddingSelector = ".rm-modal__removePadding";

/**
 * Pulls its content over the horizontal padding of the `Modal`. When it is the first (without a title)
 * or the last child of the `Modal` it covers the vertical padding as well.
 */
const RemovePadding = forwardRef<HTMLDivElement, RemovePaddingProps>(({ className, ...rest }, ref) => {
    const classes = modalRecipe();

    return <div {...rest} className={cx(classes.removePadding, className)} ref={ref} />;
});

RemovePadding.displayName = "Modal.RemovePadding";
RemovePadding.toString = () => RemovePaddingSelector;

export { RemovePadding, RemovePaddingSelector };
export type { RemovePaddingProps };
