import type { Meta, StoryObj } from "@storybook/react-vite";
import { ChevronRight } from "lucide-react";
import { PaginationButton } from "./pagination-button";

const meta = {
  component: PaginationButton,
  args: { children: "1" },
} satisfies Meta<typeof PaginationButton>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Active: Story = { args: { isActive: true } };

export const Disabled: Story = { args: { disabled: true } };

export const Arrow: Story = {
  args: { "aria-label": "Next page", children: <ChevronRight /> },
};
