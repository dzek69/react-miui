import React, { useEffect } from "react";

import { useForceUpdate } from "@ezez/hooks";

import type { Meta, StoryObj } from "@storybook/react-vite";

import { css } from "../../../styled-system/css";
import { Header } from "./Header";
import { StickyHeader } from "./StickyHeader";

// `height: 100%` on the wrapper only resolves against a parent of a definite height — without
// one the whole story grows and the page scrolls instead of the content
const demoBoxClass = css({
    height: "400px",
    border: "1px dashed #ccc",
});

const meta: Meta = {
    title: "Components/Layout/Header/StickyHeader",
    component: StickyHeader,
    tags: ["autodocs", "layout"],
    decorators: [
        (StoryComponent) => <div className={demoBoxClass}><StoryComponent /></div>,
    ],
    argTypes: {
        children: {
            control: {
                disable: true,
            },
            description: "Usual children",
        },
        position: {
            control: {
                type: "select",
            },
            description: "Position of the header",
            options: ["top", "left", "right", "bottom"],
        },
    },
};

type Story = StoryObj<typeof StickyHeader>;

const Primary: Story = {
    render: (args) => {
        // eslint-disable-next-line react/no-array-index-key
        const longContent = new Array(1000).fill(null).map((_, key) => <div key={key}>content</div>);

        return (
            <StickyHeader {...args}>
                <Header>x</Header>
                <StickyHeader.Content>{longContent}</StickyHeader.Content>
            </StickyHeader>
        );
    },
};

const RefsDemo: Story = {
    render: (args) => {
        const ref = React.useRef<HTMLDivElement>(null);
        const refContent = React.useRef<HTMLDivElement>(null);
        const handleForceUpdate = useForceUpdate();

        useEffect(() => {
            handleForceUpdate();
        }, []); // eslint-disable-line react-hooks/exhaustive-deps

        console.info("RefsDemo", {
            ref: ref.current, refContent: refContent.current,
        });

        return (
            <StickyHeader {...args} ref={ref}>
                <Header>x</Header>
                <StickyHeader.Content ref={refContent}>
                    {`Ref: ${ref.current ? `set ${ref.current.nodeName}` : "not set"}`}<br />
                    {`RefContent: ${refContent.current ? `set ${refContent.current.nodeName}` : "not set"}`}<br />
                </StickyHeader.Content>
            </StickyHeader>
        );
    },
};

export {
    Primary,
    RefsDemo,
};

export default meta;
