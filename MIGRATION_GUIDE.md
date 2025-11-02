# File Migration Guide to demo.incipit.global

## Overview
This guide lists all files needed to migrate functionality from this project to demo.incipit.global.

## ⚠️ IMPORTANT PREREQUISITES

1. **Ensure you have access** to the demo.incipit.global codebase
2. **Backup the target project** before copying files
3. **Install all dependencies** after copying package.json
4. **Update Supabase credentials** in .env file
5. **Test each module** individually after migration

---

## 🔧 CORE INFRASTRUCTURE FILES (REQUIRED FOR ALL MENUS)

Copy these files first - they're required for the app to function:

### Entry Points & Configuration
```
src/main.tsx
src/App.tsx
src/index.css
src/vite-env.d.ts
vite.config.ts
tailwind.config.ts
postcss.config.js
tsconfig.json
tsconfig.app.json
tsconfig.node.json
components.json
.gitignore
```

### Layout & Navigation
```
src/components/Layout.tsx
src/components/Navbar.tsx
src/components/Sidebar.tsx
src/components/AppSidebar.tsx
```

### Core Utilities & Hooks
```
src/lib/utils.ts
src/hooks/use-mobile.tsx
src/hooks/use-toast.ts
src/hooks/useAutoSave.ts
src/hooks/useAIIntegration.ts
src/hooks/usePANDORAValidation.ts
```

### Supabase Integration (If using Lovable Cloud)
```
src/integrations/supabase/client.ts
src/integrations/supabase/types.ts
.env
```
**⚠️ CRITICAL:** Update `.env` with demo.incipit.global Supabase credentials:
```env
VITE_SUPABASE_URL=<your-demo-project-url>
VITE_SUPABASE_PUBLISHABLE_KEY=<your-demo-anon-key>
VITE_SUPABASE_PROJECT_ID=<your-demo-project-id>
```

### Context Providers
```
src/contexts/PANDORAContext.tsx
```

### Type Definitions
```
src/types/pandora.ts
```

### Utilities
```
src/utils/pandoraValidation.ts
```

### Public Assets
```
public/favicon.ico
public/placeholder.svg
public/robots.txt
```

---

## 🎨 UI COMPONENT LIBRARY (REQUIRED)

Copy the **entire** `src/components/ui/` directory:

```
src/components/ui/accordion.tsx
src/components/ui/alert-dialog.tsx
src/components/ui/alert.tsx
src/components/ui/aspect-ratio.tsx
src/components/ui/avatar.tsx
src/components/ui/badge.tsx
src/components/ui/bar-chart.tsx
src/components/ui/breadcrumb.tsx
src/components/ui/button.tsx
src/components/ui/calendar.tsx
src/components/ui/card.tsx
src/components/ui/carousel.tsx
src/components/ui/chart.tsx
src/components/ui/checkbox.tsx
src/components/ui/collapsible.tsx
src/components/ui/command.tsx
src/components/ui/context-menu.tsx
src/components/ui/custom-progress.tsx
src/components/ui/dialog.tsx
src/components/ui/drawer.tsx
src/components/ui/dropdown-menu.tsx
src/components/ui/file-tree.tsx
src/components/ui/form.tsx
src/components/ui/hover-card.tsx
src/components/ui/input-otp.tsx
src/components/ui/input.tsx
src/components/ui/label.tsx
src/components/ui/menubar.tsx
src/components/ui/navigation-menu.tsx
src/components/ui/pagination.tsx
src/components/ui/popover.tsx
src/components/ui/progress.tsx
src/components/ui/radio-group.tsx
src/components/ui/resizable.tsx
src/components/ui/scroll-area.tsx
src/components/ui/select.tsx
src/components/ui/separator.tsx
src/components/ui/sheet.tsx
src/components/ui/sidebar.tsx
src/components/ui/skeleton.tsx
src/components/ui/slider.tsx
src/components/ui/sonner.tsx
src/components/ui/switch.tsx
src/components/ui/table.tsx
src/components/ui/tabs.tsx
src/components/ui/textarea.tsx
src/components/ui/toast.tsx
src/components/ui/toaster.tsx
src/components/ui/toggle-group.tsx
src/components/ui/toggle.tsx
src/components/ui/tooltip.tsx
src/components/ui/use-toast.ts
```

