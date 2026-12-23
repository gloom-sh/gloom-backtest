import type { HeadlessBundleResult } from "gloomberb/types/plugin";
import { bundleReportCsv } from "gloomberb/utils";
import { BACKTEST_FRESHNESS } from "./report";

/**
 * The file the pane's Export CSV writes: what `fn BT <symbol> --csv --equity` prints for the same run,
 * from a report built with `equity`.
 */
export function backtestEquityCsv(report: HeadlessBundleResult, symbol: string): string {
  return bundleReportCsv(report, { symbol, freshness: BACKTEST_FRESHNESS });
}
