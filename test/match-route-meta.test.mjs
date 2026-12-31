import assert from "node:assert/strict";
import test from "node:test";
import {findRouteMeta, RouteMethod} from "../dist/index.js";

test("matches a registered string path and defaults the method to GET", () => {
  const meta = {path: "/users/:id", accessType: "private"};
  const request = {
    method: "GET",
    path: "/users/42",
    route: {path: "/users/:id"}
  };

  assert.equal(findRouteMeta(request, [meta]), meta);
});

test("matches methods without regard to case", () => {
  const meta = {path: "/users", method: RouteMethod.POST, accessType: "public"};
  const request = {method: "post", path: "/users", route: {path: "/users"}};

  assert.equal(findRouteMeta(request, [meta]), meta);
  assert.equal(findRouteMeta({...request, method: "GET"}, [meta]), undefined);
});

test("matches regex paths against the request pathname", () => {
  const meta = {path: /^\/users\/\d+$/, accessType: "private"};
  const request = {
    method: "GET",
    path: "/users/42",
    route: {path: /^\/users\/(\d+)$/}
  };

  assert.equal(findRouteMeta(request, [meta]), meta);
});

test("does not mutate stateful regexes in the registry", () => {
  const path = /^\/users/g;
  const meta = {path, accessType: "public"};
  const request = {method: "GET", path: "/users/42", route: {path: "/users/:id"}};

  assert.equal(findRouteMeta(request, [meta]), meta);
  assert.equal(path.lastIndex, 0);
  assert.equal(findRouteMeta(request, [meta]), meta);
});

test("returns the first matching registry entry", () => {
  const first = {path: /^\/users/, accessType: "public"};
  const second = {path: /^\/users/, accessType: "private"};
  const request = {method: "GET", path: "/users/42", route: {path: "/users/:id"}};

  assert.equal(findRouteMeta(request, [first, second]), first);
});

test("returns undefined when Express has not matched a route", () => {
  const meta = {path: "/users", accessType: "private"};
  const request = {method: "GET", path: "/users"};

  assert.equal(findRouteMeta(request, [meta]), undefined);
});

test("returns undefined when no path matches", () => {
  const meta = {path: "/users", accessType: "private"};
  const request = {method: "GET", path: "/posts", route: {path: "/posts"}};

  assert.equal(findRouteMeta(request, [meta]), undefined);
});
