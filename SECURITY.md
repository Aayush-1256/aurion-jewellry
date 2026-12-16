# Security Policy

## Scope
A static showcase site (HTML, CSS, a little JS). No accounts, payments, forms or server code.
Only the latest published version is supported.

## Reporting a vulnerability
Use **Security > Report a vulnerability** on the GitHub repository (private reporting).
The owner must enable it under Settings > Code security. Please do not open a public issue.
Include the page, steps to reproduce and the impact. We aim to reply within 7 days.

## Rules for changes
- No secrets, tokens or keys in any file; everything published is public.
- Keep the CSP: no inline scripts, styles or event handlers; no third-party scripts
  (if unavoidable, pin the version and add SRI).
- If you edit the `<style>` block in `404.html`, update its CSP hash.
- External links use `rel="noopener noreferrer"`; never use `innerHTML` with user input.
