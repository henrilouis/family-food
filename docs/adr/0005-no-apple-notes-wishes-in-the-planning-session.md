---
status: accepted
---

# No Apple Notes; Wishes are given in the Planning Session

Supersedes the Apple Notes part of ADR 0001. The shared "Family food" notes (Food wishes, Recipes to add and This week) were built but never used. They are removed from the CLI and the skills, along with `food notes`, `food publish` and `food recipe published`, which only served them.

- Wishes are optional and given upfront, when an adult asks for the week to be planned. They count for that Week Menu only and aren't stored; without any, planning goes ahead as usual.
- Recipes are added by giving the agent a URL or pasted text.
- The Week Menu is read in Obsidian (ADR 0003). There is no copy for someone who doesn't use the Recipe Vault.
- `food vault check --upcoming` keeps the check `food publish` did before sending: the current and upcoming Week Menus and the Recipes they use. The Planning Session runs it at lock.

The removed code is in the git history before this decision.
