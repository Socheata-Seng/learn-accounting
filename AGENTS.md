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

- Generate optional lesson sounds in the browser-only sound utility, called exclusively by interaction handlers; keep its saved mute preference separate from learning progress so audio never changes scoring or scheduling.
- Author each skill in its own curriculum data module using existing question types; registering it in the ordered curriculum automatically integrates lessons, unlocking, and review without component changes.
