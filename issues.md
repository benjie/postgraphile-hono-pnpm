```
$ pnpm install --save postgraphile@beta @graphile/simplify-inflection@beta hono @hono/node-server
Packages: +64
++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
Progress: resolved 69, reused 60, downloaded 9, added 64, done
 WARN  Issues with peer dependencies found
.
└─┬ postgraphile 5.0.0-beta.46
  ├── ✕ missing peer graphile-build@5.0.0-beta.37
  └─┬ graphile-utils 5.0.0-beta.43
    └── ✕ missing peer graphile-build@^5.0.0-beta.37
✕ Conflicting peer dependencies:
  graphile-build

dependencies:
+ @graphile/simplify-inflection 8.0.0-beta.7
+ @hono/node-server 1.18.1
+ hono 4.8.12
+ postgraphile 5.0.0-beta.46

Done in 4.1s using pnpm v10.12.3
```
