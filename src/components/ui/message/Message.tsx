import React, { forwardRef } from "react";

import { cx } from "../../../styled-system/css";
import { message as messageRecipe } from "../../../styled-system/recipes";

type MessageProps = React.ComponentPropsWithoutRef<"div"> & {
    /**
     * Type of the message, which affects its appearance.
     */
    type: "warning" | "error" | "info" | "tip";
    /**
     * Variant of the message, by default the message takes full width and has no space around it.
     * Box variant adds some space around the message.
     */
    variant?: "box" | "stretch";
};

// slot class is deterministic (`className` in Message.recipe.ts), which keeps the selector
// export a plain string instead of a runtime-generated hash
const SELECTORS = {
    root: ".rm-message__root",
};

/**
 * A component that usually displays result of some action or a tip for the user.
 */
const Message = forwardRef<HTMLDivElement, MessageProps>((props, ref) => {
    const { type, variant, className, children, ...rest } = props;

    const classes = messageRecipe({ type, ...(variant ? { variant } : {}) });

    return (
        <div {...rest} className={cx(classes.root, className)} ref={ref}>
            {children}
        </div>
    );
});

Message.displayName = "Message";
Message.toString = () => SELECTORS.root;

export { Message };
export type { MessageProps };
