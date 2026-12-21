# itisrohitraj.com

Rohit Raj’s personal website. This release is plain HTML with one shared `style.css`, a page per section
(`/services/`, `/work/`, `/writing/`), icons, and Google Fonts. It needs no dependencies, build step, or environment
variables.

## Preview and deploy

Run `python3 -m http.server 8000 --bind 127.0.0.1` from the repository root
and open `http://127.0.0.1:8000/`.

Deploy the desired Git tag as a static site. On Netlify, publish the
repository root and leave the build command empty. For a manual upload, include
the whole repository contents at the site root.

## Versions

Annotated Git tags identify deployable snapshots. Minor versions introduce
site updates, and patch versions cover fixes. The original release is
`v1.0.0`. The portfolio refresh is `v1.1.0`. The consulting
redesign is `v2.0.0`. See the [changelog](CHANGELOG.md)
for release contents and the [license](LICENSE) for reuse terms.
