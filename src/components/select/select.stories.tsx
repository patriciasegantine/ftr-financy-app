import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { Select } from "./select";

const options = [
  { value: "1", label: "Option 1" },
  { value: "2", label: "Option 2" },
  { value: "3", label: "Option 3" },
];

const meta = {
  component: Select,
  args: { label: "Label", options, onValueChange: () => {} },
  render: function Render(args) {
    const [value, setValue] = useState(args.value);
    return <Select {...args} value={value} onValueChange={setValue} />;
  },
  decorators: [
    (Story) => (
      <div className="w-80">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Select>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Empty: Story = { args: { helper: "Helper" } };

export const Filled: Story = { args: { value: "1", helper: "Helper" } };

export const Error: Story = { args: { error: "Choose an option" } };

export const Disabled: Story = { args: { value: "1", disabled: true } };