---

## 📊 DASHBOARD MENU FILES

### Pages
```
src/pages/Dashboard.tsx
src/pages/Index.tsx
```

### Components
```
src/components/dashboard/Stats.tsx
src/components/dashboard/Tasks.tsx
src/components/dashboard/TasksOverview.tsx
src/components/dashboard/RecentActivity.tsx
src/components/dashboard/ProjectStatus.tsx
src/components/dashboard/ActiveProjects.tsx
src/components/dashboard/MenuTabs.tsx
```

---

## 📜 LICENSING MENU FILES

### Pages
```
src/pages/Licensing.tsx
src/pages/LicensingBuilder.tsx
src/pages/SmartLicensingAgreement.tsx
src/pages/MultiTokenSLA.tsx
src/pages/AgreementEditor.tsx
src/pages/AgreementRepository.tsx
src/pages/AgreementRepositoryPage.tsx
src/pages/AgreementTemplates.tsx
src/pages/ContractTemplates.tsx
src/pages/ContractEditorPage.tsx
src/pages/ContractRepository.tsx
```

### Licensing Components
```
src/components/licensing/LicensingOverview.tsx
src/components/licensing/LicensingTemplates.tsx
src/components/licensing/LicensingRepository.tsx
src/components/licensing/LicensingActionsMenu.tsx
src/components/licensing/LicensingAIAssistant.tsx
src/components/licensing/TemplatePreviewModal.tsx
```

### Agreement Components
```
src/components/agreements/AgreementList.tsx
src/components/agreements/AgreementTemplates.tsx
src/components/agreements/CollaborativeEditor.tsx
src/components/agreements/DocumentPreview.tsx
src/components/agreements/VersionHistory.tsx
src/components/agreements/ReviewPanel.tsx
src/components/agreements/SearchFilters.tsx
src/components/agreements/ClauseLibrary.tsx
src/components/agreements/AIAssistant.tsx
src/components/agreements/AIRecommendations.tsx
src/components/agreements/UserManagementDialog.tsx
```

### Contract Components
```
src/components/contracts/ContractActions.tsx
src/components/contracts/ContractPreviewModal.tsx
src/components/contracts/DigitalSignaturePanel.tsx
```

### SLA Components (Copy entire directory)
```
src/components/sla/SLASteps.tsx
src/components/sla/SLAAIAssistant.tsx
src/components/sla/steps/AgreementInitialisation.tsx
src/components/sla/steps/AmendmentTermination.tsx
src/components/sla/steps/CoBrandingPartnership.tsx
src/components/sla/steps/EntityManagement.tsx
src/components/sla/steps/FinancialTerms.tsx
src/components/sla/steps/IPAssetManagement.tsx
src/components/sla/steps/LegalSafeguards.tsx
src/components/sla/steps/MonitoringDashboard.tsx
src/components/sla/steps/PaymentTerms.tsx
src/components/sla/steps/PerformanceCompliance.tsx
src/components/sla/steps/ReportingAudit.tsx
src/components/sla/steps/RoyaltyDistribution.tsx
src/components/sla/steps/ScenarioSimulation.tsx
src/components/sla/steps/TerritoryMarket.tsx
src/components/sla/steps/TokenizationVerification.tsx
```

### Shared Components
```
src/components/shared/DigitalSignature.tsx
```

---

## 💰 ROYALFIN MENU FILES

### Pages
```
src/pages/RoyalFin.tsx
src/pages/RoyalFinDashboard.tsx
src/pages/RoyalFinNewAgreement.tsx
src/pages/RoyalFinDetails.tsx
src/pages/RoyalFinAnalytics.tsx
src/pages/RoyalFinInsight.tsx
src/pages/RoyalFinPayments.tsx
src/pages/RoyalFinPaymentProcess.tsx
src/pages/RoyalFinSmartAgreement.tsx
src/pages/RoyalFinStatements.tsx
src/pages/RoyaltySmartBuilder.tsx
src/pages/RoyaltyStatementGenerator.tsx
src/pages/RoyalFinReportGenerator.tsx
src/pages/RoyalFinReportPreview.tsx
src/pages/RevenueReports.tsx
src/pages/PaymentSchedulePage.tsx
src/pages/RoyaltyStructures.tsx
src/pages/ReportsGenerator.tsx
```

