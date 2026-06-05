import React from "react";
import { ShieldCheck, Workflow, Cpu, Database } from "lucide-react";

/**
 * Resolves a Lucide React icon element from a given architecture icon name string.
 * Used to keep data structures in lib/constants serializable and decoupled from JSX templates.
 *
 * @param iconName The name of the icon (e.g. "ShieldCheck", "Workflow", "Cpu", "Database").
 * @param className Optional CSS classes to append to the icon node.
 * @returns A React element representing the Lucide icon, or null if not found.
 */
export function getArchitectureIcon(
  iconName: string,
  className?: string,
): React.ReactNode {
  switch (iconName) {
    case "ShieldCheck":
      return React.createElement(ShieldCheck, { className });
    case "Workflow":
      return React.createElement(Workflow, { className });
    case "Cpu":
      return React.createElement(Cpu, { className });
    case "Database":
      return React.createElement(Database, { className });
    default:
      return null;
  }
}
