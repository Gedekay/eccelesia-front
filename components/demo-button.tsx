"use client";

import { useState } from "react";
import { simulateAction, type DemoAction } from "@/services/demo-actions";
import { Icon } from "@/components/icon";

export function DemoButton({
  children,
  action = "create",
  subject = "Votre demande",
  className = "",
  icon,
}: {
  children: React.ReactNode;
  action?: DemoAction;
  subject?: string;
  className?: string;
  icon?: "arrow" | "plus" | "edit" | "check";
}) {
  const [message, setMessage] = useState("");
  return (
    <span className="demo-action-wrap">
      <button className={className} onClick={() => setMessage(simulateAction(action, subject))}>
        {children}{icon && <Icon name={icon} size={17} />}
      </button>
      {message && <span className="demo-hint" role="status">{message}</span>}
    </span>
  );
}