### RoyalFin Core Components
```
src/components/royalfin/RoyaltyDashboard.tsx
src/components/royalfin/PerformanceTracking.tsx
src/components/royalfin/PredictiveAnalytics.tsx
src/components/royalfin/SalesTracking.tsx
src/components/royalfin/Compliance.tsx
src/components/royalfin/ComplianceResources.tsx
src/components/royalfin/ComplianceModals.tsx
src/components/royalfin/FinancialOperations.tsx
src/components/royalfin/FinancialModals.tsx
src/components/royalfin/AIAssistant.tsx
src/components/royalfin/AICalculator.tsx
src/components/royalfin/Reports.tsx
src/components/royalfin/AdditionalPartyForm.tsx
src/components/royalfin/AnalyticsDetail.tsx
src/components/royalfin/CalendarModal.tsx
src/components/royalfin/InsightDialog.tsx
src/components/royalfin/PaymentModals.tsx
src/components/royalfin/QuickActionsModals.tsx
src/components/royalfin/ReportGeneratorModal.tsx
src/components/royalfin/RevenueSplitConfig.tsx
src/components/royalfin/RoyalFinModals.tsx
src/components/royalfin/RoyaltyRateConfig.tsx
src/components/royalfin/RoyaltyStructureModals.tsx
src/components/royalfin/SmartRecommendations.tsx
```

### RoyalFin Agreement Components
```
src/components/royalfin/agreements/AgreementBasicDetails.tsx
src/components/royalfin/agreements/AgreementPartiesSection.tsx
src/components/royalfin/agreements/AgreementPaymentTerms.tsx
src/components/royalfin/agreements/AgreementReviewSection.tsx
src/components/royalfin/agreements/AgreementRoyaltiesSection.tsx
```

### RoyalFin Smart Builder Components
```
src/components/royalfin/smartbuilder/CoBrandingProvisions.tsx
src/components/royalfin/smartbuilder/IntellectualProperty.tsx
src/components/royalfin/smartbuilder/LegalSafeguards.tsx
src/components/royalfin/smartbuilder/PartiesIdentification.tsx
src/components/royalfin/smartbuilder/PaymentTerms.tsx
src/components/royalfin/smartbuilder/PerformanceStandards.tsx
src/components/royalfin/smartbuilder/RecoupmentOptions.tsx
src/components/royalfin/smartbuilder/ReportingAudit.tsx
src/components/royalfin/smartbuilder/ReviewFinalization.tsx
src/components/royalfin/smartbuilder/RoyaltyStructure.tsx
src/components/royalfin/smartbuilder/ScopeDefinition.tsx
src/components/royalfin/smartbuilder/SetupModeSelection.tsx
src/components/royalfin/smartbuilder/Steps.tsx
src/components/royalfin/smartbuilder/VariableRates.tsx
```

---

## 📁 PROJECTS MENU FILES

### Pages
```
src/pages/Projects.tsx
src/pages/ProjectDetails.tsx
src/pages/ProposalGenerator.tsx
src/pages/InvoiceGenerator.tsx
```

### Project Components (Copy entire directory)
```
src/components/projects/ProjectCard.tsx
src/components/projects/ProjectFinance.tsx
src/components/projects/ProjectTeam.tsx
src/components/projects/ProjectChat.tsx
src/components/projects/ProjectMilestones.tsx
src/components/projects/KanbanBoard.tsx
src/components/projects/CreateProjectDialog.tsx
src/components/projects/AddTaskDialog.tsx
src/components/projects/ProjectAIAssistant.tsx
src/components/projects/BudgetAnalyzer.tsx
src/components/projects/TimelineAnalytics.tsx
src/components/projects/WorkflowAutomations.tsx
src/components/projects/ActivityInsights.tsx
src/components/projects/RoyalFinProjectCard.tsx
src/components/projects/RoyalFinProjectIntegration.tsx
src/components/projects/ServiceProviderCard.tsx
src/components/projects/AIProjectCreator.tsx
src/components/projects/AdjustBudgetDialog.tsx
src/components/projects/CreateInvoiceDialog.tsx
src/components/projects/CustomizeCalculationsDialog.tsx
src/components/projects/ExportRoyaltyReportDialog.tsx
src/components/projects/GenerateProposalDialog.tsx
src/components/projects/InviteMemberModal.tsx
src/components/projects/ProjectTypeSelector.tsx
src/components/projects/QuickActionsModal.tsx
src/components/projects/SmartTemplateFormModal.tsx
src/components/projects/TeamMemberActions.tsx
src/components/projects/ViewInvoiceDialog.tsx
```

