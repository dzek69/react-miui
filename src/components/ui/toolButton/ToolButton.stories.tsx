import React from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";

import { css } from "../../../styled-system/css";
import { ToolButton } from "./ToolButton";

const darkBackgroundClass = css({ background: "blue5", padding: "50px" });
const lightBackgroundClass = css({ background: "white", padding: "50px" });

const meta: Meta = {
    title: "Components/UI/ToolButton",
    component: ToolButton,
    tags: ["autodocs", "ui"],
    argTypes: {
        variant: {
            control: {
                type: "select",
            },
            options: ["default", "secondary", "secondaryOnLight"],
        },
    },
};

type Story = StoryObj<typeof ToolButton>;

const Primary: Story = {
    args: {
        children: "Click me",
        onClick: () => { alert("Clicked"); },
    },
    render: args => {
        return (
            <div className={args.variant === "secondaryOnLight" ? lightBackgroundClass : darkBackgroundClass}>
                <ToolButton {...args} />
            </div>
        );
    },
};
export default meta;
export {
    Primary,
};
