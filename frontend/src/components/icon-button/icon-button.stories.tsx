import type { Meta, StoryObj } from "@storybook/react-vite";
import { SquarePen, Trash } from "lucide-react";
import { IconButton } from "./icon-button";

const meta = {
  component: IconButton,
  args: { "aria-label": "Edit", children: <SquarePen /> },
} satisfies Meta<typeof IconButton>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Danger: Story = {
  args: { "aria-label": "Delete", variant: "danger", children: <Trash /> },
};

export const Disabled: Story = { args: { disabled: true } };

export const DangerDisabled: Story = {
  args: {
    "aria-label": "Delete",
    variant: "danger",
    disabled: true,
    children: <Trash />,
  },
};
