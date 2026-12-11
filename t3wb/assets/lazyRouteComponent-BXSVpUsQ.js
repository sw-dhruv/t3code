import { i as e } from "./rolldown-runtime-COiEfhsA.js";
import { t } from "./react-BP46yLMB.js";
import { t as n } from "./jsx-runtime-BQExFN_X.js";
import { _ as r, n as i, s as a, t as o } from "./useParams-B8cb_ys_.js";
import { n as s, r as c } from "./useNavigate-2eWU8JWM.js";
import { l, o as u, t as d, u as f } from "./link-CpPlHRz0.js";
import { n as p, r as m } from "./redirect-D3L17tzd.js";
import { t as h } from "./useSearch-DgwaVV6A.js";
var g = class {
    get to() {
      return this._to;
    }
    get id() {
      return this._id;
    }
    get path() {
      return this._path;
    }
    get fullPath() {
      return this._fullPath;
    }
    constructor(e) {
      if (
        ((this.init = (e) => {
          this.originalIndex = e.originalIndex;
          let t = this.options,
            n = !t?.path && !t?.id;
          ((this.parentRoute = this.options.getParentRoute?.()),
            n ? (this._path = m) : this.parentRoute || a());
          let r = n ? m : t?.path;
          r && r !== `/` && (r = l(r));
          let i = t?.id || r,
            o = n ? m : u([this.parentRoute.id === `__root__` ? `` : this.parentRoute.id, i]);
          (r === `__root__` && (r = `/`), o !== `__root__` && (o = u([`/`, o])));
          let s = o === `__root__` ? `/` : u([this.parentRoute.fullPath, r]);
          ((this._path = r), (this._id = o), (this._fullPath = s), (this._to = f(s)));
        }),
        (this.addChildren = (e) => this._addFileChildren(e)),
        (this._addFileChildren = (e) => (
          Array.isArray(e) && (this.children = e),
          typeof e == `object` && e && (this.children = Object.values(e)),
          this
        )),
        (this._addFileTypes = () => this),
        (this.updateLoader = (e) => (Object.assign(this.options, e), this)),
        (this.update = (e) => (Object.assign(this.options, e), this)),
        (this.lazy = (e) => ((this.lazyFn = e), this)),
        (this.redirect = (e) => p({ from: this.fullPath, ...e })),
        (this.options = e || {}),
        (this.isRoot = !e?.getParentRoute),
        e?.id && e?.path)
      )
        throw Error(`Route cannot have both an 'id' and a 'path' option.`);
    }
  },
  _ = class extends g {
    constructor(e) {
      super(e);
    }
  };
function v(e) {
  return i({
    from: e.from,
    strict: e.strict,
    structuralSharing: e.structuralSharing,
    select: (t) => (e.select ? e.select(t.loaderData) : t.loaderData),
  });
}
function y(e) {
  let { select: t, ...n } = e;
  return i({ ...n, select: (e) => (t ? t(e.loaderDeps) : e.loaderDeps) });
}
function b(e) {
  return i({ ...e, select: (t) => (e.select ? e.select(t.context) : t.context) });
}
var x = e(t(), 1),
  S = e(n(), 1),
  C = class extends g {
    constructor(e) {
      (super(e),
        (this.useMatch = (e) =>
          i({ select: e?.select, from: this.id, structuralSharing: e?.structuralSharing })),
        (this.useRouteContext = (e) => b({ ...e, from: this.id })),
        (this.useSearch = (e) =>
          h({ select: e?.select, structuralSharing: e?.structuralSharing, from: this.id })),
        (this.useParams = (e) =>
          o({ select: e?.select, structuralSharing: e?.structuralSharing, from: this.id })),
        (this.useLoaderDeps = (e) => y({ ...e, from: this.id })),
        (this.useLoaderData = (e) => v({ ...e, from: this.id })),
        (this.useNavigate = () => s({ from: this.fullPath })),
        (this.Link = x.forwardRef((e, t) => (0, S.jsx)(d, { ref: t, from: this.fullPath, ...e }))));
    }
  };
function w(e) {
  return new C(e);
}
var T = class extends _ {
  constructor(e) {
    (super(e),
      (this.useMatch = (e) =>
        i({ select: e?.select, from: this.id, structuralSharing: e?.structuralSharing })),
      (this.useRouteContext = (e) => b({ ...e, from: this.id })),
      (this.useSearch = (e) =>
        h({ select: e?.select, structuralSharing: e?.structuralSharing, from: this.id })),
      (this.useParams = (e) =>
        o({ select: e?.select, structuralSharing: e?.structuralSharing, from: this.id })),
      (this.useLoaderDeps = (e) => y({ ...e, from: this.id })),
      (this.useLoaderData = (e) => v({ ...e, from: this.id })),
      (this.useNavigate = () => s({ from: this.fullPath })),
      (this.Link = x.forwardRef((e, t) => (0, S.jsx)(d, { ref: t, from: this.fullPath, ...e }))));
  }
};
function E(e) {
  return new T(e);
}
function D(e) {
  return new O(e, { silent: !0 }).createRoute;
}
var O = class {
  constructor(e, t) {
    ((this.path = e),
      (this.createRoute = (e) => {
        let t = w(e);
        return ((t.isRoot = !1), t);
      }),
      (this.silent = t?.silent));
  }
};
function k(e, t) {
  let n,
    i,
    a,
    o,
    s = () => (
      (n ||= e()
        .then((e) => {
          ((n = void 0), (i = e[t ?? `default`]));
        })
        .catch((e) => {
          if (
            ((a = e),
            r(a) && a instanceof Error && typeof window < `u` && typeof sessionStorage < `u`)
          ) {
            let e = `tanstack_router_reload:${a.message}`;
            sessionStorage.getItem(e) || (sessionStorage.setItem(e, `1`), (o = !0));
          }
        })),
      n
    ),
    l = function (e) {
      if (o) throw (window.location.reload(), new Promise(() => {}));
      if (a) throw a;
      if (!i) {
        if (c) c(s());
        else throw s();
      }
      return x.createElement(i, e);
    };
  return ((l.preload = s), l);
}
export { D as n, E as r, k as t };
