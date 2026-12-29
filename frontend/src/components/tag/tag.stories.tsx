import type { Meta, StoryObj } from "@storybook/react-vite";
import { Tag } from "./tag";

const meta = {
  component: Tag,
  args: { children: "Label" },
} satisfies Meta<typeof Tag>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Gray: Story = {};

export const Blue: Story = { args: { color: "BLUE" } };

export const Purple: Story = { args: { color: "PURPLE" } };

export const Pink: Story = { args: { color: "PINK" } };

export const Red: Story = { args: { color: "RED" } };

export const Orange: Story = { args: { color: "ORANGE" } };

export const Yellow: Story = { args: { color: "YELLOW" } };

export const Green: Story = { args: { color: "GREEN" } };
