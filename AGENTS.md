<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules
- All portfolio content (text, links, skills, projects) lives in `src/data/portfolio.ts`; section components only render it. Why: content must be easy to update without touching layout.
- A link in the data that is `null` means "not provided": render it via `LinkOrSoon`/conditionals, never with a fake URL. Why: no broken or made-up links.
- Page sections live in `src/components/portfolio/`, composed in `src/routes/index.tsx`; scroll animations go through `Reveal` in `motion-helpers.tsx`. Why: one consistent, reduced-motion-safe animation path.
- Contact form rules live in `src/lib/contact.ts` (tested in `src/test/contact.test.ts`). Why: validation stays the same if the delivery method changes.
