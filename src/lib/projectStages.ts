/**
 * Centralized project / kanban stage styling.
 *
 * Maps each stage from "Idea" → "Launched" (and common Kanban statuses)
 * to a consistent semantic Tailwind class set built on the design tokens
 * defined in src/index.css and tailwind.config.ts.
 *
 * Always use these helpers instead of hardcoding bg-green-100 / text-amber-700 etc.
 */

export type ProjectStage =
  | "Idea"
  | "Planning"
  | "In Progress"
  | "Review"
  | "Approved"
  | "Launched"
  | "On Hold"
  | "Cancelled"
  // Kanban statuses
  | "Pending"
  | "Active"
  | "Completed";

export interface StageStyle {
  /** Badge background + text */
  badge: string;
  /** Larger surface tint (cards, banners) */
  surface: string;
  /** Accent border / left rail */
  accent: string;
  /** Foreground text color */
  text: string;
  /** Short human label (defaults to the key) */
  label: string;
}

const STYLES: Record<ProjectStage, StageStyle> = {
  Idea: {
    badge: "bg-muted text-muted-foreground border border-border",
    surface: "bg-muted/40",
    accent: "border-l-4 border-l-muted-foreground/40",
    text: "text-muted-foreground",
    label: "Idea",
  },
  Planning: {
    badge: "bg-info/15 text-info border border-info/20",
    surface: "bg-info/5",
    accent: "border-l-4 border-l-info",
    text: "text-info",
    label: "Planning",
  },
  "In Progress": {
    badge: "bg-primary/15 text-primary border border-primary/20",
    surface: "bg-primary/5",
    accent: "border-l-4 border-l-primary",
    text: "text-primary",
    label: "In Progress",
  },
  Review: {
    badge: "bg-accent text-accent-foreground border border-accent",
    surface: "bg-accent/40",
    accent: "border-l-4 border-l-accent-foreground/30",
    text: "text-accent-foreground",
    label: "Review",
  },
  Approved: {
    badge: "bg-success/15 text-success border border-success/20",
    surface: "bg-success/5",
    accent: "border-l-4 border-l-success",
    text: "text-success",
    label: "Approved",
  },
  Launched: {
    badge: "bg-success text-success-foreground border border-success",
    surface: "bg-success/10",
    accent: "border-l-4 border-l-success",
    text: "text-success",
    label: "Launched",
  },
  "On Hold": {
    badge: "bg-warning/20 text-warning-foreground border border-warning/30",
    surface: "bg-warning/10",
    accent: "border-l-4 border-l-warning",
    text: "text-warning-foreground",
    label: "On Hold",
  },
  Cancelled: {
    badge: "bg-destructive/15 text-destructive border border-destructive/20",
    surface: "bg-destructive/5",
    accent: "border-l-4 border-l-destructive",
    text: "text-destructive",
    label: "Cancelled",
  },

  // Kanban statuses (legacy)
  Pending: {
    badge: "bg-warning/15 text-warning-foreground border border-warning/30",
    surface: "bg-warning/5",
    accent: "border-l-4 border-l-warning",
    text: "text-warning-foreground",
    label: "Pending",
  },
  Active: {
    badge: "bg-primary/15 text-primary border border-primary/20",
    surface: "bg-primary/5",
    accent: "border-l-4 border-l-primary",
    text: "text-primary",
    label: "Active",
  },
  Completed: {
    badge: "bg-success/15 text-success border border-success/20",
    surface: "bg-success/5",
    accent: "border-l-4 border-l-success",
    text: "text-success",
    label: "Completed",
  },
};

export function getStageStyle(stage: string | undefined | null): StageStyle {
  const key = (stage || "").trim();
  return (STYLES as Record<string, StageStyle>)[key] || STYLES.Idea;
}

export const PROJECT_STAGES: ProjectStage[] = [
  "Idea",
  "Planning",
  "In Progress",
  "Review",
  "Approved",
  "Launched",
];