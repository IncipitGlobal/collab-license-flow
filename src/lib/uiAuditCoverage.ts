/**
 * Static coverage report for shared layout components.
 *
 * Updated as pages adopt <PageHeader /> and <EmptyState />.
 * Routes are kept in sync with src/App.tsx — surface this in the UI Audit
 * page so the next batch of conversions is obvious.
 */

export type ConversionStatus = "converted" | "pending" | "excluded";

export interface PageCoverage {
  path: string;
  route: string;
  hasPageHeader: boolean;
  hasEmptyState: boolean;
  status: ConversionStatus;
  /** Optional note when the audit entry was previously incorrect or intentionally excluded. */
  note?: string;
}

export const PAGE_COVERAGE: PageCoverage[] = [
  // ── Excluded by design (no chrome / different layout) ──
  { path: "src/pages/Index.tsx", route: "/", hasPageHeader: false, hasEmptyState: false, status: "excluded", note: "Marketing landing — uses bespoke hero layout." },
  { path: "src/pages/Auth.tsx", route: "/auth", hasPageHeader: false, hasEmptyState: false, status: "excluded", note: "Centred auth card, no chrome." },
  { path: "src/pages/NotFound.tsx", route: "*", hasPageHeader: false, hasEmptyState: false, status: "excluded", note: "404 uses its own centred message." },

  // ── Converted ──
  { path: "src/pages/Dashboard.tsx", route: "/dashboard", hasPageHeader: true, hasEmptyState: false, status: "converted" },
  { path: "src/pages/Projects.tsx", route: "/projects", hasPageHeader: true, hasEmptyState: false, status: "converted" },
  { path: "src/pages/Profile.tsx", route: "/profile", hasPageHeader: true, hasEmptyState: false, status: "converted" },
  { path: "src/pages/KnowledgeBase.tsx", route: "/knowledge-base", hasPageHeader: true, hasEmptyState: false, status: "converted" },
  { path: "src/pages/UIAudit.tsx", route: "/ui-audit", hasPageHeader: true, hasEmptyState: true, status: "converted" },
  { path: "src/pages/AgreementRepository.tsx", route: "/agreements/repository", hasPageHeader: true, hasEmptyState: false, status: "converted", note: "Route corrected — was listed as /agreement-repository." },
  { path: "src/pages/ContractRepository.tsx", route: "/contracts/repository", hasPageHeader: true, hasEmptyState: true, status: "converted", note: "Route corrected — was listed as /contract-repository." },
  { path: "src/pages/Licensing.tsx", route: "/licensing", hasPageHeader: true, hasEmptyState: false, status: "converted" },
  { path: "src/pages/RoyalFin.tsx", route: "/royalfin", hasPageHeader: true, hasEmptyState: false, status: "converted" },
  { path: "src/pages/RoyalFinDashboard.tsx", route: "/royalfin/dashboard", hasPageHeader: true, hasEmptyState: false, status: "converted", note: "Route corrected — was listed as /royalfin-dashboard." },
  { path: "src/pages/NotificationHistory.tsx", route: "/notifications/history", hasPageHeader: true, hasEmptyState: true, status: "converted", note: "Route corrected — was listed as /notifications." },
  { path: "src/pages/ApprovalDashboard.tsx", route: "/approvals", hasPageHeader: true, hasEmptyState: true, status: "converted" },
  { path: "src/pages/RoyaltyStructures.tsx", route: "/royalfin/royalty/structures", hasPageHeader: true, hasEmptyState: false, status: "converted", note: "Route corrected — was listed as /royalty-structures." },
  { path: "src/pages/InvoiceGenerator.tsx", route: "/invoices", hasPageHeader: true, hasEmptyState: false, status: "converted" },
  { path: "src/pages/IPYieldHubPrism.tsx", route: "/ipyieldhub/prism", hasPageHeader: true, hasEmptyState: true, status: "converted" },
  { path: "src/pages/RevenueReports.tsx", route: "/royalfin/reports/revenue", hasPageHeader: true, hasEmptyState: false, status: "converted" },
  { path: "src/pages/RoyalFinStatements.tsx", route: "/royalfin/statements/generate", hasPageHeader: true, hasEmptyState: false, status: "converted" },
  { path: "src/pages/ReportsGenerator.tsx", route: "/reports/generate", hasPageHeader: true, hasEmptyState: false, status: "converted" },
  { path: "src/pages/RoyalFinAnalytics.tsx", route: "/royalfin/analytics", hasPageHeader: true, hasEmptyState: false, status: "converted" },
  { path: "src/pages/RoyalFinPayments.tsx", route: "/royalfin/payments", hasPageHeader: true, hasEmptyState: false, status: "converted" },
  { path: "src/pages/PaymentSchedulePage.tsx", route: "/royalfin/payments/schedule", hasPageHeader: true, hasEmptyState: false, status: "converted" },
  { path: "src/pages/IPYieldHubMarketplace.tsx", route: "/ipyieldhub/marketplace", hasPageHeader: true, hasEmptyState: false, status: "converted" },
  { path: "src/pages/RoyalFinReportGenerator.tsx", route: "/royalty/report-generator", hasPageHeader: true, hasEmptyState: false, status: "converted" },

  // ── Pending conversion ──
  { path: "src/pages/AgreementEditor.tsx", route: "/agreements/editor", hasPageHeader: false, hasEmptyState: false, status: "pending" },
  { path: "src/pages/AgreementRepositoryPage.tsx", route: "/agreements", hasPageHeader: false, hasEmptyState: false, status: "pending" },
  { path: "src/pages/AgreementTemplates.tsx", route: "/agreements/templates", hasPageHeader: false, hasEmptyState: false, status: "pending", note: "Pure wrapper — header lives in <LicensingTemplates />." },
  { path: "src/pages/ContractEditorPage.tsx", route: "/contracts/editor", hasPageHeader: false, hasEmptyState: false, status: "pending" },
  { path: "src/pages/ContractTemplates.tsx", route: "/contracts/templates", hasPageHeader: false, hasEmptyState: false, status: "pending" },
  { path: "src/pages/IPYieldHubIPX.tsx", route: "/ipyieldhub/ipx", hasPageHeader: false, hasEmptyState: false, status: "pending" },
  { path: "src/pages/LicensingBuilder.tsx", route: "/licensing/builder", hasPageHeader: false, hasEmptyState: false, status: "pending" },
  { path: "src/pages/MultiTokenSLA.tsx", route: "/sla/multi-token", hasPageHeader: false, hasEmptyState: false, status: "pending", note: "Missing from previous coverage list." },
  { path: "src/pages/ProjectDetails.tsx", route: "/project-details/:id", hasPageHeader: false, hasEmptyState: false, status: "pending" },
  { path: "src/pages/ProposalGenerator.tsx", route: "/proposals", hasPageHeader: false, hasEmptyState: false, status: "pending" },
  { path: "src/pages/RoyalFinDetails.tsx", route: "/royalfin/details/:id", hasPageHeader: false, hasEmptyState: false, status: "pending" },
  { path: "src/pages/RoyalFinInsight.tsx", route: "/royalfin/insights", hasPageHeader: false, hasEmptyState: false, status: "pending", note: "Route corrected — was listed as /royalfin-insight." },
  { path: "src/pages/RoyalFinNewAgreement.tsx", route: "/royalfin/new-agreement", hasPageHeader: false, hasEmptyState: false, status: "pending", note: "Route corrected — was listed as /royalfin/new." },
  { path: "src/pages/RoyalFinPaymentProcess.tsx", route: "/royalfin/payment-process/:id", hasPageHeader: false, hasEmptyState: false, status: "pending" },
  { path: "src/pages/RoyalFinReportPreview.tsx", route: "/royalty/report-preview", hasPageHeader: false, hasEmptyState: false, status: "pending" },
  { path: "src/pages/RoyalFinSmartAgreement.tsx", route: "/royalfin/smart-agreement", hasPageHeader: false, hasEmptyState: false, status: "pending" },
  { path: "src/pages/RoyaltySmartBuilder.tsx", route: "/royalty/smart-builder", hasPageHeader: false, hasEmptyState: false, status: "pending" },
  { path: "src/pages/RoyaltyStatementGenerator.tsx", route: "/royalty/statement-generator", hasPageHeader: false, hasEmptyState: false, status: "pending" },
  { path: "src/pages/SmartLicensingAgreement.tsx", route: "/sla", hasPageHeader: false, hasEmptyState: false, status: "pending" },
];

const inScope = PAGE_COVERAGE.filter((p) => p.status !== "excluded");

export const COVERAGE_STATS = {
  total: PAGE_COVERAGE.length,
  inScope: inScope.length,
  withHeader: inScope.filter((p) => p.hasPageHeader).length,
  withEmpty: inScope.filter((p) => p.hasEmptyState).length,
  converted: PAGE_COVERAGE.filter((p) => p.status === "converted").length,
  pending: PAGE_COVERAGE.filter((p) => p.status === "pending").length,
  excluded: PAGE_COVERAGE.filter((p) => p.status === "excluded").length,
  missingHeader: inScope.filter((p) => !p.hasPageHeader),
  missingEmpty: inScope.filter((p) => !p.hasEmptyState),
};
