# Bettercap UI Workspace

`modules/ui/ui` contains the embedded static assets served by Bettercap.

`modules/ui/web-src` is the editable Angular workspace used to regenerate those assets.

## Rebuild

From the repo root:

```sh
make ui-build
```

Or directly from the UI workspace:

```sh
cd modules/ui/web-src
npm run build
```

Both paths rebuild the bundled assets back into `modules/ui/ui`.

## Recovery

The recovered source workspace uses cached source maps in `modules/ui/source-maps`.

If the editable `src/` tree needs to be repopulated from those maps:

```sh
make ui-recover
```

This keeps the recovery flow reproducible without editing compiled bundles directly.
