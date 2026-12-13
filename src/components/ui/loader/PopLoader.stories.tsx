import React from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";

import { css } from "../../../styled-system/css";
import { PopLoader } from "./PopLoader";

const meta: Meta = {
    title: "Components/UI/Loader/PopLoader",
    component: PopLoader,
    tags: ["autodocs", "ui"],
};

type Story = StoryObj<typeof PopLoader>;

const containerClass = css({
    border: "1px solid black", background: "#ddd", width: 300, height: 300, position: "relative",
});

const Primary: Story = {
    args: {},
    render: () => {
        return (
            <div className={containerClass}>
                <PopLoader />
                content, content,<br />
                content, content
            </div>
        );
    },
};

export {
    Primary,
};

export default meta;
