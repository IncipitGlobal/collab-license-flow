import React from "react";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { cn } from "@/lib/utils";

export interface PageHeaderProps {
  title: string;
  description?: string;
  onBack?: () => void;
  backLabel?: string;
  actions?: React.ReactNode;
  icon?: React.ReactNode;
  className?: string;
}

/**
 * Standardized page header used across all module pages.
 * Provides a consistent back button, title, description and action slot.
 */
export const PageHeader: React.FC<PageHeaderProps> = ({
  title,
  description,
  onBack,
  backLabel = "Back",
  actions,
  icon,
  className,
}) => {
  return (
    <div
      data-testid="page-header"
      className={cn(
        "flex flex-col gap-4 md:flex-row md:items-end md:justify-between mb-6",
        className
      )}
    >
      <div className="min-w-0 flex-1">
        {onBack && (
          <Button
            variant="ghost"
            size="sm"
            onClick={onBack}
            className="mb-3 -ml-2 h-8 px-2 text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="mr-1.5 h-4 w-4" />
            {backLabel}
          </Button>
        )}
        <div className="flex items-center gap-2.5">
          {icon && (
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary [&>svg]:h-5 [&>svg]:w-5">
              {icon}
            </span>
          )}
          <h1 className="truncate text-2xl font-bold tracking-tight">{title}</h1>
        </div>
        {description && (
          <p className="mt-1 max-w-2xl text-sm text-muted-foreground">{description}</p>
        )}
      </div>
      {actions && (
        <div
          data-testid="page-header-actions"
          className="flex shrink-0 flex-wrap items-center gap-2 [&_button]:h-9 [&_button>svg]:h-4 [&_button>svg]:w-4"
        >
          {actions}
        </div>
      )}
    </div>
  );
};

export default PageHeader;