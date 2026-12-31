import {findRouteMeta, type ExpressRequestLike, type RouteMetaDefault, type RouteMetaRegistry} from "../src/index.js";

interface CustomRouteMeta extends RouteMetaDefault {
  route?: CustomRouteData;
}

interface CustomRouteData {
  permission: string;
}

const meta: CustomRouteMeta = {
  path: "/reports",
  accessType: "private",
  domain: "analytics",
  route: {permission: "reports:read"}
};

const registry: RouteMetaRegistry<CustomRouteMeta> = [meta];
const request: ExpressRequestLike = {
  method: "GET",
  path: "/reports",
  route: {path: "/reports"}
};

const result = findRouteMeta(request, registry);
const permission: string | undefined = result?.route?.permission;
void permission;
