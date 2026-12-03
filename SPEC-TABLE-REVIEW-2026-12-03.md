# Specification table consistency — first implementation pass

## Implemented

Sequence typography now has six rows: one per element and grade group, with Element, Grades, Font family, Style, Size and Color columns. Original twelve attribute rows and their values remain in the data and editor. The display groups complete explicit font/style/size/color sets; it does not infer missing attributes.

Distinct source roles are named per grade: counter/ordinal, annotation/circle numeral and result/term. The original callout numbers remain visible to connect the table to screenshots. Other sequence properties retain their grade comparison and example scopes.

Search anchors remain on individual settings. Grade-specific search destinations select the matching grade group. Hex colors remain copyable. On narrow screens the table scrolls within its frame.

## Cross-subject review

| Pattern | Finding | Next correction |
|---|---|---|
| Math sequence | Repeated long attribute labels obscure comparison | Implemented role/grade typography matrix |
| Biology general labels | Shared Proxima Nova family, sizes/styles and default/visibility colors are separate rows and notes | Model explicit text roles and shared color exceptions before combining; retain the smaller-size and no-subheading exceptions |
| Physics point-charge signs | Alternative size value 24 px or 28 px is not recognized by the current compound-font parser | Extend explicit-size parsing without choosing one of the documented sizes |
| Physics and Chemistry label cards | Standalone typeface rules and mixed setting rows do not consistently enter typography matrix | Add explicit role mappings where scope is known; avoid applying a shared font to unrelated labels |
| Newly authored Text groups | Structured fields exist but display as individual property rows | Render complete Text groups with the same matrix and keep placement/tracking/other advanced settings visible |

## Verification

- Six sequence typography rows rendered with source roles and grade scopes.
- Search deep link to Grade 6 size focuses 18 px; Grade 8 link focuses the Grade 7–10+ 14 px value.
- Copy button writes #333333.
- At 390 px, table scrolls inside frame with no page-width overflow.
- Biology, Physics and Chemistry label cards still render after the shared renderer change.
- Proposal pilot, source syntax and whitespace checks pass.

This is the first table improvement, not a claim that every subject has been normalized. Specification values have not been changed.
