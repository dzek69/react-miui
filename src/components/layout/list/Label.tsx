import React, { forwardRef } from "react";

import type { ReactNode } from "react";

import { cx } from "../../../styled-system/css";
import { listlabel as listLabelRecipe } from "../../../styled-system/recipes";

type LabelProps = React.ComponentPropsWithoutRef<"div"> & {
    sub?: ReactNode;
};

// slot classes are deterministic (`className` in Label.recipe.ts), which keeps the selector
// exports plain strings instead of runtime-generated hashes
const SELECTORS = {
    root: ".rm-listlabel__root",
    sub: ".rm-listlabel__sub",
};

/**
 * Use this to render a label within `Item`, optionally you can render a sublabel as well (with a tip message for
 * example).
 */
const Label = forwardRef<HTMLDivElement, LabelProps>((props, ref) => {
    const { sub, className, children, ...rest } = props;

    const classes = listLabelRecipe();

    return (
        <div {...rest} className={cx(classes.root, className)} ref={ref}>
            <div>{children}</div>
            {sub != null && <div className={classes.sub}>{sub}</div>}
        </div>
    );
});

Label.displayName = "List.Item.Label";
Label.toString = () => SELECTORS.root;

const ListLabelSubSelector = SELECTORS.sub;

export { Label, ListLabelSubSelector };
export type { LabelProps };
