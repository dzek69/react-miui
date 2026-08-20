import React from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";

import { Input } from "../../form/input/Input";
import { ICON, Icon } from "../../icons/Icon";
import { List } from "../list/List";
import { SearchContainer } from "./SearchContainer";
import { Section } from "./Section";

const meta: Meta<typeof SearchContainer> = {
    title: "Components/Layout/SearchContainer",
    component: SearchContainer,
    tags: ["autodocs", "layout"],
    argTypes: {
        children: { table: { disable: true } },
    },
};

type Story = StoryObj<typeof SearchContainer>;

/**
 * `SearchContainer` only adds an even margin around whatever it holds — typically a search `Input`
 * sitting above the results, outside of any `Section`.
 */
const Primary: Story = {
    render: (args) => (
        <Section.Container>
            <SearchContainer {...args}>
                <Input placeholder={"Search..."} prefix={<Icon name={ICON.search} />} />
            </SearchContainer>
            <Section>
                <List>
                    <List.Header>Messages</List.Header>
                    <List.Item>Lorem</List.Item>
                    <List.Item>Ipsum</List.Item>
                    <List.Item>Dolor</List.Item>
                </List>
            </Section>
            <Section>
                <List>
                    <List.Header>Contacts</List.Header>
                    <List.Item>Lorem</List.Item>
                    <List.Item>Ipsum</List.Item>
                    <List.Item>Dolor</List.Item>
                </List>
            </Section>
        </Section.Container>
    ),
};

// plain inline style, like the scaffolding in the other layout stories — nothing here is
// demonstrating panda, it just makes the container's own box visible
const outlineStyle = { outline: "1px dashed #d02" };

/**
 * The same container with its box outlined, so the margin it contributes is visible.
 */
const Margin: Story = {
    render: (args) => (
        <Section.Container>
            <SearchContainer {...args} style={outlineStyle}>
                <Input placeholder={"Search..."} prefix={<Icon name={ICON.search} />} />
            </SearchContainer>
        </Section.Container>
    ),
};

export {
    Primary,
    Margin,
};

export default meta;
