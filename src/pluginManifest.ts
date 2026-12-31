/**
 * @license
 * SPDX-License-Identifier: AGPL-3.0-or-later
 *
 * PART 1 — FOR HUMANS: Metadata describing the Printable Reports & Catalog Plugin package.
 * PART 2 — FOR AI / DEVELOPERS: Compiled entry metadata exported by `@askkim/pedigree-reports`.
 */

export interface PluginPackageManifest {
  readonly packageName: string;
  readonly version: string;
  readonly moduleId: string;
  readonly kind: 'route-cluster' | 'panel';
  readonly title: string;
  readonly defaultStatus: 'hidden';
  readonly hostDependencies: readonly string[];
  readonly sourceFileCount: number;
  readonly sourceFiles: readonly string[];
}

export const PLUGIN_MANIFEST: PluginPackageManifest = Object.freeze({
  packageName: '@askkim/pedigree-reports',
  version: '0.1.0-alpha.4',
  moduleId: 'reports',
  kind: 'route-cluster',
  title: 'Printable Reports & Catalog Plugin',
  defaultStatus: 'hidden',
  hostDependencies: Object.freeze([
  "@askkim/pedigree-host",
  "@domain/models"
]),
  sourceFileCount: 23,
  sourceFiles: Object.freeze([
  "src/components/ReportsScreen.tsx",
  "src/components/reportsScreen/EmptyStates.tsx",
  "src/components/reportsScreen/ReportTable.tsx",
  "src/components/reportsScreen/ReportsDirectory.tsx",
  "src/components/reportsScreen/ReportsPreview.tsx",
  "src/components/reportsScreen/shared.ts",
  "src/components/reportsScreen/useReportsScreen.ts",
  "src/components/routes/reports.tsx",
  "src/domain/reportCatalog.ts",
  "src/domain/reportGenerators.ts",
  "src/domain/reportGenerators/exportFormats.ts",
  "src/domain/reportGenerators/reportContext.ts",
  "src/domain/reportGenerators/reportHelpers.ts",
  "src/domain/reportGenerators/reportTypes.ts",
  "src/domain/reportGenerators/reports/birthCalendarReports.ts",
  "src/domain/reportGenerators/reports/breedingReports.ts",
  "src/domain/reportGenerators/reports/crmReports.ts",
  "src/domain/reportGenerators/reports/economicsReports.ts",
  "src/domain/reportGenerators/reports/healthReports.ts",
  "src/domain/reportGenerators/reports/incomeReports.ts",
  "src/domain/reportGenerators/reports/rosterReports.ts",
  "src/domain/reportGenerators/reports/stockReports.ts",
  "src/domain/reportGenerators/reports/weightReports.ts"
]),
});