---

## 🎯 IP YIELD HUB MENU FILES

### Pages
```
src/pages/IPYieldHubIPX.tsx
src/pages/IPYieldHubMarketplace.tsx
src/pages/IPYieldHubPrism.tsx
```

### Components
```
src/components/ipx/InteractiveSandboxModal.tsx
src/components/monetization/MonetizationDashboard.tsx
```

---

## 🔐 PANDORA MODULE FILES (If using PANDORA system)

### Pages
```
src/pages/SmartLicensingAgreement.tsx (already listed above)
```

### PANDORA Components
```
src/components/pandora/PANDORAAIAssistant.tsx
src/components/pandora/PANDORAActions.tsx
src/components/pandora/PANDORAAutoSaveIndicator.tsx
src/components/pandora/PANDORAHeader.tsx
src/components/pandora/PANDORAMainContent.tsx
src/components/pandora/PANDORANavigation.tsx
src/components/pandora/PANDORAProgress.tsx
src/components/pandora/PANDORASteps.tsx
```

### PANDORA Step Components (Copy entire directories)
```
src/components/pandora/steps/AgreementInitialisation.tsx
src/components/pandora/steps/AmendmentEngine.tsx
src/components/pandora/steps/AmendmentHistoryModal.tsx
src/components/pandora/steps/AmendmentTermination.tsx
src/components/pandora/steps/AuditTrail.tsx
src/components/pandora/steps/CoBrandingPartnership.tsx
src/components/pandora/steps/ComprehensiveAnalytics.tsx
src/components/pandora/steps/DownstreamDistribution.tsx
src/components/pandora/steps/EntityManagement.tsx
src/components/pandora/steps/FinancialTerms.tsx
src/components/pandora/steps/IPAssetManagement.tsx
src/components/pandora/steps/IPGroupLicensing.tsx
src/components/pandora/steps/LegacyAssetReplacement.tsx
src/components/pandora/steps/LegalSafeguards.tsx
src/components/pandora/steps/PaymentTerms.tsx
src/components/pandora/steps/PerformanceCompliance.tsx
src/components/pandora/steps/PerformanceDashboard.tsx
src/components/pandora/steps/PerformanceMonitoring.tsx
src/components/pandora/steps/ReportingAudit.tsx
src/components/pandora/steps/ReportsPreviewModal.tsx
src/components/pandora/steps/RoyaltyDistribution.tsx
src/components/pandora/steps/ScenarioSimulation.tsx
src/components/pandora/steps/ScenarioSimulationResults.tsx
src/components/pandora/steps/TemplateCreationModal.tsx
src/components/pandora/steps/TerritoryMarket.tsx
src/components/pandora/steps/TokenizationVerification.tsx
src/components/pandora/steps/TriggerCreationModal.tsx
src/components/pandora/steps/UsageConditionTriggers.tsx
src/components/pandora/steps/UsageRestrictions.tsx
src/components/pandora/steps/index.tsx
```

### PANDORA Subdirectories
```
src/components/pandora/steps/amendment/TemplateManagement.tsx
src/components/pandora/steps/amendment/TriggerCreation.tsx
src/components/pandora/steps/analytics/PredictiveInsightActions.tsx
src/components/pandora/steps/performance/PerformanceAlerts.tsx
src/components/pandora/steps/performance/PerformanceAnalytics.tsx
src/components/pandora/steps/performance/PerformanceDashboard.tsx
src/components/pandora/steps/performance/PerformanceSettings.tsx
```

