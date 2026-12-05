# Stack adapter: PHP (deptrac)

`deptrac.mjs` turns the stack-neutral layer rules into a deptrac configuration. deptrac checks that PHP code only depends on what the model allows.

1. Run `node tools/check-model.mjs <project> --write`. It writes `<project>/model/generated/layers.json` from the `code` globs and the call edges.
2. Run `node stacks/php/deptrac.mjs <project> --write`. It writes `<project>/model/generated/deptrac.yaml`. Without `--write`, it exits 1 if the file does not match `layers.json`, so CI can run it as a check.
3. Copy `deptrac.yaml` to the project root and run deptrac there. Its paths are relative to the project root.

Each part with `code` is a layer. A parent layer's collector leaves out the folders of the layers nested inside it. A layer may depend on the layers it calls inside the same container, and on the layers nested inside it.

Limit: the output was not run against real code, because the example has no code.

To add another stack, add a folder here with an adapter that reads `layers.json` and writes that stack's tool configuration (for example dependency-cruiser for JavaScript).
