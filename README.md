# Sigil Orbits

Drawings of text and music on circles and spheres.

The project has two pages. Both run in a browser without a build step.

- **Sigil Translator** (`sigil-translator/`): put the letters of an alphabet on a circle, then draw a text as a line from letter to letter. It knows several alphabets and codes (Latin, ASCII, UTF-8, UTF-16, phonetics, Morse code, Braille), a 3D sphere, and two songs as orbits.
- **Ave Maria Orbits** (`sphere-gl/`): a WebGL2 page that draws sung music as orbits on nested spheres. It holds an excerpt of Schubert's *Ave Maria*, a 22-bar excerpt of Mendelssohn's *Ave Maria* Op. 23 No. 2, and the complete Mendelssohn piece (143 bars, eight voices and organ) with sound.

## How the orbit model works

- Each voice is a point on a sphere. A sung vowel turns the point around an axis. The speed of the turn follows the pitch.
- A consonant is a short, quick turn around the consonant's own axis.
- Higher notes lie on bigger spheres and lower notes on smaller ones.
- The bass or organ turns the whole frame of all voices.
- In the "Depth" layout, each sound has a place on the sphere that follows where the mouth forms it: front to back, open to closed, rounded or voiceless to spread or voiced.

## Folders

| Folder | Content |
| --- | --- |
| `sigil-translator/` | The translator page: `index.html`, `sigil-core.js`, and the generated `music.js`. |
| `sphere-gl/` | The WebGL page: `index.html`, the generated `music-core.js`, copies of the shaders in `shaders/` (the page holds the current shaders; a copy can be older), and 3D models in `models/`. |
| `music-src/` | The one source of the orbit code (`music.template.js`), the build script and the model exporter. |
| `mendelssohn/` | The MusicXML reader, the choir scripts, the note data they write, hand fixes for the words, and the score file in `source/`. |
| `ave-maria/` | The first Schubert version: a LilyPond reader, note data and a preview page. |
| `ascii_circle.py`, `name-circle-ascii.txt` | The first experiment: a name drawn on a letter circle in plain text. |
| `.claude/launch.json` | Three local preview servers (ports 8791 to 8793). |

Files with `backup` in the name are earlier versions, kept for comparison.

## Run

Start a local web server in a page folder, then open the address in a browser.

```bash
python3 -m http.server 8793 --directory sphere-gl --bind 127.0.0.1
```

```bash
python3 -m http.server 8791 --directory sigil-translator --bind 127.0.0.1
```

## Build

Two files are generated. Do not edit them by hand: `sigil-translator/music.js` and `sphere-gl/music-core.js`. Edit `music-src/music.template.js` and run the build.

Read the complete Mendelssohn score again (writes `mendelssohn/full.json`):

```bash
cd mendelssohn && python3 -I full_choir.py source/Mendelssohn_Ave_Maria.mxl full.json full-text-fixes.json
```

Write the two generated files:

```bash
cd music-src && python3 -I build.py
```

Export the 3D models (glTF binary, written to `sphere-gl/models/`):

```bash
cd music-src && node export_glb.js
```

The models carry three extra values per point for use in shaders: `_TIME` (whole notes), `_PITCH` (MIDI number) and `_CONSONANT` (0 or 1).

## Known limits

- **Complete Mendelssohn piece.** Bars 1 to 103 are read exactly. The score file is damaged in bars 104 to 143, and 17 of these bars are repaired by rule. The page marks the repaired bars.
- **Words.** The score file stores the words as loose text, not attached to notes. The scripts match them to notes. Where four or more voices start a note together, 83% carry the same syllable. Some words therefore sit on the wrong note. The two tenor parts in bars 15 to 21 are the least sure.
- **Pronunciation.** The phonetic spellings are approximate.
- **Not tested.** Sound while the browser tab is hidden. The 3D models in a 3D program (only their structure was checked).

## Sources and rights

- **Mendelssohn, *Ave Maria* Op. 23 No. 2:** `mendelssohn/source/Mendelssohn_Ave_Maria.mxl`, an edition from the Choral Public Domain Library (CPDL). The file states: "Copyright (c) 2009. Distributed under the terms of the CPDL License (http://www.cpdl.org). This edition may be freely distributed, duplicated, performed or recorded." The note data in this repository is derived from that file.
- **Schubert, *Ave Maria* D 839:** an excerpt of the Mutopia Project engraving, which is in the public domain.
- **Code and pages:** MIT License, see [LICENSE](LICENSE). The licence covers the code and the pages of this repository. It does not cover the Mendelssohn score file or the note data derived from it; the CPDL License applies to these.
