import Ce, { useEffect as Se, createContext as br, useState as Oe, useCallback as Re, useMemo as pr, useContext as mr } from "react";
import _r from "clsx";
var Q = { exports: {} }, I = {};
/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var we;
function gr() {
  if (we) return I;
  we = 1;
  var t = Ce, i = Symbol.for("react.element"), l = Symbol.for("react.fragment"), o = Object.prototype.hasOwnProperty, u = t.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, v = { key: !0, ref: !0, __self: !0, __source: !0 };
  function x(p, h, R) {
    var g, T = {}, S = null, W = null;
    R !== void 0 && (S = "" + R), h.key !== void 0 && (S = "" + h.key), h.ref !== void 0 && (W = h.ref);
    for (g in h) o.call(h, g) && !v.hasOwnProperty(g) && (T[g] = h[g]);
    if (p && p.defaultProps) for (g in h = p.defaultProps, h) T[g] === void 0 && (T[g] = h[g]);
    return { $$typeof: i, type: p, key: S, ref: W, props: T, _owner: u.current };
  }
  return I.Fragment = l, I.jsx = x, I.jsxs = x, I;
}
var M = {};
/**
 * @license React
 * react-jsx-runtime.development.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Te;
function xr() {
  return Te || (Te = 1, process.env.NODE_ENV !== "production" && function() {
    var t = Ce, i = Symbol.for("react.element"), l = Symbol.for("react.portal"), o = Symbol.for("react.fragment"), u = Symbol.for("react.strict_mode"), v = Symbol.for("react.profiler"), x = Symbol.for("react.provider"), p = Symbol.for("react.context"), h = Symbol.for("react.forward_ref"), R = Symbol.for("react.suspense"), g = Symbol.for("react.suspense_list"), T = Symbol.for("react.memo"), S = Symbol.for("react.lazy"), W = Symbol.for("react.offscreen"), Z = Symbol.iterator, Pe = "@@iterator";
    function De(e) {
      if (e === null || typeof e != "object")
        return null;
      var r = Z && e[Z] || e[Pe];
      return typeof r == "function" ? r : null;
    }
    var P = t.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED;
    function y(e) {
      {
        for (var r = arguments.length, n = new Array(r > 1 ? r - 1 : 0), s = 1; s < r; s++)
          n[s - 1] = arguments[s];
        Ae("error", e, n);
      }
    }
    function Ae(e, r, n) {
      {
        var s = P.ReactDebugCurrentFrame, f = s.getStackAddendum();
        f !== "" && (r += "%s", n = n.concat([f]));
        var b = n.map(function(d) {
          return String(d);
        });
        b.unshift("Warning: " + r), Function.prototype.apply.call(console[e], console, b);
      }
    }
    var Fe = !1, $e = !1, Ie = !1, Me = !1, We = !1, ee;
    ee = Symbol.for("react.module.reference");
    function Le(e) {
      return !!(typeof e == "string" || typeof e == "function" || e === o || e === v || We || e === u || e === R || e === g || Me || e === W || Fe || $e || Ie || typeof e == "object" && e !== null && (e.$$typeof === S || e.$$typeof === T || e.$$typeof === x || e.$$typeof === p || e.$$typeof === h || // This needs to include all possible module reference object
      // types supported by any Flight configuration anywhere since
      // we don't know which Flight build this will end up being used
      // with.
      e.$$typeof === ee || e.getModuleId !== void 0));
    }
    function Ye(e, r, n) {
      var s = e.displayName;
      if (s)
        return s;
      var f = r.displayName || r.name || "";
      return f !== "" ? n + "(" + f + ")" : n;
    }
    function re(e) {
      return e.displayName || "Context";
    }
    function C(e) {
      if (e == null)
        return null;
      if (typeof e.tag == "number" && y("Received an unexpected object in getComponentNameFromType(). This is likely a bug in React. Please file an issue."), typeof e == "function")
        return e.displayName || e.name || null;
      if (typeof e == "string")
        return e;
      switch (e) {
        case o:
          return "Fragment";
        case l:
          return "Portal";
        case v:
          return "Profiler";
        case u:
          return "StrictMode";
        case R:
          return "Suspense";
        case g:
          return "SuspenseList";
      }
      if (typeof e == "object")
        switch (e.$$typeof) {
          case p:
            var r = e;
            return re(r) + ".Consumer";
          case x:
            var n = e;
            return re(n._context) + ".Provider";
          case h:
            return Ye(e, e.render, "ForwardRef");
          case T:
            var s = e.displayName || null;
            return s !== null ? s : C(e.type) || "Memo";
          case S: {
            var f = e, b = f._payload, d = f._init;
            try {
              return C(d(b));
            } catch {
              return null;
            }
          }
        }
      return null;
    }
    var O = Object.assign, F = 0, ae, ne, te, ie, se, oe, le;
    function ce() {
    }
    ce.__reactDisabledLog = !0;
    function Ue() {
      {
        if (F === 0) {
          ae = console.log, ne = console.info, te = console.warn, ie = console.error, se = console.group, oe = console.groupCollapsed, le = console.groupEnd;
          var e = {
            configurable: !0,
            enumerable: !0,
            value: ce,
            writable: !0
          };
          Object.defineProperties(console, {
            info: e,
            log: e,
            warn: e,
            error: e,
            group: e,
            groupCollapsed: e,
            groupEnd: e
          });
        }
        F++;
      }
    }
    function Ve() {
      {
        if (F--, F === 0) {
          var e = {
            configurable: !0,
            enumerable: !0,
            writable: !0
          };
          Object.defineProperties(console, {
            log: O({}, e, {
              value: ae
            }),
            info: O({}, e, {
              value: ne
            }),
            warn: O({}, e, {
              value: te
            }),
            error: O({}, e, {
              value: ie
            }),
            group: O({}, e, {
              value: se
            }),
            groupCollapsed: O({}, e, {
              value: oe
            }),
            groupEnd: O({}, e, {
              value: le
            })
          });
        }
        F < 0 && y("disabledDepth fell below zero. This is a bug in React. Please file an issue.");
      }
    }
    var B = P.ReactCurrentDispatcher, H;
    function L(e, r, n) {
      {
        if (H === void 0)
          try {
            throw Error();
          } catch (f) {
            var s = f.stack.trim().match(/\n( *(at )?)/);
            H = s && s[1] || "";
          }
        return `
` + H + e;
      }
    }
    var z = !1, Y;
    {
      var Be = typeof WeakMap == "function" ? WeakMap : Map;
      Y = new Be();
    }
    function de(e, r) {
      if (!e || z)
        return "";
      {
        var n = Y.get(e);
        if (n !== void 0)
          return n;
      }
      var s;
      z = !0;
      var f = Error.prepareStackTrace;
      Error.prepareStackTrace = void 0;
      var b;
      b = B.current, B.current = null, Ue();
      try {
        if (r) {
          var d = function() {
            throw Error();
          };
          if (Object.defineProperty(d.prototype, "props", {
            set: function() {
              throw Error();
            }
          }), typeof Reflect == "object" && Reflect.construct) {
            try {
              Reflect.construct(d, []);
            } catch (j) {
              s = j;
            }
            Reflect.construct(e, [], d);
          } else {
            try {
              d.call();
            } catch (j) {
              s = j;
            }
            e.call(d.prototype);
          }
        } else {
          try {
            throw Error();
          } catch (j) {
            s = j;
          }
          e();
        }
      } catch (j) {
        if (j && s && typeof j.stack == "string") {
          for (var c = j.stack.split(`
`), k = s.stack.split(`
`), m = c.length - 1, _ = k.length - 1; m >= 1 && _ >= 0 && c[m] !== k[_]; )
            _--;
          for (; m >= 1 && _ >= 0; m--, _--)
            if (c[m] !== k[_]) {
              if (m !== 1 || _ !== 1)
                do
                  if (m--, _--, _ < 0 || c[m] !== k[_]) {
                    var w = `
` + c[m].replace(" at new ", " at ");
                    return e.displayName && w.includes("<anonymous>") && (w = w.replace("<anonymous>", e.displayName)), typeof e == "function" && Y.set(e, w), w;
                  }
                while (m >= 1 && _ >= 0);
              break;
            }
        }
      } finally {
        z = !1, B.current = b, Ve(), Error.prepareStackTrace = f;
      }
      var A = e ? e.displayName || e.name : "", N = A ? L(A) : "";
      return typeof e == "function" && Y.set(e, N), N;
    }
    function He(e, r, n) {
      return de(e, !1);
    }
    function ze(e) {
      var r = e.prototype;
      return !!(r && r.isReactComponent);
    }
    function U(e, r, n) {
      if (e == null)
        return "";
      if (typeof e == "function")
        return de(e, ze(e));
      if (typeof e == "string")
        return L(e);
      switch (e) {
        case R:
          return L("Suspense");
        case g:
          return L("SuspenseList");
      }
      if (typeof e == "object")
        switch (e.$$typeof) {
          case h:
            return He(e.render);
          case T:
            return U(e.type, r, n);
          case S: {
            var s = e, f = s._payload, b = s._init;
            try {
              return U(b(f), r, n);
            } catch {
            }
          }
        }
      return "";
    }
    var $ = Object.prototype.hasOwnProperty, ue = {}, fe = P.ReactDebugCurrentFrame;
    function V(e) {
      if (e) {
        var r = e._owner, n = U(e.type, e._source, r ? r.type : null);
        fe.setExtraStackFrame(n);
      } else
        fe.setExtraStackFrame(null);
    }
    function Je(e, r, n, s, f) {
      {
        var b = Function.call.bind($);
        for (var d in e)
          if (b(e, d)) {
            var c = void 0;
            try {
              if (typeof e[d] != "function") {
                var k = Error((s || "React class") + ": " + n + " type `" + d + "` is invalid; it must be a function, usually from the `prop-types` package, but received `" + typeof e[d] + "`.This often happens because of typos such as `PropTypes.function` instead of `PropTypes.func`.");
                throw k.name = "Invariant Violation", k;
              }
              c = e[d](r, d, s, n, null, "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED");
            } catch (m) {
              c = m;
            }
            c && !(c instanceof Error) && (V(f), y("%s: type specification of %s `%s` is invalid; the type checker function must return `null` or an `Error` but returned a %s. You may have forgotten to pass an argument to the type checker creator (arrayOf, instanceOf, objectOf, oneOf, oneOfType, and shape all require an argument).", s || "React class", n, d, typeof c), V(null)), c instanceof Error && !(c.message in ue) && (ue[c.message] = !0, V(f), y("Failed %s type: %s", n, c.message), V(null));
          }
      }
    }
    var Ke = Array.isArray;
    function J(e) {
      return Ke(e);
    }
    function qe(e) {
      {
        var r = typeof Symbol == "function" && Symbol.toStringTag, n = r && e[Symbol.toStringTag] || e.constructor.name || "Object";
        return n;
      }
    }
    function Ge(e) {
      try {
        return ve(e), !1;
      } catch {
        return !0;
      }
    }
    function ve(e) {
      return "" + e;
    }
    function he(e) {
      if (Ge(e))
        return y("The provided key is an unsupported type %s. This value must be coerced to a string before before using it here.", qe(e)), ve(e);
    }
    var be = P.ReactCurrentOwner, Xe = {
      key: !0,
      ref: !0,
      __self: !0,
      __source: !0
    }, pe, me;
    function Qe(e) {
      if ($.call(e, "ref")) {
        var r = Object.getOwnPropertyDescriptor(e, "ref").get;
        if (r && r.isReactWarning)
          return !1;
      }
      return e.ref !== void 0;
    }
    function Ze(e) {
      if ($.call(e, "key")) {
        var r = Object.getOwnPropertyDescriptor(e, "key").get;
        if (r && r.isReactWarning)
          return !1;
      }
      return e.key !== void 0;
    }
    function er(e, r) {
      typeof e.ref == "string" && be.current;
    }
    function rr(e, r) {
      {
        var n = function() {
          pe || (pe = !0, y("%s: `key` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://reactjs.org/link/special-props)", r));
        };
        n.isReactWarning = !0, Object.defineProperty(e, "key", {
          get: n,
          configurable: !0
        });
      }
    }
    function ar(e, r) {
      {
        var n = function() {
          me || (me = !0, y("%s: `ref` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://reactjs.org/link/special-props)", r));
        };
        n.isReactWarning = !0, Object.defineProperty(e, "ref", {
          get: n,
          configurable: !0
        });
      }
    }
    var nr = function(e, r, n, s, f, b, d) {
      var c = {
        // This tag allows us to uniquely identify this as a React Element
        $$typeof: i,
        // Built-in properties that belong on the element
        type: e,
        key: r,
        ref: n,
        props: d,
        // Record the component responsible for creating this element.
        _owner: b
      };
      return c._store = {}, Object.defineProperty(c._store, "validated", {
        configurable: !1,
        enumerable: !1,
        writable: !0,
        value: !1
      }), Object.defineProperty(c, "_self", {
        configurable: !1,
        enumerable: !1,
        writable: !1,
        value: s
      }), Object.defineProperty(c, "_source", {
        configurable: !1,
        enumerable: !1,
        writable: !1,
        value: f
      }), Object.freeze && (Object.freeze(c.props), Object.freeze(c)), c;
    };
    function tr(e, r, n, s, f) {
      {
        var b, d = {}, c = null, k = null;
        n !== void 0 && (he(n), c = "" + n), Ze(r) && (he(r.key), c = "" + r.key), Qe(r) && (k = r.ref, er(r, f));
        for (b in r)
          $.call(r, b) && !Xe.hasOwnProperty(b) && (d[b] = r[b]);
        if (e && e.defaultProps) {
          var m = e.defaultProps;
          for (b in m)
            d[b] === void 0 && (d[b] = m[b]);
        }
        if (c || k) {
          var _ = typeof e == "function" ? e.displayName || e.name || "Unknown" : e;
          c && rr(d, _), k && ar(d, _);
        }
        return nr(e, c, k, f, s, be.current, d);
      }
    }
    var K = P.ReactCurrentOwner, _e = P.ReactDebugCurrentFrame;
    function D(e) {
      if (e) {
        var r = e._owner, n = U(e.type, e._source, r ? r.type : null);
        _e.setExtraStackFrame(n);
      } else
        _e.setExtraStackFrame(null);
    }
    var q;
    q = !1;
    function G(e) {
      return typeof e == "object" && e !== null && e.$$typeof === i;
    }
    function ge() {
      {
        if (K.current) {
          var e = C(K.current.type);
          if (e)
            return `

Check the render method of \`` + e + "`.";
        }
        return "";
      }
    }
    function ir(e) {
      return "";
    }
    var xe = {};
    function sr(e) {
      {
        var r = ge();
        if (!r) {
          var n = typeof e == "string" ? e : e.displayName || e.name;
          n && (r = `

Check the top-level render call using <` + n + ">.");
        }
        return r;
      }
    }
    function ye(e, r) {
      {
        if (!e._store || e._store.validated || e.key != null)
          return;
        e._store.validated = !0;
        var n = sr(r);
        if (xe[n])
          return;
        xe[n] = !0;
        var s = "";
        e && e._owner && e._owner !== K.current && (s = " It was passed a child from " + C(e._owner.type) + "."), D(e), y('Each child in a list should have a unique "key" prop.%s%s See https://reactjs.org/link/warning-keys for more information.', n, s), D(null);
      }
    }
    function ke(e, r) {
      {
        if (typeof e != "object")
          return;
        if (J(e))
          for (var n = 0; n < e.length; n++) {
            var s = e[n];
            G(s) && ye(s, r);
          }
        else if (G(e))
          e._store && (e._store.validated = !0);
        else if (e) {
          var f = De(e);
          if (typeof f == "function" && f !== e.entries)
            for (var b = f.call(e), d; !(d = b.next()).done; )
              G(d.value) && ye(d.value, r);
        }
      }
    }
    function or(e) {
      {
        var r = e.type;
        if (r == null || typeof r == "string")
          return;
        var n;
        if (typeof r == "function")
          n = r.propTypes;
        else if (typeof r == "object" && (r.$$typeof === h || // Note: Memo only checks outer props here.
        // Inner props are checked in the reconciler.
        r.$$typeof === T))
          n = r.propTypes;
        else
          return;
        if (n) {
          var s = C(r);
          Je(n, e.props, "prop", s, e);
        } else if (r.PropTypes !== void 0 && !q) {
          q = !0;
          var f = C(r);
          y("Component %s declared `PropTypes` instead of `propTypes`. Did you misspell the property assignment?", f || "Unknown");
        }
        typeof r.getDefaultProps == "function" && !r.getDefaultProps.isReactClassApproved && y("getDefaultProps is only used on classic React.createClass definitions. Use a static property named `defaultProps` instead.");
      }
    }
    function lr(e) {
      {
        for (var r = Object.keys(e.props), n = 0; n < r.length; n++) {
          var s = r[n];
          if (s !== "children" && s !== "key") {
            D(e), y("Invalid prop `%s` supplied to `React.Fragment`. React.Fragment can only have `key` and `children` props.", s), D(null);
            break;
          }
        }
        e.ref !== null && (D(e), y("Invalid attribute `ref` supplied to `React.Fragment`."), D(null));
      }
    }
    var je = {};
    function Ee(e, r, n, s, f, b) {
      {
        var d = Le(e);
        if (!d) {
          var c = "";
          (e === void 0 || typeof e == "object" && e !== null && Object.keys(e).length === 0) && (c += " You likely forgot to export your component from the file it's defined in, or you might have mixed up default and named imports.");
          var k = ir();
          k ? c += k : c += ge();
          var m;
          e === null ? m = "null" : J(e) ? m = "array" : e !== void 0 && e.$$typeof === i ? (m = "<" + (C(e.type) || "Unknown") + " />", c = " Did you accidentally export a JSX literal instead of a component?") : m = typeof e, y("React.jsx: type is invalid -- expected a string (for built-in components) or a class/function (for composite components) but got: %s.%s", m, c);
        }
        var _ = tr(e, r, n, f, b);
        if (_ == null)
          return _;
        if (d) {
          var w = r.children;
          if (w !== void 0)
            if (s)
              if (J(w)) {
                for (var A = 0; A < w.length; A++)
                  ke(w[A], e);
                Object.freeze && Object.freeze(w);
              } else
                y("React.jsx: Static children should always be an array. You are likely explicitly calling React.jsxs or React.jsxDEV. Use the Babel transform instead.");
            else
              ke(w, e);
        }
        if ($.call(r, "key")) {
          var N = C(e), j = Object.keys(r).filter(function(hr) {
            return hr !== "key";
          }), X = j.length > 0 ? "{key: someKey, " + j.join(": ..., ") + ": ...}" : "{key: someKey}";
          if (!je[N + X]) {
            var vr = j.length > 0 ? "{" + j.join(": ..., ") + ": ...}" : "{}";
            y(`A props object containing a "key" prop is being spread into JSX:
  let props = %s;
  <%s {...props} />
React keys must be passed directly to JSX without using spread:
  let props = %s;
  <%s key={someKey} {...props} />`, X, N, vr, N), je[N + X] = !0;
          }
        }
        return e === o ? lr(_) : or(_), _;
      }
    }
    function cr(e, r, n) {
      return Ee(e, r, n, !0);
    }
    function dr(e, r, n) {
      return Ee(e, r, n, !1);
    }
    var ur = dr, fr = cr;
    M.Fragment = o, M.jsx = ur, M.jsxs = fr;
  }()), M;
}
process.env.NODE_ENV === "production" ? Q.exports = gr() : Q.exports = xr();
var a = Q.exports;
function E(...t) {
  return _r(t);
}
function wr({
  open: t,
  onClose: i,
  title: l,
  children: o,
  wide: u
}) {
  return Se(() => {
    if (t)
      return document.addEventListener("keydown", (v) => {
        v.key === "Escape" && i();
      }), () => document.removeEventListener("keydown", (v) => {
        v.key === "Escape" && i();
      });
  }, [t, i]), t ? /* @__PURE__ */ a.jsx(
    "div",
    {
      style: {
        position: "fixed",
        inset: 0,
        zIndex: 9999,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "rgba(0,0,0,0.5)",
        animation: "rdk-fade-in 0.15s ease"
      },
      onClick: (v) => {
        v.target === v.currentTarget && i();
      },
      children: /* @__PURE__ */ a.jsxs(
        "div",
        {
          className: E(!u && "rdk-modal--sm"),
          style: {
            background: "var(--rdk-card)",
            border: "1px solid var(--rdk-border)",
            borderRadius: "var(--rdk-radius)",
            boxShadow: "var(--rdk-shadow-lg)",
            width: u ? "640px" : "480px",
            maxWidth: "calc(100vw - 32px)",
            maxHeight: "calc(100vh - 32px)",
            overflow: "auto",
            animation: "rdk-modal-in 0.2s ease"
          },
          children: [
            /* @__PURE__ */ a.jsxs("div", { style: {
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "16px 20px",
              borderBottom: "1px solid var(--rdk-border)"
            }, children: [
              /* @__PURE__ */ a.jsx("div", { style: { fontSize: "1rem", fontWeight: 600, color: "var(--rdk-text)" }, children: l }),
              /* @__PURE__ */ a.jsx(
                "button",
                {
                  onClick: i,
                  style: {
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    color: "var(--rdk-text-secondary)",
                    fontSize: "1.2rem",
                    padding: 4,
                    borderRadius: 4,
                    lineHeight: 1
                  },
                  children: "✕"
                }
              )
            ] }),
            /* @__PURE__ */ a.jsx("div", { style: { padding: 20 }, children: o })
          ]
        }
      )
    }
  ) : null;
}
function yr({ item: t, collapsed: i }) {
  const l = /* @__PURE__ */ a.jsxs(
    "button",
    {
      className: E(
        "rdk-sidebar__item",
        t.active && "rdk-sidebar__item--active"
      ),
      onClick: t.onClick,
      title: i ? t.label : void 0,
      children: [
        /* @__PURE__ */ a.jsx("span", { className: "rdk-sidebar__item-icon", children: t.icon }),
        !i && /* @__PURE__ */ a.jsx("span", { className: "rdk-sidebar__item-label", children: t.label }),
        !i && t.badge != null && /* @__PURE__ */ a.jsx("span", { className: "rdk-sidebar__item-badge", children: t.badge }),
        t.active && !i && /* @__PURE__ */ a.jsx("span", { className: "rdk-sidebar__item-indicator" })
      ]
    }
  );
  return t.href ? /* @__PURE__ */ a.jsx("a", { href: t.href, children: l }) : l;
}
function Tr({
  items: t,
  collapsed: i = !1,
  onToggle: l,
  logo: o,
  footer: u,
  className: v,
  ...x
}) {
  return /* @__PURE__ */ a.jsxs(
    "aside",
    {
      className: E("rdk-sidebar", i && "rdk-sidebar--collapsed", v),
      "data-collapsed": i,
      ...x,
      children: [
        o && /* @__PURE__ */ a.jsx("div", { className: "rdk-sidebar__logo", children: o }),
        /* @__PURE__ */ a.jsx("nav", { className: "rdk-sidebar__nav", children: t.map((p, h) => "divider" in p && p.divider ? i ? null : /* @__PURE__ */ a.jsx("div", { className: "rdk-sidebar__divider", children: p.label && /* @__PURE__ */ a.jsx("span", { className: "rdk-sidebar__divider-label", children: p.label }) }, `divider-${h}`) : /* @__PURE__ */ a.jsx(yr, { item: p, collapsed: i }, `${p.label}-${h}`)) }),
        u && /* @__PURE__ */ a.jsx("div", { className: "rdk-sidebar__footer", children: u }),
        l && /* @__PURE__ */ a.jsx(
          "button",
          {
            className: E("rdk-sidebar__toggle", i && "rdk-sidebar__toggle--collapsed"),
            onClick: l,
            "aria-label": i ? "Expand sidebar" : "Collapse sidebar",
            children: /* @__PURE__ */ a.jsx("svg", { width: "18", height: "18", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", children: /* @__PURE__ */ a.jsx("path", { d: i ? "M13 17l5-5-5-5M6 17l5-5-5-5" : "M11 17l-5-5 5-5M18 17l-5-5 5-5" }) })
          }
        )
      ]
    }
  );
}
function Cr({ title: t, onMenuClick: i, actions: l, user: o, className: u, ...v }) {
  return /* @__PURE__ */ a.jsxs("header", { className: E("rdk-navbar", u), ...v, children: [
    i && /* @__PURE__ */ a.jsx("button", { className: "rdk-navbar__menu-btn", onClick: i, "aria-label": "Open menu", children: /* @__PURE__ */ a.jsx("svg", { width: "20", height: "20", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", children: /* @__PURE__ */ a.jsx("path", { d: "M3 12h18M3 6h18M3 18h18" }) }) }),
    t && /* @__PURE__ */ a.jsx("span", { className: "rdk-navbar__title", children: t }),
    l && /* @__PURE__ */ a.jsx("div", { className: "rdk-navbar__actions", children: l }),
    o && /* @__PURE__ */ a.jsxs("div", { className: "rdk-navbar__user", children: [
      o.avatar ? /* @__PURE__ */ a.jsx("img", { className: "rdk-navbar__user-avatar", src: o.avatar, alt: o.name }) : /* @__PURE__ */ a.jsx(
        "div",
        {
          className: "rdk-navbar__user-avatar",
          style: {
            background: "var(--rdk-primary)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#fff",
            fontSize: "0.8rem",
            fontWeight: 600
          },
          children: o.name.charAt(0).toUpperCase()
        }
      ),
      /* @__PURE__ */ a.jsx("span", { className: "rdk-navbar__user-name", children: o.name })
    ] })
  ] });
}
function Sr({ children: t, sidebar: i, navbar: l, sidebarCollapsed: o }) {
  return /* @__PURE__ */ a.jsxs("div", { style: { display: "flex", minHeight: "100vh" }, children: [
    i,
    /* @__PURE__ */ a.jsxs(
      "div",
      {
        className: E(o ? "rdk-main--collapsed" : "rdk-main--expanded"),
        style: {
          flex: 1,
          display: "flex",
          flexDirection: "column",
          marginLeft: o ? "var(--rdk-sidebar-collapsed-width)" : "var(--rdk-sidebar-width)",
          transition: "margin-left var(--rdk-transition)"
        },
        children: [
          l,
          /* @__PURE__ */ a.jsx(
            "main",
            {
              style: {
                flex: 1,
                padding: "24px",
                overflow: "auto"
              },
              children: t
            }
          )
        ]
      }
    )
  ] });
}
function Or({ children: t }) {
  return /* @__PURE__ */ a.jsx(
    "main",
    {
      style: {
        flex: 1,
        padding: "24px",
        overflow: "auto"
      },
      children: t
    }
  );
}
function Nr({
  title: t,
  subtitle: i,
  action: l,
  padding: o = !0,
  children: u,
  className: v,
  ...x
}) {
  return /* @__PURE__ */ a.jsxs("div", { className: E("rdk-card", o && "rdk-card--padding", v), ...x, children: [
    (t || i || l) && /* @__PURE__ */ a.jsxs("div", { className: "rdk-card__header", children: [
      /* @__PURE__ */ a.jsxs("div", { children: [
        t && /* @__PURE__ */ a.jsx("div", { className: "rdk-card__title", children: t }),
        i && /* @__PURE__ */ a.jsx("div", { className: "rdk-card__subtitle", children: i })
      ] }),
      l && /* @__PURE__ */ a.jsx("div", { className: "rdk-card__action", children: l })
    ] }),
    u && /* @__PURE__ */ a.jsx("div", { className: "rdk-card__body", children: u })
  ] });
}
function Pr({
  title: t,
  value: i,
  icon: l,
  trend: o,
  trendValue: u,
  variant: v = "primary",
  className: x,
  ...p
}) {
  return /* @__PURE__ */ a.jsxs("div", { className: E("rdk-widget", x), ...p, children: [
    /* @__PURE__ */ a.jsxs("div", { className: "rdk-widget__top", children: [
      /* @__PURE__ */ a.jsx("div", { className: "rdk-widget__title", children: t }),
      l && /* @__PURE__ */ a.jsx("div", { className: E("rdk-widget__icon", `rdk-widget__icon--${v}`), children: l })
    ] }),
    /* @__PURE__ */ a.jsx("div", { className: "rdk-widget__value", children: i }),
    o && /* @__PURE__ */ a.jsxs("div", { className: E("rdk-widget__trend", `rdk-widget__trend--${o}`), children: [
      /* @__PURE__ */ a.jsxs("span", { children: [
        o === "up" && "↑",
        o === "down" && "↓",
        o === "neutral" && "→"
      ] }),
      u && /* @__PURE__ */ a.jsx("span", { children: u })
    ] })
  ] });
}
function Dr({
  columns: t,
  data: i,
  keyExtractor: l,
  loading: o,
  emptyMessage: u = "No data available",
  className: v,
  ...x
}) {
  const p = (h, R) => l ? l(h, R) : `${R}`;
  return /* @__PURE__ */ a.jsx("div", { className: E("rdk-table-wrapper", v), ...x, children: /* @__PURE__ */ a.jsxs("table", { className: "rdk-table", children: [
    /* @__PURE__ */ a.jsx("thead", { children: /* @__PURE__ */ a.jsx("tr", { children: t.map((h) => /* @__PURE__ */ a.jsx("th", { style: { width: h.width }, children: h.header }, h.key)) }) }),
    /* @__PURE__ */ a.jsx("tbody", { children: o ? /* @__PURE__ */ a.jsx("tr", { children: /* @__PURE__ */ a.jsx("td", { colSpan: t.length, children: /* @__PURE__ */ a.jsxs("div", { className: "rdk-table__loading", children: [
      /* @__PURE__ */ a.jsx("div", { className: "rdk-btn__spinner" }),
      "Loading..."
    ] }) }) }) : i.length === 0 ? /* @__PURE__ */ a.jsx("tr", { children: /* @__PURE__ */ a.jsx("td", { colSpan: t.length, children: /* @__PURE__ */ a.jsx("div", { className: "rdk-table__empty", children: u }) }) }) : i.map((h, R) => /* @__PURE__ */ a.jsx("tr", { children: t.map((g) => /* @__PURE__ */ a.jsx("td", { children: g.render ? g.render(h, R) : h[g.key] }, g.key)) }, p(h, R))) })
  ] }) });
}
function Ar({
  title: t,
  aspectRatio: i = 16 / 9,
  children: l,
  className: o,
  ...u
}) {
  return /* @__PURE__ */ a.jsxs("div", { className: E("rdk-card", "rdk-card--padding", o), ...u, children: [
    t && /* @__PURE__ */ a.jsx("div", { className: "rdk-card__title", style: { marginBottom: 16 }, children: t }),
    /* @__PURE__ */ a.jsx("div", { style: { position: "relative", aspectRatio: `${i}` }, children: l })
  ] });
}
function Fr({
  variant: t = "primary",
  size: i = "md",
  loading: l = !1,
  fullWidth: o = !1,
  disabled: u,
  children: v,
  className: x,
  ...p
}) {
  return /* @__PURE__ */ a.jsxs(
    "button",
    {
      className: E(
        "rdk-btn",
        `rdk-btn--${t}`,
        `rdk-btn--${i}`,
        o && "rdk-btn--full-width",
        x
      ),
      disabled: u || l,
      ...p,
      children: [
        l && /* @__PURE__ */ a.jsx("span", { className: "rdk-btn__spinner" }),
        v
      ]
    }
  );
}
function $r({
  children: t,
  title: i,
  subtitle: l,
  logo: o,
  className: u
}) {
  return /* @__PURE__ */ a.jsx("div", { className: E("rdk-auth", u), children: /* @__PURE__ */ a.jsxs("div", { className: "rdk-auth__card", children: [
    o && /* @__PURE__ */ a.jsx("div", { className: "rdk-auth__logo", children: o }),
    i && /* @__PURE__ */ a.jsx("div", { className: "rdk-auth__title", children: i }),
    l && /* @__PURE__ */ a.jsx("div", { className: "rdk-auth__subtitle", children: l }),
    /* @__PURE__ */ a.jsx("div", { className: "rdk-auth__content", children: t })
  ] }) });
}
const kr = {
  mode: "light",
  colors: {
    primary: "#3b82f6",
    primaryHover: "#2563eb",
    background: "#f8fafc",
    surface: "#ffffff",
    surfaceHover: "#f1f5f9",
    text: "#0f172a",
    textSecondary: "#64748b",
    border: "#e2e8f0",
    sidebar: "#1e293b",
    sidebarText: "#cbd5e1",
    sidebarHover: "#334155",
    navbar: "#ffffff",
    card: "#ffffff",
    success: "#22c55e",
    warning: "#f59e0b",
    error: "#ef4444",
    info: "#3b82f6"
  }
}, jr = {
  mode: "dark",
  colors: {
    primary: "#60a5fa",
    primaryHover: "#3b82f6",
    background: "#0f172a",
    surface: "#1e293b",
    surfaceHover: "#334155",
    text: "#f1f5f9",
    textSecondary: "#94a3b8",
    border: "#334155",
    sidebar: "#0f172a",
    sidebarText: "#94a3b8",
    sidebarHover: "#1e293b",
    navbar: "#1e293b",
    card: "#1e293b",
    success: "#4ade80",
    warning: "#fbbf24",
    error: "#f87171",
    info: "#60a5fa"
  }
}, Ne = br(null);
function Ir({
  children: t,
  defaultMode: i = "light"
}) {
  const [l, o] = Oe(i), u = Re((p) => {
    o(p);
  }, []), v = Re(() => {
    o((p) => p === "light" ? "dark" : "light");
  }, []), x = pr(
    () => ({
      theme: l === "light" ? kr : jr,
      setMode: u,
      toggleMode: v
    }),
    [l, u, v]
  );
  return /* @__PURE__ */ a.jsx(Ne.Provider, { value: x, children: t });
}
function Mr() {
  const t = mr(Ne);
  if (!t)
    throw new Error("useTheme must be used within a ThemeProvider");
  return t;
}
function Wr(t) {
  const [i, l] = Oe(() => typeof window < "u" ? window.matchMedia(t).matches : !1);
  return Se(() => {
    const o = window.matchMedia(t), u = (v) => l(v.matches);
    return o.addEventListener("change", u), () => o.removeEventListener("change", u);
  }, [t]), i;
}
export {
  $r as AuthLayout,
  Fr as Button,
  Nr as Card,
  Ar as ChartWrapper,
  Sr as Layout,
  Or as MainContent,
  wr as Modal,
  Cr as Navbar,
  Tr as Sidebar,
  Dr as Table,
  Ne as ThemeContext,
  Ir as ThemeProvider,
  Pr as Widget,
  E as cn,
  Wr as useMediaQuery,
  Mr as useTheme
};
