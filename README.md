# Accountability Survey

An annual, web-based survey for Democratic Party accountability and political forecasting.

## Purpose

Each year, respondents answer a short survey forecasting **Democratic Party policy accomplishments over the coming year** — not election outcomes. The survey serves two purposes:

- **Accountability** — structured feedback on how the party and its elected officials performed on stated commitments.
- **Forecasting** — aggregate predictions about which policy areas the party will accomplish in the coming year.

**Forecasting is not polling.** Responses are individual predictions, not a statistically representative sample. Results are collective forecasting signals, never poll numbers or election projections.

## Survey Design

- Approximately **20 prediction questions**, organized by policy category.
- **One submission per verified email address** per annual survey.
- **Historical context and supporting evidence** are available after submission.
- Personal predictions can be **printed or saved as a PDF**.

## Annual Cycle

- A **New Year's survey**, opening at the start of the year.
- Submissions **close January 31**.
- **Aggregate results are available immediately** after a verified submission.
- An **annual retrospective** compares predictions with actual outcomes.
- Questions are revised each year; prior years' results are archived and not mixed with new data.

## Privacy

- **Email verification without passwords.** Authentication information is kept **separate from survey responses**.
- **No names, no demographic information, no advertising trackers, no marketing use** of email addresses.
- **Private response storage** with **CSV export** for analysis.

## Planned Architecture

- **Frontend:** plain HTML, CSS, and JavaScript, served statically via GitHub Pages. Mobile-friendly by default.
- **Backend:** a separate service to be selected later, responsible for email verification, storing responses, and serving results. No backend or authentication provider has been chosen yet.

## Status

Documentation only. No application code exists yet.
