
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

    let IconComponent;
    if (isFolder) {
      IconComponent = isItemExpanded ? FolderOpen : Folder;
    } else {
      IconComponent = item.icon ? item.icon : FileText;
    }

    return (
      <div key={item.id}>
        <div
          className={cn(
            "flex items-center py-1 px-2 text-sm rounded-md cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800",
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
            <div className="mr-1 text-gray-500">
              {isItemExpanded ? (
                <ChevronDown size={16} />
              ) : (
                <ChevronRight size={16} />
              )}
            </div>
          ) : (
            <div className="w-4 mr-1"></div>
          )}
          <div className="text-gray-500 mr-2">
            <IconComponent size={16} />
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
