import React from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";

import { css } from "../../../styled-system/css";
import { Loading } from "./Loading";

const meta: Meta = {
    title: "Components/UI/Loader/Loading",
    component: Loading,
    tags: ["autodocs", "ui"],
    argTypes: {
        data: {
            type: "boolean",
        },
        isLoading: {
            type: "boolean",
        },
    },
};

type Story = StoryObj<typeof Loading>;

const containerClass = css({
    border: "1px solid black", background: "#ddd", width: 300, height: 300, position: "relative",
});

const Primary: Story = {
    args: {
        isLoading: false,
        data: true,
    },
    render: (args) => {
        return (
            <div className={containerClass}>
                <Loading isLoading={Boolean(args.isLoading)} data={args.data}>
                    Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quibusdam.
                </Loading>
            </div>
        );
    },
};

export {
    Primary,
};

export default meta;
