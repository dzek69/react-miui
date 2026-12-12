import React, { forwardRef } from "react";

import { cx } from "../../../styled-system/css";
import { equalactions as equalActionsRecipe } from "../../../styled-system/recipes";
import { Action } from "./Action";

type EqualActionsProps = {
    className?: string;
    mode?: "horizontal" | "vertical";
    children: React.ReactNode;
};

// the count is only known at render time, so it can not live in the recipe
type CountStyle = React.CSSProperties & { "--actions-count"?: number | undefined };

// slot class is deterministic (`className` in EqualActions.recipe.ts), which keeps the selector
// export a plain string instead of a runtime-generated hash
const SELECTORS = {
    root: ".rm-equalactions__root",
};

const EqualActions = forwardRef<HTMLDivElement, EqualActionsProps>((props, ref) => {
    React.Children.forEach(props.children, (child) => {
        if (!child || typeof child !== "object" || !("type" in child) || child.type !== Action) {
            throw new TypeError("Every child of EqualActions must be an Action component");
        }
    });

    const style: CountStyle = {
        "--actions-count": React.Children.count(props.children),
    };

    const isVertical = props.mode === "vertical";
    const classes = equalActionsRecipe(isVertical ? { vertical: true } : {});

    return (
        <div
            className={cx(classes.root, props.className)}
            style={style}
            ref={ref}
        >
            {props.children}
        </div>
    );
});

EqualActions.displayName = "EqualActions";
EqualActions.toString = () => SELECTORS.root;

export { EqualActions };
export type { EqualActionsProps };
