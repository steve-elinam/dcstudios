# Verification & Testing Protocol (Mandatory After Every Phase)

Before completing any prompt or moving to the next implementation phase, run the following checks and verify all pass:
1. **Dependency & Build Check:** Run `npm run build` to ensure zero TypeScript/JSX syntax errors, missing imports, or broken asset paths.
2. **Test Suite Check:** Run `npm test` (Vitest + React Testing Library) covering:
   - Component rendering without crashes
   - Cloudinary URL builder & fallback gallery logic
   - WhatsApp booking message encoding & URL generation (`233549098108`)
   - Category filter switching (`All`, `Portraits & Birthdays`, `Weddings`, `Events`)
   - Navigation between `/` (Home) and `/about` (About)
3. **Pause Rule:** Stop immediately after tests pass for the current step and summarize what was verified before awaiting the next prompt.