## Goal
- Conduct a comprehensive architecture and code quality audit to prepare the codebase for beta release.

## Constraints & Preferences
- Do NOT add new features – only improve maintainability, scalability, consistency, and performance.
- Do NOT change user-facing behavior.
- Do NOT integrate Supabase, external APIs, or AI.
- Focus on refactoring existing code: consolidate utils, fix type duplication, add className props, improve accessibility, remove technical debt.

## Progress
### Done
- Explored full project structure: 144 feature files, 39 UI components, 8 stores, domains layer, app shell.
- Identified 17 prioritized issues: 3 critical, 4 high, 6 medium, 4 low.
- Consolidated shared utilities into `@/lib/utils.ts` (generateId, getToday, getDaysBetween, timeToMinutes, minutesToTime, isToday, isOverdue, isThisWeek, getCurrentMinutes, getCurrentDayOfWeek, clamp, formatDuration, formatTime12h, formatDate).
- Updated `features/academic-engine/utils/index.ts`, `features/daily-planner/utils/index.ts`, `features/notification-engine/utils/index.ts`, `domains/shared/utils/id.ts` to re-export from `@/lib/utils` instead of duplicating implementations.
- Consolidated `Priority` type into `domains/shared/types.ts` – `features/dashboard/types.ts` and `features/daily-planner/types.ts` now re-export from canonical source.
- Fixed inline `import()` type expressions in `features/daily-planner/types.ts` → normal top-level imports.
- Fixed invalid HTML nesting in `components/ui/chip.tsx`: replaced button > span[role=button] with div[role=button] > button.
- Fixed `(props as any)` cast in `FloatingActionButton` → `HTMLMotionProps<"button">`.
- Removed unnecessary `useCallback` in `sidebar.tsx`.
- Removed redundant `estimatedStudyHoursToday` from `WorkloadMetrics` type and service.
- Fixed `style={{ width: "100%" }}` → `w-full` in `free-time-blocks.tsx`.
- Made timeline, time-analysis services pure: accept `nowMinutes`/`currentDay` params instead of calling `new Date()`/`getCurrentMinutes()` internally.
- Made study-blocks.service.ts pure: copy input array before mutating (was mutating `freeWindows` in place).
- Updated `useDailyPlan` selector to pass injected time params to pure services.
- Replaced `export function QuickActions({}: QuickActionsProps)` with `{ className }` destructuring.
- Added `className` prop to all 10 dashboard feature components (welcome-header, overview-cards, next-best-action, todays-schedule, assignment-preview, exam-countdown, recent-notes, today-plan, workload-summary, quick-actions).

### In Progress
- Template literals: converting string concatenation to template literals across service files.
- Missing `htmlFor` on onboarding `<label>` elements.
- Adding `className` prop to academic-engine and notification-engine feature components.
- Consolidating duplicate date-grouping reduce patterns in conflict-detection.service.ts.

### Blocked
- (none)

## Key Decisions
- Feature-specific utils now re-export shared functions from `@/lib/utils` instead of duplicating implementations – existing import paths continue to work, single source of truth.
- `domains/shared/types.ts` is canonical for `Priority` – features re-export it via `export type { Priority }`.
- Service purity: timeline, time-analysis, and study-blocks services now accept `nowMinutes`/`currentDay` parameters – makes them testable and predictable.
- Components should accept `className` prop and merge with `cn()` for consistent composability.
- All fixes are atomic and non-breaking – they improve internals without changing component APIs or rendered output.

## Next Steps
1. Convert string concatenation to template literals in service files.
2. Add missing `htmlFor` to onboarding labels (step-academic, step-courses, step-schedule).
3. Complete `className` prop additions for academic-engine and notification-engine components.
4. Consolidate date-grouping reduce patterns in conflict-detection.service.ts.
5. Build and verify with `npx tsc --noEmit` and `npx next build`.

## Critical Context
- 144 feature files across 7 features (dashboard, assignments, timetable, exams, academic-engine, daily-planner, notification-engine).
- 39 UI components in `components/ui/` – most accept `className` already, but feature components did not.
- 8 Zustand stores: assignment, exam, timetable, user, onboarding, cgpa, notes, notification.
- `npx tsc --noEmit` passes – build is clean post-audit so far.
- Pre-existing lint errors (pre-audit): 5 total (onboarding-guard setState effect, today-focus unescaped entities, cgpa compiler warning, exams utility warning, timetable floating action button warning).

## Relevant Files
- `lib/utils.ts`: canonical home for shared time/date/id utilities.
- `domains/shared/types.ts`: canonical Priority type.
- `features/academic-engine/utils/index.ts`, `features/daily-planner/utils/index.ts`, `features/notification-engine/utils/index.ts`: now re-export from @/lib/utils.
- `features/daily-planner/types.ts`: fixed inline import() and re-exports Priority from domains.
- `features/dashboard/types.ts`: re-exports Priority from domains.
- `features/daily-planner/services/timeline.service.ts`: now accepts `nowMinutes` and `currentDay` params.
- `features/daily-planner/services/time-analysis.service.ts`: now accepts `nowMinutes` param.
- `features/daily-planner/services/study-blocks.service.ts`: no longer mutates input array.
- `features/daily-planner/selectors/index.ts`: passes `nowMinutes`/`currentDay` to service calls.
- `features/daily-planner/services/workload-estimation.service.ts`: removed redundant `estimatedStudyHoursToday`.
- `components/ui/chip.tsx`: semantic HTML fix (div[role=button] > button).
- `components/ui/floating-action-button.tsx`: type-safe props spread.
- `components/layout/sidebar.tsx`: removed unnecessary useCallback.
- `features/academic-engine/components/free-time-blocks.tsx`: w-full instead of style.
- `features/dashboard/components/*.tsx`: 10 components with className prop added.
