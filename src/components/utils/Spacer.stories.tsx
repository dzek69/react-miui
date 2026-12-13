import React from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";

import { css } from "../../styled-system/css";
import { Spacer } from "./Spacer";

const barClass = css({
    display: "flex",
    alignItems: "center",
    padding: "10px 20px",
    background: "background",
    border: "1px solid {colors.border}",
});

const meta: Meta = {
    title: "Components/Utils/Spacer",
    component: Spacer,
    tags: ["autodocs", "ui"],
};

type Story = StoryObj<typeof Spacer>;

/**
 * Takes all the space left in a flex container, pushing the siblings that come after it to the far end.
 */
const Primary: Story = {
    render: () => (
        <div className={barClass}>
            <span>Left</span>
            <Spacer />
            <span>Right</span>
        </div>
    ),
};

/**
 * Several spacers share the free space equally.
 */
const Centered: Story = {
    render: () => (
        <div className={barClass}>
            <Spacer />
            <span>Centered</span>
            <Spacer />
        </div>
    ),
};

export default meta;
export {
    Primary,
    Centered,
};
