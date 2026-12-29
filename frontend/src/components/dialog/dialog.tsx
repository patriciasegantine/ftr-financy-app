import * as DialogPrimitive from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { useRef, type ComponentProps } from "react";
import { IconButton } from "../icon-button/icon-button";

/*
  Based on the shadcn/ui dialog, with the project colors. Radix handles what is
  easy to get wrong by hand: focus stays inside while open and returns to the
  button that opened it, Esc and a click outside close it, and the page behind
  does not scroll.
*/

export const Dialog = DialogPrimitive.Root;
export const DialogTrigger = DialogPrimitive.Trigger;
export const DialogClose = DialogPrimitive.Close;

export function DialogContent({
  className = "",
  children,
  onOpenAutoFocus,
  onCloseAutoFocus,
  ...props
}: ComponentProps<typeof DialogPrimitive.Content>) {
  // Radix returns focus only to a DialogTrigger. A dialog opened from state,
  // or from more than one button, returns it to whatever opened it.
  const openerRef = useRef<HTMLElement | null>(null);

  return (
    <DialogPrimitive.Portal>
      <DialogPrimitive.Overlay className="fixed inset-0 z-20 bg-black/50 motion-safe:data-[state=closed]:animate-fade-out motion-safe:data-[state=open]:animate-fade-in" />
      <DialogPrimitive.Content
        className={`fixed top-1/2 left-1/2 z-20 flex max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-md -translate-1/2 flex-col gap-6 overflow-y-auto rounded-xl bg-white p-6 shadow-lg motion-safe:data-[state=closed]:animate-dialog-out motion-safe:data-[state=open]:animate-dialog-in ${className}`}
        onOpenAutoFocus={(event) => {
          openerRef.current = document.activeElement as HTMLElement | null;
          onOpenAutoFocus?.(event);
        }}
        onCloseAutoFocus={(event) => {
          onCloseAutoFocus?.(event);
          if (!event.defaultPrevented && openerRef.current) {
            event.preventDefault();
            openerRef.current.focus();
          }
        }}
        {...props}
      >
        {children}
        <DialogPrimitive.Close asChild>
          <IconButton aria-label="Close" className="absolute top-6 right-6">
            <X />
          </IconButton>
        </DialogPrimitive.Close>
      </DialogPrimitive.Content>
    </DialogPrimitive.Portal>
  );
}

export function DialogHeader({
  className = "",
  ...props
}: ComponentProps<"div">) {
  // Right padding keeps the title clear of the close button.
  return (
    <div className={`flex flex-col gap-1 pr-10 ${className}`} {...props} />
  );
}

export function DialogFooter({
  className = "",
  ...props
}: ComponentProps<"div">) {
  return <div className={`flex flex-col gap-3 ${className}`} {...props} />;
}

export function DialogTitle({
  className = "",
  ...props
}: ComponentProps<typeof DialogPrimitive.Title>) {
  return (
    <DialogPrimitive.Title
      className={`font-semibold text-gray-800 ${className}`}
      {...props}
    />
  );
}

export function DialogDescription({
  className = "",
  ...props
}: ComponentProps<typeof DialogPrimitive.Description>) {
  return (
    <DialogPrimitive.Description
      className={`text-sm text-gray-600 ${className}`}
      {...props}
    />
  );
}
