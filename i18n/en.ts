/**
 * English strings this plugin owns. Merged into the core catalog by `src/plugins/translations.ts`,
 * so the keys (and `t('…')` calls) stay exactly as they were before the split.
 */
export const en = {
  components: {
    reportTemplatePicker: {
      defaultPlaceholder: 'Search report templates by name or group',
      clearSelectedAria: 'Clear selected report template {{name}}',
      searchingEllipsis: 'Searching…',
      noMatch: 'No report templates match "{{query}}"',
      typeToSearch: 'Type to search report templates',
      loadingMore: 'Loading more…',
      notFound: 'Not found',
      loadFailed: 'Couldn’t load',
    },
  },
  // Cronjob management (2026-09-02 spec, Task 7). `config` backs the six job_type-specific
  // field groups under pages/cronjobs/jobConfig/ — one block shared by all six rather than
  // six separate namespaces, since several fields (bu_codes, type) repeat across job types.
  // Task 9 (CronJobManagement, the list page) added column / status / owner / action /
  // confirm / summary / filter below, plus the started/stopped/dispatched/deleted toast keys.
  cronjob: {
    config: {
      daysBack: 'Days back',
      daysBackHint: 'How many days of activity to roll up on each run.',
      retentionDays: 'Retention days',
      retentionDaysHint: 'Records older than this many days are purged.',
      batchSize: 'Batch size',
      batchSizeHint: 'Maximum rows deleted per batch.',
      action: 'Action',
      type: 'Type',
      olderThan: 'Older than',
      olderThanPlaceholder: 'e.g. 30d',
      olderThanHint: 'A duration the cleanup job understands, e.g. 30d, 90d, 1y.',
      buCodes: 'Business units',
      buCodesEmptyMeansAll: 'Leave empty to include every business unit.',
      // I1 fix: report.go rejects an empty bu_codes with "report job config missing
      // bu_codes" — a new key rather than editing buCodesEmptyMeansAll, which stays
      // correct for DashboardRefreshConfigFields (empty really does mean "all" there).
      buCodesRequiredHint: 'Required — select at least one business unit, or the run will fail.',
      tier: 'Tier',
      tierAll: 'All tiers',
      title: 'Title',
      message: 'Message',
      category: 'Category',
      userIds: 'Recipient users',
      userIdsEmptyMeansAll: 'Leave empty to notify every user.',
      // I2 fix: notification.go rejects an empty user_ids with "notification job config
      // missing user_ids" — a new key rather than editing userIdsEmptyMeansAll.
      userIdsRequiredHint: 'Required — select at least one user, or the run will fail.',
      templateId: 'Report template',
      templateIdPlaceholder: 'Select a report template',
      format: 'Format',
      formatPlaceholder: 'Select a format',
      filters: 'Filters',
      filterKeyPlaceholder: 'Key',
      filterValuePlaceholder: 'Value',
      addFilter: 'Add filter',
      removeFilterAria: 'Remove filter',
      recipients: 'Recipient users',
      recipientsHint: 'Select the Backstage users who should receive this report.',
      deliveryType: 'Delivery method',
      deliveryTypeFile: 'File',
      deliveryTypeViewerUrl: 'Viewer URL',
      notificationsWeb: 'Notify in web app',
      notificationsEmail: 'Notify by email',
      mailSource: 'Mail source',
      mailSourceInternal: 'Internal',
      mailSourceExternal: 'External',
    },
    // Task 8: CronJobEdit (create/edit page) + CronScheduleField. `type` is shared with
    // Task 9's list column/filter — added here first since the job_type Select needs it.
    newTitle: 'New Scheduled Job',
    singularTitle: 'Scheduled Job',
    notFoundTitle: 'Scheduled job not found',
    notFoundDescription: "This scheduled job doesn't exist, or it may have been deleted. Check the link, or pick one from the list.",
    backToList: 'Back to Scheduled Jobs',
    loadFailedOne: 'Failed to load this scheduled job: {{detail}}',
    loadingOneAria: 'Loading scheduled job',
    // `{{service}}` is job.source_service, e.g. "micro-report".
    // Copy changed with the gateway guard removal: these rows are editable from the
    // platform console now, so the banner warns about blast radius rather than refusing.
    foreignOwnedBanner: 'This job was created by {{service}} for a business unit. Changes here take effect immediately for that BU, and its own console will show your edit.',
    history: 'History',
    section: {
      basics: 'Basics',
      schedule: 'Schedule',
      execution: 'Execution',
      typeConfig: 'Type-specific configuration',
    },
    field: {
      jobType: 'Job type',
      cronExpression: 'Cron expression',
      maxRetries: 'Max retries',
      timeoutSeconds: 'Timeout (seconds)',
      notifyAt: 'Notify recipients at',
      notifyAtHint: 'Time of day recipients are told the report is ready — separate from when the report runs. Leave empty to notify as soon as the run finishes.',
    },
    // I7 fix: nextRuns() parses without a timezone and this preview renders with
    // toLocaleString(), so the three run times shown are the viewer's local time — the
    // scheduler runs in a server-resolved timezone, which the browser cannot know. This
    // caption is honest about that gap rather than pretending the preview and the
    // server's actual next-run time are the same fact.
    schedule: {
      localTimezoneCaption: 'Times shown in your local timezone ({{zone}}) — the scheduler may run in a different one.',
      mode: 'Pattern',
      modeOption: {
        everyNMinutes: 'Every few minutes',
        hourly: 'Hourly',
        daily: 'Daily',
        weekly: 'Weekly',
        monthly: 'Monthly',
        custom: 'Custom',
      },
      every: 'Every',
      minutesUnit: 'minutes',
      atMinute: 'At minute',
      atTime: 'At',
      onDayOfMonth: 'On day',
      onWeekdays: 'On',
      weekdaysRequired: 'Pick at least one day',
      customHint: 'Edit the fields, or the expression above — both stay in sync.',
      cronField: {
        minute: 'Minute',
        hour: 'Hour',
        dayOfMonth: 'Day of month',
        month: 'Month',
        dayOfWeek: 'Day of week',
      },
    },
    type: {
      report: 'Report',
      notification: 'Notification',
      cleanup: 'Cleanup',
      dashboard_refresh: 'Dashboard refresh',
      activity_rollup: 'Activity rollup',
      activity_retention: 'Activity retention',
    },
    validation: {
      // describeCron returns '' for an empty/untouched field and null only for a genuinely
      // invalid expression — this string is for the null case only. An empty field gets
      // common.validation.requiredMessage instead (see CronJobEdit.handleSave).
      invalidCron: 'This cron expression is not valid.',
    },
    toast: {
      created: 'Scheduled job created',
      saved: 'Scheduled job saved',
      started: 'Scheduled job started',
      stopped: 'Scheduled job stopped',
      // POST /execute returns the moment the job is handed to a background worker — the
      // outcome is unknown at this point, so this is deliberately toast.info, never .success.
      dispatched: 'Run dispatched — the job is now running in the background',
      deleted: 'Scheduled job deleted',
    },
    error: {
      // The gateway returns HTTP 409 for two unrelated reasons, told apart only by
      // `error_code` in the response body: FOREIGN_OWNED_JOB (this message) vs
      // DOC_VERSION_CONFLICT (isVersionConflict / notifyVersionConflict). Keep them separate.
      foreignOwned: 'This job is owned by {{service}} and cannot be changed here.',
    },
    // Task 9: CronJobManagement (the list page) + CronJobFilterSheet.
    pluralTitle: 'Scheduled Jobs',
    subtitle: 'Cron-driven jobs running across every business unit — reports, notifications, cleanup, and system maintenance.',
    addJob: 'Add Scheduled Job',
    searchPlaceholder: 'Search scheduled jobs...',
    loadingAria: 'Loading scheduled jobs',
    loading: 'Loading...',
    emptyTitle: 'No scheduled jobs yet',
    emptyDescription: 'Add a scheduled job to automate reports, notifications, cleanup, or other recurring system work.',
    column: {
      name: 'Name',
      type: 'Type',
      businessUnit: 'Business unit',
      schedule: 'Schedule',
      status: 'Status',
      owner: 'Owner',
      lastRun: 'Last run',
      nextRun: 'Next run',
      runs: 'Runs',
    },
    bu: {
      // ว่าง = ทุกหน่วยธุรกิจ เฉพาะ dashboard_refresh เท่านั้น
      all: 'All BUs',
    },
    status: {
      running: 'Running',
      stopped: 'Stopped',
    },
    owner: {
      backstage: 'Backstage',
    },
    action: {
      start: 'Start',
      stop: 'Stop',
      runNow: 'Run now',
      // {{service}} is job.source_service, e.g. "micro-report".
    },
    confirm: {
      deleteTitle: 'Delete scheduled job',
      deleteBody: 'Delete "{{name}}"? This cannot be undone.',
      deleteBodyForeign: 'Delete "{{name}}"? {{service}} created this job for a business unit — deleting it here removes that BU\'s schedule, and it cannot be undone.',
    },
    summary: {
      total: 'Total',
      running: 'Running',
      stopped: 'Stopped',
      withErrors: 'With errors',
      foreignOwned: 'Foreign-owned',
      activeInScheduler: 'Active in scheduler',
      // Four of the six figures are computed from the rows currently loaded, not the whole
      // filtered set — a count that silently means "this page only" while looking
      // page-independent misreports, so this is spelled out rather than left implicit.
      pageScopeCaption: 'Running, Stopped, With errors and Foreign-owned count only the rows loaded on this page — Total and Active in scheduler cover every job.',
      unavailable: 'Unavailable',
    },
    filter: {
      description: 'Narrow the list by type or status.',
      apply: 'Apply',
    },
  },
};