---

## 📄 ADDITIONAL SUPPORTING FILES

```
src/pages/KnowledgeBase.tsx
src/pages/Profile.tsx
src/pages/NotFound.tsx
src/App.css
eslint.config.js
```

---

## 📦 PACKAGE.JSON DEPENDENCIES

After copying files, ensure these packages are installed in demo.incipit.global:

```bash
npm install @hookform/resolvers@^3.9.0
npm install @radix-ui/react-accordion@^1.2.0
npm install @radix-ui/react-alert-dialog@^1.1.1
npm install @radix-ui/react-aspect-ratio@^1.1.0
npm install @radix-ui/react-avatar@^1.1.0
npm install @radix-ui/react-checkbox@^1.1.1
npm install @radix-ui/react-collapsible@^1.1.0
npm install @radix-ui/react-context-menu@^2.2.1
npm install @radix-ui/react-dialog@^1.1.2
npm install @radix-ui/react-dropdown-menu@^2.1.1
npm install @radix-ui/react-hover-card@^1.1.1
npm install @radix-ui/react-label@^2.1.0
npm install @radix-ui/react-menubar@^1.1.1
npm install @radix-ui/react-navigation-menu@^1.2.0
npm install @radix-ui/react-popover@^1.1.1
npm install @radix-ui/react-progress@^1.1.0
npm install @radix-ui/react-radio-group@^1.2.0
npm install @radix-ui/react-scroll-area@^1.1.0
npm install @radix-ui/react-select@^2.1.1
npm install @radix-ui/react-separator@^1.1.0
npm install @radix-ui/react-slider@^1.2.0
npm install @radix-ui/react-slot@^1.1.0
npm install @radix-ui/react-switch@^1.1.0
npm install @radix-ui/react-tabs@^1.1.0
npm install @radix-ui/react-toast@^1.2.1
npm install @radix-ui/react-toggle@^1.1.0
npm install @radix-ui/react-toggle-group@^1.1.0
npm install @radix-ui/react-tooltip@^1.1.4
npm install @supabase/supabase-js@^2.58.0
npm install @tanstack/react-query@^5.56.2
npm install class-variance-authority@^0.7.1
npm install clsx@^2.1.1
npm install cmdk@^1.0.0
npm install date-fns@^3.6.0
npm install embla-carousel-react@^8.3.0
npm install input-otp@^1.2.4
npm install lucide-react@^0.462.0
npm install next-themes@^0.3.0
npm install react@^18.3.1
npm install react-day-picker@^8.10.1
npm install react-dom@^18.3.1
npm install react-hook-form@^7.53.0
npm install react-resizable-panels@^2.1.3
npm install react-router-dom@^6.26.2
npm install recharts@^2.12.7
npm install sonner@^1.5.0
npm install tailwind-merge@^2.5.2
npm install tailwindcss-animate@^1.0.7
npm install vaul@^0.9.3
npm install zod@^3.23.8
```

---

## ✅ MIGRATION CHECKLIST

### Pre-Migration
- [ ] Backup demo.incipit.global project
- [ ] Ensure you have git version control
- [ ] Create a new branch for migration: `git checkout -b migration/licensing-royalfin`

### Phase 1: Core Setup
- [ ] Copy all **Core Infrastructure Files**
- [ ] Copy all **UI Component Library** files
- [ ] Update `package.json` with dependencies
- [ ] Run `npm install`
- [ ] Update `.env` with demo.incipit.global Supabase credentials
- [ ] Test that app builds: `npm run build`

### Phase 2: Route Configuration
- [ ] Update `src/App.tsx` with new routes for all copied pages
- [ ] Update `src/components/Sidebar.tsx` with menu items
- [ ] Update `src/components/AppSidebar.tsx` with menu items
- [ ] Test navigation between pages

### Phase 3: Dashboard Module
- [ ] Copy all Dashboard pages
- [ ] Copy all Dashboard components
- [ ] Test `/dashboard` route
- [ ] Verify all stats and cards render correctly

### Phase 4: Licensing Module
- [ ] Copy all Licensing pages
- [ ] Copy all Licensing components
- [ ] Copy Agreement components
- [ ] Copy Contract components
- [ ] Copy SLA components
- [ ] Test all `/licensing/*` routes
- [ ] Verify agreement creation flow
- [ ] Test document preview and editing

