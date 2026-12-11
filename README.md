# itisrohitraj.com

Rohit Raj’s personal site and the home of Build for Freedom.

## Run locally

From the repository root, run `python3 -m http.server 8000`. Open
`http://localhost:8000` for the personal site or
`http://localhost:8000/cinematic.html` for the V2 prototype on its development branch.
The site uses static HTML, CSS and JavaScript and needs no build step or environment variables.

## Branches and deployment

`main` and `v1.0.0` preserve the original three-file export.
Use `codex/v2-build-for-freedom` for V2 development. For a Netlify preview,
publish the repository root with an empty build command in a separate preview
site, or use a deploy preview attached to a draft pull request. Require V2 release
approval before changing the production branch, deployment or domain.

See [architecture](docs/architecture.md), [storyboard](docs/storyboard.md),
and [changelog](CHANGELOG.md).
