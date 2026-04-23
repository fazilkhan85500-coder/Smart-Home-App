import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import type * as React from "react";

interface ModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
  /** Show a default "Cancel" button in the footer */
  showCancel?: boolean;
  className?: string;
}

export function Modal({
  open,
  onClose,
  title,
  description,
  children,
  footer,
  showCancel = true,
  className,
}: ModalProps) {
  return (
    <Dialog open={open} onOpenChange={(isOpen) => !isOpen && onClose()}>
      <DialogContent
        className={[
          // Card-elevated styling with scale-in animation
          "card-elevated animate-scale-in",
          // Stronger backdrop blur handled by DialogContent overlay
          "border-border/80 shadow-modal",
          // Better spacing
          "gap-0 p-0 overflow-hidden",
          className,
        ]
          .filter(Boolean)
          .join(" ")}
        data-ocid="modal.dialog"
      >
        {/* Header — larger title, stronger bottom border */}
        <DialogHeader className="px-6 py-5 border-b border-border/80 bg-muted/20">
          <DialogTitle className="font-display font-bold text-xl text-foreground tracking-tight">
            {title}
          </DialogTitle>
          {description && (
            <DialogDescription className="text-sm text-muted-foreground mt-1 leading-relaxed">
              {description}
            </DialogDescription>
          )}
        </DialogHeader>

        {/* Body */}
        <div className="px-6 py-5">{children}</div>

        {/* Footer — improved button spacing, primary gets shadow */}
        {(footer || showCancel) && (
          <DialogFooter className="px-6 py-4 border-t border-border/60 bg-muted/10 gap-2 flex-row justify-end">
            {showCancel && (
              <Button
                variant="outline"
                onClick={onClose}
                className="transition-colors duration-200"
                data-ocid="modal.cancel_button"
              >
                Cancel
              </Button>
            )}
            {footer}
          </DialogFooter>
        )}
      </DialogContent>
    </Dialog>
  );
}
