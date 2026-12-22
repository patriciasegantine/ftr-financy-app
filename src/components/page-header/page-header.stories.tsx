import type { Meta, StoryObj } from "@storybook/react-vite";
import { Plus } from "lucide-react";
import { PageHeader } from "./page-header";

const meta = {
  component: PageHeader,
  args: {
    title: "Transactions",
    description: "Manage all your financial transactions",
  },
} satisfies Meta<typeof PageHeader>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithAction: Story = {
  args: { action: { label: "New transaction", icon: <Plus /> } },
};

export const WithDisabledAction: Story = {
  args: {
    action: { label: "New transaction", icon: <Plus />, disabled: true },
  },
};
