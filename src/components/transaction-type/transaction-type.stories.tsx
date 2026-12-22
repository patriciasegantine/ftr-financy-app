import type { Meta, StoryObj } from "@storybook/react-vite";
import { TransactionType } from "./transaction-type";

const meta = {
  component: TransactionType,
  args: { type: "INCOME" },
} satisfies Meta<typeof TransactionType>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Income: Story = {};

export const Expense: Story = { args: { type: "EXPENSE" } };
