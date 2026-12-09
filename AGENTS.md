<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Daily-history rows use a zero-minimum grid text track, and tab panels allow shrinking, so long addresses cannot widen the page.
- Mobile daily-action and assistant buttons share the bottom dock with safe-area spacing; hide the assistant during bulk selection to avoid overlapping controls.
- Any address or GPS location shown in the UI is rendered through the shared `AbrirLocalizacao` trigger (`src/components/abrir-localizacao.tsx`), which opens directions in Google Maps or Waze, so map links stay identical across screens.
- Quick creation and duplication share a confirmation dialog in daily history and persist through useDiarias; duplication uses a pure payload helper so identity and payment state are never inherited accidentally.
- AI-parsed launches (receipt photo, spoken or typed phrase) are normalized by the pure helpers in `src/lib/lancamento-ia.ts`; server functions only return raw JSON, so an unusable value never reaches the store.
- Existing daily entries use a pure doubling patch with the same `(2x)` marker as the edit form; update only value and description to preserve food and payment state and prevent repeat doubling.
