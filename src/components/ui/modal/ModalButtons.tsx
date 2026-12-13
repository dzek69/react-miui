import React, { forwardRef } from "react";

import { cx } from "../../../styled-system/css";
import { modalbuttons as modalButtonsRecipe } from "../../../styled-system/recipes";
import { fnWithProps } from "../../../types/fnWithProps";
import { ModalButton } from "./ModalButton";

type ModalButtonsProps = React.ComponentPropsWithoutRef<"div">;

// slot class is deterministic (`className` in ModalButtons.recipe.ts), which keeps the selector
// export a plain string instead of a runtime-generated hash
const ModalButtonsSelector = ".rm-modalbuttons__root";

const ModalButtonsBase = forwardRef<HTMLDivElement, ModalButtonsProps>(({ className, ...rest }, ref) => {
    const classes = modalButtonsRecipe();

    return <div {...rest} className={cx(classes.root, className)} ref={ref} />;
});

ModalButtonsBase.displayName = "ModalButtons";
ModalButtonsBase.toString = () => ModalButtonsSelector;

const ModalButtons = fnWithProps(ModalButtonsBase, {
    Button: ModalButton,
});

export {
    ModalButtons,
};
export type { ModalButtonsProps };