### Phase 5: RoyalFin Module
- [ ] Copy all RoyalFin pages
- [ ] Copy all RoyalFin components
- [ ] Copy RoyalFin agreement components
- [ ] Copy RoyalFin smart builder components
- [ ] Test all `/royalfin/*` routes
- [ ] Verify royalty calculations
- [ ] Test payment processing flows

### Phase 6: Projects Module
- [ ] Copy all Project pages
- [ ] Copy all Project components
- [ ] Test all `/projects/*` routes
- [ ] Verify project creation and management
- [ ] Test Kanban board functionality

### Phase 7: IP Yield Hub Module
- [ ] Copy all IP Yield Hub pages
- [ ] Copy IP Yield Hub components
- [ ] Test all `/ip-yield-hub/*` routes
- [ ] Verify marketplace functionality

### Phase 8: PANDORA Module (Optional)
- [ ] Copy PANDORA context
- [ ] Copy PANDORA components
- [ ] Copy PANDORA step components
- [ ] Test Smart Licensing Agreement builder

### Phase 9: Testing & Validation
- [ ] Test all routes in development: `npm run dev`
- [ ] Check browser console for errors
- [ ] Verify all imports resolve correctly
- [ ] Test responsive design on mobile/tablet
- [ ] Verify all forms submit correctly
- [ ] Test Supabase database connections
- [ ] Build for production: `npm run build`
- [ ] Test production build locally: `npm run preview`

### Phase 10: Deployment
- [ ] Commit all changes: `git add . && git commit -m "Add licensing and royalfin modules"`
- [ ] Push to repository: `git push origin migration/licensing-royalfin`
- [ ] Create pull request for review
- [ ] Deploy to staging environment
- [ ] Perform UAT (User Acceptance Testing)
- [ ] Deploy to production

---

## 🚨 COMMON ISSUES & SOLUTIONS

### Issue: Import errors after copying files
**Solution:** Check that all imported files exist in the correct paths. Update import statements if file structure differs.

### Issue: Supabase connection fails
**Solution:** Verify `.env` file has correct credentials for demo.incipit.global project.

### Issue: Build fails with TypeScript errors
**Solution:** Check `src/integrations/supabase/types.ts` matches your database schema. You may need to regenerate types.

### Issue: Routes not working
**Solution:** Ensure all routes are added to `src/App.tsx` and wrapped in `<Routes>` component.

### Issue: Sidebar menu items not showing
**Solution:** Check both `Sidebar.tsx` and `AppSidebar.tsx` are updated with new menu items.

### Issue: Styles look different
**Solution:** Ensure `index.css` and `tailwind.config.ts` are copied. Check for conflicting CSS.

### Issue: Components render but don't function
**Solution:** Verify all context providers (PANDORAContext, AuthContext if added) are wrapped in `main.tsx`.

---

## 📞 NEED HELP?

If you encounter issues during migration:
1. Check the console for specific error messages
2. Verify all file paths match exactly
3. Ensure all dependencies are installed
4. Test modules one at a time
5. Compare working source files with copied files

---

## 🎯 ESTIMATED MIGRATION TIME

- **Core Setup:** 1-2 hours
- **Dashboard Module:** 30 minutes
- **Licensing Module:** 2-3 hours
- **RoyalFin Module:** 2-3 hours
- **Projects Module:** 1-2 hours
- **IP Yield Hub Module:** 1 hour
- **Testing & Validation:** 2-4 hours
- **Total:** 10-15 hours

---

## ✨ POST-MIGRATION RECOMMENDATIONS

1. **Set up CI/CD pipeline** for automated testing and deployment
2. **Configure environment-specific .env files** for dev/staging/production
3. **Set up error monitoring** (Sentry, LogRocket)
4. **Implement analytics tracking** (Google Analytics, Mixpanel)
5. **Create comprehensive documentation** for new features
6. **Train team members** on new modules
7. **Monitor performance** and optimize as needed

---

**Last Updated:** 2025-11-02
**Version:** 1.0
