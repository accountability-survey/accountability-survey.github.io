# Agent Development Instructions

These rules apply to all work in this repository.

## Before Starting

- **Read the repository instructions first.** Review `README.md` and this file before beginning any task, and follow any task-specific instructions provided.

## Principles

- **Simplicity first.** Prefer plain HTML, CSS, and JavaScript. Avoid frameworks, build steps, and abstractions unless a concrete need is demonstrated.
- **Minimal changes.** Make the smallest change that fully solves the task. Do not refactor, reformat, or "improve" unrelated code.
- **Proportional testing.** Test in proportion to the complexity and risk of the change: simple changes get light verification (e.g., opening the page); risky or complex changes get targeted checks that would fail without the fix. Do not add test infrastructure or broad test suites.
- **Scope control.** Do exactly what was asked. Do not add features, dependencies, or files beyond the task.
- **Report blockers promptly.** If blocked, stop and report the blocker immediately rather than working around it.
- **Stop when done.** Once the acceptance criteria for a task are met, stop and report. Do not continue with tangential work.

## Constraints

- Do not select or introduce a backend, hosting service, or authentication provider unless explicitly instructed.
- Do not install or add dependencies without explicit approval.
- Do not create branches, issues, or pull requests without explicit approval.

## Git and Deployment

- **Human approval is required before:** committing, pushing, merging, deploying, or publishing to GitHub Pages.
- Commits must be meaningful: imperative, specific messages that describe what changed and why. No "fix", "update", or WIP commits.
- One logical change per commit.

## Content and Results

- The survey forecasts Democratic Party policy accomplishments, not election outcomes.
- **Descriptive statistics are permitted** (counts, percentages, distributions of predictions).
- **Prohibited:** presenting results as representative polling, statistical samples, or election projections.

## Privacy

- Respondent privacy is a hard requirement, aligned with `README.md`:
  - Email verification **without passwords**; authentication information kept **separate from survey responses**.
  - **No names, no demographic information, no advertising trackers, no marketing use** of email addresses.
  - **Private response storage** with CSV export for analysis only.
