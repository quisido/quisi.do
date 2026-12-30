interface FailureReport {
  readonly context: string;
  readonly message: string;
  readonly path?: string | undefined;
  readonly status: 'failure';
  readonly tool: string;
}

type Report = FailureReport | SkippedReport | SuccessReport;

interface SkippedReport {
  readonly message: string;
  readonly status: 'skipped';
  readonly tool: string;
}

interface SuccessReport {
  readonly path?: string | undefined;
  readonly status: 'success';
  readonly tool: string;
}

export type { FailureReport, Report, SkippedReport, SuccessReport };
