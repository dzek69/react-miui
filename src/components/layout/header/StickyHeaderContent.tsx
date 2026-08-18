import React, { forwardRef } from "react";

import { cx } from "../../../styled-system/css";
import { stickyheader as stickyHeaderRecipe } from "../../../styled-system/recipes";

type Position = "top" | "left" | "right" | "bottom";

type StickyHeaderContentProps = React.ComponentPropsWithoutRef<"div"> & {
    // @TODO remove "position" from this component props — StickyHeader injects it with cloneElement
    position?: Position;
};

const Content = forwardRef<HTMLDivElement, StickyHeaderContentProps>((props, ref) => {
    const { position = "top", className, children, ...rest } = props;

    const classes = stickyHeaderRecipe({ position });

    return (
        <div {...rest} className={cx(classes.content, className)} ref={ref}>
            {children}
        </div>
    );
});

Content.displayName = "StickyHeader.Content";

export { Content };
export type { Position, StickyHeaderContentProps };
