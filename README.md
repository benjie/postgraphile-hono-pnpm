# PostGraphile hono pnpm example

A demo of PostGraphile v5 + Hono + Node 24 + TypeScript + pnpm.

To start: clone, then:

```
pnpm && pnpm start
```

## How this repo was created:

Following [TypeScript project
setup](https://postgraphile.org/postgraphile/5/usage-library#example-2-typescript-project-express)
but adjusted for Hono, and using `pnpm`.

### Basic TypeScript project setup

```sh
mkdir postgraphile-hono
cd postgraphile-hono

echo 24 > .nvmrc
nvm use

echo /node_modules >> .gitignore

npm init -y
npm pkg delete author license description keywords scripts main
npm pkg set private=true --json
npm pkg set type=module scripts.start="node --env-file=./.env src/server.ts" scripts.build=tsc scripts.prod="node dist/server.js"

pnpm install --save-dev typescript @tsconfig/node24 @types/node prettier
```

Create `tsconfig.json`

```ts
{
  "extends": "@tsconfig/node24/tsconfig.json",
  "compilerOptions": {
    "erasableSyntaxOnly": true,
    "rewriteRelativeImportExtensions": true,
    "rootDir": "./src",
    "outDir": "./dist"
  }
}
```

### Install PostGraphile/hono

Now for PostGraphile / hono:

```sh
pnpm install --save postgraphile@beta @graphile/simplify-inflection@beta hono @hono/node-server
```

### Handle pnpm's poor peerDependencies+dependencies support

Because you're using `pnpm` you can't rely on the
`peerDependencies`/`dependencies` behavior that would work in
`npm` or `yarn` (despite
[pnpm/pnpm#5210](https://github.com/pnpm/pnpm/pull/5210)), you must install
all the other dependencies yourself:

```sh
# Do NOT do this for npm or yarn; it's only needed for pnpm
pnpm install --save graphql pg postgraphile@beta @graphile/simplify-inflection@beta @dataplan/json@beta @dataplan/pg@beta grafast@beta grafserv@beta graphile-build@beta graphile-build-pg@beta graphile-config@beta pg-sql2@beta tamedevil@beta
```

When you update, you must update each of these with the same command.

(Our advice is to use Yarn v4 rather than `pnpm` until pnpm solves this issue.)

### Set up required files

Create `.env`:

```
DATABASE_URL=postgres:///postgraphile_example
GRAPHILE_ENV=development
```

Create `src/graphile.config.ts`:

```ts
import { makePgService } from "postgraphile/adaptors/pg";
import { PostGraphileAmberPreset } from "postgraphile/presets/amber";
import { PgSimplifyInflectionPreset } from "@graphile/simplify-inflection";

const preset: GraphileConfig.Preset = {
  extends: [PostGraphileAmberPreset, PgSimplifyInflectionPreset],
  pgServices: [
    makePgService({
      connectionString: process.env.DATABASE_URL,
      schemas: ["public"],
    }),
  ],
  grafast: {
    explain: true,
  },
};

export default preset;
```

Create `src/pgl.ts`:

```ts
import preset from "./graphile.config.ts";
import { postgraphile } from "postgraphile";

export const pgl = postgraphile(preset);
```

Create `src/server.ts` based on the [Grafserv setup for Hono](https://grafast.org/grafserv/servers/hono):

```ts
import { grafserv } from "grafserv/hono/v4";
import { pgl } from "./pgl.ts";

import { Hono } from "hono";
import { serve } from "@hono/node-server";

// Create a Node HTTP server
const app = new Hono();

// Create a Grafserv instance
// the second argument is an optional websocket upgrade handler
// see https://hono.dev/docs/helpers/websocket
const serv = pgl.createServ(grafserv);

// Mount the request handler into a new HTTP server
serv.addTo(app).catch((e) => {
  console.error(e);
  process.exit(1);
});

// Start the server with the chosen Hono adapter - here Node.js
serve(app, (info) => {
  console.log(`Listening on http://[${info.address}]:${info.port}`);
});
```

### Run it:

```
pnpm start
```
