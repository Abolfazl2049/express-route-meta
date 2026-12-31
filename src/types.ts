export type AccessType = "private" | "public";

export type RoutePath = string | RegExp;

export enum RouteMethod {
  GET,
  POST,
  PUT,
  PATCH,
  DELETE
}

export interface RouteMetaDefault {
  readonly path: RoutePath;
  readonly accessType?: AccessType;
  readonly method?: RouteMethod;
  readonly domain?: string;
}

export type RouteMetaRegistry<RouteMeta extends RouteMetaDefault = RouteMetaDefault> = readonly RouteMeta[];

export interface ExpressRequestLike {
  readonly method: string;
  readonly path: string;
  readonly route?: {
    readonly path?: unknown;
  };
}
