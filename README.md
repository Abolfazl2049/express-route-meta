# express-route-meta

Typed, functional lookup of route metadata for Express requests.

## Installation

With npm:

```sh
npm install express-route-meta
```

With Yarn:

```sh
yarn add express-route-meta
```

Express is a peer dependency. Express 4 and 5 are supported.

## Usage

```ts
import {findRouteMeta, RouteMethod, type RouteMetaDefault, type RouteMetaRegistry} from "express-route-meta";

interface ReportRouteMeta extends RouteMetaDefault {
  permission?: string;
}

const routes: RouteMetaRegistry<ReportRouteMeta> = [
  {
    path: "/reports/:id",
    accessType: "private",
    domain: "analytics",
    permission: "reports:read"
  },
  {
    path: /^\/health$/,
    method: RouteMethod.GET,
    accessType: "public"
  }
];

app.get("/reports/:id", (req, res) => {
  const meta = findRouteMeta(req, routes);
  res.json(meta);
});
```

Each entry requires a `path`. `accessType`, `method`, and `domain` are optional; the method defaults to `RouteMethod.GET`. Extend `RouteMetaDefault` to add an optional typed `route` payload or other application-specific metadata.

## Matching

- Lookup returns `undefined` until Express has matched a route (`req.route` is present).
- Methods are compared without regard to case.
- String paths match the registered Express route path, including parameter patterns such as `/reports/:id`.
- Regular expressions match the request pathname (`req.path`). Regexes are tested on copies, so stateful flags do not mutate the registry.
- The first matching entry wins. Put more specific entries before broader regexes.

The registry is readonly to the lookup function. It does not modify the request or enforce access policy; callers decide how to use the returned metadata.
