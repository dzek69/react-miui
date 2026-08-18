import React from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";

import { ICON } from "../../icons/Icon";
import { Action } from "../../ui/action/Action";
import { Header } from "./Header";
import { HeaderIconAction } from "./HeaderIconAction";

const meta: Meta = {
    title: "Components/Layout/Header/Header",
    component: Header,
    tags: ["autodocs", "layout"],

    argTypes: {
        before: {
            control: {
                type: "text",
            },
        },
        after: {
            control: {
                type: "text",
            },
        },
    },
    args: {
        before: "Left side",
        children: "Title",
        after: "[Icons]",
    },
};

type Story = StoryObj<typeof Header>;

const Primary: Story = {};
const LongContent: Story = {
    render: (args) => {
        // eslint-disable-next-line react/no-array-index-key
        const longContent = new Array(1000).fill(null).map((_, key) => <div key={key}>content</div>);

        return (
            <>
                <Header {...args} />
                {longContent}

            </>
        );
    },
};

const handleClick = () => { alert(1); };

const WithButtons: Story = {
    args: {
        before: (
            <>
                <HeaderIconAction icon={ICON.back} onClick={handleClick} />
                <HeaderIconAction icon={ICON.checkmark} onClick={handleClick} />
            </>
        ),
    },
};

/**
 * When every child is an `Action`, the header wraps them in `EqualActions` on its own
 * and spaces the group according to `position`.
 */
const JustActions: Story = {
    args: {
        before: null,
        after: null,
    },
    // the actions have to be Header's direct children — a fragment around them would make
    // Header see a single non-Action child and skip the wrapping
    render: ({ children: _children, ...args }) => (
        <Header {...args}>
            <Action label={"Alpha"} icon={ICON.checkmark} onClick={handleClick} />
            <Action label={"Beta"} icon={ICON.heart} onClick={handleClick} />
            <Action label={"Gamma"} icon={ICON.trash} onClick={handleClick} />
        </Header>
    ),
};

const Vertical: Story = {
    args: {
        before: (
            <>
                <HeaderIconAction icon={ICON.back} onClick={handleClick} />
                <HeaderIconAction icon={ICON.checkmark} onClick={handleClick} />
            </>
        ),
        after: null,
        position: "left",
        children: "M",
    },
};

export {
    Primary,
    LongContent,
    WithButtons,
    JustActions,
    Vertical,
};

export default meta;
