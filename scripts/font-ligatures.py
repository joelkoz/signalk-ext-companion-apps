"""Print the ligature names of an icon font, one per line, sorted.

Regenerates test/fixtures/freeboard-material-icons.txt from Freeboard-SK's
bundled Material Icons font (font_resources/material/MaterialIcons-Regular.ttf
in the freeboard-sk repository) when that font changes:

    python3 -m venv .venv && .venv/bin/pip install fonttools
    .venv/bin/python scripts/font-ligatures.py MaterialIcons-Regular.ttf \
        > test/fixtures/freeboard-material-icons.txt

A name is drawn as an icon only if the font's GSUB table has a ligature for
it; any other text is drawn as letters.
"""

import sys

from fontTools.ttLib import TTFont

font = TTFont(sys.argv[1])
char_of = {}
for codepoint, glyph in font.getBestCmap().items():
    char_of.setdefault(glyph, chr(codepoint))

names = set()
for lookup in font["GSUB"].table.LookupList.Lookup:
    for sub in lookup.SubTable:
        if lookup.LookupType == 7:  # extension lookup wrapping the real one
            sub = sub.ExtSubTable
        if getattr(sub, "LookupType", None) != 4:  # 4 = ligature substitution
            continue
        for first, ligatures in sub.ligatures.items():
            for lig in ligatures:
                glyphs = [first, *lig.Component]
                if all(g in char_of for g in glyphs):
                    names.add("".join(char_of[g] for g in glyphs))

print("\n".join(sorted(names)))
