# Changelog

All notable changes to this project are documented in this file. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [Unreleased]

## [8.1.0] - 2026-12-16

### Added

- `analytics.timeseries` rows carry `visits` (sessions that started in the bucket), `bounces` (of
  those, the ones with a single pageview) and `total_time` (their first-to-last seconds, summed), so
  a bucket's bounce rate and average duration can be drawn.

## [8.0.0] - 2026-12-15

### Changed

- **Breaking:** `reports.retention` returns `returnRate` as `Array<number | null>`; `null` marks a
  week outside the observed period.
- **Breaking:** organization invitations type `role` as `'admin' | 'member' | 'viewer'` and add the
  `'sending'` status.
- **Breaking:** `reports.createGoal` takes a goal config discriminated by `type` (`'path'` is
  accepted as an alias of `'pageview'`, `target` is an optional positive integer) and returns the
  goal's `type` as a union; `billing` checkout returns a non-null `url`.
- `reports.listGoals` accepts an optional `reportId`; funnel steps accept optional `id` and `label`.

## [7.3.0] - 2026-12-15

### Added

- Declarations for the `notifications` router (in-app notification centre): `list`, `unreadCount`,
  `markRead`, `markAllRead` and `remove`.

### Changed

- `webhooks.create` falls back to the caller's active organization when no `orgId` is given.
- Built against `@trpc/server` 11.36.15 and `fastify` 6.0.0-alpha.7.

### Removed

- Declaration files of the API's integration tests, which had been published by mistake.

## [7.2.0] - 2026-12-10

### Added

- Declarations for `users.preferences` (read the weekly report, usage alert and product update email
  preferences).

### Changed

- Billing usage records carry `alertLevelSent` (the usage alert level already emailed this period).
- Built against `@trpc/server` 11.36.9, `@entrolytics/config` 5.2.0 and `@entrolytics/protocol` 4.1.1.

## [7.1.0] - 2026-11-28

### Added

- Declarations for the `searchConsole` router (Google Search Console import): `status`, `connect`,
  `properties`, `selectProperty`, `sync`, `disconnect`, `overview` and `breakdown`.

## [7.0.0] - 2026-11-28

### Changed

- **Breaking.** Declarations regenerated for the API's move of sign-in from Clerk to Entro Auth.
  `AuthContext` no longer carries `clerkUserId` or `clerkOrgId`, and `AuthUser` no longer carries
  `clerkOrgId`. `users.delete` no longer answers `pending`, no organization carries `clerkOrgId` or
  `clerkSyncRequestedAt`, and accepting an invitation no longer returns `clerkSynced`.
- User rows carry `bannedAt`. `clerkId` now holds the id of the sign-in identity; the name is
  kept.

## [6.0.3] - 2026-11-26

### Fixed

- The published manifest carries real version ranges for `@entrolytics/config` and
  `@entrolytics/protocol` (6.0.0 and 6.0.1 shipped `workspace:^`, which cannot be installed).

### Changed

- Declarations regenerated for the API at 4.1.0 (persistent visitor identity in the retention
  report; pixel stats report, slug validation and consolidated REST/tRPC procedures).
- Requires `@entrolytics/config` and `@entrolytics/protocol` 4.1.0; `@trpc/server` 11.31.

[Unreleased]: https://github.com/entrolytics/api-types/compare/v8.1.0...HEAD
[8.1.0]: https://github.com/entrolytics/api-types/compare/v8.0.0...v8.1.0
[8.0.0]: https://github.com/entrolytics/api-types/compare/v7.3.0...v8.0.0
[7.3.0]: https://github.com/entrolytics/api-types/compare/v7.2.0...v7.3.0
[7.2.0]: https://github.com/entrolytics/api-types/compare/v7.1.0...v7.2.0
[7.1.0]: https://github.com/entrolytics/api-types/compare/v7.0.0...v7.1.0
[7.0.0]: https://github.com/entrolytics/api-types/compare/v6.0.3...v7.0.0
[6.0.3]: https://github.com/entrolytics/api-types/releases/tag/v6.0.3
