import {RouteMethod, type ExpressRequestLike, type RouteMetaDefault, type RouteMetaRegistry} from "./types.js";

export function findRouteMeta<TRoute extends RouteMetaDefault = RouteMetaDefault>(request: ExpressRequestLike, registry: RouteMetaRegistry<TRoute>): TRoute | undefined {
  if (!request.route) {
    return undefined;
  }

  const method = request.method.toUpperCase();

  return registry.find(meta => {
    if (RouteMethod[meta.method ?? RouteMethod.GET] !== method) {
      return false;
    }

    if (typeof meta.path === "string") {
      return request.route?.path === meta.path;
    }

    const pathMatcher = new RegExp(meta.path.source, meta.path.flags);
    return pathMatcher.test(request.path);
  });
}
