import React, { forwardRef } from "react";

import { cx } from "../../../styled-system/css";
import { card as cardRecipe } from "../../../styled-system/recipes";

type CardProps = React.ComponentPropsWithoutRef<"div"> & {
    variant?: "margin";
};

// slot class is deterministic (`className` in Card.recipe.ts), which keeps the selector
// export a plain string instead of a runtime-generated hash
const SELECTORS = {
    root: ".rm-card__root",
};

const Card = forwardRef<HTMLDivElement, CardProps>((props, ref) => {
    const { variant, className, children, ...rest } = props;

    const classes = cardRecipe(variant ? { variant } : {});

    return (
        <div {...rest} className={cx(classes.root, className)} ref={ref}>
            {children}
        </div>
    );
});

Card.displayName = "Card";
Card.toString = () => SELECTORS.root;

export { Card };
export type { CardProps };
