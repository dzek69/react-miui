import React, { forwardRef } from "react";

import { cx } from "../../../styled-system/css";
import { section as sectionRecipe } from "../../../styled-system/recipes";

type SectionContainerProps = React.ComponentPropsWithoutRef<"div">;

// slot class is deterministic (`className` in Section.recipe.ts), which keeps the selector
// export a plain string instead of a runtime-generated hash
const SELECTORS = {
    container: ".rm-section__container",
};

const SectionContainer = forwardRef<HTMLDivElement, SectionContainerProps>((props, ref) => {
    const { className, children, ...rest } = props;

    const classes = sectionRecipe();

    return (
        <div {...rest} className={cx(classes.container, className)} ref={ref}>
            {children}
        </div>
    );
});

SectionContainer.displayName = "Section.Container";
SectionContainer.toString = () => SELECTORS.container;

export { SectionContainer };
export type { SectionContainerProps };
