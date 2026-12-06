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

## Imported app architecture
- Keep the target TanStack runtime and package versions; import application code without replacing runtime configuration or repository metadata.
- Load the bundled public music catalog through the shared isomorphic reader; server reads resolve against the current request origin and forward only incoming cookie/authorization headers with redirects disabled, while browser reads use same-origin paths, so protected preview access works without leaking credentials.
- Keep the music provider in the root layout so playback persists across page navigation.
- Plan shuffled queue indices in the music provider and use that same plan for Up Next and advancement; advance automatically until the queue ends, and preserve the audio position when reordering while returning to sequential playback.
- Read downloaded-audio ranges from the mounted audio element's TimeRanges and reset them on track changes; this keeps the timeline accurate, including gaps after seeking.
- Keep thumbnail navigation separate from play/pause and download actions; shared song rows and collection cards must not nest interactive controls inside links.
- Collection pages reuse the homepage collection catalog through the shared query so the displayed songs match the selected collection.
- Search song results carry no audio; load the artist catalog on play to get the playable track and queue. Search filter lives in the URL `type` param (omitted = All).
- Drawer destinations use SheetClose-wrapped router links and its search closes the drawer before navigation, so listeners immediately see the destination.
