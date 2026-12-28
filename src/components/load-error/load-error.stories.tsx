import type { Meta, StoryObj } from "@storybook/react-vite";
import { LoadError } from "./load-error";

const meta = {
  component: LoadError,
  args: { title: "We couldn't load your categories", onRetry: () => {} },
} satisfies Meta<typeof LoadError>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
