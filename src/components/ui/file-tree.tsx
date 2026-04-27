
import React, { useState } from "react";
import {
  ChevronDown,
  ChevronRight,
  File,
  Folder,
  FolderOpen,
  FileText,
} from "lucide-react";
import { cn } from "@/lib/utils";

export type FileTreeItem = {
  id: string;
  name: string;
  type: "file" | "folder";
  icon?: React.ReactNode;
  children?: FileTreeItem[];
  meta?: Record<string, any>;
};

type FileTreeProps = {
  items: FileTreeItem[];
  onSelect?: (item: FileTreeItem) => void;
  initialExpanded?: string[];
  className?: string;
};

export const FileTree = ({
  items,
  onSelect,
  initialExpanded = [],
  className,
}: FileTreeProps) => {
  const [expanded, setExpanded] = useState<string[]>(initialExpanded);

  const toggleExpand = (id: string) => {
    setExpanded((current) =>
      current.includes(id)
        ? current.filter((itemId) => itemId !== id)
        : [...current, id]
    );
  };

  const isExpanded = (id: string) => expanded.includes(id);

  const renderItem = (item: FileTreeItem, depth = 0) => {
    const isFolder = item.type === "folder";
    const hasChildren = isFolder && item.children && item.children.length > 0;
    const isItemExpanded = isExpanded(item.id);

    // Use default icons or custom icon if provided
    let iconComponent;
    if (isFolder) {
      iconComponent = isItemExpanded ? <FolderOpen size={16} /> : <Folder size={16} />;
    } else {
      iconComponent = item.icon || <FileText size={16} />;
    }

    return (
      <div key={item.id}>
        <div
          className={cn(
            "flex items-center py-1 px-2 text-sm rounded-md cursor-pointer hover:bg-muted/40 dark:hover:bg-muted",
            "transition-colors"
          )}
          style={{ paddingLeft: `${depth * 12 + 8}px` }}
          onClick={() => {
            if (isFolder && hasChildren) {
              toggleExpand(item.id);
            }
            if (onSelect) {
              onSelect(item);
            }
          }}
        >
          {isFolder && hasChildren ? (
            <div className="mr-1 text-foreground">
              {isItemExpanded ? (
                <ChevronDown size={16} />
              ) : (
                <ChevronRight size={16} />
              )}
            </div>
          ) : (
            <div className="w-4 mr-1"></div>
          )}
          <div className="text-foreground mr-2">
            {iconComponent}
          </div>
          <span>{item.name}</span>
        </div>
        
        {isFolder && hasChildren && isItemExpanded && (
          <div>
            {item.children!.map((child) => renderItem(child, depth + 1))}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className={cn("text-sm", className)}>
      {items.map((item) => renderItem(item))}
    </div>
  );
};
