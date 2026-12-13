import React from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";

import { css } from "../../styled-system/css";
import { Gap } from "./Gap";

const boxClass = css({
    background: "blue4",
    color: "white",
    padding: "10px 20px",
});

const Box = (props: { children: React.ReactNode }) => <div className={boxClass}>{props.children}</div>;

const meta: Meta = {
    title: "Components/Utils/Gap",
    component: Gap,
    tags: ["autodocs", "ui"],
    args: {
        row: false,
    },
};

type Story = StoryObj<typeof Gap>;

const renderBoxes: Story["render"] = (args) => (
    <Gap {...args}>
        <Box>First</Box>
        <Box>Second</Box>
        <Box>Third</Box>
    </Gap>
);

/**
 * Children stacked in a column with a 10px gap between them.
 */
const Primary: Story = {
    render: renderBoxes,
};

/**
 * `row` lays the children out horizontally.
 */
const Row: Story = {
    args: {
        row: true,
    },
    render: renderBoxes,
};

const centeredClass = css({
    alignItems: "center",
    height: "120px",
    border: "1px dashed {colors.border}",
});

/**
 * Extra styles go through `className`, e.g. panda's `css()`.
 */
const CustomStyled: Story = {
    args: {
        row: true,
    },
    render: (args) => (
        <Gap {...args} className={centeredClass}>
            <Box>Short</Box>
            <Box>
                Taller
                <br />
                one
            </Box>
            <Box>Short</Box>
        </Gap>
    ),
};

export default meta;
export {
    Primary,
    Row,
    CustomStyled,
};
