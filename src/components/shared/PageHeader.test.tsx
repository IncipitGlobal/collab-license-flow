import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { Button } from "@/components/ui/button";
import { Download, Plus, Sparkles } from "lucide-react";
import { PageHeader } from "./PageHeader";

/**
 * Lightweight visual regression for PageHeader.
 * Snapshots the structural class names so accidental layout drift is caught.
 */
describe("PageHeader layout", () => {
  it("renders title and description with stable structure", () => {
    const { container } = render(
      <PageHeader title="Reports" description="All your reports" />
    );
    const root = container.querySelector('[data-testid="page-header"]')!;
    expect(root).toBeInTheDocument();
    expect(root.className).toContain("flex");
    expect(root.className).toContain("md:flex-row");
    expect(root.className).toContain("md:items-end");
    expect(root.className).toContain("md:justify-between");
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Reports");
    expect(screen.getByText("All your reports")).toBeInTheDocument();
  });

  it("aligns multiple action buttons with consistent height", () => {
    render(
      <PageHeader
        title="Dashboard"
        actions={
          <>
            <Button variant="outline">
              <Download /> Export
            </Button>
            <Button>
              <Plus /> New
            </Button>
          </>
        }
      />
    );
    const actions = screen.getByTestId("page-header-actions");
    expect(actions).toBeInTheDocument();
    expect(actions.className).toContain("flex");
    expect(actions.className).toContain("flex-wrap");
    expect(actions.className).toContain("items-center");
    expect(actions.className).toContain("gap-2");
    // Both buttons should be present
    expect(actions.querySelectorAll("button").length).toBe(2);
  });

  it("renders back button above title when onBack provided", () => {
    render(<PageHeader title="Detail" onBack={() => {}} backLabel="Back to list" />);
    const back = screen.getByRole("button", { name: /back to list/i });
    expect(back).toBeInTheDocument();
    expect(back.className).toContain("-ml-2");
  });

  it("wraps icon in a square badge for consistent alignment", () => {
    const { container } = render(
      <PageHeader title="AI" icon={<Sparkles data-testid="hdr-icon" />} />
    );
    const iconWrapper = container.querySelector("h1")!.previousElementSibling as HTMLElement;
    expect(iconWrapper.className).toContain("rounded-md");
    expect(iconWrapper.className).toContain("bg-primary/10");
    expect(screen.getByTestId("hdr-icon")).toBeInTheDocument();
  });

  it("matches structural snapshot", () => {
    const { container } = render(
      <PageHeader
        title="Snapshot"
        description="stable"
        onBack={() => {}}
        actions={<Button>Go</Button>}
      />
    );
    // Snapshot only the wrapper structure (classes), not children content
    const root = container.querySelector('[data-testid="page-header"]') as HTMLElement;
    const skeleton = {
      tag: root.tagName,
      classes: root.className.split(" ").sort(),
      hasBack: !!root.querySelector("button"),
      hasActions: !!root.querySelector('[data-testid="page-header-actions"]'),
      hasH1: !!root.querySelector("h1"),
    };
    expect(skeleton).toMatchInlineSnapshot(`
      {
        "classes": [
          "flex",
          "flex-col",
          "gap-4",
          "mb-6",
          "md:flex-row",
          "md:items-end",
          "md:justify-between",
        ],
        "hasActions": true,
        "hasBack": true,
        "hasH1": true,
        "tag": "DIV",
      }
    `);
  });
});