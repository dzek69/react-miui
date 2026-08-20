import React, { forwardRef } from "react";

import { cx } from "../../../styled-system/css";
import { section as sectionRecipe } from "../../../styled-system/recipes";
import { fnWithProps } from "../../../types/fnWithProps";
import { SectionContainer } from "./SectionContainer";

type SectionProps = React.ComponentPropsWithoutRef<"div"> & {
    vertical?: boolean;
    horizontal?: boolean;
};

// slot class is deterministic (`className` in Section.recipe.ts), which keeps the selector
// export a plain string instead of a runtime-generated hash
const SELECTORS = {
    root: ".rm-section__root",
};

const SectionCmp = forwardRef<HTMLDivElement, SectionProps>((props, ref) => {
    const { vertical, horizontal, className, children, ...rest } = props;

    const classes = sectionRecipe({
        ...(vertical ? { vertical } : {}),
        ...(horizontal ? { horizontal } : {}),
    });

    return (
        <div {...rest} className={cx(classes.root, className)} ref={ref}>
            {children}
        </div>
    );
});
SectionCmp.displayName = "Section";

/**
 * A section is a container that can be used to group related content.
 *
 * You should use it along with the `Section.Container` component. Container stretches to fill the available space and
 * has darker background color, sections are lighter and have a gap between them.
 */
const Section = fnWithProps(SectionCmp, { // it will keep displayName
    Container: SectionContainer,
});
Section.toString = () => SELECTORS.root;

export { Section };
export type { SectionProps };
