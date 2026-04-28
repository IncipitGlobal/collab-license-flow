/**
 * Static coverage report for shared layout components.
 *
 * Updated manually as pages adopt <PageHeader /> and <EmptyState />.
 * Surface this in the UI Audit page so the next batch of conversions is obvious.
 */

export interface PageCoverage {
  path: string;
  route: string;
  hasPageHeader: boolean;
  hasEmptyState: boolean;
}

export const PAGE_COVERAGE: PageCoverage[] = [
  // Converted
  { path: 'src/pages/Projects.tsx', route: '/projects', hasPageHeader: true, hasEmptyState: false },
  { path: 'src/pages/Dashboard.tsx', route: '/dashboard', hasPageHeader: true, hasEmptyState: false },
  { path: 'src/pages/Profile.tsx', route: '/profile', hasPageHeader: true, hasEmptyState: false },
  { path: 'src/pages/KnowledgeBase.tsx', route: '/knowledge-base', hasPageHeader: true, hasEmptyState: false },
  { path: 'src/pages/UIAudit.tsx', route: '/ui-audit', hasPageHeader: true, hasEmptyState: true },

  // Excluded by design (no chrome / different layout)
  { path: 'src/pages/Auth.tsx', route: '/auth', hasPageHeader: true, hasEmptyState: true },
  { path: 'src/pages/Index.tsx', route: '/', hasPageHeader: true, hasEmptyState: true },
  { path: 'src/pages/NotFound.tsx', route: '/404', hasPageHeader: true, hasEmptyState: true },

  // Pending conversion
  { path: 'src/pages/AgreementEditor.tsx', route: '/agreement-editor', hasPageHeader: false, hasEmptyState: false },
  { path: 'src/pages/AgreementRepository.tsx', route: '/agreement-repository', hasPageHeader: false, hasEmptyState: false },
  { path: 'src/pages/AgreementRepositoryPage.tsx', route: '/agreements', hasPageHeader: false, hasEmptyState: false },
  { path: 'src/pages/AgreementTemplates.tsx', route: '/agreement-templates', hasPageHeader: false, hasEmptyState: false },
  { path: 'src/pages/ApprovalDashboard.tsx', route: '/approvals', hasPageHeader: false, hasEmptyState: false },
  { path: 'src/pages/ContractEditorPage.tsx', route: '/contract-editor', hasPageHeader: false, hasEmptyState: false },
  { path: 'src/pages/ContractRepository.tsx', route: '/contract-repository', hasPageHeader: false, hasEmptyState: false },
  { path: 'src/pages/ContractTemplates.tsx', route: '/contract-templates', hasPageHeader: false, hasEmptyState: false },
  { path: 'src/pages/IPYieldHubIPX.tsx', route: '/ipyieldhub-ipx', hasPageHeader: false, hasEmptyState: false },
  { path: 'src/pages/IPYieldHubMarketplace.tsx', route: '/ipyieldhub-marketplace', hasPageHeader: false, hasEmptyState: false },
  { path: 'src/pages/IPYieldHubPrism.tsx', route: '/ipyieldhub-prism', hasPageHeader: false, hasEmptyState: false },
  { path: 'src/pages/InvoiceGenerator.tsx', route: '/invoice-generator', hasPageHeader: false, hasEmptyState: false },
  { path: 'src/pages/Licensing.tsx', route: '/licensing', hasPageHeader: false, hasEmptyState: false },
  { path: 'src/pages/LicensingBuilder.tsx', route: '/licensing-builder', hasPageHeader: false, hasEmptyState: false },
  { path: 'src/pages/NotificationHistory.tsx', route: '/notifications', hasPageHeader: false, hasEmptyState: false },
  { path: 'src/pages/PaymentSchedulePage.tsx', route: '/payment-schedule', hasPageHeader: false, hasEmptyState: false },
  { path: 'src/pages/ProjectDetails.tsx', route: '/project-details/:id', hasPageHeader: false, hasEmptyState: false },
  { path: 'src/pages/ProposalGenerator.tsx', route: '/proposal-generator', hasPageHeader: false, hasEmptyState: false },
  { path: 'src/pages/ReportsGenerator.tsx', route: '/reports', hasPageHeader: false, hasEmptyState: false },
  { path: 'src/pages/RevenueReports.tsx', route: '/revenue-reports', hasPageHeader: false, hasEmptyState: false },
  { path: 'src/pages/RoyalFin.tsx', route: '/royalfin', hasPageHeader: false, hasEmptyState: false },
  { path: 'src/pages/RoyalFinAnalytics.tsx', route: '/royalfin-analytics', hasPageHeader: false, hasEmptyState: false },
  { path: 'src/pages/RoyalFinDashboard.tsx', route: '/royalfin-dashboard', hasPageHeader: false, hasEmptyState: false },
  { path: 'src/pages/RoyalFinDetails.tsx', route: '/royalfin-details/:id', hasPageHeader: false, hasEmptyState: false },
  { path: 'src/pages/RoyalFinInsight.tsx', route: '/royalfin-insight', hasPageHeader: false, hasEmptyState: false },
  { path: 'src/pages/RoyalFinNewAgreement.tsx', route: '/royalfin/new', hasPageHeader: false, hasEmptyState: false },
  { path: 'src/pages/RoyalFinPaymentProcess.tsx', route: '/royalfin-payment-process', hasPageHeader: false, hasEmptyState: false },
  { path: 'src/pages/RoyalFinPayments.tsx', route: '/royalfin-payments', hasPageHeader: false, hasEmptyState: false },
  { path: 'src/pages/RoyalFinReportGenerator.tsx', route: '/royalfin-report-generator', hasPageHeader: false, hasEmptyState: false },
  { path: 'src/pages/RoyalFinReportPreview.tsx', route: '/royalfin-report-preview', hasPageHeader: false, hasEmptyState: false },
  { path: 'src/pages/RoyalFinSmartAgreement.tsx', route: '/royalfin-smart-agreement', hasPageHeader: false, hasEmptyState: false },
  { path: 'src/pages/RoyalFinStatements.tsx', route: '/royalfin-statements', hasPageHeader: false, hasEmptyState: false },
  { path: 'src/pages/RoyaltySmartBuilder.tsx', route: '/royalty-smart-builder', hasPageHeader: false, hasEmptyState: false },
  { path: 'src/pages/RoyaltyStatementGenerator.tsx', route: '/royalty-statement-generator', hasPageHeader: false, hasEmptyState: false },
  { path: 'src/pages/RoyaltyStructures.tsx', route: '/royalty-structures', hasPageHeader: false, hasEmptyState: false },
  { path: 'src/pages/SmartLicensingAgreement.tsx', route: '/smart-licensing-agreement', hasPageHeader: false, hasEmptyState: false },
];

export const COVERAGE_STATS = {
  total: PAGE_COVERAGE.length,
  withHeader: PAGE_COVERAGE.filter(p => p.hasPageHeader).length,
  withEmpty: PAGE_COVERAGE.filter(p => p.hasEmptyState).length,
  missingHeader: PAGE_COVERAGE.filter(p => !p.hasPageHeader),
  missingEmpty: PAGE_COVERAGE.filter(p => !p.hasEmptyState),
};