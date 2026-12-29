import type { Meta, StoryObj } from "@storybook/react-vite";
import { CategoryIcon } from "./category-icon";

const meta = {
  component: CategoryIcon,
  args: { icon: "UTENSILS", color: "BLUE" },
} satisfies Meta<typeof CategoryIcon>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const AnotherCategory: Story = {
  args: { icon: "PIGGY_BANK", color: "GREEN" },
};

export const Plain: Story = {
  args: { variant: "plain" },
};
