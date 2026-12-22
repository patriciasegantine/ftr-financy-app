import type { Meta, StoryObj } from "@storybook/react-vite";
import { Plus } from "lucide-react";
import { Button } from "../button/button";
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
  args: {
    action: (
      <Button>
        <Plus />
        New transaction
      </Button>
    ),
  },
};
