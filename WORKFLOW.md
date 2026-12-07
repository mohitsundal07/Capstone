# AI Frontend Workflow Experiment

## Objective

The objective of this experiment was to compare two AI-assisted frontend development approaches by building the same authentication interface twice. The first approach used a vague prompt, while the second used detailed requirements. Both implementations started independently from the original `main` branch and used the same React and Vite environment.

## Round 1: Vague Prompt

I provided a short instruction: "Create a modern and attractive login page for my project with email and password fields, and make it functional."

The AI independently decided the design, component structure, validation, and additional functionality. It created a complete authentication experience with sign-in, registration, password reset, demo login, remember-me functionality, and a dashboard.

The implementation passed linting, production build, and all 10 browser verification test cases. My initial review took under 15 minutes.

## Round 2: Detailed Prompt

For the second round, I started from the original `main` branch in a fresh AI session. I provided specific requirements covering visual design, functionality, validation, accessibility, responsive layouts, reusable components, and testing.

The AI produced a refined SaaS-style interface with improved keyboard navigation, dynamic document titles, reusable `TextField` and `StatusBanner` components, and updated authentication and validation logic.

It also passed linting, production build, and all 10 browser verification test cases. My initial review again took under 15 minutes.

## Comparison and Findings

The Git comparison showed 13 changed files, with 725 insertions and 883 deletions. Eleven existing files were modified, and two new reusable components were introduced.

Both implementations passed their browser tests, so the detailed prompt did not simply turn a failing implementation into a passing one. Instead, it provided more control over design decisions, accessibility, component structure, and expected behavior.

One important issue I identified during review was that Round 1 used client-side SHA-256 hashing and browser storage as part of its authentication implementation. This could give a misleading impression of security. Browser-side hashing and local storage are not substitutes for server-side authentication. Round 2 explicitly documented its frontend-only security limitations.

## Conclusion

This experiment taught me that giving AI a task is not enough. Clear descriptions, specific constraints, and measurable acceptance criteria help guide the implementation. However, passing tests does not automatically mean the application is production-ready. Human review remains necessary to identify security limitations, usability issues, and incorrect assumptions.

I learned to use AI as an implementation assistant while retaining responsibility for reviewing and evaluating its output.