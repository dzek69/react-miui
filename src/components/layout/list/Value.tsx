import React, { forwardRef } from "react";

import { cx } from "../../../styled-system/css";
import { listvalue as listValueRecipe } from "../../../styled-system/recipes";

type ValueProps = React.ComponentPropsWithoutRef<"div">;

// slot class is deterministic (`className` in Value.recipe.ts), which keeps the selector
// export a plain string instead of a runtime-generated hash
const SELECTORS = {
    root: ".rm-listvalue__root",
};

/**
 * Use this to render a value within `Item`. It's most useful when used with `Item.Label`.
 */
const Value = forwardRef<HTMLDivElement, ValueProps>((props, ref) => {
    const { className, children, ...rest } = props;

    const classes = listValueRecipe();

    return (
        <div {...rest} className={cx(classes.root, className)} ref={ref}>
            {children}
        </div>
    );
});

Value.displayName = "List.Item.Value";
Value.toString = () => SELECTORS.root;

export { Value };
export type { ValueProps };
