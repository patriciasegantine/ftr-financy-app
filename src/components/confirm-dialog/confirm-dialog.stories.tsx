import type { Meta, StoryObj } from "@storybook/react-vite";
import { type ComponentProps, useState } from "react";
import { Button } from "../button/button";
import { ConfirmDialog } from "./confirm-dialog";

const wait = () => new Promise<void>((resolve) => setTimeout(resolve, 600));

function WithTrigger(props: ComponentProps<typeof ConfirmDialog>) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button variant="danger" onClick={() => setOpen(true)}>
        Delete
      </Button>
      <ConfirmDialog
        {...props}
        open={open}
        onOpenChange={setOpen}
        onConfirm={async () => {
          await props.onConfirm();
          setOpen(false);
        }}
      />
    </>
  );
}

const meta = {
  component: ConfirmDialog,
  args: {
    open: false,
    onOpenChange: () => {},
    title: "Delete category?",
    description: "“Food” will be deleted. This can't be undone.",
    confirmLabel: "Delete",
    onConfirm: wait,
  },
  render: (args) => <WithTrigger {...args} />,
} satisfies Meta<typeof ConfirmDialog>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithError: Story = {
  args: {
    onConfirm: async () => {
      await wait();
      throw new Error("Request failed");
    },
  },
};
