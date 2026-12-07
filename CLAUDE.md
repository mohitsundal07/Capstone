# AI Development Instructions

## Project

FlyRank Frontend AI Engineer Internship.

The repository contains a React and Vite authentication frontend inside `login-app/`.

## Technology Stack

- React
- JavaScript
- HTML
- CSS
- Vite
- Node.js
- Git and GitHub

## Development Guidelines

- Write clean, readable, and maintainable code.
- Use meaningful names for variables, functions, and files.
- Keep functions focused and reasonably small.
- Avoid unnecessary dependencies.
- Follow the existing project structure before creating new files.
- Do not expose API keys, passwords, tokens, or other secrets.
- Use semantic HTML and accessible controls.
- Build responsive interfaces for desktop, tablet, and mobile.
- Prefer simple solutions over unnecessary complexity.

## Project-Specific Rules

1. **Form validation:** Sign-in, registration, and password-reset forms must validate required fields and display clear inline error messages. Registration must validate email format, password length of at least eight characters, and password confirmation.

2. **Password visibility:** Password fields must use `type="password"` by default and provide an accessible show/hide control with an updated `aria-pressed` state.

3. **Responsive layout:** The authentication interface must work at 1280px desktop, 768px tablet, and 390px mobile widths without horizontal overflow, clipping, or overlapping elements.

4. **Keyboard accessibility:** Authentication tabs must support ArrowLeft and ArrowRight navigation, visible keyboard focus, and appropriate WAI-ARIA attributes.

5. **Authentication security:** Do not describe localStorage or sessionStorage authentication as production-secure. Do not treat client-side password hashing as a replacement for server-side authentication. Clearly document frontend-only authentication limitations.

6. **Reusable components:** Prefer existing reusable components such as AuthCard, AuthLayout, PasswordField, TextField, and StatusBanner before creating duplicate UI components.

7. **Build verification:** After frontend changes, run `npm run lint` and `npm run build` from the `login-app/` directory. Report actual results without claiming unexecuted tests passed.

## AI Development Guidelines

- Inspect the existing project before making changes.
- Explain significant changes when appropriate.
- Do not modify unrelated files.
- Preserve existing functionality when making improvements.
- Ask for clarification when requirements are ambiguous.
- Review generated code instead of accepting AI output blindly.

## Git Conventions

Use Conventional Commits.

Examples:

- feat: add navigation component
- fix: resolve mobile layout issue
- docs: improve README documentation
- chore: configure project
- refactor: simplify component structure