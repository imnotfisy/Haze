var Yr = Array.isArray, yv = Array.prototype.indexOf, jr = Array.prototype.includes, xn = Array.from, Bl = Object.defineProperty, cr = Object.getOwnPropertyDescriptor, Wl = Object.getOwnPropertyDescriptors, Ul = Object.prototype, wv = Array.prototype, Sn = Object.getPrototypeOf, Wi = Object.isExtensible;
function kv(a) {
  return typeof a == "function";
}
const Ka = () => {
};
function xv(a) {
  return a();
}
function Vn(a) {
  for (var t = 0; t < a.length; t++)
    a[t]();
}
function Gl() {
  var a, t, s = new Promise((r, l) => {
    a = r, t = l;
  });
  return { promise: s, resolve: a, reject: t };
}
function Ca(a, t) {
  if (Array.isArray(a))
    return a;
  if (t === void 0 || !(Symbol.iterator in a))
    return Array.from(a);
  const s = [];
  for (const r of a)
    if (s.push(r), s.length === t) break;
  return s;
}
const Wa = 2, hr = 4, Vr = 8, Yl = 1 << 24, os = 16, bs = 32, Fs = 64, $n = 128, mi = 256, _s = 512, Ea = 1024, ma = 2048, ts = 4096, Ga = 8192, Na = 16384, nr = 32768, Rr = 1 << 25, Hs = 65536, dn = 1 << 17, Sv = 1 << 18, wr = 1 << 19, Vl = 1 << 20, ks = 1 << 25, un = 1 << 21, dr = 1 << 22, js = 1 << 23, Ls = Symbol("$state"), $l = Symbol("component"), Mv = Symbol("legacy props"), zv = Symbol(""), Kl = Symbol("attributes"), Kn = Symbol("class"), Xn = Symbol("style"), Zn = Symbol("text"), ln = Symbol("form reset"), $r = new class extends Error {
  name = "StaleReactionError";
  message = "The reaction that called `getAbortSignal()` was re-run or destroyed";
}(), Cv = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  !!globalThis.document?.contentType && /* @__PURE__ */ globalThis.document.contentType.includes("xml")
), Ev = 1, Av = 2, Xl = 4, Tv = 8, Iv = 16, Lv = 1, Pv = 2, qv = 4, Hv = 8, Dv = 16, Nv = 1, Ov = 2, jv = 4, Rv = 1, Fv = 2, Zl = {}, Ma = Symbol("uninitialized"), Jl = "http://www.w3.org/1999/xhtml", Bv = "http://www.w3.org/2000/svg", Wv = "http://www.w3.org/1998/Math/MathML";
function Uv() {
  console.warn("https://svelte.dev/e/derived_inert");
}
function Gv() {
  console.warn("https://svelte.dev/e/select_multiple_invalid_value");
}
function Yv() {
  console.warn("https://svelte.dev/e/svelte_boundary_reset_noop");
}
function Ql(a) {
  return a === this.v;
}
function eo(a, t) {
  return a != a ? t == t : a !== t || a !== null && typeof a == "object" || typeof a == "function";
}
function to(a) {
  return !eo(a, this.v);
}
function ao(a) {
  throw new Error("https://svelte.dev/e/lifecycle_outside_component");
}
function Vv() {
  throw new Error("https://svelte.dev/e/async_derived_orphan");
}
function $v(a, t, s) {
  throw new Error("https://svelte.dev/e/each_key_duplicate");
}
function Kv(a) {
  throw new Error("https://svelte.dev/e/effect_in_teardown");
}
function Xv() {
  throw new Error("https://svelte.dev/e/effect_in_unowned_derived");
}
function Zv(a) {
  throw new Error("https://svelte.dev/e/effect_orphan");
}
function Jv() {
  throw new Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function Qv(a) {
  throw new Error("https://svelte.dev/e/props_invalid_value");
}
function ec() {
  throw new Error("https://svelte.dev/e/state_descriptors_fixed");
}
function tc() {
  throw new Error("https://svelte.dev/e/state_prototype_fixed");
}
function ac() {
  throw new Error("https://svelte.dev/e/state_unsafe_mutation");
}
function sc() {
  throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
}
let kr = !1;
function rc() {
  kr = !0;
}
const nc = [];
function so(a, t = !1, s = !1) {
  return on(a, /* @__PURE__ */ new Map(), "", nc, null, s);
}
function on(a, t, s, r, l = null, o = !1) {
  if (typeof a == "object" && a !== null) {
    var d = t.get(a);
    if (d !== void 0) return d;
    if (a instanceof Map) return (
      /** @type {Snapshot<T>} */
      new Map(a)
    );
    if (a instanceof Set) return (
      /** @type {Snapshot<T>} */
      new Set(a)
    );
    if (Yr(a)) {
      var f = (
        /** @type {Snapshot<any>} */
        Array(a.length)
      );
      t.set(a, f), l !== null && t.set(l, f);
      for (var h = 0; h < a.length; h += 1) {
        var p = a[h];
        h in a && (f[h] = on(p, t, s, r, null, o));
      }
      return f;
    }
    if (Sn(a) === Ul) {
      f = {}, t.set(a, f), l !== null && t.set(l, f);
      for (var g of Object.keys(a))
        f[g] = on(
          // @ts-expect-error
          a[g],
          t,
          s,
          r,
          null,
          o
        );
      return f;
    }
    if (a instanceof Date)
      return a.getTime(), /** @type {Snapshot<T>} */
      structuredClone(a);
    if (typeof /** @type {T & { toJSON?: any } } */
    a.toJSON == "function" && !o)
      return on(
        /** @type {T & { toJSON(): any } } */
        a.toJSON(),
        t,
        s,
        r,
        // Associate the instance with the toJSON clone
        a
      );
  }
  if (a instanceof EventTarget)
    return (
      /** @type {Snapshot<T>} */
      a
    );
  try {
    return (
      /** @type {Snapshot<T>} */
      structuredClone(a)
    );
  } catch {
    return (
      /** @type {Snapshot<T>} */
      a
    );
  }
}
let ha = null;
function pr(a) {
  ha = a;
}
function St(a, t = !1, s) {
  ha = {
    p: ha,
    i: !1,
    c: null,
    e: null,
    s: a,
    x: null,
    r: (
      /** @type {Effect} */
      Jt
    ),
    l: kr && !t ? { s: null, u: null, $: [] } : null
  };
}
function Mt(a) {
  var t = (
    /** @type {ComponentContext} */
    ha
  ), s = t.e;
  if (s !== null) {
    t.e = null;
    for (var r of s)
      xo(r);
  }
  return t.i = !0, ha = t.p, gi(a);
}
function gi(a = {}) {
  return Bl(a, $l, { value: !0 }), a;
}
function xr() {
  return !kr || ha !== null && ha.l === null;
}
let Qs = [];
function ro() {
  var a = Qs;
  Qs = [], Vn(a);
}
function fs(a) {
  if (Qs.length === 0 && !qr) {
    var t = Qs;
    queueMicrotask(() => {
      t === Qs && ro();
    });
  }
  Qs.push(a);
}
function ic() {
  for (; Qs.length > 0; )
    ro();
}
const lc = -7169;
function ba(a, t) {
  a.f = a.f & lc | t;
}
function _i(a) {
  (a.f & _s) !== 0 || a.deps === null ? ba(a, Ea) : ba(a, ts);
}
function no(a, t) {
  (a.f & ma) !== 0 ? t.set(a, ma) : (a.f & ts) !== 0 && t.get(a) !== ma && t.set(a, ts), ba(a, Ea);
}
let Ui = !1;
function oc() {
  Ui || (Ui = !0, document.addEventListener(
    "reset",
    (a) => {
      Promise.resolve().then(() => {
        if (!a.defaultPrevented)
          for (
            const t of
            /**@type {HTMLFormElement} */
            a.target.elements
          )
            t[ln]?.();
      });
    },
    // In the capture phase to guarantee we get noticed of it (no possibility of stopPropagation)
    { capture: !0 }
  ));
}
function Us(a) {
  var t = ea, s = Jt;
  vs(null), Ms(null);
  try {
    return a();
  } finally {
    vs(t), Ms(s);
  }
}
function io(a, t, s, r = s) {
  a.addEventListener(t, () => Us(s));
  const l = (
    /** @type {any} */
    a[ln]
  );
  l ? a[ln] = () => {
    l(), r(!0);
  } : a[ln] = () => r(!0), oc();
}
function vc(a, t, s, r) {
  const l = xr() ? mr : bi;
  var o = a.filter((b) => !b.settled), d = t.map(l);
  if (s.length === 0 && o.length === 0) {
    r(d);
    return;
  }
  var f = (
    /** @type {Effect} */
    Jt
  ), h = cc(), p = o.length === 1 ? o[0].promise : o.length > 1 ? Promise.all(o.map((b) => b.promise)) : null;
  function g(b) {
    if ((f.f & Na) === 0) {
      h();
      try {
        r([...d, ...b]);
      } catch (T) {
        ws(T, f);
      }
      fn();
    }
  }
  var _ = lo();
  if (s.length === 0) {
    p.then(() => g([])).finally(_);
    return;
  }
  function y() {
    Promise.all(s.map((b) => /* @__PURE__ */ dc(b))).then(g).catch((b) => ws(b, f)).finally(_);
  }
  p ? p.then(() => {
    if ((f.f & Na) !== 0) {
      _();
      return;
    }
    h(), y(), fn();
  }) : y();
}
function cc() {
  var a = (
    /** @type {Effect} */
    Jt
  ), t = ea, s = ha, r = (
    /** @type {Batch} */
    Wt
  );
  return function(o = !0) {
    Ms(a), vs(t), pr(s), o && (a.f & Na) === 0 && (r?.activate(), r?.apply());
  };
}
function fn(a = !0) {
  Ms(null), vs(null), pr(null), a && Wt?.deactivate();
}
function lo() {
  var a = (
    /** @type {Effect} */
    Jt
  ), t = a.b, s = (
    /** @type {Batch} */
    Wt
  ), r = !!t?.is_rendered();
  return t?.update_pending_count(1, s), s.increment(r, a), () => {
    t?.update_pending_count(-1, s), s.decrement(r, a);
  };
}
// @__NO_SIDE_EFFECTS__
function mr(a) {
  var t = Wa | ma;
  return Jt !== null && (Jt.f |= wr), {
    ctx: ha,
    deps: null,
    effects: null,
    equals: Ql,
    f: t,
    fn: a,
    reactions: null,
    rv: 0,
    v: (
      /** @type {V} */
      Ma
    ),
    wv: 0,
    parent: Jt,
    ac: null
  };
}
const Ir = Symbol("obsolete");
// @__NO_SIDE_EFFECTS__
function dc(a, t, s) {
  let r = (
    /** @type {Effect | null} */
    Jt
  );
  r === null && Vv();
  var l = (
    /** @type {Promise<V>} */
    /** @type {unknown} */
    void 0
  ), o = Ws(
    /** @type {V} */
    Ma
  ), d = !ea, f = /* @__PURE__ */ new Set();
  return Sc(() => {
    var h = (
      /** @type {Effect} */
      Jt
    ), p = Gl();
    l = p.promise;
    try {
      Promise.resolve(a()).then(p.resolve, (b) => {
        b !== $r && p.reject(b);
      }).finally(fn);
    } catch (b) {
      p.reject(b), fn();
    }
    var g = (
      /** @type {Batch} */
      Wt
    );
    if (d) {
      if ((h.f & nr) !== 0)
        var _ = lo();
      if (
        // boundary can be null if the async derived is inside an $effect.root not connected to the component render tree
        r.b?.is_rendered()
      )
        g.async_deriveds.get(h)?.reject(Ir);
      else
        for (const b of f.values())
          b.reject(Ir);
      f.add(p), g.async_deriveds.set(h, p);
    }
    const y = (b, T = void 0) => {
      _?.(), f.delete(p), T !== Ir && (g.activate(), T ? (o.f |= js, gr(o, T)) : ((o.f & js) !== 0 && (o.f ^= js), gr(o, b)), g.deactivate());
    };
    p.promise.then(y, (b) => y(null, b || "unknown"));
  }), Si(() => {
    for (const h of f)
      h.reject(Ir);
  }), new Promise((h) => {
    function p(g) {
      function _() {
        g === l ? h(o) : p(l);
      }
      g.then(_, _);
    }
    p(l);
  });
}
// @__NO_SIDE_EFFECTS__
function x(a) {
  const t = /* @__PURE__ */ mr(a);
  return To(t), t;
}
// @__NO_SIDE_EFFECTS__
function bi(a) {
  const t = /* @__PURE__ */ mr(a);
  return t.equals = to, t;
}
function uc(a) {
  var t = a.effects;
  if (t !== null) {
    a.effects = null;
    for (var s = 0; s < t.length; s += 1)
      Ja(
        /** @type {Effect} */
        t[s]
      );
  }
}
function yi(a) {
  var t, s = Jt, r = a.parent;
  if (!Ds && r !== null && a.v !== Ma && // if it was never evaluated before, it's guaranteed to fail downstream, so we try to execute instead
  (r.f & (Na | Ga)) !== 0)
    return Uv(), a.v;
  Ms(r);
  try {
    uc(a), t = qo(a);
  } finally {
    Ms(s);
  }
  return t;
}
function oo(a) {
  var t = yi(a);
  if (!a.equals(t) && (a.wv = Lo(), (!Wt?.is_fork || a.deps === null) && (Wt !== null ? (Wt.capture(a, t, !0), ur?.capture(a, t, !0)) : a.v = t, a.deps === null))) {
    ba(a, Ea);
    return;
  }
  Ds || (hs !== null ? (xi() || Wt?.is_fork) && hs.set(a, t) : _i(a));
}
function fc(a) {
  if (a.effects !== null)
    for (const t of a.effects)
      (t.teardown || t.ac) && (t.teardown?.(), t.ac !== null && Us(() => {
        t.ac.abort($r), t.ac = null;
      }), t.fn !== null && (t.teardown = Ka), Fr(t, 0), Mi(t));
}
function vo(a) {
  if (a.effects !== null)
    for (const t of a.effects)
      t.teardown && t.fn !== null && _r(t);
}
let An = null, ir = null, Wt = null, ur = null, hs = null, Jn = null, qr = !1, Tn = !1, Hr = null, vn = null;
var Gi = 0;
let hc = 1;
class Bs {
  id = hc++;
  /** True as soon as `#process` was called */
  started = !1;
  linked = !0;
  /** @type {Batch | null} */
  prev = null;
  /** @type {Batch | null} */
  next = null;
  /** @type {Map<Effect, ReturnType<typeof deferred<any>>>} */
  async_deriveds = /* @__PURE__ */ new Map();
  /**
   * The current values of any signals that are updated in this batch.
   * Tuple format: [value, is_derived] (note: is_derived is false for deriveds, too, if they were overridden via assignment)
   * The keys of this map are identical to `this.previous`
   * @type {Map<Value, [any, boolean]>}
   */
  current = /* @__PURE__ */ new Map();
  /**
   * The values of any signals (sources and deriveds) that are updated in this batch _before_ those updates took place.
   * The keys of this map are identical to `this.current`
   * @type {Map<Value, any>}
   */
  previous = /* @__PURE__ */ new Map();
  /**
   * When the batch is committed (and the DOM is updated), we need to remove old branches
   * and append new ones by calling the functions added inside (if/each/key/etc) blocks
   * @type {Set<(batch: Batch) => void>}
   */
  #e = /* @__PURE__ */ new Set();
  /**
   * If a fork is discarded, we need to destroy any effects that are no longer needed
   * @type {Set<(batch: Batch) => void>}
   */
  #l = /* @__PURE__ */ new Set();
  /**
   * The number of async effects that are currently in flight
   */
  #t = 0;
  /**
   * Async effects that are currently in flight, _not_ inside a pending boundary
   * @type {Map<Effect, number>}
   */
  #r = /* @__PURE__ */ new Map();
  /**
   * A deferred that resolves when the batch is committed, used with `settled()`
   * TODO replace with Promise.withResolvers once supported widely enough
   * @type {{ promise: Promise<void>, resolve: (value?: any) => void, reject: (reason: unknown) => void } | null}
   */
  #a = null;
  /**
   * Effects that were scheduled in this batch but not yet 'resolved' into the
   * root effects that need to be flushed. Resolving — the upwards traversal that
   * marks the path to each effect on the shared effect tree (see #resolve) — is
   * deferred until the batch is processed, so that the markers are created and
   * consumed within a single traversal. Scheduling into other batches (which can
   * happen concurrently, e.g. while a batch is committed) can therefore never
   * observe (and be confused by) this batch's markers.
   * May contain duplicates — deduplication happens during resolving
   * @type {Effect[]}
   */
  #s = [];
  /**
   * Effects created while this batch was active.
   * @type {Effect[]}
   */
  #i = [];
  /**
   * Deferred effects (which run after async work has completed) and their status (DIRTY or MAYBE_DIRTY)
   * @type {Map<Effect, number>}
   */
  #n = /* @__PURE__ */ new Map();
  /**
   * A map of branches that still exist, but will be destroyed when this batch
   * is committed — we skip over these during `process`.
   * The value contains child effects that were dirty/maybe_dirty before being reset,
   * so they can be rescheduled if the branch survives.
   * @type {Map<Effect, { d: Effect[], m: Effect[] }>}
   */
  #o = /* @__PURE__ */ new Map();
  /**
   * Inverse of #skipped_branches which we need to tell prior batches to unskip them when committing
   * @type {Set<Effect>}
   */
  #f = /* @__PURE__ */ new Set();
  is_fork = !1;
  #v = !1;
  constructor() {
    ir === null ? An = ir = this : (ir.next = this, this.prev = ir), ir = this;
  }
  #h() {
    if (this.is_fork) return !0;
    for (const t of this.#r.keys())
      if (!this.#g(t))
        return !0;
    return !1;
  }
  /**
   * Whether `effect` is inside a branch that this batch skips
   * @param {Effect} effect
   */
  #g(t) {
    for (var s = (
      /** @type {Effect | null} */
      t
    ); s !== null; s = s.parent)
      if (this.#o.has(s)) return !0;
    return !1;
  }
  /**
   * Add an effect to the #skipped_branches map and reset its children
   * @param {Effect} effect
   */
  skip_effect(t) {
    this.#o.has(t) || this.#o.set(t, { d: [], m: [] }), this.#f.delete(t);
  }
  /**
   * Remove an effect from the #skipped_branches map and reschedule
   * any tracked dirty/maybe_dirty child effects
   * @param {Effect} effect
   * @param {(e: Effect) => void} callback
   */
  unskip_effect(t, s = (r) => this.schedule(r)) {
    var r = this.#o.get(t);
    if (r) {
      this.#o.delete(t);
      for (var l of r.d)
        ba(l, ma), s(l);
      for (l of r.m)
        ba(l, ts), s(l);
    }
    this.#f.add(t);
  }
  /**
   * Convert the effects that were scheduled in this batch into the root effects
   * that need to be traversed, marking the path to each effect (by clearing the
   * `CLEAN` flag on ancestor branches) so that the traversal can find them.
   * This happens right before traversal rather than at scheduling time, so that
   * the markers left on the (shared) effect tree are created and consumed within
   * a single traversal — scheduling into other batches can never observe them
   * @returns {Effect[]}
   */
  #c() {
    var t = [];
    for (const o of this.#s)
      if (!((o.f & Na) !== 0 || (o.f & (ma | ts)) === 0)) {
        for (var s = o, r = !1; s.parent !== null; ) {
          s = s.parent;
          var l = s.f;
          if ((l & (Fs | bs)) !== 0) {
            if ((l & Ea) === 0) {
              r = !0;
              break;
            }
            s.f ^= Ea;
          }
        }
        r || t.push(s);
      }
    return this.#s = [], t;
  }
  #p() {
    this.started = !0;
    for (const [f, h] of this.#n)
      ba(f, h), this.schedule(f);
    this.apply();
    for (var t = Hr = [], s = [], r = vn = []; this.#s.length > 0; ) {
      Gi++ > 1e3 && (this.#u(), mc());
      for (const f of this.#c())
        try {
          this.#b(f, t, s);
        } catch (h) {
          throw fo(f), this.#h() || this.discard(), h;
        }
    }
    if (Wt = null, r.length > 0) {
      var l = Bs.ensure();
      for (const f of r)
        l.schedule(f);
    }
    if (Hr = null, vn = null, this.#h()) {
      this.#m(s), this.#m(t);
      for (const [f, h] of this.#o)
        uo(f, h);
      r.length > 0 && /** @type {unknown} */
      Wt.#p();
      return;
    }
    const o = this.#k();
    if (o) {
      this.#m(s), this.#m(t), o.#d(this);
      return;
    }
    this.#n.clear();
    for (const f of this.#e) f(this);
    this.#e.clear(), ur = this, Yi(s), Yi(t), ur = null, this.#a?.resolve();
    var d = (
      /** @type {Batch | null} */
      /** @type {unknown} */
      Wt
    );
    this.#t === 0 && (this.#s.length === 0 || d !== null) && this.#u(), d !== null && (xs.clear(), d.#p());
  }
  /**
   * Traverse the effect tree, executing effects or stashing
   * them for later execution as appropriate
   * @param {Effect} root
   * @param {Effect[]} effects
   * @param {Effect[]} render_effects
   */
  #b(t, s, r) {
    t.f ^= Ea;
    for (var l = t.first; l !== null; ) {
      var o = l.f, d = (o & (bs | Fs)) !== 0, f = d && (o & Ea) !== 0, h = f || (o & Ga) !== 0 || this.#o.has(l);
      if (!h && l.fn !== null) {
        d ? l.f ^= Ea : (o & hr) !== 0 ? s.push(l) : Xr(l) && ((o & os) !== 0 && this.add_dirty_reaction(l, ts), _r(l));
        var p = l.first;
        if (p !== null) {
          l = p;
          continue;
        }
      }
      for (; l !== null; ) {
        var g = l.next;
        if (g !== null) {
          l = g;
          break;
        }
        l = l.parent;
      }
    }
  }
  #k() {
    for (var t = this.prev; t !== null; t = t.prev)
      if (!t.is_fork && this.#_(t)) return t;
    return null;
  }
  /** @param {Batch} batch */
  #_(t) {
    for (const [s, [, r]] of this.current)
      if (!r && t.current.has(s))
        return !0;
    return !1;
  }
  /**
   * @param {Batch} batch
   */
  #d(t) {
    for (const [r, l] of t.current)
      !this.previous.has(r) && t.previous.has(r) && this.previous.set(r, t.previous.get(r)), this.current.set(r, l);
    for (const [r, l] of t.async_deriveds) {
      const o = this.async_deriveds.get(r);
      o && l.promise.then(o.resolve).catch(o.reject);
    }
    t.async_deriveds.clear(), this.transfer_reactions(t.#n);
    const s = (r) => {
      var l = r.reactions;
      if (l !== null && !((r.f & Wa) !== 0 && (r.f & (ma | ts)) === 0))
        for (const f of l) {
          var o = f.f;
          if ((o & Wa) !== 0)
            s(
              /** @type {Derived} */
              f
            );
          else {
            var d = (
              /** @type {Effect} */
              f
            );
            o & (dr | os) && !this.async_deriveds.has(d) && (this.#n.delete(d), ba(d, ma), this.schedule(d));
          }
        }
    };
    for (const r of this.current.keys())
      s(r);
    this.oncommit(() => t.discard()), t.#u(), Wt = this, this.#p();
  }
  /**
   * @param {Effect[]} effects
   */
  #m(t) {
    for (var s = 0; s < t.length; s += 1)
      no(t[s], this.#n);
  }
  /**
   * Associate a change to a given source with the current
   * batch, noting its previous and current values
   * @param {Value} source
   * @param {any} value
   * @param {boolean} [is_derived]
   */
  capture(t, s, r = !1) {
    t.v !== Ma && !this.previous.has(t) && this.previous.set(t, t.v), (t.f & js) === 0 && (this.current.set(t, [s, r]), hs?.set(t, s)), this.is_fork || (t.v = s);
  }
  activate() {
    Wt = this;
  }
  deactivate() {
    Wt = null, hs = null;
  }
  flush() {
    try {
      Tn = !0, Wt = this, this.#p();
    } finally {
      Gi = 0, Jn = null, Hr = null, vn = null, Tn = !1, Wt = null, hs = null, xs.clear();
    }
  }
  discard() {
    for (const t of this.#l) t(this);
    this.#l.clear();
    for (const t of this.async_deriveds.values())
      t.reject(Ir);
    this.#u(), this.#a?.resolve();
  }
  /**
   * @param {Effect} effect
   */
  register_created_effect(t) {
    this.#i.push(t);
  }
  #y() {
    for (let _ = An; _ !== null; _ = _.next) {
      var t = _.id < this.id, s = [];
      for (const [y, [b, T]] of this.current) {
        if (_.current.has(y)) {
          var r = (
            /** @type {[any, boolean]} */
            _.current.get(y)[0]
          );
          if (t && b !== r)
            _.current.set(y, [b, T]);
          else
            continue;
        }
        s.push(y);
      }
      if (t)
        for (const [y, b] of this.async_deriveds) {
          const T = _.async_deriveds.get(y);
          T && b.promise.then(T.resolve).catch(T.reject);
        }
      var l = [..._.current.keys()].filter(
        (y) => !/** @type {[any, boolean]} */
        _.current.get(y)[1]
      );
      if (!(!_.started || l.length === 0)) {
        var o = l.filter((y) => !this.current.has(y));
        if (o.length === 0)
          t && _.discard();
        else if (s.length > 0) {
          if (t)
            for (const y of this.#f)
              _.unskip_effect(y, (b) => {
                (b.f & (os | dr)) !== 0 ? _.schedule(b) : _.#m([b]);
              });
          _.activate();
          var d = /* @__PURE__ */ new Set(), f = /* @__PURE__ */ new Map();
          for (var h of s)
            co(h, o, d, f);
          f = /* @__PURE__ */ new Map();
          var p = [..._.current].filter(([y, b]) => {
            const T = this.current.get(y);
            return T ? T[0] !== b[0] || T[1] !== b[1] : !0;
          }).map(([y]) => y);
          if (p.length > 0)
            for (const y of this.#i)
              (y.f & (Na | Ga | dn)) === 0 && wi(y, p, f) && ((y.f & (dr | os)) !== 0 ? (ba(y, ma), _.schedule(y)) : _.add_dirty_reaction(y, ma));
          if (_.#s.length > 0 && !_.#v) {
            _.apply();
            for (var g of _.#c())
              _.#b(g, [], []);
          }
          _.deactivate();
        }
      }
    }
  }
  /**
   * @param {boolean} blocking
   * @param {Effect} effect
   */
  increment(t, s) {
    if (this.#t += 1, t) {
      let r = this.#r.get(s) ?? 0;
      this.#r.set(s, r + 1);
    }
  }
  /**
   * @param {boolean} blocking
   * @param {Effect} effect
   */
  decrement(t, s) {
    if (this.#t -= 1, t) {
      let r = this.#r.get(s) ?? 0;
      r === 1 ? this.#r.delete(s) : this.#r.set(s, r - 1);
    }
    this.#v || (this.#v = !0, fs(() => {
      this.#v = !1, this.linked && this.flush();
    }));
  }
  /**
   * @param {Map<Effect, number>} dirty_reactions
   */
  transfer_reactions(t) {
    for (const [s, r] of t)
      this.add_dirty_reaction(s, r);
    t.clear();
  }
  /**
   * @param {Effect} effect
   * @param {number} status
   */
  add_dirty_reaction(t, s) {
    (s === ma || this.#n.get(t) !== ma) && this.#n.set(t, s);
  }
  /** @param {(batch: Batch) => void} fn */
  oncommit(t) {
    this.#e.add(t);
  }
  /** @param {(batch: Batch) => void} fn */
  ondiscard(t) {
    this.#l.add(t);
  }
  settled() {
    return (this.#a ??= Gl()).promise;
  }
  static ensure() {
    if (Wt === null) {
      const t = Wt = new Bs();
      !Tn && !qr && fs(() => {
        t.started || t.flush();
      });
    }
    return Wt;
  }
  apply() {
    {
      hs = null;
      return;
    }
  }
  /**
   *
   * @param {Effect} effect
   */
  schedule(t) {
    if (Jn = t, t.b?.is_pending && (t.f & (hr | Vr | Yl)) !== 0 && (t.f & nr) === 0) {
      t.b.defer_effect(t);
      return;
    }
    this.#s.push(t);
  }
  #u() {
    if (this.linked) {
      var t = this.prev, s = this.next;
      t === null ? An = s : t.next = s, s === null ? ir = t : s.prev = t, this.linked = !1;
    }
  }
}
function pc(a) {
  var t = qr, s = ur;
  ur = null, qr = !0;
  try {
    for (var r; ; ) {
      if (ic(), Wt === null)
        return (
          /** @type {T} */
          r
        );
      Wt.flush();
    }
  } finally {
    qr = t, ur = s;
  }
}
function mc() {
  try {
    Jv();
  } catch (a) {
    ws(a, Jn);
  }
}
let As = null;
function Yi(a) {
  var t = a.length;
  if (t !== 0) {
    for (var s = 0; s < t; ) {
      var r = a[s++];
      if ((r.f & (Na | Ga)) === 0 && Xr(r) && (As = /* @__PURE__ */ new Set(), _r(r), r.deps === null && r.first === null && r.nodes === null && r.teardown === null && r.ac === null && Co(r), As?.size > 0)) {
        xs.clear();
        for (const l of As) {
          if ((l.f & (Na | Ga)) !== 0) continue;
          const o = [l];
          let d = l.parent;
          for (; d !== null; )
            As.has(d) && (As.delete(d), o.push(d)), d = d.parent;
          for (let f = o.length - 1; f >= 0; f--) {
            const h = o[f];
            (h.f & (Na | Ga)) === 0 && _r(h);
          }
        }
        As.clear();
      }
    }
    As = null;
  }
}
function co(a, t, s, r) {
  if (!s.has(a) && (s.add(a), a.reactions !== null))
    for (const l of a.reactions) {
      const o = l.f;
      (o & Wa) !== 0 ? co(
        /** @type {Derived} */
        l,
        t,
        s,
        r
      ) : (o & (dr | os)) !== 0 && (o & ma) === 0 && wi(l, t, r) && (ba(l, ma), ki(
        /** @type {Effect} */
        l
      ));
    }
}
function wi(a, t, s) {
  const r = s.get(a);
  if (r !== void 0) return r;
  if (a.deps !== null)
    for (const l of a.deps) {
      if (jr.call(t, l))
        return !0;
      if ((l.f & Wa) !== 0 && wi(
        /** @type {Derived} */
        l,
        t,
        s
      ))
        return s.set(
          /** @type {Derived} */
          l,
          !0
        ), !0;
    }
  return s.set(a, !1), !1;
}
function ki(a) {
  Wt.schedule(a);
}
function uo(a, t) {
  if (!((a.f & bs) !== 0 && (a.f & Ea) !== 0)) {
    (a.f & ma) !== 0 ? t.d.push(a) : (a.f & ts) !== 0 && t.m.push(a), ba(a, Ea);
    for (var s = a.first; s !== null; )
      uo(s, t), s = s.next;
  }
}
function fo(a) {
  ba(a, Ea);
  for (var t = a.first; t !== null; )
    fo(t), t = t.next;
}
let hn = /* @__PURE__ */ new Set();
const xs = /* @__PURE__ */ new Map();
let ho = !1;
function Ws(a, t) {
  var s = {
    f: 0,
    v: a,
    reactions: null,
    equals: Ql,
    rv: 0,
    wv: 0
  };
  return s;
}
// @__NO_SIDE_EFFECTS__
function K(a, t) {
  const s = Ws(a);
  return To(s), s;
}
// @__NO_SIDE_EFFECTS__
function gc(a, t = !1, s = !0) {
  const r = Ws(a);
  return t || (r.equals = to), kr && s && ha !== null && ha.l !== null && (ha.l.s ??= []).push(r), r;
}
function m(a, t, s = !1) {
  ea !== null && // since we are untracking the function inside `$inspect.with` we need to add this check
  // to ensure we error if state is set inside an inspect effect
  (!ms || (ea.f & dn) !== 0) && xr() && (ea.f & (Wa | os | dr | dn)) !== 0 && (Ss === null || !Ss.has(a)) && ac();
  let r = s ? Ut(t) : t;
  return gr(a, r, vn);
}
var Xs = null, Qn = 0;
function gr(a, t, s = null) {
  if (!a.equals(t)) {
    Ds ? xs.set(a, t) : xs.has(a) || xs.set(a, a.v);
    var r = Bs.ensure();
    if (r.capture(a, t), (a.f & Wa) !== 0) {
      const l = (
        /** @type {Derived} */
        a
      );
      (a.f & ma) !== 0 && yi(l), hs === null && _i(l);
    }
    a.wv = Lo(), Xs = null, Qn = 0, po(a, ma, s), Xs = null, xr() && Jt !== null && (Jt.f & Ea) !== 0 && (Jt.f & (bs | Fs)) === 0 && (ns === null ? zc([a]) : ns.push(a)), !r.is_fork && hn.size > 0 && !ho && _c();
  }
  return t;
}
function _c() {
  ho = !1;
  for (const a of hn) {
    (a.f & Ea) !== 0 && ba(a, ts);
    let t;
    try {
      t = Xr(a);
    } catch {
      t = !0;
    }
    t && _r(a);
  }
  hn.clear();
}
function Dr(a, t = 1) {
  var s = e(a), r = t === 1 ? s++ : s--;
  return m(a, s), r;
}
function Nr(a) {
  m(a, a.v + 1);
}
function po(a, t, s) {
  var r = a.reactions;
  if (r !== null) {
    var l = xr(), o = r.length;
    if (Qn += o, Qn > 1e5 && Xs === null && (Xs = /* @__PURE__ */ new Set()), Xs !== null) {
      if (Xs.has(a)) return;
      Xs.add(a);
    }
    for (var d = 0; d < o; d++) {
      var f = r[d], h = f.f;
      if (!(!l && f === Jt)) {
        var p = (h & ma) === 0;
        if (p && ba(f, t), (h & dn) !== 0)
          hn.add(
            /** @type {Effect} */
            f
          );
        else if ((h & Wa) !== 0) {
          var g = (
            /** @type {Derived} */
            f
          );
          hs?.delete(g), po(g, ts, s);
        } else if (p) {
          var _ = (
            /** @type {Effect} */
            f
          );
          (h & os) !== 0 && As !== null && As.add(_), s !== null ? s.push(_) : ki(_);
        }
      }
    }
  }
}
function Ut(a) {
  if (typeof a != "object" || a === null || Ls in a || $l in a)
    return a;
  const t = Sn(a);
  if (t !== Ul && t !== wv)
    return a;
  var s = /* @__PURE__ */ new Map(), r = Yr(a), l = /* @__PURE__ */ K(0), o = sr, d = (f) => {
    if (sr === o)
      return f();
    var h = ea, p = sr;
    vs(null), Ki(o);
    var g = f();
    return vs(h), Ki(p), g;
  };
  return r && s.set("length", /* @__PURE__ */ K(
    /** @type {any[]} */
    a.length
  )), new Proxy(
    /** @type {any} */
    a,
    {
      defineProperty(f, h, p) {
        (!("value" in p) || p.configurable === !1 || p.enumerable === !1 || p.writable === !1) && ec();
        var g = s.get(h);
        return g === void 0 ? d(() => {
          var _ = /* @__PURE__ */ K(p.value);
          return s.set(h, _), _;
        }) : m(g, p.value, !0), !0;
      },
      deleteProperty(f, h) {
        var p = s.get(h);
        if (p === void 0) {
          if (h in f) {
            const g = d(() => /* @__PURE__ */ K(Ma));
            s.set(h, g), Nr(l);
          }
        } else
          m(p, Ma), Nr(l);
        return !0;
      },
      get(f, h, p) {
        if (h === Ls)
          return a;
        var g = s.get(h), _ = h in f;
        if (g === void 0 && (!_ || cr(f, h)?.writable) && (g = d(() => {
          var b = Ut(_ ? f[h] : Ma), T = /* @__PURE__ */ K(b);
          return T;
        }), s.set(h, g)), g !== void 0) {
          var y = e(g);
          return y === Ma ? void 0 : y;
        }
        return Reflect.get(f, h, p);
      },
      getOwnPropertyDescriptor(f, h) {
        this.has?.(f, h);
        var p = Reflect.getOwnPropertyDescriptor(f, h), g = s.get(h);
        if (g !== void 0) {
          var _ = e(g);
          if (_ === Ma)
            return;
          if (p && "value" in p)
            p.value = _;
          else
            return {
              enumerable: !0,
              configurable: !0,
              value: _,
              writable: !0
            };
        }
        return p;
      },
      has(f, h) {
        if (h === Ls)
          return !0;
        var p = s.get(h), g = p !== void 0 && p.v !== Ma || Reflect.has(f, h);
        if (p !== void 0 || (Jt !== null || ea !== null) && (!g || cr(f, h)?.writable)) {
          p === void 0 && (p = d(() => {
            var y = g ? Ut(f[h]) : Ma, b = /* @__PURE__ */ K(y);
            return b;
          }), s.set(h, p));
          var _ = e(p);
          if (_ === Ma)
            return !1;
        }
        return g;
      },
      set(f, h, p, g) {
        var _ = s.get(h), y = h in f;
        if (r && h === "length")
          for (var b = p; b < /** @type {Source<number>} */
          _.v; b += 1) {
            var T = s.get(b + "");
            T !== void 0 ? m(T, Ma) : b in f && (T = d(() => /* @__PURE__ */ K(Ma)), s.set(b + "", T));
          }
        if (_ === void 0)
          (!y || cr(f, h)?.writable) && (_ = d(() => /* @__PURE__ */ K(void 0)), m(_, Ut(p)), s.set(h, _));
        else {
          y = _.v !== Ma;
          var q = d(() => Ut(p));
          m(_, q);
        }
        var I = Reflect.getOwnPropertyDescriptor(f, h);
        if (I?.set && I.set.call(g, p), !y) {
          if (r && typeof h == "string") {
            var L = (
              /** @type {Source<number>} */
              s.get("length")
            ), O = Number(h);
            Number.isInteger(O) && O >= L.v && m(L, O + 1);
          }
          Nr(l);
        }
        return !0;
      },
      ownKeys(f) {
        e(l);
        var h = Reflect.ownKeys(f).filter((_) => {
          var y = s.get(_);
          return y === void 0 || y.v !== Ma;
        });
        for (var [p, g] of s)
          g.v !== Ma && !(p in f) && h.push(p);
        return h;
      },
      setPrototypeOf() {
        tc();
      }
    }
  );
}
function Vi(a) {
  try {
    if (a !== null && typeof a == "object" && Ls in a)
      return a[Ls];
  } catch {
  }
  return a;
}
function mo(a, t) {
  return Object.is(Vi(a), Vi(t));
}
var Za, go, _o, bo;
function bc() {
  if (Za === void 0) {
    Za = window, go = /Firefox/.test(navigator.userAgent);
    var a = Element.prototype, t = Node.prototype, s = Text.prototype;
    _o = cr(t, "firstChild").get, bo = cr(t, "nextSibling").get, Wi(a) && (a[Kn] = void 0, a[Kl] = null, a[Xn] = void 0, a.__e = void 0), Wi(s) && (s[Zn] = void 0);
  }
}
function Ps(a = "") {
  return document.createTextNode(a);
}
// @__NO_SIDE_EFFECTS__
function ps(a) {
  return (
    /** @type {TemplateNode | null} */
    _o.call(a)
  );
}
// @__NO_SIDE_EFFECTS__
function Kr(a) {
  return (
    /** @type {TemplateNode | null} */
    bo.call(a)
  );
}
function i(a, t) {
  return /* @__PURE__ */ ps(a);
}
function Te(a, t = !1) {
  {
    var s = /* @__PURE__ */ ps(a);
    return s instanceof Comment && s.data === "" ? /* @__PURE__ */ Kr(s) : s;
  }
}
function C(a, t = !1) {
  return /* @__PURE__ */ ps(a);
}
function n(a, t = 1, s = !1) {
  let r = a;
  for (; t--; )
    r = /** @type {TemplateNode} */
    /* @__PURE__ */ Kr(r);
  return r;
}
function yc(a) {
  a.textContent = "";
}
function yo() {
  return !1;
}
function wo(a, t, s) {
  return t == null || t === Jl ? (
    /** @type {T extends keyof HTMLElementTagNameMap ? HTMLElementTagNameMap[T] : Element} */
    s ? document.createElement(a, { is: s }) : document.createElement(a)
  ) : (
    /** @type {T extends keyof HTMLElementTagNameMap ? HTMLElementTagNameMap[T] : Element} */
    s ? document.createElementNS(t, a, { is: s }) : document.createElementNS(t, a)
  );
}
function wc(a) {
  var t = Jt;
  if (t === null)
    return ea.f |= js, a;
  if ((t.f & nr) === 0 && (t.f & hr) === 0)
    throw a;
  ws(a, t);
}
function ws(a, t) {
  if (a === Zl)
    throw a;
  if (!(t !== null && (t.f & Na) !== 0)) {
    for (; t !== null; ) {
      if ((t.f & $n) !== 0 && (t.f & (Na | Rr)) === 0) {
        if ((t.f & nr) === 0)
          throw a;
        try {
          t.b.error(a);
          return;
        } catch (s) {
          a = s;
        }
      }
      t = t.parent;
    }
    throw a;
  }
}
function ko(a) {
  Jt === null && (ea === null && Zv(), Xv()), Ds && Kv();
}
function kc(a, t) {
  var s = t.last;
  s === null ? t.last = t.first = a : (s.next = a, a.prev = s, t.last = a);
}
function zs(a, t) {
  var s = Jt;
  s !== null && (s.f & Ga) !== 0 && (a |= Ga);
  var r = {
    ctx: ha,
    deps: null,
    nodes: null,
    f: a | ma | _s,
    first: null,
    fn: t,
    last: null,
    next: null,
    parent: s,
    b: s && s.b,
    prev: null,
    teardown: null,
    wv: 0,
    ac: null
  };
  Wt?.register_created_effect(r);
  var l = r;
  if ((a & hr) !== 0)
    Hr !== null ? Hr.push(r) : Bs.ensure().schedule(r);
  else if (t !== null) {
    try {
      _r(r);
    } catch (d) {
      throw Ja(r), d;
    }
    l.deps === null && l.teardown === null && l.nodes === null && l.first === l.last && // either `null`, or a singular child
    (l.f & wr) === 0 && (l = l.first, (a & os) !== 0 && (a & Hs) !== 0 && l !== null && (l.f |= Hs));
  }
  if (l !== null && (l.parent = s, s !== null && kc(l, s), ea !== null && (ea.f & Wa) !== 0 && (a & Fs) === 0)) {
    var o = (
      /** @type {Derived} */
      ea
    );
    (o.effects ??= []).push(l);
  }
  return r;
}
function xi() {
  return ea !== null && !ms;
}
function Si(a) {
  const t = zs(Vr, null);
  return ba(t, Ea), t.teardown = a, t;
}
function qt(a) {
  ko();
  var t = (
    /** @type {Effect} */
    Jt.f
  ), s = !ea && (t & bs) !== 0 && ha !== null && !ha.i;
  if (s) {
    var r = (
      /** @type {ComponentContext} */
      ha
    );
    (r.e ??= []).push(a);
  } else
    return xo(a);
}
function xo(a) {
  return zs(hr | Vl, a);
}
function So(a) {
  return ko(), zs(Vr | Vl, a);
}
function xc(a) {
  Bs.ensure();
  const t = zs(Fs | wr, a);
  return (s = {}) => new Promise((r) => {
    s.outro ? ar(t, () => {
      Ja(t), r(void 0);
    }) : (Ja(t), r(void 0));
  });
}
function Gs(a) {
  return zs(hr, a);
}
function Sc(a) {
  return zs(dr | wr, a);
}
function Mn(a, t = 0) {
  return zs(Vr | t, a);
}
function z(a, t = [], s = [], r = []) {
  vc(r, t, s, (l) => {
    zs(Vr, () => {
      a(...l.map(e));
    });
  });
}
function Sr(a, t = 0) {
  var s = zs(os | t, a);
  return s;
}
function ls(a) {
  return zs(bs | wr, a);
}
function Mo(a) {
  var t = a.teardown;
  if (t !== null) {
    const s = Ds, r = ea;
    $i(!0), vs(null);
    try {
      t.call(null);
    } catch (l) {
      ws(l, a.parent);
    } finally {
      $i(s), vs(r);
    }
  }
}
function Mi(a, t = !1) {
  var s = a.first;
  for (a.first = a.last = null; s !== null; ) {
    const l = s.ac;
    l !== null && Us(() => {
      l.abort($r);
    });
    var r = s.next;
    (s.f & Fs) !== 0 ? s.parent = null : Ja(s, t), s = r;
  }
}
function Mc(a) {
  for (var t = a.first; t !== null; ) {
    var s = t.next;
    (t.f & bs) === 0 && Ja(t), t = s;
  }
}
function Ja(a, t = !0) {
  var s = !1;
  (t || (a.f & Sv) !== 0) && a.nodes !== null && a.nodes.end !== null && (zo(
    a.nodes.start,
    /** @type {TemplateNode} */
    a.nodes.end
  ), s = !0), a.f |= Rr, Mi(a, t && !s), Fr(a, 0);
  var r = a.nodes && a.nodes.t;
  if (r !== null)
    for (const o of r)
      o.stop();
  Mo(a), a.f ^= Rr, a.f |= Na;
  var l = a.parent;
  l !== null && l.first !== null && Co(a), a.next = a.prev = a.teardown = a.ctx = a.deps = a.fn = a.nodes = a.ac = a.b = null;
}
function zo(a, t) {
  for (; a !== null; ) {
    var s = a === t ? null : /* @__PURE__ */ Kr(a);
    a.remove(), a = s;
  }
}
function Co(a) {
  var t = a.parent, s = a.prev, r = a.next;
  s !== null && (s.next = r), r !== null && (r.prev = s), t !== null && (t.first === a && (t.first = r), t.last === a && (t.last = s));
}
function ar(a, t, s = !0) {
  var r = [];
  a.f |= mi, Eo(a, r, !0);
  var l = () => {
    s && Ja(a), t && t();
  }, o = r.length;
  if (o > 0) {
    var d = () => --o || l();
    for (var f of r)
      f.out(d);
  } else
    l();
}
function Eo(a, t, s) {
  if ((a.f & Ga) === 0) {
    a.f ^= Ga;
    var r = a.nodes && a.nodes.t;
    if (r !== null)
      for (const f of r)
        (f.is_global || s) && t.push(f);
    for (var l = a.first; l !== null; ) {
      var o = l.next;
      if ((l.f & Fs) === 0) {
        var d = (l.f & Hs) !== 0 || // If this is a branch effect without a block effect parent,
        // it means the parent block effect was pruned. In that case,
        // transparency information was transferred to the branch effect.
        (l.f & bs) !== 0 && (a.f & os) !== 0;
        Eo(l, t, d ? s : !1);
      }
      l = o;
    }
  }
}
function pn(a) {
  a.f &= ~mi, Ao(a, !0);
}
function Ao(a, t) {
  if ((a.f & mi) === 0 && (a.f & Ga) !== 0) {
    a.f ^= Ga, (a.f & Ea) === 0 && (ba(a, ma), Bs.ensure().schedule(a));
    for (var s = a.first; s !== null; ) {
      var r = s.next, l = (s.f & Hs) !== 0 || (s.f & bs) !== 0;
      Ao(s, l ? t : !1), s = r;
    }
    var o = a.nodes && a.nodes.t;
    if (o !== null)
      for (const d of o)
        (d.is_global || t) && d.in();
  }
}
function zi(a, t) {
  if (a.nodes)
    for (var s = a.nodes.start, r = a.nodes.end; s !== null; ) {
      var l = s === r ? null : /* @__PURE__ */ Kr(s);
      t.append(s), s = l;
    }
}
let Ds = !1;
function $i(a) {
  Ds = a;
}
let ea = null, ms = !1;
function vs(a) {
  ea = a;
}
let Jt = null;
function Ms(a) {
  Jt = a;
}
let Ss = null;
function To(a) {
  ea !== null && ((ea.f & un) !== 0 || (ea.f & Wa) !== 0) && (Ss ??= /* @__PURE__ */ new Set()).add(a);
}
let Xa = null, es = 0, ns = null;
function zc(a) {
  ns = a;
}
let Io = 1, er = 0, sr = er;
function Ki(a) {
  sr = a;
}
function Lo() {
  return ++Io;
}
function Xr(a) {
  var t = a.f;
  if ((t & ma) !== 0)
    return !0;
  if ((t & ts) !== 0) {
    for (var s = (
      /** @type {Value[]} */
      a.deps
    ), r = s.length, l = 0; l < r; l++) {
      var o = s[l];
      if (Xr(
        /** @type {Derived} */
        o
      ) && oo(
        /** @type {Derived} */
        o
      ), o.wv > a.wv)
        return !0;
    }
    (t & _s) !== 0 && // During time traveling we don't want to reset the status so that
    // traversal of the graph in the other batches still happens
    hs === null && ba(a, Ea);
  }
  return !1;
}
function Po(a, t, s = !0) {
  var r = a.reactions;
  if (r !== null && !(Ss !== null && Ss.has(a)))
    for (var l = 0; l < r.length; l++) {
      var o = r[l];
      (o.f & Wa) !== 0 ? Po(
        /** @type {Derived} */
        o,
        t,
        !1
      ) : t === o && (s ? ba(o, ma) : (o.f & Ea) !== 0 && ba(o, ts), ki(
        /** @type {Effect} */
        o
      ));
    }
}
function qo(a) {
  var t = Xa, s = es, r = ns, l = ea, o = Ss, d = ha, f = ms, h = sr, p = a.f;
  Xa = /** @type {null | Value[]} */
  null, es = 0, ns = null, ea = (p & (bs | Fs)) === 0 ? a : null, Ss = null, pr(a.ctx), ms = !1, sr = ++er, a.ac !== null && (Us(() => {
    a.ac.abort($r);
  }), a.ac = null);
  try {
    a.f |= un;
    var g = (
      /** @type {Function} */
      a.fn
    ), _ = g();
    a.f |= nr;
    var y = Xi(a);
    if (xr() && ns !== null && !ms && y !== null && (a.f & (Wa | ts | ma)) === 0)
      for (var b = 0; b < /** @type {Source[]} */
      ns.length; b++)
        Po(
          ns[b],
          /** @type {Effect} */
          a
        );
    if (l !== null && l !== a) {
      if (er++, l.deps !== null)
        for (let T = 0; T < s; T += 1)
          l.deps[T].rv = er;
      if (t !== null)
        for (const T of t)
          T.rv = er;
      ns !== null && (r === null ? r = ns : r.push(.../** @type {Source[]} */
      ns));
    }
    return (a.f & js) !== 0 && (a.f ^= js), _;
  } catch (T) {
    return Xi(a), wc(T);
  } finally {
    a.f ^= un, Xa = t, es = s, ns = r, ea = l, Ss = o, pr(d), ms = f, sr = h;
  }
}
function Xi(a) {
  var t = a.deps, s = Wt?.is_fork;
  if (Xa !== null) {
    var r;
    if (s || Fr(a, es), t !== null && es > 0)
      for (t.length = es + Xa.length, r = 0; r < Xa.length; r++)
        t[es + r] = Xa[r];
    else
      a.deps = t = Xa;
    if (xi() && (a.f & _s) !== 0)
      for (r = es; r < t.length; r++)
        (t[r].reactions ??= []).push(a);
  } else !s && t !== null && es < t.length && (Fr(a, es), t.length = es);
  return t;
}
function Cc(a, t) {
  let s = t.reactions;
  if (s !== null) {
    var r = yv.call(s, a);
    if (r !== -1) {
      var l = s.length - 1;
      l === 0 ? s = t.reactions = null : (s[r] = s[l], s.pop());
    }
  }
  if (s === null && (t.f & Wa) !== 0 && // Destroying a child effect while updating a parent effect can cause a dependency to appear
  // to be unused, when in fact it is used by the currently-updating parent. Checking `new_deps`
  // allows us to skip the expensive work of disconnecting and immediately reconnecting it
  (Xa === null || !jr.call(Xa, t))) {
    var o = (
      /** @type {Derived} */
      t
    );
    (o.f & _s) !== 0 && (o.f ^= _s), o.v !== Ma && _i(o), o.ac !== null && Us(() => {
      o.ac.abort($r), o.ac = null, ba(o, ma);
    }), fc(o), Fr(o, 0);
  }
}
function Fr(a, t) {
  var s = a.deps;
  if (s !== null)
    for (var r = t; r < s.length; r++)
      Cc(a, s[r]);
}
function _r(a) {
  var t = a.f;
  if ((t & Na) === 0) {
    ba(a, Ea);
    var s = Jt;
    Jt = a;
    try {
      (t & (os | Yl)) !== 0 ? Mc(a) : Mi(a), Mo(a);
      var r = qo(a);
      a.teardown = typeof r == "function" ? r : null, a.wv = Io;
      var l;
    } finally {
      Jt = s;
    }
  }
}
async function cs() {
  await Promise.resolve(), pc();
}
function e(a) {
  var t = a.f, s = (t & Wa) !== 0;
  if (ea !== null && !ms) {
    var r = Jt !== null && (Jt.f & Na) !== 0;
    if (!r && (Ss === null || !Ss.has(a))) {
      var l = ea.deps;
      if ((ea.f & un) !== 0)
        a.rv < er && (a.rv = er, Xa === null && l !== null && l[es] === a ? es++ : Xa === null ? Xa = [a] : Xa.push(a));
      else {
        ea.deps ??= [], jr.call(ea.deps, a) || ea.deps.push(a);
        var o = a.reactions;
        o === null ? a.reactions = [ea] : jr.call(o, ea) || o.push(ea);
      }
    }
  }
  if (Ds && xs.has(a))
    return xs.get(a);
  if (s) {
    var d = (
      /** @type {Derived} */
      a
    );
    if (Ds) {
      var f = d.v;
      return ((d.f & Ea) === 0 && d.reactions !== null || Do(d)) && (f = yi(d)), xs.set(d, f), f;
    }
    var h = (d.f & _s) === 0 && !ms && ea !== null && (ea.f & _s) !== 0, p = (d.f & nr) === 0;
    Xr(d) && (h && (d.f |= _s), oo(d)), h && !p && (vo(d), Ho(d));
  }
  if (hs?.has(a))
    return hs.get(a);
  if ((a.f & js) !== 0)
    throw a.v;
  return a.v;
}
function Ho(a) {
  if (a.f |= _s, a.deps !== null)
    for (const s of a.deps) {
      var t = s.reactions;
      t === null ? s.reactions = [a] : jr.call(t, a) || t.push(a), (s.f & Wa) !== 0 && (s.f & _s) === 0 && (vo(
        /** @type {Derived} */
        s
      ), Ho(
        /** @type {Derived} */
        s
      ));
    }
}
function Do(a) {
  if (a.v === Ma) return !0;
  if (a.deps === null) return !1;
  for (const t of a.deps)
    if (xs.has(t) || (t.f & Wa) !== 0 && Do(
      /** @type {Derived} */
      t
    ))
      return !0;
  return !1;
}
function ss(a) {
  var t = ms;
  try {
    return ms = !0, a();
  } finally {
    ms = t;
  }
}
function No(a) {
  if (!(typeof a != "object" || !a || a instanceof EventTarget)) {
    if (Ls in a)
      ei(a);
    else if (!Array.isArray(a))
      for (let t in a) {
        const s = a[t];
        typeof s == "object" && s && Ls in s && ei(s);
      }
  }
}
function ei(a, t = /* @__PURE__ */ new Set()) {
  if (typeof a == "object" && a !== null && // We don't want to traverse DOM elements
  !(a instanceof EventTarget) && !t.has(a)) {
    t.add(a), a instanceof Date && a.getTime();
    for (let r in a)
      try {
        ei(a[r], t);
      } catch {
      }
    const s = Sn(a);
    if (s !== Object.prototype && s !== Array.prototype && s !== Map.prototype && s !== Set.prototype && s !== Date.prototype) {
      const r = Wl(s);
      for (let l in r) {
        const o = r[l].get;
        if (o)
          try {
            o.call(a);
          } catch {
          }
      }
    }
  }
}
const Ec = ["touchstart", "touchmove"];
function Ac(a) {
  return Ec.includes(a);
}
const Lr = Symbol("events"), Oo = /* @__PURE__ */ new Set(), ti = /* @__PURE__ */ new Set();
function Tc(a, t, s, r = {}) {
  function l(o) {
    if (r.capture || ai.call(t, o), !o.cancelBubble)
      return Us(() => s?.call(this, o));
  }
  return a.startsWith("pointer") || a.startsWith("touch") || a === "wheel" ? (l.__removed = !1, fs(() => {
    l.__removed || t.addEventListener(a, l, r);
  })) : t.addEventListener(a, l, r), l;
}
function Tt(a, t, s, r, l) {
  var o = { capture: r, passive: l }, d = Tc(a, t, s, o);
  (t === document.body || // @ts-ignore
  t === window || // @ts-ignore
  t === document || // Firefox has quirky behavior, it can happen that we still get "canplay" events when the element is already removed
  t instanceof HTMLMediaElement) && Si(() => {
    d.__removed = !0, t.removeEventListener(a, d, o);
  });
}
function k(a, t, s) {
  (t[Lr] ??= {})[a] = s;
}
function Nt(a) {
  for (var t = 0; t < a.length; t++)
    Oo.add(a[t]);
  for (var s of ti)
    s(a);
}
let In = null, Ln = !1;
function ai(a) {
  var t = this, s = (
    /** @type {Node} */
    t.ownerDocument
  ), r = a.type, l = a.composedPath?.() || [], o = (
    /** @type {null | Element} */
    l[0] || a.target
  );
  In = a, Ln || (Ln = !0, setTimeout(() => {
    Ln = !1, In = null;
  }));
  var d = 0, f = In === a && a[Lr];
  if (f) {
    var h = l.indexOf(f);
    if (h !== -1 && (t === document || t === /** @type {any} */
    window)) {
      a[Lr] = t;
      return;
    }
    var p = l.indexOf(t);
    if (p === -1)
      return;
    h <= p && (d = h);
  }
  if (o = /** @type {Element} */
  l[d] || a.target, o !== t) {
    Bl(a, "currentTarget", {
      configurable: !0,
      get() {
        return o || s;
      }
    });
    var g = ea, _ = Jt;
    vs(null), Ms(null);
    try {
      for (var y, b = []; o !== null && o !== t; ) {
        try {
          var T = o[Lr]?.[r];
          T != null && (!/** @type {any} */
          o.disabled || // DOM could've been updated already by the time this is reached, so we check this as well
          // -> the target could not have been disabled because it emits the event in the first place
          a.target === o) && T.call(o, a);
        } catch (q) {
          y ? b.push(q) : y = q;
        }
        if (a.cancelBubble) break;
        d++, o = d < l.length ? (
          /** @type {Element} */
          l[d]
        ) : null;
      }
      if (y) {
        for (let q of b)
          queueMicrotask(() => {
            throw q;
          });
        throw y;
      }
    } finally {
      a[Lr] = t, delete a.currentTarget, vs(g), Ms(_);
    }
  }
}
const Ic = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  globalThis?.window?.trustedTypes && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", {
    /** @param {string} html */
    createHTML: (a) => a
  })
);
function Lc(a) {
  return (
    /** @type {string} */
    Ic?.createHTML(a) ?? a
  );
}
function jo(a) {
  var t = wo("template");
  return t.innerHTML = Lc(a.replaceAll("<!>", "<!---->")), t.content;
}
function rr(a, t) {
  var s = (
    /** @type {Effect} */
    Jt
  );
  s.nodes === null && (s.nodes = { start: a, end: t, a: null, t: null });
}
// @__NO_SIDE_EFFECTS__
function u(a, t) {
  var s = (t & Rv) !== 0, r = (t & Fv) !== 0, l, o = !a.startsWith("<!>");
  return () => {
    l === void 0 && (l = jo(o ? a : "<!>" + a), s || (l = /** @type {TemplateNode} */
    /* @__PURE__ */ ps(l)));
    var d = (
      /** @type {TemplateNode} */
      r || go ? document.importNode(l, !0) : l.cloneNode(!0)
    );
    if (s) {
      var f = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ ps(d)
      ), h = (
        /** @type {TemplateNode} */
        d.lastChild
      );
      rr(f, h);
    } else
      rr(d, d);
    return d;
  };
}
// @__NO_SIDE_EFFECTS__
function Pc(a, t, s = "svg") {
  var r = !a.startsWith("<!>"), l = `<${s}>${r ? a : "<!>" + a}</${s}>`, o;
  return () => {
    if (!o) {
      var d = (
        /** @type {DocumentFragment} */
        jo(l)
      ), f = (
        /** @type {Element} */
        /* @__PURE__ */ ps(d)
      );
      o = /** @type {Element} */
      /* @__PURE__ */ ps(f);
    }
    var h = (
      /** @type {TemplateNode} */
      o.cloneNode(!0)
    );
    return rr(h, h), h;
  };
}
// @__NO_SIDE_EFFECTS__
function Ci(a, t) {
  return /* @__PURE__ */ Pc(a, t, "svg");
}
function za(a = "") {
  {
    var t = Ps(a + "");
    return rr(t, t), t;
  }
}
function Kt() {
  var a = document.createDocumentFragment(), t = document.createComment(""), s = Ps();
  return a.append(t, s), rr(t, s), a;
}
function v(a, t) {
  a !== null && a.before(
    /** @type {Node} */
    t
  );
}
function qc() {
  return (window.__svelte ??= {}).uid ??= 1, `c${window.__svelte.uid++}`;
}
function Hc(a) {
  let t = 0, s = Ws(0), r;
  return () => {
    xi() && (e(s), Mn(() => (t === 0 && (r = ss(() => a(() => Nr(s)))), t += 1, () => {
      fs(() => {
        t -= 1, t === 0 && (r?.(), r = void 0, Nr(s));
      });
    })));
  };
}
var Dc = Hs | wr;
function Nc(a, t, s, r) {
  new Oc(a, t, s, r);
}
class Oc {
  /** @type {Boundary | null} */
  parent;
  is_pending = !1;
  /**
   * API-level transformError transform function. Transforms errors before they reach the `failed` snippet.
   * Inherited from parent boundary, or defaults to identity.
   * @type {(error: unknown) => unknown}
   */
  transform_error;
  /** @type {TemplateNode} */
  #e;
  /** @type {TemplateNode | null} */
  #l = null;
  /** @type {BoundaryProps} */
  #t;
  /** @type {((anchor: Node) => void)} */
  #r;
  /** @type {Effect} */
  #a;
  /** @type {Effect | null} */
  #s = null;
  /** @type {Effect | null} */
  #i = null;
  /** @type {Effect | null} */
  #n = null;
  /** @type {DocumentFragment | null} */
  #o = null;
  #f = 0;
  #v = 0;
  #h = !1;
  /** @type {Map<Effect, number>} */
  #g = /* @__PURE__ */ new Map();
  /**
   * A source containing the number of pending async deriveds/expressions.
   * Only created if `$effect.pending()` is used inside the boundary,
   * otherwise updating the source results in needless `Batch.ensure()`
   * calls followed by no-op flushes
   * @type {Source<number> | null}
   */
  #c = null;
  #p = Hc(() => (this.#c = Ws(this.#f), () => {
    this.#c = null;
  }));
  /**
   * @param {TemplateNode} node
   * @param {BoundaryProps} props
   * @param {((anchor: Node) => void)} children
   * @param {((error: unknown) => unknown) | undefined} [transform_error]
   */
  constructor(t, s, r, l) {
    this.#e = t, this.#t = s, this.#r = (o) => {
      var d = (
        /** @type {Effect} */
        Jt
      );
      d.b = this, d.f |= $n, r(o);
    }, this.parent = /** @type {Effect} */
    Jt.b, this.transform_error = l ?? this.parent?.transform_error ?? ((o) => o), this.#a = Sr(() => {
      this.#y();
    }, Dc);
  }
  #b() {
    try {
      this.#s = ls(() => this.#r(this.#e));
    } catch (t) {
      this.error(t);
    }
  }
  /**
   * @param {unknown} error The deserialized error from the server's hydration comment
   */
  #k(t) {
    const s = this.#t.failed, { reset: r, invoke_onerror: l } = this.#_(t);
    fs(l), s && (this.#n = ls(() => {
      s(
        this.#e,
        () => t,
        () => r
      );
    }));
  }
  /**
   * Creates the `reset` function for a failed boundary, along with a function
   * that invokes `onerror` with it (if provided)
   * @param {unknown} error
   * @returns {{ reset: () => void, invoke_onerror: () => void }}
   */
  #_(t) {
    var s = !1, r = !1;
    const l = () => {
      if (!this.#d()) {
        if (s) {
          Yv();
          return;
        }
        s = !0, r && sc(), this.#n !== null && ar(this.#n, () => {
          this.#n = null;
        }), this.#w(() => {
          this.#y();
        });
      }
    };
    return { reset: l, invoke_onerror: () => {
      if (!this.#d())
        try {
          r = !0, this.#t.onerror?.(t, l), r = !1;
        } catch (d) {
          ws(d, this.#a && this.#a.parent);
        }
    } };
  }
  #d() {
    return (this.#a.f & (Na | Rr)) !== 0;
  }
  #m() {
    const t = this.#t.pending;
    t && (this.is_pending = !0, this.#i = ls(() => t(this.#e)), fs(() => {
      if (!this.#d()) {
        var s = this.#o = document.createDocumentFragment(), r = Ps(), l = !1;
        if (s.append(r), this.#s = this.#w(() => {
          try {
            return ls(() => this.#r(r));
          } catch (o) {
            try {
              this.error(o), l = !0;
            } catch (d) {
              ws(d, this.#a.parent);
            }
            return null;
          }
        }), this.#s === null) {
          this.#o = null, l && this.#u(
            /** @type {Batch} */
            Wt
          );
          return;
        }
        this.#v === 0 && (this.#e.before(s), this.#o = null, ar(
          /** @type {Effect} */
          this.#i,
          () => {
            this.#i = null;
          }
        ), this.#u(
          /** @type {Batch} */
          Wt
        ));
      }
    }));
  }
  #y() {
    try {
      if (this.is_pending = this.has_pending_snippet(), this.#v = 0, this.#f = 0, this.#s = ls(() => {
        this.#r(this.#e);
      }), this.#v > 0) {
        var t = this.#o = document.createDocumentFragment();
        zi(this.#s, t);
        const s = (
          /** @type {(anchor: Node) => void} */
          this.#t.pending
        );
        this.#i = ls(() => s(this.#e));
      } else
        this.#u(
          /** @type {Batch} */
          Wt
        );
    } catch (s) {
      this.error(s);
    }
  }
  /**
   * @param {Batch} batch
   */
  #u(t) {
    this.is_pending = !1, t.transfer_reactions(this.#g);
  }
  /**
   * Defer an effect inside a pending boundary until the boundary resolves
   * @param {Effect} effect
   */
  defer_effect(t) {
    no(t, this.#g);
  }
  /**
   * Returns `false` if the effect exists inside a boundary whose pending snippet is shown
   * @returns {boolean}
   */
  is_rendered() {
    return !this.is_pending && (!this.parent || this.parent.is_rendered());
  }
  has_pending_snippet() {
    return !!this.#t.pending;
  }
  /**
   * @template T
   * @param {() => T} fn
   */
  #w(t) {
    var s = Jt, r = ea, l = ha;
    Ms(this.#a), vs(this.#a), pr(this.#a.ctx);
    try {
      return Bs.ensure(), t();
    } finally {
      Ms(s), vs(r), pr(l);
    }
  }
  /**
   * Updates the pending count associated with the currently visible pending snippet,
   * if any, such that we can replace the snippet with content once work is done
   * @param {1 | -1} d
   * @param {Batch} batch
   */
  #x(t, s) {
    if (!this.has_pending_snippet()) {
      this.parent && this.parent.#x(t, s);
      return;
    }
    this.#v += t, this.#v === 0 && (this.#u(s), this.#i && ar(this.#i, () => {
      this.#i = null;
    }), this.#o && (this.#e.before(this.#o), this.#o = null));
  }
  /**
   * Update the source that powers `$effect.pending()` inside this boundary,
   * and controls when the current `pending` snippet (if any) is removed.
   * Do not call from inside the class
   * @param {1 | -1} d
   * @param {Batch} batch
   */
  update_pending_count(t, s) {
    this.#x(t, s), this.#f += t, !(!this.#c || this.#h) && (this.#h = !0, fs(() => {
      this.#h = !1, this.#c && gr(this.#c, this.#f);
    }));
  }
  get_effect_pending() {
    return this.#p(), e(
      /** @type {Source<number>} */
      this.#c
    );
  }
  /** @param {unknown} error */
  error(t) {
    if (t === Zl || !this.#t.onerror && !this.#t.failed)
      throw t;
    Wt?.is_fork ? (this.#s && Wt.skip_effect(this.#s), this.#i && Wt.skip_effect(this.#i), this.#n && Wt.skip_effect(this.#n), Wt.oncommit(() => {
      this.#d() || this.#S(t);
    })) : this.#S(t);
  }
  /**
   * @param {unknown} error
   */
  #S(t) {
    this.#s && (Ja(this.#s), this.#s = null), this.#i && (Ja(this.#i), this.#i = null), this.#n && (Ja(this.#n), this.#n = null);
    let s = this.#t.failed;
    const r = (l) => {
      if (this.#d()) return;
      const { reset: o, invoke_onerror: d } = this.#_(l);
      d(), s && !this.#d() && (this.#n = this.#w(() => {
        try {
          return ls(() => {
            var f = (
              /** @type {Effect} */
              Jt
            );
            f.b = this, f.f |= $n, s(
              this.#e,
              () => l,
              () => o
            );
          });
        } catch (f) {
          return ws(
            f,
            /** @type {Effect} */
            this.#a.parent
          ), null;
        }
      }));
    };
    fs(() => {
      if (!this.#d()) {
        var l;
        try {
          l = this.transform_error(t);
        } catch (o) {
          ws(o, this.#a && this.#a.parent);
          return;
        }
        l !== null && typeof l == "object" && typeof /** @type {any} */
        l.then == "function" ? l.then(
          r,
          /** @param {unknown} e */
          (o) => ws(o, this.#a && this.#a.parent)
        ) : r(l);
      }
    });
  }
}
let si = !0;
function w(a, t) {
  var s = t == null ? "" : typeof t == "object" ? `${t}` : t;
  s !== /** @type {any} */
  (a[Zn] ??= a.nodeValue) && (a[Zn] = s, a.nodeValue = `${s}`);
}
function jc(a, t) {
  return Rc(a, t);
}
const tn = /* @__PURE__ */ new Map();
function Rc(a, { target: t, anchor: s, props: r = {}, events: l, context: o, intro: d = !0, transformError: f }) {
  bc();
  var h = void 0, p = xc(() => {
    var g = s ?? t.appendChild(Ps());
    Nc(
      /** @type {TemplateNode} */
      g,
      {
        pending: () => {
        }
      },
      (b) => {
        St({});
        var T = (
          /** @type {ComponentContext} */
          ha
        );
        o && (T.c = o), l && (r.$$events = l), si = d, h = a(b, r) || gi(), si = !0, Mt();
      },
      f
    );
    var _ = /* @__PURE__ */ new Set(), y = (b) => {
      for (var T = 0; T < b.length; T++) {
        var q = b[T];
        if (!_.has(q)) {
          _.add(q);
          var I = Ac(q);
          for (const J of [t, document]) {
            var L = tn.get(J);
            L === void 0 && (L = /* @__PURE__ */ new Map(), tn.set(J, L));
            var O = L.get(q);
            O === void 0 ? (J.addEventListener(q, ai, { passive: I }), L.set(q, 1)) : L.set(q, O + 1);
          }
        }
      }
    };
    return y(xn(Oo)), ti.add(y), () => {
      for (var b of _)
        for (const I of [t, document]) {
          var T = (
            /** @type {Map<string, number>} */
            tn.get(I)
          ), q = (
            /** @type {number} */
            T.get(b)
          );
          --q == 0 ? (I.removeEventListener(b, ai), T.delete(b), T.size === 0 && tn.delete(I)) : T.set(b, q);
        }
      ti.delete(y), g !== s && g.parentNode?.removeChild(g);
    };
  });
  return Fc.set(h, p), h;
}
let Fc = /* @__PURE__ */ new WeakMap();
class zn {
  /** @type {TemplateNode} */
  anchor;
  /** @type {Map<Batch, Key>} */
  #e = /* @__PURE__ */ new Map();
  /**
   * Map of keys to effects that are currently rendered in the DOM.
   * These effects are visible and actively part of the document tree.
   * Example:
   * ```
   * {#if condition}
   * 	foo
   * {:else}
   * 	bar
   * {/if}
   * ```
   * Can result in the entries `true->Effect` and `false->Effect`
   * @type {Map<Key, Effect>}
   */
  #l = /* @__PURE__ */ new Map();
  /**
   * Similar to #onscreen with respect to the keys, but contains branches that are not yet
   * in the DOM, because their insertion is deferred.
   * @type {Map<Key, Branch>}
   */
  #t = /* @__PURE__ */ new Map();
  /**
   * Keys of effects that are currently outroing
   * @type {Set<Key>}
   */
  #r = /* @__PURE__ */ new Set();
  /**
   * Whether to pause (i.e. outro) on change, or destroy immediately.
   * This is necessary for `<svelte:element>`
   */
  #a = !0;
  /**
   * @param {TemplateNode} anchor
   * @param {boolean} transition
   */
  constructor(t, s = !0) {
    this.anchor = t, this.#a = s;
  }
  /**
   * @param {Batch} batch
   */
  #s = (t) => {
    if (this.#e.has(t)) {
      var s = (
        /** @type {Key} */
        this.#e.get(t)
      ), r = this.#l.get(s);
      if (r)
        pn(r), this.#r.delete(s);
      else {
        var l = this.#t.get(s);
        l && (pn(l.effect), this.#l.set(s, l.effect), this.#t.delete(s), l.fragment.lastChild.remove(), this.anchor.before(l.fragment), r = l.effect);
      }
      for (const [o, d] of this.#e) {
        if (this.#e.delete(o), o === t)
          break;
        const f = this.#t.get(d);
        f && (Ja(f.effect), this.#t.delete(d));
      }
      for (const [o, d] of this.#l) {
        if (o === s || this.#r.has(o)) continue;
        const f = () => {
          if (Array.from(this.#e.values()).includes(o)) {
            var p = document.createDocumentFragment();
            zi(d, p), p.append(Ps()), this.#t.set(o, { effect: d, fragment: p });
          } else
            Ja(d);
          this.#r.delete(o), this.#l.delete(o);
        };
        this.#a || !r ? (this.#r.add(o), ar(d, f, !1)) : f();
      }
    }
  };
  /**
   * @param {Batch} batch
   */
  #i = (t) => {
    this.#e.delete(t);
    const s = Array.from(this.#e.values());
    for (const [r, l] of this.#t)
      s.includes(r) || (Ja(l.effect), this.#t.delete(r));
  };
  /**
   *
   * @param {any} key
   * @param {null | ((target: TemplateNode) => void)} fn
   */
  ensure(t, s) {
    var r = (
      /** @type {Batch} */
      Wt
    ), l = yo();
    if (s && !this.#l.has(t) && !this.#t.has(t))
      if (l) {
        var o = document.createDocumentFragment(), d = Ps();
        o.append(d), this.#t.set(t, {
          effect: ls(() => s(d)),
          fragment: o
        });
      } else
        this.#l.set(
          t,
          ls(() => s(this.anchor))
        );
    if (this.#e.set(r, t), l) {
      for (const [f, h] of this.#l)
        f === t ? r.unskip_effect(h) : r.skip_effect(h);
      for (const [f, h] of this.#t)
        f === t ? r.unskip_effect(h.effect) : r.skip_effect(h.effect);
      r.oncommit(this.#s), r.ondiscard(this.#i);
    } else
      this.#s(r);
  }
}
function S(a, t, s = !1) {
  var r = new zn(a), l = s ? Hs : 0;
  function o(d, f) {
    r.ensure(d, f);
  }
  Sr(() => {
    var d = !1;
    t((f, h = 0) => {
      d = !0, o(h, f);
    }), d || o(-1, null);
  }, l);
}
const Bc = Symbol("NaN");
function Ha(a, t, s) {
  var r = new zn(a), l = !xr();
  Sr(() => {
    var o = t();
    o !== o && (o = /** @type {any} */
    Bc), l && o !== null && typeof o == "object" && (o = /** @type {V} */
    {}), r.ensure(o, s);
  });
}
function yt(a, t) {
  return t;
}
function Wc(a, t, s) {
  for (var r = [], l = t.length, o, d = t.length, f = 0; f < l; f++) {
    let _ = t[f];
    ar(
      _,
      () => {
        if (o) {
          if (o.pending.delete(_), o.done.add(_), o.pending.size === 0) {
            var y = (
              /** @type {Set<EachOutroGroup>} */
              a.outrogroups
            );
            ri(a, xn(o.done)), y.delete(o), y.size === 0 && (a.outrogroups = null);
          }
        } else
          d -= 1;
      },
      !1
    );
  }
  if (d === 0) {
    var h = r.length === 0 && s !== null && a.pending.size === 0;
    if (h) {
      var p = (
        /** @type {Element} */
        s
      ), g = (
        /** @type {Element} */
        p.parentNode
      );
      yc(g), g.append(p), a.items.clear();
    }
    ri(a, t, !h);
  } else
    o = {
      pending: new Set(t),
      done: /* @__PURE__ */ new Set()
    }, (a.outrogroups ??= /* @__PURE__ */ new Set()).add(o);
}
function ri(a, t, s = !0) {
  var r;
  if (a.pending.size > 0) {
    r = /* @__PURE__ */ new Set();
    for (const d of a.pending.values())
      for (const f of d)
        r.add(
          /** @type {EachItem} */
          a.items.get(f).e
        );
  }
  for (var l = 0; l < t.length; l++) {
    var o = t[l];
    if (r?.has(o)) {
      o.f |= ks;
      const d = document.createDocumentFragment();
      zi(o, d);
    } else
      Ja(t[l], s);
  }
}
var Zi;
function We(a, t, s, r, l, o = null) {
  var d = a, f = /* @__PURE__ */ new Map(), h = (t & Xl) !== 0;
  if (h) {
    var p = (
      /** @type {Element} */
      a
    );
    d = p.appendChild(Ps());
  }
  var g = null, _ = /* @__PURE__ */ bi(() => {
    var O = s();
    return (
      /** @type {V[]} */
      Yr(O) ? O : O == null ? [] : xn(O)
    );
  }), y = /* @__PURE__ */ new Map(), b = !0;
  function T(O) {
    if ((L.effect.f & Na) === 0) {
      L.pending.delete(O);
      var J = e(_);
      L.fallback = g, Uc(L, J, d, t, r), g !== null && (J.length === 0 ? (g.f & ks) === 0 ? pn(g) : (g.f ^= ks, Pr(g, null, d)) : ar(g, () => {
        g = null;
      }));
    }
  }
  function q(O) {
    L.pending.delete(O);
  }
  var I = Sr(() => {
    for (var O = (
      /** @type {V[]} */
      e(_)
    ), J = O.length, ne = /* @__PURE__ */ new Set(), R = (
      /** @type {Batch} */
      Wt
    ), P = yo(), N = 0; N < J; N += 1) {
      var M = O[N], Y = r(M, N), V = b ? null : f.get(Y);
      V ? (V.v && gr(V.v, M), V.i && gr(V.i, N), P && R.unskip_effect(V.e)) : (V = Gc(
        f,
        b ? d : Zi ??= Ps(),
        M,
        Y,
        N,
        l,
        t,
        s
      ), b || (V.e.f |= ks), f.set(Y, V)), ne.add(Y);
    }
    if (J === 0 && o && !g && (b ? g = ls(() => o(d)) : (g = ls(() => o(Zi ??= Ps())), g.f |= ks)), J > ne.size && $v(), !b)
      if (y.set(R, ne), P) {
        for (const [re, se] of f)
          ne.has(re) || R.skip_effect(se.e);
        R.oncommit(T), R.ondiscard(q);
      } else
        T(R);
    e(_);
  }), L = { effect: I, items: f, pending: y, outrogroups: null, fallback: g };
  b = !1;
}
function zr(a) {
  for (; a !== null && (a.f & bs) === 0; )
    a = a.next;
  return a;
}
function Uc(a, t, s, r, l) {
  var o = (r & Tv) !== 0, d = t.length, f = a.items, h = zr(a.effect.first), p, g = null, _, y = [], b = [], T, q, I, L;
  if (o)
    for (L = 0; L < d; L += 1)
      T = t[L], q = l(T, L), I = /** @type {EachItem} */
      f.get(q).e, (I.f & ks) === 0 && (I.nodes?.a?.measure(), (_ ??= /* @__PURE__ */ new Set()).add(I));
  for (L = 0; L < d; L += 1) {
    if (T = t[L], q = l(T, L), I = /** @type {EachItem} */
    f.get(q).e, a.outrogroups !== null)
      for (const V of a.outrogroups)
        V.pending.delete(I), V.done.delete(I);
    if ((I.f & Ga) !== 0 && (pn(I), o && (I.nodes?.a?.unfix(), (_ ??= /* @__PURE__ */ new Set()).delete(I))), (I.f & ks) !== 0)
      if (I.f ^= ks, I === h)
        Pr(I, null, s);
      else {
        var O = g ? g.next : h;
        I === a.effect.last && (a.effect.last = I.prev), I.prev && (I.prev.next = I.next), I.next && (I.next.prev = I.prev), Ns(a, g, I), Ns(a, I, O), Pr(I, O, s), g = I, y = [], b = [], h = zr(g.next);
        continue;
      }
    if (I !== h) {
      if (p !== void 0 && p.has(I)) {
        if (y.length < b.length) {
          var J = b[0], ne;
          g = J.prev;
          var R = y[0], P = y[y.length - 1];
          for (ne = 0; ne < y.length; ne += 1)
            Pr(y[ne], J, s);
          for (ne = 0; ne < b.length; ne += 1)
            p.delete(b[ne]);
          Ns(a, R.prev, P.next), Ns(a, g, R), Ns(a, P, J), h = J, g = P, L -= 1, y = [], b = [];
        } else
          p.delete(I), Pr(I, h, s), Ns(a, I.prev, I.next), Ns(a, I, g === null ? a.effect.first : g.next), Ns(a, g, I), g = I;
        continue;
      }
      for (y = [], b = []; h !== null && h !== I; )
        (p ??= /* @__PURE__ */ new Set()).add(h), b.push(h), h = zr(h.next);
      if (h === null)
        continue;
    }
    (I.f & ks) === 0 && y.push(I), g = I, h = zr(I.next);
  }
  if (a.outrogroups !== null) {
    for (const V of a.outrogroups)
      V.pending.size === 0 && (ri(a, xn(V.done)), a.outrogroups?.delete(V));
    a.outrogroups.size === 0 && (a.outrogroups = null);
  }
  if (h !== null || p !== void 0) {
    var N = [];
    if (p !== void 0)
      for (I of p)
        (I.f & Ga) === 0 && N.push(I);
    for (; h !== null; )
      (h.f & Ga) === 0 && h !== a.fallback && N.push(h), h = zr(h.next);
    var M = N.length;
    if (M > 0) {
      var Y = (r & Xl) !== 0 && d === 0 ? s : null;
      if (o) {
        for (L = 0; L < M; L += 1)
          N[L].nodes?.a?.measure();
        for (L = 0; L < M; L += 1)
          N[L].nodes?.a?.fix();
      }
      Wc(a, N, Y);
    }
  }
  o && fs(() => {
    if (_ !== void 0)
      for (I of _)
        I.nodes?.a?.apply();
  });
}
function Gc(a, t, s, r, l, o, d, f) {
  var h = (d & Ev) !== 0 ? (d & Iv) === 0 ? /* @__PURE__ */ gc(s, !1, !1) : Ws(s) : null, p = (d & Av) !== 0 ? Ws(l) : null;
  return {
    v: h,
    i: p,
    e: ls(() => (o(t, h ?? s, p ?? l, f), () => {
      a.delete(r);
    }))
  };
}
function Pr(a, t, s) {
  if (a.nodes)
    for (var r = a.nodes.start, l = a.nodes.end, o = t && (t.f & ks) === 0 ? (
      /** @type {EffectNodes} */
      t.nodes.start
    ) : s; r !== null; ) {
      var d = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ Kr(r)
      );
      if (o.before(r), r === l)
        return;
      r = d;
    }
}
function Ns(a, t, s) {
  t === null ? a.effect.first = s : t.next = s, s === null ? a.effect.last = t : s.prev = t;
}
function is(a, t, s = !1, r = !1, l = !1, o = !1) {
  var d = a, f = "";
  if (s)
    var h = (
      /** @type {Element} */
      a
    );
  z(() => {
    var p = (
      /** @type {Effect} */
      Jt
    );
    if (f !== (f = t() ?? "")) {
      if (s) {
        p.nodes = null, h.innerHTML = /** @type {string} */
        f, f !== "" && rr(
          /** @type {TemplateNode} */
          /* @__PURE__ */ ps(h),
          /** @type {TemplateNode} */
          h.lastChild
        );
        return;
      }
      if (p.nodes !== null && (zo(
        p.nodes.start,
        /** @type {TemplateNode} */
        p.nodes.end
      ), p.nodes = null), f !== "") {
        var g = r ? Bv : l ? Wv : void 0, _ = (
          /** @type {HTMLTemplateElement | SVGElement | MathMLElement} */
          wo(r ? "svg" : l ? "math" : "template", g)
        );
        _.innerHTML = /** @type {any} */
        f;
        var y = r || l ? _ : (
          /** @type {HTMLTemplateElement} */
          _.content
        );
        if (rr(
          /** @type {TemplateNode} */
          /* @__PURE__ */ ps(y),
          /** @type {TemplateNode} */
          y.lastChild
        ), r || l)
          for (; /* @__PURE__ */ ps(y); )
            d.before(
              /** @type {TemplateNode} */
              /* @__PURE__ */ ps(y)
            );
        else
          d.before(y);
      }
    }
  });
}
function mn(a, t, ...s) {
  var r = new zn(a);
  Sr(() => {
    const l = t() ?? null;
    r.ensure(l, l && ((o) => l(o, ...s)));
  }, Hs);
}
function Yc(a, t, s) {
  var r = new zn(a);
  Sr(() => {
    var l = t() ?? null;
    r.ensure(l, l && ((o) => s(o, l)));
  }, Hs);
}
const Vc = () => performance.now(), Ts = {
  // don't access requestAnimationFrame eagerly outside method
  // this allows basic testing of user code without JSDOM
  // bunder will eval and remove ternary when the user's app is built
  tick: (
    /** @param {any} _ */
    (a) => requestAnimationFrame(a)
  ),
  now: () => Vc(),
  tasks: /* @__PURE__ */ new Set()
};
function Ro() {
  const a = Ts.now();
  Ts.tasks.forEach((t) => {
    t.c(a) || (Ts.tasks.delete(t), t.f());
  }), Ts.tasks.size !== 0 && Ts.tick(Ro);
}
function $c(a) {
  let t;
  return Ts.tasks.size === 0 && Ts.tick(Ro), {
    promise: new Promise((s) => {
      Ts.tasks.add(t = { c: a, f: s });
    }),
    abort() {
      Ts.tasks.delete(t);
    }
  };
}
function an(a, t) {
  Us(() => {
    a.dispatchEvent(new CustomEvent(t));
  });
}
function Kc(a) {
  if (a === "float") return "cssFloat";
  if (a === "offset") return "cssOffset";
  if (a.startsWith("--")) return a;
  const t = a.split("-");
  return t.length === 1 ? t[0] : t[0] + t.slice(1).map(
    /** @param {any} word */
    (s) => s[0].toUpperCase() + s.slice(1)
  ).join("");
}
function Ji(a) {
  const t = {}, s = a.split(";");
  for (const r of s) {
    const [l, o] = r.split(":");
    if (!l || o === void 0) break;
    const d = Kc(l.trim());
    t[d] = o.trim();
  }
  return t;
}
const Xc = (a) => a;
function Fo(a, t, s) {
  var r = (
    /** @type {Effect} */
    Jt
  ), l = (
    /** @type {EffectNodes} */
    r.nodes
  ), o, d, f, h = null;
  l.a ??= {
    element: a,
    measure() {
      o = this.element.getBoundingClientRect();
    },
    apply() {
      if (f?.abort(), d = this.element.getBoundingClientRect(), o.left !== d.left || o.right !== d.right || o.top !== d.top || o.bottom !== d.bottom) {
        const p = t()(this.element, { from: o, to: d }, s?.());
        f = gn(
          this.element,
          p,
          void 0,
          1,
          () => {
          },
          () => {
            f?.abort(), f = void 0;
          }
        );
      }
    },
    fix() {
      if (!a.getAnimations().length) {
        var { position: p, width: g, height: _ } = getComputedStyle(a);
        if (p !== "absolute" && p !== "fixed") {
          var y = (
            /** @type {HTMLElement | SVGElement} */
            a.style
          );
          h = {
            position: y.position,
            width: y.width,
            height: y.height,
            transform: y.transform
          }, y.position = "absolute", y.width = g, y.height = _;
          var b = a.getBoundingClientRect();
          if (o.left !== b.left || o.top !== b.top) {
            var T = `translate(${o.left - b.left}px, ${o.top - b.top}px)`;
            y.transform = y.transform ? `${y.transform} ${T}` : T;
          }
        }
      }
    },
    unfix() {
      if (h) {
        var p = (
          /** @type {HTMLElement | SVGElement} */
          a.style
        );
        p.position = h.position, p.width = h.width, p.height = h.height, p.transform = h.transform;
      }
    }
  }, l.a.element = a;
}
function jt(a, t, s, r) {
  var l = (a & Nv) !== 0, o = (a & Ov) !== 0, d = l && o, f = (a & jv) !== 0, h = d ? "both" : l ? "in" : "out", p, g = t.inert, _ = t.style.overflow, y, b;
  function T() {
    return Us(() => p ??= s()(t, r?.() ?? /** @type {P} */
    {}, {
      direction: h
    }));
  }
  var q = {
    is_global: f,
    in() {
      if (t.inert = g, !l) {
        b?.abort(), b?.reset?.();
        return;
      }
      o || y?.abort(), y = gn(
        t,
        T(),
        b,
        1,
        () => {
          an(t, "introstart");
        },
        () => {
          an(t, "introend"), y?.abort(), y = p = void 0, t.style.overflow = _;
        }
      );
    },
    out(J) {
      if (!o) {
        J?.(), p = void 0;
        return;
      }
      t.inert = !0, b = gn(
        t,
        T(),
        y,
        0,
        () => {
          an(t, "outrostart");
        },
        () => {
          an(t, "outroend"), J?.();
        }
      );
    },
    stop: () => {
      y?.abort(), b?.abort();
    }
  }, I = (
    /** @type {Effect & { nodes: EffectNodes }} */
    Jt
  );
  if ((I.nodes.t ??= []).push(q), l && si) {
    var L = f;
    if (!L) {
      for (var O = (
        /** @type {Effect | null} */
        I.parent
      ); O && (O.f & Hs) !== 0; )
        for (; (O = O.parent) && (O.f & os) === 0; )
          ;
      L = !O || (O.f & nr) !== 0;
    }
    L && Gs(() => {
      ss(() => q.in());
    });
  }
}
function gn(a, t, s, r, l, o) {
  var d = r === 1, f = !1;
  if (kv(t)) {
    var h;
    return fs(() => {
      if (!f) {
        var q = t({ direction: d ? "in" : "out" });
        h = gn(a, q, s, r, l, o);
      }
    }), {
      abort: () => {
        f = !0, h?.abort();
      },
      deactivate: () => h?.deactivate(),
      reset: () => h?.reset(),
      t: () => h?.t() ?? 1 - r
    };
  }
  if (s?.deactivate(), !t?.duration && !t?.delay)
    return l(), o(), {
      abort: Ka,
      deactivate: Ka,
      reset: Ka,
      t: () => r
    };
  const { delay: p = 0, css: g, tick: _, easing: y = Xc } = t;
  var b, T = () => 1 - r;
  return fs(() => {
    if (!f) {
      var q = [];
      if (d && s === void 0 && (_ && _(0, 1), g)) {
        var I = Ji(g(0, 1));
        q.push(I, I);
      }
      b = a.animate(q, { duration: p, fill: "forwards" }), b.onfinish = () => {
        b.cancel(), l();
        var L = s?.t() ?? 1 - r;
        s?.abort();
        var O = r - L, J = (
          /** @type {number} */
          t.duration * Math.abs(O)
        ), ne = [];
        if (J > 0) {
          var R = !1;
          if (g)
            for (var P = Math.ceil(J / 16.666666666666668), N = 0; N <= P; N += 1) {
              var M = L + O * y(N / P), Y = Ji(g(M, 1 - M));
              ne.push(Y), R ||= Y.overflow === "hidden";
            }
          R && (a.style.overflow = "hidden"), T = () => {
            var V = (
              /** @type {number} */
              /** @type {globalThis.Animation} */
              b.currentTime
            );
            return L + O * y(V / J);
          }, _ && $c(() => {
            if (b.playState !== "running") return !1;
            var V = T();
            return _(V, 1 - V), !0;
          });
        }
        b = a.animate(ne, { duration: J, fill: "forwards" }), b.onfinish = () => {
          T = () => r, _?.(r, 1 - r), o();
        };
      };
    }
  }), {
    abort: () => {
      f = !0, b && (b.cancel(), b.effect = null, b.onfinish = Ka);
    },
    deactivate: () => {
      o = Ka;
    },
    reset: () => {
      r === 0 && _?.(1, 0);
    },
    t: () => T()
  };
}
function At(a, t, s) {
  Gs(() => {
    var r = ss(() => t(a, s?.()) || {});
    if (s && r?.update) {
      var l = !1, o = (
        /** @type {any} */
        {}
      );
      Mn(() => {
        var d = s();
        No(d), l && eo(o, d) && (o = d, r.update(d));
      }), l = !0;
    }
    if (r?.destroy)
      return () => (
        /** @type {Function} */
        r.destroy()
      );
  });
}
function Bo(a) {
  var t, s, r = "";
  if (typeof a == "string" || typeof a == "number") r += a;
  else if (typeof a == "object") if (Array.isArray(a)) {
    var l = a.length;
    for (t = 0; t < l; t++) a[t] && (s = Bo(a[t])) && (r && (r += " "), r += s);
  } else for (s in a) a[s] && (r && (r += " "), r += s);
  return r;
}
function Zc() {
  for (var a, t, s = 0, r = "", l = arguments.length; s < l; s++) (a = arguments[s]) && (t = Bo(a)) && (r && (r += " "), r += t);
  return r;
}
function Jc(a) {
  return typeof a == "object" ? Zc(a) : a ?? "";
}
const Qi = [...` 	
\r\f \v\uFEFF`];
function Qc(a, t, s) {
  var r = a == null ? "" : "" + a;
  if (t && (r = r ? r + " " + t : t), s) {
    for (var l of Object.keys(s))
      if (s[l])
        r = r ? r + " " + l : l;
      else if (r.length)
        for (var o = l.length, d = 0; (d = r.indexOf(l, d)) >= 0; ) {
          var f = d + o;
          (d === 0 || Qi.includes(r[d - 1])) && (f === r.length || Qi.includes(r[f])) ? r = (d === 0 ? "" : r.substring(0, d)) + r.substring(f + 1) : d = f;
        }
  }
  return r === "" ? null : r;
}
function el(a, t = !1) {
  var s = t ? " !important;" : ";", r = "";
  for (var l of Object.keys(a)) {
    var o = a[l];
    o != null && o !== "" && (r += " " + l + ": " + o + s);
  }
  return r;
}
function Pn(a) {
  return a[0] !== "-" || a[1] !== "-" ? a.toLowerCase() : a;
}
function ed(a, t) {
  if (t) {
    var s = "", r, l;
    if (Array.isArray(t) ? (r = t[0], l = t[1]) : r = t, a) {
      a = String(a).replaceAll(/\/\*.*?\*\//g, "").trim();
      var o = !1, d = 0, f = !1, h = [];
      r && h.push(...Object.keys(r).map(Pn)), l && h.push(...Object.keys(l).map(Pn));
      var p = 0, g = -1;
      const q = a.length;
      for (var _ = 0; _ < q; _++) {
        var y = a[_];
        if (f ? y === "/" && a[_ - 1] === "*" && (f = !1) : o ? o === y && (o = !1) : y === "/" && a[_ + 1] === "*" ? f = !0 : y === '"' || y === "'" ? o = y : y === "(" ? d++ : y === ")" && d--, !f && o === !1 && d === 0) {
          if (y === ":" && g === -1)
            g = _;
          else if (y === ";" || _ === q - 1) {
            if (g !== -1) {
              var b = Pn(a.substring(p, g).trim());
              if (!h.includes(b)) {
                y !== ";" && _++;
                var T = a.substring(p, _).trim();
                s += " " + T + ";";
              }
            }
            p = _ + 1, g = -1;
          }
        }
      }
    }
    return r && (s += el(r)), l && (s += el(l, !0)), s = s.trim(), s === "" ? null : s;
  }
  return a == null ? null : String(a);
}
function Be(a, t, s, r, l, o) {
  var d = (
    /** @type {any} */
    a[Kn]
  );
  if (d !== s || d === void 0) {
    var f = Qc(s, r, o);
    f == null ? a.removeAttribute("class") : a.className = f, a[Kn] = s;
  } else if (o && l !== o)
    for (var h in o) {
      var p = !!o[h];
      (l == null || p !== !!l[h]) && a.classList.toggle(h, p);
    }
  return o;
}
function qn(a, t = {}, s, r) {
  for (var l in s) {
    var o = s[l];
    t[l] !== o && (s[l] == null ? a.style.removeProperty(l) : a.style.setProperty(l, o, r));
  }
}
function xt(a, t, s, r) {
  var l = (
    /** @type {any} */
    a[Xn]
  );
  if (l !== t) {
    var o = ed(t, r);
    o == null ? a.removeAttribute("style") : a.style.cssText = o, a[Xn] = t;
  } else r && (Array.isArray(r) ? (qn(a, s?.[0], r[0]), qn(a, s?.[1], r[1], "important")) : qn(a, s, r));
  return r;
}
function td(a, t) {
  t ? a.hasAttribute("selected") || a.setAttribute("selected", "") : a.removeAttribute("selected");
}
function ad(a, t) {
  var s = a.__defaultValue, r = a.multiple, l = r ? s ?? [] : null;
  if (!(r && !Yr(l))) {
    a.selectedIndex;
    for (var o of a.options) {
      var d = fr(o);
      td(
        o,
        r ? (
          /** @type {any[]} */
          l.includes(d)
        ) : mo(d, s)
      );
    }
  }
}
function Wo(a, t, s = !1) {
  if (a.multiple) {
    if (t == null)
      return;
    if (!Yr(t))
      return Gv();
    for (var r of a.options)
      r.selected = t.includes(fr(r));
    return;
  }
  for (r of a.options) {
    var l = fr(r);
    if (mo(l, t)) {
      r.selected = !0;
      return;
    }
  }
  (!s || t !== void 0) && (a.selectedIndex = -1);
}
function tl(a) {
  var t = new MutationObserver((s) => {
    s.every(sd) || ("__defaultValue" in a && ad(a), "__value" in a && Wo(a, a.__value));
  });
  t.observe(a, {
    // Listen to option element changes
    childList: !0,
    subtree: !0,
    // because of <optgroup>
    // Listen to option element value attribute changes
    // (doesn't get notified of select value changes,
    // because that property is not reflected as an attribute)
    attributes: !0,
    attributeFilter: ["value"]
  }), Si(() => {
    t.disconnect();
  });
}
function al(a, t, s = t) {
  var r = /* @__PURE__ */ new WeakSet(), l = !0;
  io(a, "change", (o) => {
    var d = o ? "[selected]" : ":checked", f;
    if (a.multiple)
      f = [].map.call(a.querySelectorAll(d), fr);
    else {
      var h = a.querySelector(d) ?? // will fall back to first non-disabled option if no option is selected
      a.querySelector("option:not([disabled])");
      f = h && fr(h);
    }
    s(f), a.__value = f, Wt !== null && r.add(Wt);
  }), Gs(() => {
    var o = t();
    if (a === document.activeElement) {
      var d = (
        /** @type {Batch} */
        Wt
      );
      if (r.has(d))
        return;
    }
    if (Wo(a, o, l), l && o === void 0) {
      var f = a.querySelector(":checked");
      f !== null && (o = fr(f), s(o));
    }
    a.__value = o, l = !1;
  });
}
function fr(a) {
  return "__value" in a ? a.__value : a.value;
}
function sd(a) {
  if (
    /** @type {Element} */
    a.target.closest("selectedcontent") !== null
  )
    return !0;
  if (a.type === "childList") {
    var t = [...a.addedNodes, ...a.removedNodes];
    return t.length > 0 && t.every((s) => s.nodeName === "SELECTEDCONTENT");
  }
  return !1;
}
const rd = Symbol("is custom element"), nd = Symbol("is html"), id = Cv ? "progress" : "PROGRESS";
function Ei(a, t) {
  var s = Uo(a);
  s.value === (s.value = // treat null and undefined the same for the initial value
  t ?? void 0) || // @ts-expect-error
  // `progress` elements always need their value set when it's `0`
  a.value === t && (t !== 0 || a.nodeName !== id) || (a.value = t ?? "");
}
function Le(a, t, s, r) {
  var l = Uo(a), o = l[t];
  o !== (l[t] = s) && (t === "loading" && (a[zv] = s), s == null ? a.removeAttribute(t) : typeof s != "string" && ld(a).has(t) ? a[t] = s : a.setAttribute(t, s));
}
function Uo(a) {
  return (
    /** @type {Record<string | symbol, unknown>} **/
    /** @type {any} */
    a[Kl] ??= {
      [rd]: a.nodeName.includes("-"),
      [nd]: a.namespaceURI === Jl
    }
  );
}
var sl = /* @__PURE__ */ new Map();
function ld(a) {
  var t = a.getAttribute("is") || a.nodeName, s = sl.get(t);
  if (s) return s;
  sl.set(t, s = /* @__PURE__ */ new Set());
  for (var r, l = a, o = Element.prototype; o !== l; ) {
    r = Wl(l);
    for (var d in r)
      r[d].set && // better safe than sorry, we don't want spread attributes to mess with HTML content
      d !== "innerHTML" && d !== "textContent" && d !== "innerText" && s.add(d);
    l = Sn(l);
  }
  return s;
}
function ca(a, t, s = t) {
  var r = /* @__PURE__ */ new WeakSet();
  io(a, "input", async (l) => {
    var o = l ? a.defaultValue : a.value;
    if (o = Hn(a) ? Dn(o) : o, s(o), Wt !== null && r.add(Wt), await cs(), o !== (o = t())) {
      var d = a.selectionStart, f = a.selectionEnd, h = a.value.length;
      if (a.value = o ?? "", f !== null) {
        var p = a.value.length;
        d === f && f === h && p > h ? (a.selectionStart = p, a.selectionEnd = p) : (a.selectionStart = d, a.selectionEnd = Math.min(f, p));
      }
    }
  }), // If we are hydrating and the value has since changed,
  // then use the updated value from the input instead.
  // If defaultValue is set, then value == defaultValue
  // TODO Svelte 6: remove input.value check and set to empty string?
  ss(t) == null && a.value && (s(Hn(a) ? Dn(a.value) : a.value), Wt !== null && r.add(Wt)), Mn(() => {
    var l = t();
    if (a === document.activeElement) {
      var o = (
        /** @type {Batch} */
        Wt
      );
      if (r.has(o))
        return;
    }
    Hn(a) && l === Dn(a.value) || a.type === "date" && !l && !a.value || l !== a.value && (a.value = l ?? "");
  });
}
function Hn(a) {
  var t = a.type;
  return t === "number" || t === "range";
}
function Dn(a) {
  return a === "" ? null : +a;
}
class Ai {
  /** */
  #e = /* @__PURE__ */ new WeakMap();
  /** @type {ResizeObserver | undefined} */
  #l;
  /** @type {ResizeObserverOptions} */
  #t;
  /** @static */
  static entries = /* @__PURE__ */ new WeakMap();
  /** @param {ResizeObserverOptions} options */
  constructor(t) {
    this.#t = t;
  }
  /**
   * @param {Element} element
   * @param {(entry: ResizeObserverEntry) => any} listener
   */
  observe(t, s) {
    var r = this.#e.get(t) || /* @__PURE__ */ new Set();
    return r.add(s), this.#e.set(t, r), this.#r().observe(t, this.#t), () => {
      var l = this.#e.get(t);
      l.delete(s), l.size === 0 && (this.#e.delete(t), this.#l.unobserve(t));
    };
  }
  #r() {
    return this.#l ?? (this.#l = new ResizeObserver(
      /** @param {any} entries */
      (t) => {
        for (var s of t) {
          Ai.entries.set(s.target, s);
          for (var r of this.#e.get(s.target) || [])
            r(s);
        }
      }
    ));
  }
}
var od = /* @__PURE__ */ new Ai({
  box: "border-box"
});
function vd(a, t, s) {
  var r = od.observe(a, () => s(a[t]));
  Gs(() => (ss(() => s(a[t])), r));
}
function Nn(a, t) {
  return a === t || a?.[Ls] === t;
}
function Xt(a = gi(), t, s, r) {
  var l = (
    /** @type {ComponentContext} */
    ha.r
  ), o = (
    /** @type {Effect} */
    Jt
  );
  return Gs(() => {
    var d, f;
    return Mn(() => {
      d = f, f = r?.() || [], ss(() => {
        Nn(s(...f), a) || (t(a, ...f), d && Nn(s(...d), a) && t(null, ...d));
      });
    }), () => {
      let h = o;
      for (; h !== l && h.parent !== null && h.parent.f & Rr; )
        h = h.parent;
      const p = () => {
        f && Nn(s(...f), a) && t(null, ...f);
      }, g = h.teardown;
      h.teardown = () => {
        p(), g?.();
      };
    };
  }), a;
}
function Cn(a = !1) {
  const t = (
    /** @type {ComponentContextLegacy} */
    ha
  ), s = t.l.u;
  if (!s) return;
  let r = () => No(t.s);
  if (a) {
    let l = 0, o = (
      /** @type {Record<string, any>} */
      {}
    );
    const d = /* @__PURE__ */ mr(() => {
      let f = !1;
      const h = t.s;
      for (const p in h)
        h[p] !== o[p] && (o[p] = h[p], f = !0);
      return f && l++, l;
    });
    r = () => e(d);
  }
  s.b.length && So(() => {
    rl(t, r), Vn(s.b);
  }), qt(() => {
    const l = ss(() => s.m.map(xv));
    return () => {
      for (const o of l)
        typeof o == "function" && o();
    };
  }), s.a.length && qt(() => {
    rl(t, r), Vn(s.a);
  });
}
function rl(a, t) {
  if (a.l.s)
    for (const s of a.l.s) e(s);
  t();
}
function Go(a) {
  var t = Ws(0);
  return function() {
    return arguments.length === 1 ? (m(t, e(t) + 1), arguments[0]) : (e(t), a());
  };
}
let sn = !1;
function cd(a) {
  var t = sn;
  try {
    return sn = !1, [a(), sn];
  } finally {
    sn = t;
  }
}
function pt(a, t, s, r) {
  var l = !kr || (s & Pv) !== 0, o = (s & Hv) !== 0, d = (s & Dv) !== 0, f = (
    /** @type {V} */
    r
  ), h = !0, p = (
    /** @type {Derived<V> | undefined} */
    void 0
  ), g = () => d && l ? (p ??= /* @__PURE__ */ mr(
    /** @type {() => V} */
    r
  ), e(p)) : (h && (h = !1, f = d ? ss(
    /** @type {() => V} */
    r
  ) : (
    /** @type {V} */
    r
  )), f);
  let _;
  if (o) {
    var y = Ls in a || Mv in a;
    _ = cr(a, t)?.set ?? (y && t in a ? (ne) => a[t] = ne : void 0);
  }
  var b, T = !1;
  o ? [b, T] = cd(() => (
    /** @type {V} */
    a[t]
  )) : b = /** @type {V} */
  a[t], b === void 0 && r !== void 0 && (b = g(), _ && (l && Qv(), _(b)));
  var q;
  if (l ? q = () => {
    var ne = (
      /** @type {V} */
      a[t]
    );
    return ne === void 0 ? g() : (h = !0, ne);
  } : q = () => {
    var ne = (
      /** @type {V} */
      a[t]
    );
    return ne !== void 0 && (f = /** @type {V} */
    void 0), ne === void 0 ? f : ne;
  }, l && (s & qv) === 0)
    return q;
  if (_) {
    var I = a.$$legacy;
    return (
      /** @type {() => V} */
      (function(ne, R) {
        return arguments.length > 0 ? ((!l || !R || I || T) && _(R ? q() : ne), ne) : q();
      })
    );
  }
  var L = !1, O = ((s & Lv) !== 0 ? mr : bi)(() => (L = !1, q()));
  o && e(O);
  var J = (
    /** @type {Effect} */
    Jt
  );
  return (
    /** @type {() => V} */
    (function(ne, R) {
      if (arguments.length > 0) {
        const P = R ? e(O) : l && o ? Ut(ne) : ne;
        return m(O, P), L = !0, f !== void 0 && (f = P), ne;
      }
      return Ds && L || (J.f & Na) !== 0 ? O.v : e(O);
    })
  );
}
function ga(a) {
  ha === null && ao(), kr && ha.l !== null ? dd(ha).m.push(a) : qt(() => {
    const t = ss(a);
    if (typeof t == "function") return (
      /** @type {() => void} */
      t
    );
  });
}
function Zr(a) {
  ha === null && ao(), ga(() => () => ss(a));
}
function dd(a) {
  var t = (
    /** @type {ComponentContextLegacy} */
    a.l
  );
  return t.u ??= { a: [], b: [], m: [] };
}
const ud = "5";
typeof window < "u" && ((window.__svelte ??= {}).v ??= /* @__PURE__ */ new Set()).add(ud);
const fd = (a) => a;
function Ti(a) {
  const t = a - 1;
  return t * t * t + 1;
}
function nl(a) {
  const t = typeof a == "string" && a.match(/^\s*(-?[\d.]+)([^\s]*)\s*$/);
  return t ? [parseFloat(t[1]), t[2] || "px"] : [
    /** @type {number} */
    a,
    "px"
  ];
}
function $s(a, t, s) {
  return Number.isNaN(t) ? "" : `${a}: ${s * t}px;`;
}
function Oa(a, { delay: t = 0, duration: s = 400, easing: r = fd } = {}) {
  const l = +getComputedStyle(a).opacity;
  return {
    delay: t,
    duration: s,
    easing: r,
    css: (o) => `opacity: ${o * l}`
  };
}
function hd(a, { delay: t = 0, duration: s = 400, easing: r = Ti, x: l = 0, y: o = 0, opacity: d = 0 } = {}) {
  const f = getComputedStyle(a), h = +f.opacity, p = f.transform === "none" ? "" : f.transform, g = h * (1 - d), [_, y] = nl(l), [b, T] = nl(o);
  return {
    delay: t,
    duration: s,
    easing: r,
    css: (q, I) => `
			transform: ${p} translate(${(1 - q) * _}${y}, ${(1 - q) * b}${T});
			opacity: ${h - g * I}`
  };
}
function Yo(a, { delay: t = 0, duration: s = 400, easing: r = Ti, axis: l = "y" } = {}) {
  const o = getComputedStyle(a), d = +o.opacity, f = l === "y" ? "height" : "width", h = parseFloat(o[f]), p = l === "y" ? ["top", "bottom"] : ["left", "right"], g = p.map(
    (L) => (
      /** @type {'Left' | 'Right' | 'Top' | 'Bottom'} */
      `${L[0].toUpperCase()}${L.slice(1)}`
    )
  ), _ = parseFloat(o[`padding${g[0]}`]), y = parseFloat(o[`padding${g[1]}`]), b = parseFloat(o[`margin${g[0]}`]), T = parseFloat(o[`margin${g[1]}`]), q = parseFloat(
    o[`border${g[0]}Width`]
  ), I = parseFloat(
    o[`border${g[1]}Width`]
  );
  return {
    delay: t,
    duration: s,
    easing: r,
    css: (L) => `overflow: hidden;opacity: ${Math.min(L * 20, 1) * d};` + $s(f, h, L) + $s(`padding-${p[0]}`, _, L) + $s(`padding-${p[1]}`, y, L) + $s(`margin-${p[0]}`, b, L) + $s(`margin-${p[1]}`, T, L) + $s(`border-${p[0]}-width`, q, L) + $s(`border-${p[1]}-width`, I, L) + `min-${f}: 0`
  };
}
function Ys(a, { delay: t = 0, duration: s = 400, easing: r = Ti, start: l = 0, opacity: o = 0 } = {}) {
  const d = getComputedStyle(a), f = +d.opacity, h = d.transform === "none" ? "" : d.transform, p = 1 - l, g = f * (1 - o);
  return {
    delay: t,
    duration: s,
    easing: r,
    css: (_, y) => `
			transform: ${h} scale(${1 - p * y});
			opacity: ${f - g * y}
		`
  };
}
function pd(a) {
  return --a * a * ((1.70158 + 1) * a + 1.70158) + 1;
}
function md(a) {
  return a * a * a;
}
function gd(a) {
  const t = a - 1;
  return t * t * t + 1;
}
function ja(a) {
  return a === 1 ? a : 1 - Math.pow(2, -10 * a);
}
const _d = matchMedia("(prefers-reduced-motion: reduce)");
function wa() {
  const { motion: a, performance: t } = document.documentElement.dataset;
  return a === "reduced" || t === "1" || _d.matches;
}
function gs() {
  const { lite: a, gaming: t } = document.documentElement.dataset;
  return wa() || a === "1" || t === "1";
}
function bd() {
  for (const a of document.getAnimations())
    try {
      Number.isFinite(a.effect?.getComputedTiming().endTime) ? a.finish() : a.cancel();
    } catch {
    }
}
function yd() {
  const a = gs();
  return {
    duration: wa() ? 0 : a ? 200 : 570,
    easing: (t) => t,
    css: (t, s) => {
      const r = t * t * (3 - 2 * t), l = s * s * (3 - 2 * s);
      return "opacity:" + r + ";transform:translateX(" + l * (a ? 40 : 185) + "px)" + (a ? "" : ";filter:blur(" + l * 5 + "px)");
    }
  };
}
function as(a, t = {}) {
  const s = hd(a, t);
  return gs() ? s : {
    ...s,
    easing: (r) => 1 - (1 - r) ** 3,
    css: (r, l) => s.css(r, l) + ";filter:blur(" + l * 2.8 + "px)"
  };
}
let us, or, ni = !1, ii = 0.6, Vo = () => !1;
const On = /* @__PURE__ */ new Map();
let il = -1 / 0, ll = -1 / 0, _n;
const wd = {
  nav: { length: 0.115, noise: 0.055, voices: [[520, 0, 48, 0.17], [778, 0.018, 55, 0.075], [1042, 0, 85, 0.025]] },
  back: { length: 0.105, noise: 0.045, voices: [[610, 0, 52, 0.14], [457, 0.018, 58, 0.07]] },
  click: { length: 0.055, noise: 0.075, voices: [[690, 0, 85, 0.11], [1382, 0, 110, 0.025]] },
  ok: { length: 0.19, noise: 0.025, voices: [[587, 0, 35, 0.13], [880, 0.055, 34, 0.1]] },
  bad: { length: 0.15, noise: 0.035, voices: [[300, 0, 35, 0.13], [253, 0.045, 40, 0.075]] },
  play: { length: 0.18, noise: 0.035, voices: [[392, 0, 34, 0.13], [587, 0.035, 35, 0.09], [784, 0.07, 38, 0.06]] },
  stop: { length: 0.13, noise: 0.035, voices: [[494, 0, 42, 0.12], [370, 0.035, 45, 0.075]] }
};
function kd(a, t) {
  ni = !1, ii = { low: 0.3, medium: 0.6, high: 1 }[a?.soundVolume] || 0.6, t && (Vo = t), or && us && or.gain.setTargetAtTime(ni ? ii : 0, us.currentTime, 8e-3);
}
function xd(a) {
  if (On.has(a)) return On.get(a);
  const t = wd[a], s = us.sampleRate, r = us.createBuffer(1, Math.ceil(t.length * s), s), l = r.getChannelData(0);
  let o = 19371, d = 0;
  for (let f = 0; f < l.length; f++) {
    const h = f / s;
    o = Math.imul(o, 1664525) + 1013904223 >>> 0;
    const p = o / 2147483648 - 1;
    d += 0.23 * (p - d);
    let g = t.noise * d * Math.exp(-h * 115);
    for (const [_, y, b, T] of t.voices) {
      const q = h - y;
      if (q < 0) continue;
      const I = 1 - Math.exp(-q * 1700);
      g += T * I * Math.exp(-q * b) * Math.sin(2 * Math.PI * _ * q);
    }
    l[f] = g * Math.min(1, (t.length - h) / 0.012);
  }
  return On.set(a, r), r;
}
function Ks(a) {
  if (a !== "click" && (clearTimeout(_n), _n = void 0), !ni || Vo()) return;
  const t = performance.now();
  if (!((a === "nav" || a === "back") && t - il < 85) && !(a === "click" && t - ll < 65)) {
    (a === "nav" || a === "back") && (il = t), a === "click" && (ll = t);
    try {
      if (!us) {
        const r = window.AudioContext || window.webkitAudioContext;
        if (!r) return;
        us = new r({ latencyHint: "interactive" }), or = us.createGain(), or.gain.value = ii, or.connect(us.destination);
      }
      us.state === "suspended" && us.resume().catch(() => {
      });
      const s = us.createBufferSource();
      s.buffer = xd(a), s.connect(or), s.onended = () => s.disconnect(), s.start();
    } catch {
    }
  }
}
const Br = {
  nav: () => Ks("nav"),
  back: () => Ks("back"),
  click: () => {
    clearTimeout(_n), _n = setTimeout(() => Ks("click"), 35);
  },
  ok: () => Ks("ok"),
  bad: () => Ks("bad"),
  play: () => Ks("play"),
  stop: () => Ks("stop")
};
function Ii(a) {
  let t;
  function s() {
    t?.(), t = void 0;
  }
  function r() {
    document.hidden || !document.hasFocus() ? s() : t || (t = a());
  }
  return window.addEventListener("blur", s), window.addEventListener("focus", r), document.addEventListener("visibilitychange", r), r(), () => {
    s(), window.removeEventListener("blur", s), window.removeEventListener("focus", r), document.removeEventListener("visibilitychange", r);
  };
}
function li(a, t, s = !1) {
  let r = 0;
  return Ii(() => {
    const l = () => {
      r = Date.now(), a();
    };
    s && Date.now() - r >= t && l();
    const o = setInterval(l, t);
    return () => clearInterval(o);
  });
}
const c = Ut({
  tour: !1,
  ready: !1,
  version: "",
  signedIn: !1,
  migrate: !1,
  addAccount: !1,
  steamId: "",
  settings: {},
  librarySession: {},
  collectionRequest: 0,
  view: "home",
  gameId: null,
  back: null,
  backScroll: null,
  storeProvider: "steam",
  storeQuery: "",
  storeMatches: [],
  storeBusy: !1,
  storeFailed: !1,
  epic: null,
  launchers: null,
  epicPrompt: !1,
  epicInstall: "",
  games: [],
  favorites: [],
  hidden: [],
  collections: {},
  offline: !1,
  libLoading: !1,
  libError: "",
  whatsNew: null,
  focusSearch: !1,
  originalProgress: null,
  running: null,
  update: null,
  updateHidden: !1,
  updateState: "",
  updatePct: 0,
  toasts: [],
  confirmClose: !1,
  activityOpen: !1,
  activityTab: "notifications",
  weeklyOwner: "",
  activity: [],
  sessionRecap: null,
  dlSpeed: [],
  calmView: "",
  morph: !1,
  dlTick: 0,
  progress: {},
  sel: [],
  visible: [],
  mod: null,
  applying: null,
  themeNotice: null,
  discordLink: null,
  live: { theme: "", snow: !0 },
  friendsOpen: !1,
  editOpen: !1,
  look: null,
  me: null,
  player: null,
  onboard: !1,
  ui: {}
}), ka = (...a) => window.sl.call(...a), Ee = ka;
let Sd = 0;
function mt(a, t = "", s = null) {
  t === "bad" ? Br.bad() : Br.ok();
  const r = ++Sd;
  c.toasts.push({ id: r, text: a, kind: t, action: s }), setTimeout(
    () => {
      c.toasts = c.toasts.filter((l) => l.id !== r);
    },
    s ? 7e3 : 4200
  );
}
const $o = (a) => {
  c.toasts = c.toasts.filter((t) => t.id !== a);
};
function br(a) {
  const t = ss(() => c.ui);
  Object.keys(a).every((s) => JSON.stringify(t[s]) === JSON.stringify(a[s])) || (c.ui = { ...t, ...a }, window.sl.call("ui:set", a).catch(() => {
  }));
}
function Wr(a = c.steamId) {
  c.weeklyOwner = a, c.activityTab = "weekly", c.activityOpen = !0;
}
function xa(a, t = null) {
  if (a !== "library" && a !== "game" && (c.librarySession = {}), a !== "store" && (c.storeQuery = ""), a === "friends") {
    c.friendsOpen = !0;
    return;
  }
  if (a === "stats") {
    Wr();
    return;
  }
  c.calmView = "", a === "game" ? Li() : c.back = null, c.view = a, c.gameId = t;
}
async function Jr() {
  try {
    c.look = await ka("online:look"), c.me = await ka("online:me");
  } catch {
  }
  return c.look;
}
async function Md(a) {
  c.look = await ka("online:setLook", a);
}
function Li() {
  c.back = {
    view: c.view,
    gameId: c.gameId,
    player: c.view === "player" ? c.player : null,
    top: document.querySelector("main")?.scrollTop || 0,
    previous: c.back
  };
}
function Ko(a) {
  c.view !== "player" && Li(), c.calmView = "", c.friendsOpen = !1, c.player = a, c.view = "player", c.gameId = null;
}
function Aa(a, t) {
  c.view !== "game" && Li();
  const s = document.documentElement.dataset, r = t && (t.matches?.("img") ? t : t.querySelector?.("img")), l = r?.getBoundingClientRect(), o = r && l && l.width && l.height && s.motion !== "reduced" && s.performance !== "1" && !matchMedia("(prefers-reduced-motion: reduce)").matches ? r.cloneNode() : null;
  o && (Object.assign(o.style, {
    position: "fixed",
    left: l.left + "px",
    top: l.top + "px",
    width: l.width + "px",
    height: l.height + "px",
    objectFit: "cover",
    margin: "0",
    pointerEvents: "none",
    zIndex: "200",
    borderRadius: "14px",
    transformOrigin: "top left"
  }), document.body.appendChild(o)), c.calmView = "", c.view = "game", c.gameId = String(a), o && cs().then(() => requestAnimationFrame(() => {
    const d = c.view === "game" && c.gameId === String(a) && document.querySelector(".native-detail .wordmark img");
    if (!d) {
      o.remove();
      return;
    }
    const f = d.getBoundingClientRect();
    o.animate(
      [
        { transform: "none", opacity: 1 },
        {
          transform: "translate(" + (f.left - l.left) + "px," + (f.top - l.top) + "px) scale(" + f.width / l.width + "," + f.height / l.height + ")",
          opacity: 0
        }
      ],
      {
        duration: 550,
        easing: "cubic-bezier(.2,.8,.2,1)",
        fill: "both"
      }
    ).finished.then(() => o.remove(), () => o.remove());
  }));
}
function yr() {
  const a = c.back || { view: "library" };
  c.back = a.previous || null, c.backScroll = { view: a.view, top: a.top }, c.calmView = a.view, c.view = a.view, c.gameId = a.gameId || null, a.player && (c.player = a.player), a.top && cs().then(() => {
    const t = document.querySelector("main");
    t && c.view === a.view && (t.scrollTop = a.top);
  });
}
function ol(a) {
  if (!(a?.steamId != null && a.steamId !== c.steamId)) {
    if (!Array.isArray(a?.games)) throw new Error("Missing library");
    c.games = a.games, c.favorites = (a.favorites || []).map(String), c.hidden = (a.hidden || []).map(String), c.collections = a.collections || {}, c.offline = !!a.offline;
  }
}
let oi = 0;
async function qa() {
  if (!c.signedIn) return;
  const a = ++oi, t = c.steamId, s = () => a === oi && c.signedIn && c.steamId === t;
  if (c.libError = "", c.libLoading = !c.games.length, c.libLoading)
    try {
      const r = await ka("library:cached");
      s() && !r?.none && r?.games?.length && (ol(r), c.libLoading = !1);
    } catch {
    }
  if (s())
    try {
      const r = await ka("library:get");
      s() && ol(r);
    } catch {
      s() && (c.libError = "Haze could not load your library from Steam. Check your internet connection, then try again.");
    } finally {
      s() && (c.libLoading = !1);
    }
}
let vl = 0;
function Pi(a) {
  if (!a || typeof a != "object") return;
  const t = Object.keys(c.progress);
  c.progress = a;
  const s = Date.now(), r = Object.values(a).filter((l) => l.a === "downloading" || l.a === "updating");
  r.length && s - vl > 1800 ? (vl = s, c.dlSpeed = [
    ...c.dlSpeed.slice(-89),
    r.reduce((l, o) => l + (o.speed || 0), 0)
  ]) : !r.length && c.dlSpeed.length && (c.dlSpeed = []), t.some((l) => !a[l]) && qa();
}
function Xo() {
  return Ii(() => {
    let a = !0;
    const t = setTimeout(
      async () => {
        if (!c.signedIn || c.migrate) return;
        const s = c.steamId;
        try {
          const r = await ka("library:progress");
          a && s === c.steamId && Pi(r);
        } catch {
        }
      },
      350
    );
    return () => {
      a = !1, clearTimeout(t);
    };
  });
}
const Rs = (a) => c.games.find((t) => t.id === String(a));
async function Ur(a) {
  c.favorites = (await ka("library:favorite", a)).map(String);
}
async function qi(a, t = !1) {
  const s = c.hidden.includes(String(a));
  c.hidden = (await ka("library:hide", a)).map(String), t || mt(s ? "Game unhidden." : "Game hidden.", "", { label: "Undo", fn: () => qi(a, !0) });
}
async function vi(a, t) {
  const s = a === "hide" ? "hidden" : "favorites", r = new Set(c[s]), l = t.filter((o) => !r.has(String(o)));
  for (const o of l) {
    const d = (await ka(a === "hide" ? "library:hide" : "library:favorite", o)).map(String);
    c[s] = d;
  }
  c.sel = [], mt((a === "hide" ? "Hid " : "Added to favorites: ") + l.length + (l.length === 1 ? " game." : " games."), "", {
    label: "Undo",
    fn: async () => {
      for (const o of l) c[s] = (await ka(a === "hide" ? "library:hide" : "library:favorite", o)).map(String);
    }
  });
}
function Hi(a, t) {
  a = String(a);
  const s = c.sel.indexOf(a);
  if (t && t.shiftKey && c.sel.length && c.visible.length) {
    const r = c.sel[c.sel.length - 1], l = c.visible.indexOf(r), o = c.visible.indexOf(a);
    if (l >= 0 && o >= 0) {
      const [d, f] = l < o ? [l, o] : [o, l];
      c.sel = [.../* @__PURE__ */ new Set([...c.sel, ...c.visible.slice(d, f + 1)])];
      return;
    }
  }
  c.sel = s >= 0 ? c.sel.filter((r) => r !== a) : [...c.sel, a];
}
async function Ua() {
  await ka("library:collections", so(c.collections));
}
let jn = !1, bn = 0;
async function yn(a) {
  if (jn || !a || c.running?.id === a.id) return;
  const t = bn;
  jn = !0;
  try {
    const s = await ka("game:launch", { id: a.id, name: a.name });
    if (!s?.ok) return mt(s?.error || "Could not start the game.", "bad");
    Br.play(), t === bn && (c.running = {
      id: a.id,
      name: a.name,
      starting: !0,
      since: 0,
      steam: !!s.steamStarting
    }), s.steamStarting && mt("Steam is not running, so Haze is starting it first. The game opens when Steam is ready.");
  } catch {
    mt("Could not start the game. Please try again.", "bad");
  } finally {
    jn = !1;
  }
}
async function Zo(a) {
  try {
    await ka("game:stop", a.id), Br.stop();
  } catch {
    mt("Could not stop the game. Please try again.", "bad");
  }
}
let cl = "";
function Qr() {
  const a = document.documentElement.dataset, t = c.settings || {};
  kd(t, () => !!(c.running && c.settings.gameLite !== !1));
  const s = (t.performanceMode || t.reduceMotion) && a.motion !== "reduced";
  a.performance = t.performanceMode ? "1" : "", s && bd(), a.nav = t.navigationLayout === "left" ? "left" : "top", a.lite = t.lightGfx ? "1" : "", a.motion = t.reduceMotion || t.performanceMode ? "reduced" : "", a.bg = t.animBg === !1 || t.performanceMode ? "still" : "", a.accent = t.artColour === !1 ? "fixed" : "", a.theme = "", c.live = { theme: a.theme, snow: t.snow !== !1 }, (t.uiScale || "normal") !== cl && (cl = t.uiScale || "normal", window.sl.call("app:zoom").catch(() => {
  })), t.artColour === !1 && document.documentElement.style.removeProperty("--glow");
}
async function Jo() {
  window.sl.on("activity:new", (t) => {
    t.steamId && t.steamId !== c.steamId || (c.activity = [t, ...c.activity.filter((s) => s.id !== t.id)].slice(0, 100));
  }), window.sl.on("session:recap", (t) => {
    t.steamId && t.steamId !== c.steamId || (c.sessionRecap = t);
  });
  const a = await ka("app:boot");
  if (c.testMode = !!a.testMode, c.version = a.version, c.whatsNew = a.justUpdated || null, c.signedIn = a.signedIn, c.migrate = !!a.needsSteamLogin, c.steamId = a.steamId, c.settings = a.settings, c.running = a.running, c.ui = a.ui || {}, c.tour = /^27\.1(?:\.|$)/.test(c.version) && c.ui.welcome !== "27.1" && c.settings.whatsNew !== !1, c.tour && (c.whatsNew = null), c.ready = !0, Qr(), a.signedIn && !a.needsSteamLogin) {
    const t = a.settings.startPage, s = c.ui.page;
    t === "library" ? c.view = "library" : t === "last" && ["library", "activity", "news", "settings"].includes(s) && (c.view = s);
  }
  window.sl.on("game:state", (t) => {
    if (bn++, t.status === "running") c.running = {
      id: t.id,
      name: (Rs(t.id) || {}).name || "",
      since: t.since,
      starting: !1
    };
    else if (t.status === "starting") c.running = {
      ...c.running || {},
      id: t.id,
      name: (Rs(t.id) || {}).name || "",
      since: 0,
      starting: !0,
      steam: !!t.steam
    };
    else if (t.status === "stopped") {
      c.running = null;
      const s = Rs(t.id);
      s && t.telemetry && (!t.steamId || t.steamId === c.steamId) && (s.seconds = t.telemetry.playtime, s.launches = t.telemetry.launches, s.lastPlayed = t.telemetry.lastPlayed);
    }
  }), window.sl.on("game:sync", (t) => {
    bn++;
    const s = c.running;
    c.running = t ? {
      id: t.id,
      name: t.name,
      since: t.since,
      starting: !!t.starting
    } : null, s && !t && qa();
  }), window.sl.on("originals:progress", (t) => {
    c.originalProgress = t, t.phase === "error" && mt(t.error, "bad"), t.phase === "complete" && mt("Haze Original is ready to play.");
  }), window.sl.on("originals:catalogChanged", () => qa()), ka("originals:status").then((t) => {
    c.originalProgress = t;
  }).catch(() => {
  }), window.sl.on("library:types", () => {
    c.settings.smartLibrary && qa();
  }), window.sl.on("app:showUpdate", () => {
    c.updateHidden = !1;
  }), window.sl.on("update:available", (t) => {
    c.update = t, c.updateHidden = !1;
  }), window.sl.on("update:progress", (t) => {
    c.updatePct = t.percent;
  }), window.sl.call("epic:status").then((t) => {
    c.epic = t, t && t.supported && !t.asked && a.signedIn && !a.needsSteamLogin && setTimeout(
      () => {
        c.epic && !c.epic.asked && (c.epicPrompt = !0);
      },
      2500
    );
  }).catch(() => {
  }), window.sl.on("epic:update", (t) => {
    const s = (l) => l ? [l.enabled, l.installed, l.owned, l.signedIn].join() : "", r = s(c.epic);
    c.epic = t, r !== s(t) && qa();
  }), window.sl.call("launchers:status").then((t) => {
    c.launchers = t;
  }).catch(() => {
  }), window.sl.on("epic:failed", (t) => mt("Could not install " + t.name + ": " + t.error, "bad")), window.sl.on("update:ready", () => {
    c.updateState = "ready";
  }), window.sl.on("downloads:update", (t) => {
    if (document.hidden || !document.hasFocus()) return;
    const s = {};
    for (const r of t || []) s[r.id] = r;
    Pi(s);
  }), window.sl.on("downloads:done", (t) => {
    c.dlTick++, mt((t.kind === "update" ? "Updated: " : "Ready to play: ") + t.name);
  }), Xo(), ka("discord:link").then((t) => {
    c.discordLink = t;
  }).catch(() => {
  }), c.signedIn && (qa(), qs(), a.needsSteamLogin || Jr().then(() => {
    c.me && c.me.linked && !c.me.prompted && (c.onboard = !0);
  }));
}
const fa = Ut({ profiles: [], activeId: null });
let Cr = null;
function qs() {
  return Cr || (Cr = (async () => {
    try {
      const a = await ka("account:list");
      a?.profiles && (fa.profiles = a.profiles, fa.activeId = a.activeId);
    } catch {
    }
  })().finally(() => {
    Cr = null;
  }), Cr);
}
async function Di(a) {
  return await ka("account:switch", a) ? (c.steamId = a, c.back = c.backScroll = null, c.librarySession = {}, c.games = [], c.favorites = [], c.hidden = [], c.collections = {}, c.view = "home", c.gameId = null, await qs(), qa(), Jr(), mt("Switched account."), !0) : !1;
}
async function Ni() {
  await ka("account:signOut"), oi++, c.signedIn = !1, c.steamId = "", c.migrate = !1, c.librarySession = {}, c.games = [], c.hidden = [], c.collections = {}, c.favorites = [], c.progress = {}, fa.profiles = [], fa.activeId = null;
}
const zd = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  A: fa,
  S: c,
  api: Ee,
  applySettings: Qr,
  bulk: vi,
  dismissToast: $o,
  game: Rs,
  go: xa,
  goBack: yr,
  init: Jo,
  loadLibrary: qa,
  loadLook: Jr,
  openGame: Aa,
  openPlayer: Ko,
  openWeekly: Wr,
  pick: Hi,
  play: yn,
  pollProgress: Xo,
  refreshAccounts: qs,
  remember: br,
  saveCollections: Ua,
  setLook: Md,
  setProgress: Pi,
  signOutAll: Ni,
  stop: Zo,
  switchAccount: Di,
  toast: mt,
  toggleFavorite: Ur,
  toggleHidden: qi
}, Symbol.toStringTag, { value: "Module" })), cn = (a) => String(a).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"), dl = (a) => /^https:\/\/[^\s"'<>]+$/i.test(a) ? a : "";
function lr(a) {
  let t = cn(a);
  const s = [];
  return t = t.replace(/`([^`]+)`/g, (r, l) => (s.push("<code>" + l + "</code>"), "\0" + (s.length - 1) + "\0")), t = t.replace(/!\[([^\]]*)\]\(([^)\s]+)\)/g, (r, l, o) => {
    const d = dl(o.replace(/&amp;/g, "&"));
    return d ? '<img src="' + cn(d) + '" alt="' + l + '" loading="lazy">' : l;
  }), t = t.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (r, l, o) => {
    const d = dl(o.replace(/&amp;/g, "&"));
    return d ? '<a href="#" data-u="' + cn(d) + '">' + l + "</a>" : l;
  }), t = t.replace(/\*\*([^*]+)\*\*/g, "<b>$1</b>").replace(/(^|[\s(])\*([^*\s][^*]*)\*/g, "$1<i>$2</i>").replace(/(^|[\s(])_([^_\s][^_]*)_(?=[\s).,!?]|$)/g, "$1<i>$2</i>"), t.replace(/\u0000(\d+)\u0000/g, (r, l) => s[+l]);
}
function Cd(a) {
  const t = String(a || "").replace(/\r\n/g, `
`).replace(/^﻿/, ""), s = /^---\n([\s\S]*?)\n---\n?/.exec(t);
  if (!s) return { meta: {}, body: t };
  const r = {};
  for (const l of s[1].split(`
`)) {
    const o = /^([A-Za-z_][\w-]*):\s*(.*)$/.exec(l);
    o && (r[o[1]] = o[2].replace(/^(["'])(.*)\1$/, "$2"));
  }
  return { meta: r, body: t.slice(s[0].length) };
}
function ul(a) {
  const t = String(a || "").replace(/\r\n/g, `
`).split(`
`), s = [];
  let r = 0;
  for (; r < t.length; ) {
    const l = t[r], o = l.trim();
    if (!o) {
      r++;
      continue;
    }
    if (/^```/.test(o)) {
      const p = [];
      for (r++; r < t.length && !/^```/.test(t[r].trim()); ) p.push(t[r++]);
      r++, s.push({ t: "code", text: cn(p.join(`
`)) });
      continue;
    }
    if (/^-{3,}$|^\*{3,}$/.test(o)) {
      s.push({ t: "hr" }), r++;
      continue;
    }
    const d = /^(#{1,4})\s+(.*)$/.exec(o);
    if (d) {
      s.push({ t: "h", level: d[1].length, html: lr(d[2]) }), r++;
      continue;
    }
    const f = /^!\[([^\]]*)\]\((https:\/\/[^)\s]+)\)\s*$/.exec(o);
    if (f) {
      s.push({ t: "img", alt: f[1], src: f[2] }), r++;
      continue;
    }
    if (/^>/.test(o)) {
      const p = [];
      for (; r < t.length && /^>/.test(t[r].trim()); ) p.push(t[r++].trim().replace(/^>\s?/, ""));
      let g = "";
      const _ = /^\[!(NOTE|TIP|WARNING|IMPORTANT)\]$/i.exec(p[0] || "");
      _ && (g = _[1].toLowerCase(), p.shift()), s.push({ t: "quote", kind: g, html: p.map(lr).join("<br>") });
      continue;
    }
    if (/^\|.*\|$/.test(o) && r + 1 < t.length && /^\|[\s:|-]+\|$/.test(t[r + 1].trim())) {
      const p = (y) => y.trim().replace(/^\||\|$/g, "").split("|").map((b) => lr(b.trim())), g = p(o);
      r += 2;
      const _ = [];
      for (; r < t.length && /^\|.*\|$/.test(t[r].trim()); ) _.push(p(t[r++]));
      s.push({ t: "table", head: g, rows: _ });
      continue;
    }
    if (/^[-*]\s+/.test(o)) {
      const p = [];
      for (; r < t.length && /^\s*[-*]\s+/.test(t[r]); ) p.push(lr(t[r++].replace(/^\s*[-*]\s+/, "")));
      s.push({ t: "ul", items: p });
      continue;
    }
    if (/^\d+[.)]\s+/.test(o)) {
      const p = [];
      for (; r < t.length && /^\s*\d+[.)]\s+/.test(t[r]); ) p.push(lr(t[r++].replace(/^\s*\d+[.)]\s+/, "")));
      s.push({ t: "ol", items: p });
      continue;
    }
    if (o[0] === "<") {
      r++;
      continue;
    }
    const h = [o];
    for (r++; r < t.length && t[r].trim() && !/^(#{1,4}\s|>|```|[-*]\s|\d+[.)]\s|!\[|\||-{3,}$)/.test(t[r].trim()); ) h.push(t[r++].trim());
    s.push({ t: "p", html: lr(h.join(" ")) });
  }
  return s;
}
var Ed = /* @__PURE__ */ Ci('<svg viewBox="0 -15 126.644 126" fill="currentColor" aria-hidden="true"><path d="M81.15,0c-1.2376,2.1973-2.3489,4.4704-3.3591,6.794-9.5975-1.4396-19.3718-1.4396-28.9945,0-.985-2.3236-2.1216-4.5967-3.3591-6.794-9.0166,1.5407-17.8059,4.2431-26.1405,8.0568C2.779,32.5304-1.6914,56.3725.5312,79.8863c9.6732,7.1476,20.5083,12.603,32.0505,16.0884,2.6014-3.4854,4.8998-7.1981,6.8698-11.0623-3.738-1.3891-7.3497-3.1318-10.8098-5.1523.9092-.6567,1.7932-1.3386,2.6519-1.9953,20.281,9.547,43.7696,9.547,64.0758,0,.8587.7072,1.7427,1.3891,2.6519,1.9953-3.4601,2.0457-7.0718,3.7632-10.835,5.1776,1.97,3.8642,4.2683,7.5769,6.8698,11.0623,11.5419-3.4854,22.3769-8.9156,32.0509-16.0631,2.626-27.2771-4.496-50.9172-18.817-71.8548C98.9811,4.2684,90.1918,1.5659,81.1752.0505l-.0252-.0505ZM42.2802,65.4144c-6.2383,0-11.4159-5.6575-11.4159-12.6535s4.9755-12.6788,11.3907-12.6788,11.5169,5.708,11.4159,12.6788c-.101,6.9708-5.026,12.6535-11.3907,12.6535ZM84.3576,65.4144c-6.2637,0-11.3907-5.6575-11.3907-12.6535s4.9755-12.6788,11.3907-12.6788,11.4917,5.708,11.3906,12.6788c-.101,6.9708-5.026,12.6535-11.3906,12.6535Z"></path></svg>'), Ad = /* @__PURE__ */ Ci('<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path></path></svg>');
function ge(a, t) {
  let s = pt(t, "size", 3, 20), r = pt(t, "stroke", 3, 1.8);
  const l = {
    right: "m9 5 7 7-7 7",
    info: "M12 11v6M12 7h.01M12 21a9 9 0 100-18 9 9 0 000 18z",
    ext: "M13 5h6v6M19 5l-9 9M10 5H5v14h14v-5",
    list: "M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01",
    rows: "M4 5h16v5H4zM4 14h16v5H4z",
    bell: "M18 8a6 6 0 00-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M9 20a3 3 0 006 0",
    home: "M3 10.5L12 3l9 7.5V20a1 1 0 01-1 1h-5v-6.5H9V21H4a1 1 0 01-1-1z",
    pulse: "M2 12h5l3-9 4 18 3-9h5",
    chart: "M5 20V11M12 20V4M19 20v-6",
    users: "M9 11a3.5 3.5 0 100-7 3.5 3.5 0 000 7zM2.5 20c0-3.3 2.9-5.5 6.5-5.5s6.5 2.2 6.5 5.5M16 4.3a3.5 3.5 0 010 6.4M18.5 14.8c1.9.7 3 2.4 3 5.2",
    pencil: "M4 20h4L19.5 8.5a2.1 2.1 0 00-3-3L5 17l-1 3zM14.5 7.5l3 3",
    reload: "M20.5 11v5a4.5 4.5 0 01-4.5 4.5H8A4.5 4.5 0 013.5 16V8A4.5 4.5 0 018 3.5h5M10.5 1l3 2.5-3 2.5",
    userplus: "M9 11a4 4 0 100-8 4 4 0 000 8zM2.5 20c0-3.5 2.9-6 6.5-6s6.5 2.5 6.5 6M19 8v6M16 11h6",
    copy: "M9 9h10a1 1 0 011 1v10a1 1 0 01-1 1H9a1 1 0 01-1-1V10a1 1 0 011-1zM5 15H4a1 1 0 01-1-1V4a1 1 0 011-1h10a1 1 0 011 1v1",
    shuffle: "M16 3h5v5M21 3l-6.5 6.5M4 20l16-16M4 4l5 5M21 16v5h-5M21 21l-5.5-5.5",
    sync: "M20.5 12A8.5 8.5 0 016.4 18.3M3.5 12a8.5 8.5 0 0114.1-6.3M18 2.5v4h-4M6 21.5v-4h4",
    plusbox: "M5 3h14a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2zM12 8v8M8 12h8",
    up: "M6 14l6-6 6 6",
    download: "M12 4v11M7.5 10.5L12 15l4.5-4.5M5 19.5h14",
    down: "M6 10l6 6 6-6",
    image: "M4 5h16v14H4zM4 16l5-5 4 4 3-3 4 4M9 9.5h.01",
    eyeoff: "M3 3l18 18M10.6 6.2A9.8 9.8 0 0112 6c5 0 8.5 4.2 9.5 6-.5 1-1.6 2.5-3.2 3.8M6.4 7.6C4.3 9 2.9 10.9 2.5 12c1 1.8 4.5 6 9.5 6 1.4 0 2.7-.3 3.8-.8M9.9 10a3 3 0 004 4",
    more: "M5 12h.01M12 12h.01M19 12h.01",
    send: "M22 2L11 13M22 2l-7 20-4-9-9-4z",
    library: "M4 4.5h5v15H4zM11 4.5h3v15h-3zM16.4 5.4l2.9-.8 3.1 14.1-2.9.8z",
    news: "M4 5h12.5v14H6a2 2 0 01-2-2zM16.5 8.5H20v8.5a2 2 0 01-2 2M7.5 9h5M7.5 13h5",
    user: "M12 12.5a4.5 4.5 0 100-9 4.5 4.5 0 000 9zM4.5 21a7.5 7.5 0 0115 0",
    cog: "M12 15a3 3 0 100-6 3 3 0 000 6zM19.4 15a1.7 1.7 0 00.3 1.8l.1.1a2 2 0 11-2.8 2.8l-.1-.1a1.7 1.7 0 00-1.8-.3 1.7 1.7 0 00-1 1.5V21a2 2 0 11-4 0v-.1a1.7 1.7 0 00-1.1-1.5 1.7 1.7 0 00-1.8.3l-.1.1a2 2 0 11-2.8-2.8l.1-.1a1.7 1.7 0 00.3-1.8 1.7 1.7 0 00-1.5-1H3a2 2 0 110-4h.1a1.7 1.7 0 001.5-1.1 1.7 1.7 0 00-.3-1.8l-.1-.1a2 2 0 112.8-2.8l.1.1a1.7 1.7 0 001.8.3H9a1.7 1.7 0 001-1.5V3a2 2 0 114 0v.1a1.7 1.7 0 001 1.5 1.7 1.7 0 001.8-.3l.1-.1a2 2 0 112.8 2.8l-.1.1a1.7 1.7 0 00-.3 1.8V9a1.7 1.7 0 001.5 1H21a2 2 0 110 4h-.1a1.7 1.7 0 00-1.5 1z",
    play: "M7 4.5v15l13-7.5z",
    stop: "M7 7h10v10H7z",
    star: "M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.9L12 16.9 6.8 19.7l1-5.9L3.5 9.7l5.9-.8z",
    lock: "M7 11V8a5 5 0 0110 0v3M6 11h12a1 1 0 011 1v8a1 1 0 01-1 1H6a1 1 0 01-1-1v-8a1 1 0 011-1z",
    back: "M15 5l-7 7 7 7",
    plus: "M12 5v14M5 12h14",
    search: "M11 18a7 7 0 100-14 7 7 0 000 14zM20 20l-4-4",
    dice: "M5 4h14a1 1 0 011 1v14a1 1 0 01-1 1H5a1 1 0 01-1-1V5a1 1 0 011-1zM8.5 8.5h.01M15.5 8.5h.01M12 12h.01M8.5 15.5h.01M15.5 15.5h.01",
    folder: "M3 6.5a1.5 1.5 0 011.5-1.5H9l2 2.5h8.5A1.5 1.5 0 0121 9v9a1.5 1.5 0 01-1.5 1.5h-15A1.5 1.5 0 013 18z",
    check: "M5 12.5l4.5 4.5L19 7.5",
    x: "M6 6l12 12M18 6L6 18",
    clock: "M12 21a9 9 0 100-18 9 9 0 000 18zM12 7v5l3 2",
    trophy: "M8 4h8v6a4 4 0 01-8 0zM8 6H4.5a2.5 2.5 0 002.7 3.5M16 6h3.5a2.5 2.5 0 01-2.7 3.5M12 14v4M8.5 20h7",
    download: "M12 4v11M7.5 10.5L12 15l4.5-4.5M5 19.5h14",
    layers: "M12 3l9 5-9 5-9-5zM3 13l9 5 9-5M3 17.5l9 5 9-5",
    ext: "M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 01-1 1H5a1 1 0 01-1-1V7a1 1 0 011-1h5",
    refresh: "M20 11a8 8 0 00-14-4.5L4 9M4 4v5h5M4 13a8 8 0 0014 4.5L20 15M20 20v-5h-5",
    sliders: "M4 7h9M17 7h3M4 17h3M11 17h9M15 4v6M9 14v6",
    bolt: "M13 3L5 13.5h6L10 21l8-10.5h-6z",
    grid: "M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z",
    eye: "M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12zM12 14.5a2.5 2.5 0 100-5 2.5 2.5 0 000 5z",
    logout: "M10 4H5a1 1 0 00-1 1v14a1 1 0 001 1h5M15 8l4 4-4 4M19 12H9"
  };
  var o = Kt(), d = Te(o);
  {
    var f = (p) => {
      var g = Ed();
      z(() => {
        Le(g, "width", s()), Le(g, "height", s());
      }), v(p, g);
    }, h = (p) => {
      var g = Ad(), _ = C(g);
      z(() => {
        Le(g, "width", s()), Le(g, "height", s()), Le(g, "stroke-width", r()), Le(_, "d", l[t.name] || ""), Le(_, "fill", t.name === "stop" || t.name === "play" ? "currentColor" : "none");
      }), v(p, g);
    };
    S(d, (p) => {
      t.name === "discord" ? p(f) : p(h, -1);
    });
  }
  v(a, o);
}
const fl = (a, t = Ka) => {
  var s = Kt(), r = Te(s);
  We(r, 17, t, yt, (l, o) => {
    var d = Kt(), f = Te(d);
    {
      var h = (L) => {
        var O = Kt(), J = Te(O);
        {
          var ne = (P) => {
            var N = Td();
            is(N, () => e(o).html, !0), v(P, N);
          }, R = (P) => {
            var N = Id();
            is(N, () => e(o).html, !0), v(P, N);
          };
          S(J, (P) => {
            e(o).level <= 2 ? P(ne) : P(R, -1);
          });
        }
        v(L, O);
      }, p = (L) => {
        var O = Ld();
        is(O, () => e(o).html, !0), v(L, O);
      }, g = (L) => {
        var O = Pd();
        We(O, 21, () => e(o).items, yt, (J, ne) => {
          var R = hl();
          is(R, () => e(ne), !0), v(J, R);
        }), v(L, O);
      }, _ = (L) => {
        var O = qd();
        We(O, 21, () => e(o).items, yt, (J, ne) => {
          var R = hl();
          is(R, () => e(ne), !0), v(J, R);
        }), v(L, O);
      }, y = (L) => {
        var O = Dd(), J = i(O);
        {
          var ne = (P) => {
            var N = Hd(), M = C(N, !0);
            z((Y) => w(M, Y), [
              () => e(o).kind[0].toUpperCase() + e(o).kind.slice(1)
            ]), v(P, N);
          };
          S(J, (P) => {
            e(o).kind && P(ne);
          });
        }
        var R = n(J);
        is(R, () => e(o).html), z(() => Be(O, 1, Jc(e(o).kind), "svelte-u81em")), v(L, O);
      }, b = (L) => {
        var O = Nd(), J = i(O);
        is(J, () => e(o).text, !0), v(L, O);
      }, T = (L) => {
        var O = jd(), J = i(O), ne = n(J);
        {
          var R = (P) => {
            var N = Od(), M = C(N, !0);
            z(() => w(M, e(o).alt)), v(P, N);
          };
          S(ne, (P) => {
            e(o).alt && P(R);
          });
        }
        z(() => {
          Le(J, "src", e(o).src), Le(J, "alt", e(o).alt);
        }), v(L, O);
      }, q = (L) => {
        var O = Wd(), J = i(O), ne = i(J), R = i(ne);
        We(R, 21, () => e(o).head, yt, (N, M) => {
          var Y = Rd();
          is(Y, () => e(M), !0), v(N, Y);
        });
        var P = n(ne);
        We(P, 21, () => e(o).rows, yt, (N, M) => {
          var Y = Bd();
          We(Y, 21, () => e(M), yt, (V, re) => {
            var se = Fd();
            is(se, () => e(re), !0), v(V, se);
          }), v(N, Y);
        }), v(L, O);
      }, I = (L) => {
        var O = Ud();
        v(L, O);
      };
      S(f, (L) => {
        e(o).t === "h" ? L(h) : e(o).t === "p" ? L(p, 1) : e(o).t === "ul" ? L(g, 2) : e(o).t === "ol" ? L(_, 3) : e(o).t === "quote" ? L(y, 4) : e(o).t === "code" ? L(b, 5) : e(o).t === "img" ? L(T, 6) : e(o).t === "table" ? L(q, 7) : e(o).t === "hr" && L(I, 8);
      });
    }
    v(l, d);
  }), v(a, s);
};
var Td = /* @__PURE__ */ u('<h3 class="svelte-u81em"></h3>'), Id = /* @__PURE__ */ u('<h4 class="svelte-u81em"></h4>'), Ld = /* @__PURE__ */ u('<p class="svelte-u81em"></p>'), hl = /* @__PURE__ */ u('<li class="svelte-u81em"></li>'), Pd = /* @__PURE__ */ u('<ul class="svelte-u81em"></ul>'), qd = /* @__PURE__ */ u('<ol class="svelte-u81em"></ol>'), Hd = /* @__PURE__ */ u('<b class="qk svelte-u81em"> </b>'), Dd = /* @__PURE__ */ u("<blockquote><!><!></blockquote>"), Nd = /* @__PURE__ */ u('<pre class="svelte-u81em"><code class="svelte-u81em"></code></pre>'), Od = /* @__PURE__ */ u('<figcaption class="svelte-u81em"> </figcaption>'), jd = /* @__PURE__ */ u('<figure class="svelte-u81em"><img loading="lazy" draggable="false" class="svelte-u81em"/><!></figure>'), Rd = /* @__PURE__ */ u('<th class="svelte-u81em"></th>'), Fd = /* @__PURE__ */ u('<td class="svelte-u81em"></td>'), Bd = /* @__PURE__ */ u("<tr></tr>"), Wd = /* @__PURE__ */ u('<div class="tw svelte-u81em"><table class="svelte-u81em"><thead><tr></tr></thead><tbody></tbody></table></div>'), Ud = /* @__PURE__ */ u('<hr class="svelte-u81em"/>'), Gd = /* @__PURE__ */ u('<span class="faint"> </span>'), Yd = /* @__PURE__ */ u('<div class="skel" style="height:14px;width:80%"></div><div class="skel" style="height:14px;width:92%;margin-top:10px"></div><div class="skel" style="height:14px;width:60%;margin-top:10px"></div>', 1), Vd = /* @__PURE__ */ u('<p class="muted">Could not load this post. Check your connection and try again.</p>'), $d = /* @__PURE__ */ u('<div class="notes post svelte-u81em"><!></div>'), Kd = /* @__PURE__ */ u('<div class="skel" style="height:14px;width:70%"></div><div class="skel" style="height:14px;width:90%;margin-top:10px"></div>', 1), Xd = /* @__PURE__ */ u('<p class="muted">Could not load the full notes. Read them on GitHub.</p>'), Zd = /* @__PURE__ */ u('<div class="sec svelte-u81em"><h3 class="svelte-u81em">Everything in this release</h3> <!></div>'), Jd = /* @__PURE__ */ u('<div class="notes svelte-u81em"><!></div>'), Qd = /* @__PURE__ */ u('<div class="foot svelte-u81em"><button class="btn"><!>Open on GitHub</button></div>'), eu = /* @__PURE__ */ u('<div class="zoom svelte-u81em" role="presentation"><img alt="" draggable="false" class="svelte-u81em"/></div>'), tu = /* @__PURE__ */ u('<div class="back svelte-u81em" role="presentation"><div class="panel svelte-u81em" role="dialog" aria-modal="true" tabindex="-1"><div class="inner svelte-u81em"><div class="top svelte-u81em"><div class="meta svelte-u81em"><span class="tag svelte-u81em"> </span><!></div> <button class="btn icon sm x" aria-label="Close"><!></button></div> <h2 class="svelte-u81em"> </h2> <!> <!> <!> <!> <!></div></div></div> <!>', 1);
function Qo(a, t) {
  St(t, !0);
  const s = ss(() => t.item);
  let r, l, o, d = /* @__PURE__ */ K(null), f = /* @__PURE__ */ K(Ut(s.body || "")), h = /* @__PURE__ */ K(Ut(!s.body && !!s.file)), p = /* @__PURE__ */ K(!!s.release), g = /* @__PURE__ */ K(!1), _ = /* @__PURE__ */ K(""), y = !1;
  const b = wa(), T = /* @__PURE__ */ x(() => ul(e(f))), q = /* @__PURE__ */ x(() => ul(e(d) && e(d).body || "")), I = /* @__PURE__ */ x(() => e(d) && e(d).url || (t.item.release ? "https://github.com/imnotfisy/SteamLite/releases/tag/" + t.item.release : "")), L = /* @__PURE__ */ x(() => t.item.date ? new Date(t.item.date).toLocaleString(void 0, { dateStyle: "long", timeStyle: "short" }) : ""), O = "cubic-bezier(.16, 1, .3, 1)";
  function J(Z) {
    const W = r.getBoundingClientRect(), ve = t.rect.width / W.width, me = t.rect.left - W.left, Me = t.rect.top - W.top, le = Math.max(0, W.height - t.rect.height / ve);
    r.style.transformOrigin = "top left";
    const ze = [
      {
        transform: `translate(${me}px, ${Me}px) scale(${ve})`,
        clipPath: `inset(0px 0px ${le}px 0px round ${14 / ve}px)`
      },
      {
        transform: "none",
        clipPath: "inset(0px 0px 0px 0px round 24px)"
      }
    ];
    return r.animate(Z ? [...ze].reverse() : ze, {
      duration: Z ? 420 : 680,
      easing: Z ? "cubic-bezier(.7, 0, .84, 0)" : O,
      fill: "both"
    }).finished;
  }
  function ne() {
    if (!y) {
      if (y = !0, b) return t.onclose();
      [...l.children].forEach((Z) => Z.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 140, fill: "both" })), o.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 420, delay: 60, fill: "both" }), J(!0).then(() => t.onclose());
    }
  }
  ga(() => {
    b || (o.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 480, fill: "both" }), J(!1), [...l.children].forEach((W, ve) => W.animate(
      [
        { opacity: 0, transform: "translateY(20px)" },
        { opacity: 1, transform: "none" }
      ],
      {
        duration: 560,
        delay: 220 + ve * 70,
        easing: O,
        fill: "both"
      }
    ))), t.item.file && !t.item.body && Ee("news:post", t.item.file).then((W) => {
      W ? m(f, Cd(W).body, !0) : m(g, !0), m(h, !1);
    }).catch(() => {
      m(g, !0), m(h, !1);
    }), t.item.release && Ee("news:release", t.item.release).then((W) => {
      m(d, W, !0), m(p, !1);
    }).catch(() => m(p, !1));
    const Z = (W) => {
      W.key === "Escape" && (e(_) ? m(_, "") : ne());
    };
    return addEventListener("keydown", Z), r.focus(), () => removeEventListener("keydown", Z);
  });
  const R = (Z) => {
    const W = Z.target.closest && Z.target.closest("a[data-u]");
    if (W) {
      Z.preventDefault(), Ee("app:openUrl", W.dataset.u);
      return;
    }
    const ve = Z.target.closest && Z.target.closest("img");
    ve && ve.src && m(_, ve.src, !0);
  };
  var P = tu(), N = Te(P), M = i(N), Y = i(M), V = i(Y), re = i(V), se = i(re), $ = C(se, !0), E = n(se);
  {
    var D = (Z) => {
      var W = Gd(), ve = C(W, !0);
      z(() => w(ve, e(L))), v(Z, W);
    };
    S(E, (Z) => {
      e(L) && Z(D);
    });
  }
  var X = n(re, 2), H = i(X);
  ge(H, { name: "x", size: 16 });
  var G = n(V, 2), F = C(G, !0), U = n(G, 2);
  {
    var de = (Z) => {
      var W = Yd();
      v(Z, W);
    }, ye = (Z) => {
      var W = Vd();
      v(Z, W);
    };
    S(U, (Z) => {
      e(h) ? Z(de) : e(g) && Z(ye, 1);
    });
  }
  var Se = n(U, 2);
  {
    var be = (Z) => {
      var W = $d(), ve = i(W);
      fl(ve, () => e(T)), k("click", W, R), v(Z, W);
    };
    S(Se, (Z) => {
      e(T).length && Z(be);
    });
  }
  var pe = n(Se, 2);
  {
    var Q = (Z) => {
      var W = Zd(), ve = n(i(W), 2);
      {
        var me = (le) => {
          var ze = Kd();
          v(le, ze);
        }, Me = (le) => {
          var ze = Xd();
          v(le, ze);
        };
        S(ve, (le) => {
          e(p) ? le(me) : e(d) || le(Me, 1);
        });
      }
      v(Z, W);
    };
    S(pe, (Z) => {
      t.item.release && Z(Q);
    });
  }
  var j = n(pe, 2);
  {
    var A = (Z) => {
      var W = Jd(), ve = i(W);
      fl(ve, () => e(q)), k("click", W, R), v(Z, W);
    };
    S(j, (Z) => {
      e(q).length && Z(A);
    });
  }
  var ie = n(j, 2);
  {
    var we = (Z) => {
      var W = Qd(), ve = i(W), me = i(ve);
      ge(me, { name: "ext", size: 16 }), k("click", ve, () => Ee("app:openUrl", e(I))), v(Z, W);
    };
    S(ie, (Z) => {
      e(I) && Z(we);
    });
  }
  Xt(Y, (Z) => l = Z, () => l), Xt(M, (Z) => r = Z, () => r), Xt(N, (Z) => o = Z, () => o);
  var B = n(N, 2);
  {
    var ae = (Z) => {
      var W = eu(), ve = C(W);
      z(() => Le(ve, "src", e(_))), k("click", W, () => m(_, "")), v(Z, W);
    };
    S(B, (Z) => {
      e(_) && Z(ae);
    });
  }
  z(() => {
    Le(M, "aria-label", t.item.title), xt(Y, t.item.release ? "min-height: min(520px, calc(100vh - 140px))" : ""), w($, t.item.tag), w(F, t.item.title);
  }), k("click", N, ne), k("click", M, (Z) => Z.stopPropagation()), k("keydown", M, () => {
  }), k("click", X, ne), v(a, P), Mt();
}
Nt(["click", "keydown"]);
const au = [
  "https://cdn.cloudflare.steamstatic.com/steam/apps/",
  "https://cdn.akamai.steamstatic.com/steam/apps/",
  "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/",
  "https://steamcdn-a.akamaihd.net/steam/apps/"
], Es = (a, t) => a.original ? [/600x900/.test(t) ? a.cover : a.banner] : a.nonSteam ? [a.cover] : au.map((s) => s + a.id + "/" + t), ev = {
  capsule: (a) => Es(a, "library_600x900.jpg")[0],
  header: (a) => Es(a, "header.jpg")[0],
  hero: (a) => Es(a, "library_hero.jpg")[0],
  // every address worth trying for a kind of picture, best first (the store's own capsule pictures come last: they exist for games with no library art)
  list(a, t) {
    if (a.original) return [t === "capsule" ? a.cover : a.banner].filter(Boolean);
    if (a.nonSteam) return a.cover ? [a.cover] : [];
    const s = Es(a, "library_600x900.jpg"), r = Es(a, "header.jpg"), l = Es(a, "library_hero.jpg"), o = Es(a, "capsule_616x353.jpg").concat(Es(a, "capsule_467x181.jpg").slice(0, 2), Es(a, "library_header.jpg").slice(0, 2));
    return t === "hero" ? [...l, ...r, ...o] : t === "header" ? [...r, ...o] : [...s, ...r, ...o];
  }
};
function ya(a) {
  if (!a) return "0 min";
  const t = Math.round(a / 60);
  if (t < 60) return t + " min";
  const s = a / 3600;
  return (s < 10 ? s.toFixed(1) : Math.round(s)) + " h";
}
const da = (a) => (a.steamMinutes || 0) * 60 + (a.seconds || 0);
function Gr(a) {
  if (!a) return "Never";
  const t = Math.floor((Date.now() - a) / 864e5);
  if (t <= 0) return "Today";
  if (t === 1) return "Yesterday";
  if (t < 30) return t + " days ago";
  if (t < 365) {
    const r = Math.floor(t / 30);
    return r + (r === 1 ? " month ago" : " months ago");
  }
  const s = Math.floor(t / 365);
  return s + (s === 1 ? " year ago" : " years ago");
}
function $a(a) {
  if (!a) return "";
  const t = ["B", "KB", "MB", "GB", "TB"];
  let s = 0;
  for (; a >= 1024 && s < 4; )
    a /= 1024, s++;
  return (a >= 10 || s === 0 ? Math.round(a) : a.toFixed(1)) + " " + t[s];
}
function wn(a) {
  return new Date(a * 1e3).toLocaleDateString(void 0, { month: "short", day: "numeric", year: "numeric" });
}
const su = (a) => String(a).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"), Rn = (a) => su(a).replace(/`([^`]+)`/g, "<code>$1</code>").replace(/\*\*([^*]+)\*\*/g, "<b>$1</b>").replace(/(^|[\s(])\*([^*\s][^*]*)\*/g, "$1<i>$2</i>").replace(/\[([^\]]+)\]\((https:\/\/[^)\s]+)\)/g, '<a href="#" data-u="$2">$1</a>');
function ru(a) {
  const t = [];
  for (const s of String(a || "").replace(/\r/g, "").split(`
`)) {
    const r = s.trim().replace(/^>\s?/, "").trim();
    if (!r || /^-{3,}$/.test(r) || r[0] === "<") continue;
    const l = /^!\[([^\]]*)\]\((https:\/\/[^)\s]+)\)$/.exec(r), o = /^#{1,4}\s+(.*)/.exec(r), d = /^[-*]\s+(.*)/.exec(r);
    l ? t.push({ t: "img", alt: l[1], src: l[2] }) : o ? t.push({ t: "h", html: Rn(o[1]) }) : d ? t.push({ t: "li", html: Rn(d[1]) }) : t.push({ t: "p", html: Rn(r) });
  }
  return t;
}
const Oi = { xmas: { from: new Date(2026, 11, 1, 0, 0, 0), to: new Date(2027, 0, 1, 23, 59, 59), hiddenBefore: !0, startText: "Starts Dec 1", endText: "Ended Jan 1", endedDescription: "The Christmas theme comes back next December." }, gta6: { from: new Date(2026, 10, 15, 0, 0, 0), to: new Date(2026, 10, 27, 23, 59, 59), everyLaunch: !0, startText: "Starts Nov 15", endText: "Ended Nov 27", endedDescription: "The 'GTA 6' theme will return when the game releases for the PC platform, or when it's available on Steam." } }, ji = () => typeof window < "u" && window.__slNow ? new Date(window.__slNow) : /* @__PURE__ */ new Date();
function ci(a) {
  const t = Oi[a];
  if (!t) return { open: !0, note: "" };
  const s = ji();
  return s < t.from ? { open: !1, note: t.startText } : s > t.to ? { open: !1, note: t.endText, text: t.endedDescription } : { open: !0, note: "" };
}
const vr = (a) => ci(a).open, nu = (a) => {
  const t = Oi[a];
  return !(t && t.hiddenBefore && ji() < t.from);
}, iu = { gta6: "GTA 6", xmas: "Christmas" };
function lu(a = 5) {
  const t = ji();
  let s = null;
  for (const [r, l] of Object.entries(Oi)) {
    if (t < l.from || t > l.to) continue;
    const o = (l.to - t) / 864e5;
    o > a && !l.everyLaunch || (!s || o < s.left) && (s = { id: r, left: o, everyLaunch: !!l.everyLaunch, name: iu[r] || r, daysLeft: Math.max(0, Math.ceil(o)), endText: l.to.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" }) });
  }
  return s;
}
const Fn = /* @__PURE__ */ new Map(), Ri = "#8D99AE", ou = (a) => `hsl(${[...String(a)].reduce((s, r) => s + r.charCodeAt(0) * 7, 0) % 360} 70% 62%)`;
function vu(a) {
  return new Promise((t) => {
    const s = new Image();
    s.crossOrigin = "anonymous", s.onload = () => {
      try {
        const r = document.createElement("canvas");
        r.width = 24, r.height = 14;
        const l = r.getContext("2d", { willReadFrequently: !0 });
        l.drawImage(s, 0, 0, 24, 14);
        const o = l.getImageData(0, 0, 24, 14).data;
        let d = 0, f = 0, h = 0, p = 0;
        for (let y = 0; y < o.length; y += 4) {
          const b = Math.max(o[y], o[y + 1], o[y + 2]), T = Math.min(o[y], o[y + 1], o[y + 2]), q = b ? (b - T) / b : 0, I = q * q * (0.3 + b / 255) + 0.01;
          d += o[y] * I, f += o[y + 1] * I, h += o[y + 2] * I, p += I;
        }
        d /= p, f /= p, h /= p;
        const g = Math.max(d, f, h), _ = g < 150 ? 190 / g : 1;
        t(`rgb(${Math.min(255, d * _) | 0} ${Math.min(255, f * _) | 0} ${Math.min(255, h * _) | 0})`);
      } catch {
        t(null);
      }
    }, s.onerror = () => t(null), s.src = a;
  });
}
async function cu(a) {
  if (!a) return Ri;
  if (Fn.has(a.id)) return Fn.get(a.id);
  let t = a.nonSteam && !a.cover ? null : await vu(ev.header(a));
  return t = t || ou(a.name), Fn.set(a.id, t), t;
}
function tv(a) {
  const t = document.documentElement.style;
  document.documentElement.dataset.accent === "fixed" || !a ? t.removeProperty("--glow") : t.setProperty("--glow", a);
}
let di = 0;
async function av(a) {
  const t = ++di;
  if (document.documentElement.dataset.performance === "1") return Ri;
  const s = await cu(a);
  return di === t && tv(s), s;
}
const du = () => {
  ++di, tv(Ri);
};
function Vs(a, t) {
  const s = (r) => {
    r.key === "Escape" && (r.stopPropagation(), t());
  };
  return window.addEventListener("keydown", s, !0), { destroy() {
    window.removeEventListener("keydown", s, !0);
  } };
}
function uu(a) {
  const t = (s) => {
    Math.abs(s.deltaY) > Math.abs(s.deltaX) && a.scrollWidth > a.clientWidth && s.shiftKey && (a.scrollLeft += s.deltaY, s.preventDefault());
  };
  return a.addEventListener("wheel", t, { passive: !1 }), { destroy() {
    a.removeEventListener("wheel", t);
  } };
}
function va(a) {
  if (wa()) return {};
  a.classList.add("rv");
  const t = new IntersectionObserver((s) => {
    for (const r of s) r.isIntersecting && (a.classList.add("in"), t.disconnect());
  }, { root: a.closest("main"), threshold: 0.06, rootMargin: "0px 0px -4% 0px" });
  return t.observe(a), { destroy() {
    t.disconnect();
  } };
}
const pl = /* @__PURE__ */ new WeakMap(), sv = [{ scale: "1" }, { scale: ".964", offset: 0.26 }, { scale: "1.009", offset: 0.72 }, { scale: "1" }], fu = sv.map((a, t) => ({ ...a, filter: t === 1 ? "blur(.8px)" : "none" }));
function hu(a) {
  const t = a.getBoundingClientRect(), s = t.left + t.width / 2, r = t.top + t.height / 2;
  for (let l = 0; l < 9; l++) {
    const o = document.createElement("i"), d = Math.PI * 2 * l / 9 + Math.random() * 0.4, f = 20 + Math.random() * 16;
    o.className = "spark", o.style.transform = "translate(" + s + "px," + r + "px)", document.body.appendChild(o), o.animate([{ transform: "translate(" + s + "px," + r + "px) scale(1)", opacity: 1 }, { transform: "translate(" + (s + Math.cos(d) * f) + "px," + (r + Math.sin(d) * f) + "px) scale(0)", opacity: 0 }], { duration: 520 + Math.random() * 200, easing: "cubic-bezier(.2,.8,.2,1)" }).finished.then(() => o.remove(), () => o.remove());
  }
}
function pu() {
  const a = (t) => {
    if (t.button !== 0 || wa()) return;
    const s = t.target.closest?.('button, [role="button"]');
    if (!s || s.matches(':disabled,[aria-disabled="true"],[role="switch"]')) return;
    !gs() && s.getAttribute("aria-label") === "Add to favorites" && hu(s);
    const r = s.matches(".gc, [data-pad-card]") ? s.firstElementChild : s.matches("nav.left button") ? s.querySelector(".glyph") : s;
    r && (pl.get(r)?.cancel(), pl.set(r, r.animate(gs() ? sv : fu, { duration: gs() ? 225 : 370, easing: "cubic-bezier(.25,.62,.3,1)" })));
  };
  return document.addEventListener("pointerdown", a, !0), () => document.removeEventListener("pointerdown", a, !0);
}
function rv(a) {
  let t = a.scrollLeft, s = t, r = 0, l = 0;
  const o = () => {
    cancelAnimationFrame(r), r = 0, t = s = a.scrollLeft;
  };
  function d(p) {
    const g = Math.max(1, Math.min(50, p - l));
    if (l = p, s = Math.max(0, Math.min(a.scrollWidth - a.clientWidth, s)), wa() || document.hidden) {
      a.scrollLeft = s, o();
      return;
    }
    if (t += (s - t) * (1 - Math.exp(-g / 85)), Math.abs(s - t) < 0.55) {
      a.scrollLeft = s, o();
      return;
    }
    a.scrollLeft = t, r = requestAnimationFrame(d);
  }
  function f(p) {
    r || (t = a.scrollLeft, l = performance.now()), s = Math.max(0, Math.min(a.scrollWidth - a.clientWidth, p)), r || (r = requestAnimationFrame(d));
  }
  function h(p) {
    if (p.ctrlKey || p.defaultPrevented) return;
    const g = p.shiftKey || Math.abs(p.deltaX) > Math.abs(p.deltaY) ? p.shiftKey ? p.deltaY : p.deltaX : p.deltaY, _ = a.scrollWidth - a.clientWidth;
    if (_ <= 0 || g < 0 && s <= 0 || g > 0 && s >= _) return;
    const y = p.deltaMode === 1 ? 24 : p.deltaMode === 2 ? a.clientWidth : 1;
    p.preventDefault(), f(s + g * y);
  }
  return a.__seekHorizontal = f, a.addEventListener("wheel", h, { passive: !1 }), a.addEventListener("pointerdown", o), a.addEventListener("keydown", o), { destroy() {
    o(), delete a.__seekHorizontal, a.removeEventListener("wheel", h), a.removeEventListener("pointerdown", o), a.removeEventListener("keydown", o);
  } };
}
const tr = /* @__PURE__ */ new Set();
let ui = 0, fi = 0;
function nv(a) {
  const t = Math.min(0.033, Math.max(1e-3, (a - fi) / 1e3));
  fi = a;
  const s = Math.ceil(t / 8e-3), r = t / s;
  for (const l of [...tr]) {
    for (let o = 0; o < s; o++) {
      const d = (-l.k * (l.x - l.t) - l.c * l.v) / l.m;
      l.v += d * r, l.x += l.v * r;
    }
    Math.abs(l.x - l.t) < l.eps && Math.abs(l.v) < l.eps * 8 && (l.x = l.t, l.v = 0, tr.delete(l)), l.fire();
  }
  ui = tr.size ? requestAnimationFrame(nv) : 0;
}
function ml() {
  ui || (fi = performance.now(), ui = requestAnimationFrame(nv));
}
class Is {
  constructor(t = 0, { k: s = 170, c: r = 20, m: l = 1, eps: o = 0.01 } = {}) {
    this.x = t, this.t = t, this.v = 0, this.k = s, this.c = r, this.m = l, this.eps = o, this.fns = /* @__PURE__ */ new Set();
  }
  on(t) {
    return this.fns.add(t), () => this.fns.delete(t);
  }
  fire() {
    for (const t of this.fns) t(this.x, this.v);
  }
  to(t) {
    return this.t = t, tr.add(this), ml(), this;
  }
  set(t) {
    return this.x = this.t = t, this.v = 0, tr.delete(this), this.fire(), this;
  }
  push(t) {
    return this.v += t, tr.add(this), ml(), this;
  }
  // a kick
  get settled() {
    return !tr.has(this);
  }
}
function mu(a, t = 8.5, s = 10.5) {
  return a <= 0 ? 0 : a >= 1 ? 1 : 1 - Math.exp(-t * a) * Math.cos(s * a);
}
function iv(a, { duration: t = 950, delay: s = 0 } = {}) {
  return {
    delay: s,
    duration: t,
    css: (r) => {
      const l = mu(r), o = 1 - l;
      return "opacity:" + Math.min(1, r * 2.4) + ";transform:translateY(" + (o * 54).toFixed(2) + "px) scale(" + (1 - o * 0.05).toFixed(4) + "," + (1 + o * 0.018).toFixed(4) + ");transform-origin:50% 100%;";
    }
  };
}
function lv(a) {
  const t = new Is(a.scrollTop, { k: 140, c: 25, eps: 0.05 }), s = () => Math.max(0, a.scrollHeight - a.clientHeight), r = () => a.querySelector(".stretch"), l = () => matchMedia("(prefers-reduced-motion: reduce)").matches || document.documentElement.dataset.motion === "reduced" || document.documentElement.dataset.gaming === "1";
  let o = 0;
  const d = (g, _) => {
    const y = s(), b = Math.max(0, Math.min(y, g)), T = g - b;
    Math.abs(a.scrollTop - b) > 0.4 && (a.scrollTop = b);
    const q = r();
    if (!q) return;
    if (Math.abs(T) < 0.25) {
      q.style.getPropertyValue("--pull") && (q.style.removeProperty("--pull"), q.style.removeProperty("--grow"), q.style.removeProperty("--origin"));
      return;
    }
    const I = Math.sign(T) * Math.min(160, Math.abs(T) * 0.5), L = 1 + Math.min(0.045, Math.abs(T) / 2600);
    q.style.setProperty("--origin", T < 0 ? "50% 0%" : "50% 100%"), q.style.setProperty("--pull", (-I).toFixed(2) + "px"), q.style.setProperty("--grow", L.toFixed(4));
  };
  t.on(d);
  const f = (g) => {
    if (g.ctrlKey || g.shiftKey || g.defaultPrevented || Math.abs(g.deltaX) > Math.abs(g.deltaY)) return;
    let _ = g.target;
    for (; _ && _ !== a; _ = _.parentElement) {
      if (_.tagName === "TEXTAREA") return;
      const I = getComputedStyle(_).overflowY;
      if ((I === "auto" || I === "scroll") && _.scrollHeight > _.clientHeight + 1) return;
    }
    if (l()) return;
    g.preventDefault();
    const y = g.deltaMode === 1 ? 40 : g.deltaMode === 2 ? a.clientHeight : 1, b = s(), T = t.settled ? a.scrollTop : t.t;
    let q = T + g.deltaY * y;
    q < 0 ? q = Math.max(-240, T < 0 ? T + g.deltaY * y * 0.3 : q * 0.5) : q > b && (q = Math.min(b + 240, T > b ? T + g.deltaY * y * 0.3 : b + (q - b) * 0.5)), t.to(q), clearTimeout(o), o = setTimeout(() => {
      const I = s();
      (t.t < 0 || t.t > I) && t.to(Math.max(0, Math.min(I, t.t)));
    }, 90);
  }, h = () => {
    t.settled && Math.abs(t.x - a.scrollTop) > 1 && t.set(a.scrollTop);
  }, p = () => {
    t.set(0), a.scrollTop = 0;
    const g = r();
    g && (g.style.removeProperty("--pull"), g.style.removeProperty("--grow"), g.style.removeProperty("--origin"));
  };
  return a.addEventListener("wheel", f, { passive: !1 }), a.addEventListener("scroll", h, { passive: !0 }), a.addEventListener("sl-reset", p), { destroy() {
    a.removeEventListener("wheel", f), a.removeEventListener("scroll", h), a.removeEventListener("sl-reset", p), clearTimeout(o);
  } };
}
rc();
var gu = /* @__PURE__ */ u('<span class="svelte-42x086">Haze</span>'), _u = /* @__PURE__ */ u('<div aria-hidden="true"><div class="brand svelte-42x086"><img src="/icon.png" alt="" draggable="false" class="svelte-42x086"/> <!></div> <div class="track svelte-42x086"><i class="svelte-42x086"></i></div></div>');
function ov(a, t) {
  let s = pt(t, "compact", 3, !1), r = pt(t, "wordmark", 3, !1);
  var l = _u();
  let o;
  var d = i(l), f = n(i(d), 2);
  {
    var h = (p) => {
      var g = gu();
      v(p, g);
    };
    S(f, (p) => {
      r() && p(h);
    });
  }
  z(() => o = Be(l, 1, "loader svelte-42x086", null, o, { compact: s() })), v(a, l);
}
var bu = /* @__PURE__ */ u('<div class="label svelte-18ktqx8"> </div>'), yu = /* @__PURE__ */ u('<div class="overlay svelte-18ktqx8" role="status" aria-live="polite"><div class="center svelte-18ktqx8"><!> <!></div></div>');
function wu(a, t) {
  St(t, !1);
  function s() {
    return { duration: wa() ? 0 : 220, css: (h) => "opacity:" + h };
  }
  Cn();
  var r = yu(), l = i(r), o = i(l);
  ov(o, { compact: !0 });
  var d = n(o, 2);
  {
    var f = (h) => {
      var p = bu(), g = C(p, !0);
      z(() => w(g, c.applying.label)), v(h, p);
    };
    S(d, (h) => {
      c.applying?.label && h(f);
    });
  }
  jt(1, r, () => s), jt(2, r, () => s), v(a, r), Mt();
}
var ku = /* @__PURE__ */ u('<button class="rail-back svelte-jphe3u" aria-label="Back" title="Back"><!></button>'), xu = /* @__PURE__ */ Ci('<svg class="outline svelte-jphe3u" aria-hidden="true"><path></path></svg>'), Su = /* @__PURE__ */ u('<span class="selection svelte-jphe3u" aria-hidden="true"></span>'), Mu = /* @__PURE__ */ u('<button><span class="glyph svelte-jphe3u"><!></span> <span class="label svelte-jphe3u"><span class="label-text svelte-jphe3u"> </span></span></button>'), zu = /* @__PURE__ */ u('<div aria-hidden="true"></div> <button aria-label="Haze home" title="Haze home"><img src="/icon.png" alt="" draggable="false" class="svelte-jphe3u"/></button> <!> <nav aria-label="Main navigation"><!> <!> <!></nav> <div role="group" aria-label="Haze community"><button class="discord svelte-jphe3u" aria-label="Discord server" title="Discord server"><!></button> <button class="tiktok svelte-jphe3u" aria-label="TikTok" title="TikTok"><svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16.6 2c.3 2.8 1.8 4.5 4.4 4.7v3.2a8 8 0 0 1-4.4-1.3v7.1a6.4 6.4 0 1 1-6.4-6.4c.4 0 .8 0 1.2.1v3.3a3.2 3.2 0 1 0 2 3V2z"></path></svg></button></div>', 1);
function Cu(a, t) {
  St(t, !0);
  let s = pt(t, "items", 19, () => []);
  const r = /* @__PURE__ */ x(() => c.settings.navigationLayout === "left"), l = /* @__PURE__ */ x(() => c.view === "game" ? "library" : c.view), o = /* @__PURE__ */ x(() => s().findIndex(([E]) => E === e(l)));
  let d = /* @__PURE__ */ K(void 0), f = /* @__PURE__ */ K(void 0), h = /* @__PURE__ */ K(void 0), p = /* @__PURE__ */ K(void 0), g = /* @__PURE__ */ K(!1), _ = /* @__PURE__ */ K(-1);
  So(() => {
    const E = e(r), D = e(d);
    if (!D || D.classList.contains("left") === E || wa()) return;
    const X = gs(), H = X ? 230 : 460, G = "cubic-bezier(.22,1,.32,1)", F = [], U = [];
    let de = !1;
    function ye(be, pe, Q, j = 0, A = G) {
      const ie = be.animate(pe, { duration: Q, delay: j, easing: A, fill: "backwards" });
      return F.push(ie), ie;
    }
    const Se = e(h).getBoundingClientRect();
    for (const be of [D, e(p)]) {
      const pe = be.getBoundingClientRect();
      if (!pe.width) continue;
      const Q = be.cloneNode(!0);
      Q.inert = !0, Q.querySelectorAll("[aria-label]").forEach((j) => j.removeAttribute("aria-label")), Q.removeAttribute("aria-label"), Q.setAttribute("aria-hidden", "true"), Object.assign(Q.style, {
        position: "fixed",
        zIndex: "59",
        inset: "auto",
        top: pe.top + "px",
        left: pe.left + "px",
        width: pe.width + "px",
        height: pe.height + "px",
        transform: "none",
        pointerEvents: "none",
        transformOrigin: E ? "left center" : "center top"
      }), document.body.append(Q), U.push(Q), ye(
        Q,
        [
          { opacity: getComputedStyle(be).opacity, transform: "none" },
          {
            opacity: 0,
            transform: E ? "translateX(-18px) scale(.86)" : "translateY(-24px) scale(.86)"
          }
        ],
        H * 0.46
      ).onfinish = () => Q.remove();
    }
    return cs().then(() => {
      if (de || wa()) {
        U.forEach((A) => A.remove());
        return;
      }
      const be = e(h).getBoundingClientRect();
      ye(
        e(h),
        [
          { translate: Se.left - be.left + "px 0" },
          { translate: "0px 0" }
        ],
        H
      ), ye(
        D,
        [
          { opacity: 0, clipPath: E ? "inset(0 0 85% 0 round 26px)" : "inset(0 85% 0 0 round 26px)" },
          { opacity: 1, clipPath: "inset(0 round 26px)" }
        ],
        H * 0.83,
        H * 0.1
      );
      const Q = E ? "0 -11px" : "-11px 0";
      X || D.querySelectorAll("button").forEach((A, ie) => {
        ye(
          A,
          [
            { opacity: 0, translate: Q },
            { opacity: 1, translate: "0 0" }
          ],
          285,
          65 + ie * 24,
          "cubic-bezier(.2,1.18,.38,1)"
        );
      }), ye(
        e(p),
        [
          { opacity: 0, translate: Q },
          { opacity: 1, translate: "0 0" }
        ],
        H * 0.65,
        H * 0.35
      );
      const j = document.querySelector("main > .view");
      j && !X && ye(
        j,
        [
          { translate: E ? "-36px 0" : "36px 0", opacity: 0.68 },
          { translate: "0 0", opacity: 1 }
        ],
        H
      );
    }), () => {
      de = !0, F.forEach((be) => be.cancel()), U.forEach((be) => be.remove());
    };
  }), qt(() => {
    const E = e(f), D = e(d);
    if (!e(r) || !E || !D) return;
    let X, H = 0, G = 0, F = 26, U = 0, de = D.offsetHeight, ye = F, Se = 0;
    function be() {
      const Z = de - 0.5, W = F <= 26.01, ve = F >= de - 26.01;
      if (U >= 0.03 && (W || ve)) {
        const Ze = 51.5 + U, Xe = Math.min(25.5, U * 0.7), dt = Math.min(9, (U - Xe) / 2), _e = "M26 .5 H" + (26 + U) + " A25.5 25.5 0 0 1 " + Ze + " 26 A" + Xe + " " + Xe + " 0 0 1 " + (Ze - Xe) + " " + (26 + Xe) + " H" + (51.5 + dt) + " q" + -dt + " 0 " + -dt + " " + dt + " V" + (Z - 25.5) + " A25.5 25.5 0 0 1 26 " + Z + " A25.5 25.5 0 0 1 .5 " + (Z - 25.5) + " V26 A25.5 25.5 0 0 1 26 .5 Z";
        E.setAttribute("transform", ve ? "translate(0 " + de + ") scale(1 -1)" : ""), E.setAttribute("d", _e);
        return;
      }
      if (E.removeAttribute("transform"), U < 0.03) {
        E.setAttribute("d", "M26 .5 A25.5 25.5 0 0 1 51.5 26 V" + (Z - 25.5) + " A25.5 25.5 0 0 1 26 " + Z + " H26 A25.5 25.5 0 0 1 .5 " + (Z - 25.5) + " V26 A25.5 25.5 0 0 1 26 .5 Z");
        return;
      }
      const me = 51.5 + U, Me = Math.max(0, F - 26), le = Math.max(0, de - F - 26), ze = Math.min(25.5, Me * 0.72), Oe = Math.min(25.5, le * 0.72), fe = Math.min(9, Me - ze, U / 3), oe = Math.min(9, le - Oe, U / 3), Ce = 26 + ze + fe, Ue = 26 + Oe + oe, De = Math.max(0, Math.min(22, (me - Ce) / 2, (me - Ue) / 2)), $e = "M26 .5 a" + ze + " " + ze + " 0 0 1 " + ze + " " + ze + " V" + (0.5 + Me - fe) + " q0 " + fe + " " + fe + " " + fe + " H" + (me - De) + " A" + De + " " + De + " 0 0 1 " + me + " " + (F - 25.5 + De) + " V" + (F + 25.5 - De) + " A" + De + " " + De + " 0 0 1 " + (me - De) + " " + (F + 25.5) + " H" + Ue + " q" + -oe + " 0 " + -oe + " " + oe + " V" + (Z - Oe) + " A" + Oe + " " + Oe + " 0 0 1 26 " + Z + " H26 A25.5 25.5 0 0 1 .5 " + (Z - 25.5) + " V26 A25.5 25.5 0 0 1 26 .5 Z";
      E.setAttribute("d", $e);
    }
    let pe = 0, Q = 0;
    function j(Z) {
      let W = G ? Math.min(0.04, Math.max(1e-3, (Z - G) / 1e3)) : 0.016666666666666666;
      if (G = Z, wa())
        F = ye, U = Se, pe = Q = 0;
      else {
        const ve = Math.ceil(W / 8e-3);
        W /= ve;
        for (let me = 0; me < ve; me++)
          pe += ((ye - F) * 190 - pe * 25) * W, Q += ((Se - U) * 150 - Q * 23) * W, F += pe * W, U += Q * W, F = Math.max(26, Math.min(de - 26, F)), U = Math.max(0, U);
      }
      Math.abs(F - ye) + Math.abs(U - Se) < 0.12 && Math.abs(pe) + Math.abs(Q) < 1 ? (F = ye, U = Se, pe = Q = 0, H = G = 0) : H = requestAnimationFrame(j), be();
    }
    function A(Z) {
      X = Z, de = D.offsetHeight, Se = Z ? Z.querySelector(".label-text").offsetWidth : 0, Z && (ye = Z.offsetTop + 1 + Z.offsetHeight / 2), ye = Math.max(26, Math.min(de - 26, ye)), U || (F = ye), H || j(performance.now());
    }
    function ie(Z) {
      const W = Z.target.closest("button");
      W && W !== X && (Z.type !== "focusin" || W.matches(":focus-visible,:hover")) && A(W);
    }
    const we = () => A(D.querySelector("button:focus-visible")), B = () => A(D.querySelector("button:hover")), ae = new ResizeObserver(() => A(X));
    return ae.observe(D), D.querySelectorAll(".label-text").forEach((Z) => ae.observe(Z)), D.addEventListener("pointerover", ie), D.addEventListener("pointerleave", we), D.addEventListener("focusin", ie), D.addEventListener("focusout", B), A(D.querySelector("button:hover,button:focus-visible")), () => {
      cancelAnimationFrame(H), ae.disconnect(), D.removeEventListener("pointerover", ie), D.removeEventListener("pointerleave", we), D.removeEventListener("focusin", ie), D.removeEventListener("focusout", B);
    };
  }), qt(() => {
    const E = e(d), D = e(r);
    if (!E) return;
    let X = null, H = !1, G = 0, F = 0, U = 0, de = null, ye = null, Se = null, be = -1, pe = [];
    const Q = () => [...E.querySelectorAll("button")];
    function j() {
      E.style.setProperty("--drag-x", de.x + "px"), E.style.setProperty("--drag-y", de.y + "px"), E.style.setProperty("--drag-w", de.w + "px");
      const le = D ? de.y + (pe[0]?.h || 0) / 2 : de.x + de.w / 2;
      let ze = 1 / 0;
      pe.forEach((Oe, fe) => {
        const oe = D ? Oe.y + Oe.h / 2 : Oe.x + Oe.w / 2;
        Math.abs(oe - le) < ze && (ze = Math.abs(oe - le), m(_, fe, !0));
      });
    }
    function A(le) {
      if (F = 0, !de || !ye) return;
      let ze = U ? Math.min(0.04, Math.max(1e-3, (le - U) / 1e3)) : 1 / 60;
      if (U = le, wa())
        de = { ...ye }, Se = { x: 0, y: 0, w: 0 };
      else {
        const fe = Math.ceil(ze / 8e-3);
        ze /= fe;
        for (let oe = 0; oe < fe; oe++) for (const Ce of ["x", "y", "w"])
          Se[Ce] += ((ye[Ce] - de[Ce]) * 165 - Se[Ce] * 24) * ze, de[Ce] += Se[Ce] * ze;
      }
      j(), ["x", "y", "w"].some((fe) => Math.abs(ye[fe] - de[fe]) > 0.1 || Math.abs(Se[fe]) > 1) ? F = requestAnimationFrame(A) : (de = { ...ye }, j(), U = 0);
    }
    function ie() {
      pe = Q().map((fe) => {
        const oe = fe.getBoundingClientRect();
        return {
          x: fe.offsetLeft,
          y: fe.offsetTop,
          w: fe.offsetWidth,
          h: fe.offsetHeight,
          center: D ? oe.top + oe.height / 2 : oe.left + oe.width / 2
        };
      });
      const le = E.querySelector(".selection"), ze = le && getComputedStyle(le), Oe = new DOMMatrixReadOnly(ze?.transform === "none" ? void 0 : ze?.transform);
      de = {
        x: Oe.m41,
        y: Oe.m42,
        w: parseFloat(ze?.width) || 44
      }, Se = { x: 0, y: 0, w: 0 }, ye = { ...de }, j();
    }
    function we(le) {
      if (le.button !== 0 || !le.isPrimary) return;
      const ze = le.target.closest("button");
      !ze || !E.contains(ze) || (X = { id: le.pointerId, x: le.clientX, y: le.clientY, moving: !1 });
    }
    function B(le) {
      const ze = pe;
      if (!ze.length) return;
      const Oe = ze.map(($e) => $e.center), fe = D ? le.clientY : le.clientX;
      let oe = 0;
      for (; oe < Oe.length - 2 && fe > Oe[oe + 1]; ) oe++;
      const Ce = Math.min(oe + 1, Oe.length - 1), Ue = Ce === oe ? 0 : Math.max(0, Math.min(1, (fe - Oe[oe]) / (Oe[Ce] - Oe[oe]))), De = ($e, Ze) => $e + (Ze - $e) * Ue;
      be = Ue < 0.5 ? oe : Ce, ye = {
        x: De(ze[oe].x, ze[Ce].x),
        y: De(ze[oe].y, ze[Ce].y),
        w: De(ze[oe].w, ze[Ce].w)
      }, wa() ? (de = { ...ye }, j()) : F || (F = requestAnimationFrame(A));
    }
    function ae(le) {
      if (!(!X || X.id !== le.pointerId)) {
        if (!X.moving) {
          if (Math.hypot(le.clientX - X.x, le.clientY - X.y) < 5) return;
          X.moving = !0, ie(), m(g, !0), E.setPointerCapture(le.pointerId);
        }
        le.preventDefault(), B(le);
      }
    }
    function Z(le, ze) {
      if (!X || le.pointerId !== void 0 && le.pointerId !== X.id) return;
      const Oe = X;
      if (X = null, !Oe.moving) return;
      ze && B(le);
      const fe = be;
      if (cancelAnimationFrame(F), F = U = 0, ze && s()[fe]) {
        const oe = Q()[fe];
        E.style.setProperty("--x", oe.offsetLeft + "px"), E.style.setProperty("--y", oe.offsetTop + "px"), E.style.setProperty("--w", (D ? oe.offsetHeight : oe.offsetWidth) + "px"), xa(s()[fe][0]);
      }
      H = !0, clearTimeout(G), G = setTimeout(() => H = !1, 300), m(g, !1), m(_, -1), E.hasPointerCapture(Oe.id) && E.releasePointerCapture(Oe.id);
    }
    const W = (le) => Z(le, !0), ve = (le) => Z(le, !1), me = (le) => {
      le.key === "Escape" && ve(le);
    }, Me = (le) => {
      H && le.detail && (H = !1, le.preventDefault(), le.stopImmediatePropagation());
    };
    return E.addEventListener("pointerdown", we), E.addEventListener("click", Me, !0), window.addEventListener("pointermove", ae, { passive: !1 }), window.addEventListener("pointerup", W), window.addEventListener("pointercancel", ve), E.addEventListener("lostpointercapture", ve), window.addEventListener("keydown", me), () => {
      clearTimeout(G), cancelAnimationFrame(F), E.removeEventListener("pointerdown", we), E.removeEventListener("click", Me, !0), window.removeEventListener("pointermove", ae), window.removeEventListener("pointerup", W), window.removeEventListener("pointercancel", ve), E.removeEventListener("lostpointercapture", ve), window.removeEventListener("keydown", me), m(g, !1), m(_, -1);
    };
  }), qt(() => {
    const E = e(d), D = e(o), X = e(r);
    if (!E) return;
    const H = [...E.querySelectorAll("button")], G = () => {
      const U = H[D], de = X ? H.map((Q) => Q.querySelector(".label-text").offsetWidth) : [], ye = X ? H[0]?.offsetHeight : 0, Se = U?.offsetLeft, be = U?.offsetTop, pe = X ? ye : U?.offsetWidth;
      de.forEach((Q, j) => H[j].style.setProperty("--label-width", Q + "px")), U && (E.style.setProperty("--x", Se + "px"), E.style.setProperty("--y", be + "px"), E.style.setProperty("--w", pe + "px"), E.style.setProperty("--expanded", X ? pe + de[D] + "px" : pe + "px"));
    };
    G();
    const F = new ResizeObserver(G);
    F.observe(E);
    for (const U of H) F.observe(X ? U.querySelector(".label-text") : U);
    return () => F.disconnect();
  });
  var y = zu(), b = Te(y);
  let T;
  var q = n(b, 2);
  let I;
  Xt(q, (E) => m(h, E), () => e(h));
  var L = n(q, 2);
  {
    var O = (E) => {
      var D = ku(), X = i(D);
      ge(X, { name: "back", size: 19 }), k("click", D, function(...H) {
        yr?.apply(this, H);
      }), v(E, D);
    };
    S(L, (E) => {
      e(r) && (c.view === "game" || c.view === "player") && E(O);
    });
  }
  var J = n(L, 2);
  let ne;
  var R = i(J);
  {
    var P = (E) => {
      var D = xu(), X = i(D);
      Xt(X, (H) => m(f, H), () => e(f)), v(E, D);
    };
    S(R, (E) => {
      e(r) && E(P);
    });
  }
  var N = n(R, 2);
  Ha(N, () => e(r), (E) => {
    var D = Kt(), X = Te(D);
    {
      var H = (G) => {
        var F = Su();
        v(G, F);
      };
      S(X, (G) => {
        e(o) >= 0 && G(H);
      });
    }
    v(E, D);
  });
  var M = n(N, 2);
  We(M, 19, s, ([E, D, X]) => E, (E, D, X) => {
    var H = /* @__PURE__ */ x(() => Ca(e(D), 3));
    let G = () => e(H)[0], F = () => e(H)[1], U = () => e(H)[2];
    var de = Mu();
    let ye;
    var Se = i(de), be = i(Se);
    ge(be, {
      get name() {
        return U();
      },
      size: 20
    });
    var pe = n(Se, 2), Q = i(pe), j = C(Q, !0);
    z(() => {
      Le(de, "aria-label", F()), Le(de, "aria-current", e(l) === G() ? "page" : void 0), ye = Be(de, 1, "svelte-jphe3u", null, ye, {
        active: e(g) ? e(_) === e(X) : e(l) === G()
      }), w(j, F());
    }), k("click", de, () => xa(G())), v(E, de);
  }), Xt(J, (E) => m(d, E), () => e(d));
  var Y = n(J, 2);
  let V;
  var re = i(Y), se = i(re);
  ge(se, { name: "discord", size: 20 });
  var $ = n(re, 2);
  Xt(Y, (E) => m(p, E), () => e(p)), z(() => {
    T = Be(b, 1, "rail svelte-jphe3u", null, T, { shown: e(r) }), I = Be(q, 1, "logo svelte-jphe3u", null, I, { side: e(r) }), ne = Be(J, 1, "svelte-jphe3u", null, ne, { left: e(r), dragging: e(g) }), V = Be(Y, 1, "socials svelte-jphe3u", null, V, { inline: !e(r) });
  }), k("click", q, () => xa("home")), k("click", re, () => Ee("app:openUrl", "https://discord.com/invite/kBzXWQevw5")), k("click", $, () => Ee("app:openUrl", "https://www.tiktok.com/@imnotfisy")), v(a, y), Mt();
}
Nt(["click"]);
var Eu = /* @__PURE__ */ u('<button class="clear svelte-ywfgvv" aria-label="Clear search"><!></button>'), Au = /* @__PURE__ */ u('<div class="field svelte-ywfgvv" role="presentation"><span class="search-icon svelte-ywfgvv" aria-hidden="true"><!></span> <input autocomplete="off" autocapitalize="off" spellcheck="false" class="svelte-ywfgvv"/> <!></div>'), Tu = /* @__PURE__ */ u('<button class="collapsed svelte-ywfgvv" aria-label="Search Haze" aria-expanded="false" title="Search (Ctrl+K)"><!></button>'), Iu = /* @__PURE__ */ u('<button><span class="svelte-ywfgvv"> </span><small class="svelte-ywfgvv"> </small></button>'), Lu = /* @__PURE__ */ u('<p class="svelte-ywfgvv"> </p>'), Pu = /* @__PURE__ */ u('<div class="results svelte-ywfgvv"><div class="caption svelte-ywfgvv">Results</div> <!> <footer class="svelte-ywfgvv">↑ ↓ <span>Navigate</span> <span>Enter to open</span></footer></div>'), qu = /* @__PURE__ */ u('<div role="search"><!> <!></div>');
function Hu(a, t) {
  St(t, !0);
  let s = pt(t, "open", 3, !1), r = pt(t, "onclose", 3, () => {
  }), l = pt(t, "onopen", 3, () => {
  });
  const o = /* @__PURE__ */ x(() => c.view === "store");
  let d = /* @__PURE__ */ K(""), f = /* @__PURE__ */ K(0), h = /* @__PURE__ */ K(null), p = /* @__PURE__ */ K(null);
  const g = /* @__PURE__ */ x(() => c.storeMatches), _ = [
    ["home", "Home"],
    ["library", "Library"],
    ["store", "Store"],
    ["news", "News"],
    ["downloads", "Downloads"],
    ["profile", "Profile"],
    ["settings", "Settings"]
  ], y = (M) => String(M || "").toLowerCase().trim(), b = /* @__PURE__ */ x(() => {
    const M = y(e(d));
    if (e(o)) return e(g).map(($) => ({ ...$, label: $.name, kind: "Store" }));
    const Y = [];
    if (!M) return Y;
    const V = new Set(c.hidden);
    for (const $ of c.games)
      if (!V.has(String($.id)) && y($.name).includes(M) && Y.push({ id: $.id, label: $.name, kind: "Game" }), Y.length === 12) break;
    const re = _.filter(([, $]) => !M || y($).includes(M)).map(([$, E]) => ({ id: $, label: E, kind: "Page" })), se = M ? Object.keys(c.collections || {}).filter(($) => y($).includes(M)).slice(0, 6).map(($) => ({ id: $, label: $, kind: "Collection" })) : [];
    return [...Y, ...re, ...se].slice(0, 16);
  });
  qt(() => {
    if (!s()) return;
    const M = e(h);
    M && cs().then(() => M.focus());
  }), qt(() => {
    if (!s()) {
      m(d, ""), m(f, 0);
      return;
    }
    e(o) && m(d, c.storeQuery, !0);
  }), qt(() => {
    if (!s()) return;
    const M = (Y) => {
      e(p)?.contains(Y.target) || r()();
    };
    return window.addEventListener("pointerdown", M, !0), () => window.removeEventListener("pointerdown", M, !0);
  });
  function T(M) {
    M && (r()(), M.kind === "Store" ? Ee("app:openUrl", M.url).catch(() => {
    }) : M.kind === "Game" ? Aa(M.id) : M.kind === "Collection" ? (c.ui = { ...c.ui, filter: "c:" + M.id }, c.librarySession = { activeCollection: M.id }, c.collectionRequest++, xa("library")) : xa(M.id));
  }
  function q(M) {
    M.isComposing || (M.key === "Escape" ? (M.preventDefault(), M.stopPropagation(), r()()) : M.key === "ArrowDown" || M.key === "ArrowUp" ? (M.preventDefault(), m(f, Math.max(0, Math.min(e(b).length - 1, e(f) + (M.key === "ArrowDown" ? 1 : -1))), !0), cs().then(() => document.getElementById("sl-search-" + e(f))?.scrollIntoView({ block: "nearest" }))) : M.key === "Enter" && e(d).trim() && (M.preventDefault(), T(e(b)[e(f)])));
  }
  var I = qu();
  let L;
  var O = i(I);
  {
    var J = (M) => {
      var Y = Au(), V = i(Y), re = i(V);
      ge(re, { name: "search", size: 18 });
      var se = n(V, 2);
      Xt(se, (D) => m(h, D), () => e(h));
      var $ = n(se, 2);
      {
        var E = (D) => {
          var X = Eu(), H = i(X);
          ge(H, { name: "x", size: 15 }), k("click", X, (G) => {
            G.stopPropagation(), m(d, ""), e(o) && (c.storeQuery = ""), m(f, 0), e(h)?.focus();
          }), v(D, X);
        };
        S($, (D) => {
          e(d) && D(E);
        });
      }
      z(() => {
        Le(se, "placeholder", e(o) ? "Search this store" : "Search Haze"), Le(se, "aria-label", e(o) ? "Search this store" : "Search games and pages");
      }), k("click", Y, () => e(h)?.focus()), k("input", se, (D) => {
        m(f, 0), e(o) && (c.storeQuery = D.currentTarget.value);
      }), k("keydown", se, q), ca(se, () => e(d), (D) => m(d, D)), v(M, Y);
    }, ne = (M) => {
      var Y = Tu(), V = i(Y);
      ge(V, { name: "search", size: 18 }), k("click", Y, function(...re) {
        l()?.apply(this, re);
      }), v(M, Y);
    };
    S(O, (M) => {
      s() ? M(J) : M(ne, -1);
    });
  }
  var R = n(O, 2);
  {
    var P = (M) => {
      var Y = Pu(), V = n(i(Y), 2);
      We(
        V,
        19,
        () => e(b),
        (re) => re.kind + re.id,
        (re, se, $) => {
          var E = Iu();
          let D;
          var X = i(E), H = C(X, !0), G = n(X), F = C(G, !0);
          z(() => {
            Le(E, "id", "sl-search-" + e($)), D = Be(E, 1, "svelte-ywfgvv", null, D, { active: e($) === e(f) }), w(H, e(se).label), w(F, e(se).kind);
          }), k("click", E, () => T(e(se))), k("pointermove", E, () => m(f, e($), !0)), v(re, E);
        },
        (re) => {
          var se = Lu(), $ = C(se, !0);
          z(() => w($, e(o) && c.storeBusy ? "Searching…" : e(o) && c.storeFailed ? "Store search is unavailable." : "No matches found.")), v(re, se);
        }
      ), v(M, Y);
    }, N = /* @__PURE__ */ x(() => s() && e(d).trim());
    S(R, (M) => {
      e(N) && M(P);
    });
  }
  Xt(I, (M) => m(p, M), () => e(p)), z(() => L = Be(I, 1, "search svelte-ywfgvv", null, L, { expanded: s() })), v(a, I), Mt();
}
Nt(["click", "input", "keydown", "pointermove"]);
const Du = (a) => {
  let t = document.getElementById(a);
  return t || (t = document.createElement("style"), t.id = a, document.head.appendChild(t)), t;
};
function Nu(a) {
  c.mod = a || null;
  const t = document.documentElement;
  if (a && a.css !== void 0)
    t.dataset.module = a.id, Du("sl-module").textContent = a.css;
  else {
    delete t.dataset.module;
    const s = document.getElementById("sl-module");
    s && (s.textContent = "");
  }
  Qr();
}
async function gl(a) {
  const t = await Ee("modules:setActive", a || null);
  return !t || !t.ok ? mt(t && t.error || "That did not work.", "bad") : (Nu(t.active), !0);
}
const vv = (a) => !!(c.mod && c.mod.layout && c.mod.layout.sidebar && c.mod.layout.sidebar.hide.includes(a)), Os = (a) => !!(c.mod && c.mod.layout && c.mod.layout.home && c.mod.layout.home.hide.includes(a)), cv = (a) => {
  const t = c.mod && c.mod.layout && c.mod.layout.sidebar && c.mod.layout.sidebar.order;
  return !t || !t.length ? a : [...a].sort((s, r) => {
    const l = t.indexOf(s[0]), o = t.indexOf(r[0]);
    return (l < 0 ? 99 : l) - (o < 0 ? 99 : o);
  });
}, Bn = (a) => Math.round(Math.min(255, Math.max(0, a))).toString(16).padStart(2, "0"), kn = (a) => {
  a = String(a || "#000000").replace("#", ""), a.length === 3 && (a = a.split("").map((s) => s + s).join(""));
  const t = parseInt(a.slice(0, 6), 16) || 0;
  return [t >> 16 & 255, t >> 8 & 255, t & 255];
}, Ou = ([a, t, s]) => "#" + Bn(a) + Bn(t) + Bn(s), Er = (a, t, s) => {
  const r = kn(a), l = kn(t);
  return Ou(r.map((o, d) => o + (l[d] - o) * s));
}, dv = (a) => {
  const [t, s, r] = kn(a).map((l) => (l /= 255, l <= 0.03928 ? l / 12.92 : Math.pow((l + 0.055) / 1.055, 2.4)));
  return 0.2126 * t + 0.7152 * s + 0.0722 * r;
}, _l = (a) => dv(a) > 0.4 ? "#101114" : "#ffffff", Ar = (a, t) => {
  const [s, r, l] = kn(a);
  return "rgba(" + s + "," + r + "," + l + "," + t + ")";
}, ju = [
  ["", "Haze default"],
  ["Segoe UI, system-ui, sans-serif", "Segoe UI"],
  ["Trebuchet MS, Segoe UI, sans-serif", "Trebuchet"],
  ["Georgia, serif", "Georgia (serif)"],
  ["Consolas, Cascadia Mono, monospace", "Consolas (mono)"],
  ["Verdana, Segoe UI, sans-serif", "Verdana"]
];
function Ru(a, t = {}) {
  const s = dv(a.bg) > 0.4, r = {}, l = (h, p) => Er(h, s ? "#000000" : "#ffffff", p), o = (h, p) => Er(h, s ? "#ffffff" : "#000000", p);
  r["--bg"] = a.bg, r["--bg-raise"] = l(a.bg, 0.06), r["--text"] = a.text, r["--muted"] = Er(a.text, a.bg, 0.3), r["--faint"] = Er(a.text, a.bg, 0.5), r["--glow"] = a.accent, r["--accent"] = a.accent, r["--accent2"] = a.accent2 || Er(a.accent, "#ffffff", 0.3), r["--accent-ink"] = _l(a.accent), r["--slab"] = "linear-gradient(180deg, " + l(a.bg, 0.1) + ", " + l(a.bg, 0.05) + ")", r["--face"] = "linear-gradient(180deg, " + l(a.bg, 0.14) + ", " + l(a.bg, 0.08) + ")", r["--face-hi"] = "linear-gradient(180deg, " + l(a.bg, 0.19) + ", " + l(a.bg, 0.12) + ")", r["--rail"] = o(a.bg, 0.25), r["--play"] = a.play, r["--play-ink"] = _l(a.play);
  const d = s ? "#000000" : "#ffffff";
  r["--s1"] = Ar(d, 0.04), r["--s2"] = Ar(d, 0.07), r["--s3"] = Ar(d, 0.11), r["--line"] = Ar(d, s ? 0.1 : 0.08), r["--line2"] = Ar(d, s ? 0.22 : 0.16), s && (r["--good"] = "#15803d", r["--bad"] = "#b91c1c", r["--warn"] = "#b45309"), t.page && (r["--page"] = "linear-gradient(" + (t.angle == null ? 180 : t.angle) + "deg, " + a.bg + ", " + t.page + ")");
  const f = Math.round(t.radius == null ? 12 : t.radius);
  return r["--r-xl"] = Math.round(f * 1.6) + "px", r["--r-lg"] = Math.round(f * 1.15) + "px", r["--r"] = f + "px", r["--r-sm"] = Math.round(f * 0.75) + "px", t.font && (r["--font"] = t.font), r;
}
const Fu = (a) => String(a || "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 38);
async function Wn(a, t) {
  const s = Date.now();
  c.applying = { label: a };
  try {
    return await new Promise((r) => setTimeout(r, 80)), await t();
  } finally {
    const r = 1100 - (Date.now() - s);
    r > 0 && await new Promise((l) => setTimeout(l, r)), c.applying = null;
  }
}
var Bu = /* @__PURE__ */ u('<button class="running svelte-1qgs1jv"><i class="svelte-1qgs1jv"></i><span class="svelte-1qgs1jv"> </span></button>'), Wu = /* @__PURE__ */ u("<!> <!>", 1), Uu = /* @__PURE__ */ u('<i class="unread svelte-1qgs1jv"></i>'), Gu = /* @__PURE__ */ u('<button aria-label="Notification center" title="Notification center"><!><!></button>'), bl = /* @__PURE__ */ u('<img alt="" draggable="false" class="svelte-1qgs1jv"/>'), Yu = /* @__PURE__ */ u('<span class="svelte-1qgs1jv"> </span>'), Vu = /* @__PURE__ */ u('<button aria-label="Friends" title="Friends"><!></button> <button aria-label="Account menu"><!> <i class="dot svelte-1qgs1jv"></i></button>', 1), $u = /* @__PURE__ */ u('<b class="svelte-1qgs1jv"> </b>'), Ku = /* @__PURE__ */ u('<span class="ck svelte-1qgs1jv"><!></span>'), Xu = /* @__PURE__ */ u('<button role="menuitem"><span class="av svelte-1qgs1jv"><!></span> <span class="nm ellipsis svelte-1qgs1jv"> <small class="svelte-1qgs1jv"> </small></span> <!></button>'), Zu = /* @__PURE__ */ u('<div class="scrim svelte-1qgs1jv" role="presentation"></div> <div class="menu svelte-1qgs1jv" role="menu"><div class="hd svelte-1qgs1jv">Accounts</div> <!> <div class="sep svelte-1qgs1jv"></div> <button class="it svelte-1qgs1jv" role="menuitem"><!>Account</button> <button class="it svelte-1qgs1jv" role="menuitem"><!>View profile</button> <button class="it svelte-1qgs1jv" role="menuitem"><!>Add another account</button> <button class="it bad svelte-1qgs1jv" role="menuitem"><!>Sign out</button></div>', 1), Ju = /* @__PURE__ */ u('<div data-tauri-drag-region=""><!> <div class="grow svelte-1qgs1jv" data-tauri-drag-region=""></div> <!> <!> <!> <div class="btns svelte-1qgs1jv"><button aria-label="Minimize" class="svelte-1qgs1jv"><svg width="11" height="11" viewBox="0 0 12 12"><path d="M2 6h8" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"></path></svg></button> <button class="x svelte-1qgs1jv" aria-label="Close"><svg width="11" height="11" viewBox="0 0 12 12"><path d="M2.5 2.5l7 7M9.5 2.5l-7 7" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"></path></svg></button></div></div> <!>', 1);
function Qu(a, t) {
  St(t, !0);
  let s = pt(t, "showMe", 3, !1), r = pt(t, "searchOpen", 3, !1), l = pt(t, "onsearch", 3, () => {
  }), o = pt(t, "oncloseSearch", 3, () => {
  }), d = /* @__PURE__ */ K(!1);
  const f = /* @__PURE__ */ x(() => [
    ...cv([
      ["home", "Home", "home"],
      ["library", "Library", "library"],
      ["activity", "Activity", "pulse"],
      ["news", "News", "news"],
      ["downloads", "Downloads", "download"],
      ["store", "Store", "ext"]
    ].filter((E) => !vv(E[0]))),
    ["settings", "Settings", "cog"]
  ]);
  qt(() => {
    (r() || c.activityOpen || c.friendsOpen) && m(d, !1);
  }), qt(() => {
    c.view, m(d, !1);
  });
  const h = /* @__PURE__ */ x(() => fa.profiles.find((E) => E.steamId === fa.activeId) || fa.profiles[0]), p = (E) => ((E || "?").trim()[0] || "?").toUpperCase(), g = () => {
    m(d, !e(d)), e(d) && qs();
  }, _ = async (E) => {
    m(d, !1), E !== fa.activeId && await Di(E);
  }, y = (E) => {
    m(d, !1), xa(E);
  }, b = async () => {
    m(d, !1), await Ni();
  };
  var T = Ju(), q = Te(T);
  let I;
  var L = i(q);
  {
    var O = (E) => {
      var D = Wu(), X = Te(D);
      Cu(X, {
        get items() {
          return e(f);
        }
      });
      var H = n(X, 2);
      {
        var G = (F) => {
          var U = Bu(), de = n(i(U)), ye = C(de, !0);
          z(() => {
            Le(U, "title", "Playing " + c.running.name), w(ye, c.running.name);
          }), k("click", U, () => xa("game", c.running.id)), v(F, U);
        };
        S(H, (F) => {
          c.running && F(G);
        });
      }
      v(E, D);
    };
    S(L, (E) => {
      s() && E(O);
    });
  }
  var J = n(L, 4);
  {
    var ne = (E) => {
      Hu(E, {
        get open() {
          return r();
        },
        get onopen() {
          return l();
        },
        get onclose() {
          return o();
        }
      });
    };
    S(J, (E) => {
      s() && E(ne);
    });
  }
  var R = n(J, 2);
  {
    var P = (E) => {
      var D = Gu();
      let X;
      var H = i(D);
      ge(H, { name: "bell", size: 17 });
      var G = n(H);
      {
        var F = (de) => {
          var ye = Uu();
          v(de, ye);
        }, U = /* @__PURE__ */ x(() => c.activity.some((de) => !de.read));
        S(G, (de) => {
          e(U) && de(F);
        });
      }
      z(() => X = Be(D, 1, "fb svelte-1qgs1jv", null, X, { open: c.activityOpen })), k("click", D, () => {
        c.activityTab = "notifications", c.activityOpen = !c.activityOpen;
      }), v(E, D);
    };
    S(R, (E) => {
      s() && E(P);
    });
  }
  var N = n(R, 2);
  {
    var M = (E) => {
      var D = Vu(), X = Te(D);
      let H;
      var G = i(X);
      ge(G, { name: "users", size: 17 });
      var F = n(X, 2);
      let U;
      var de = i(F);
      {
        var ye = (be) => {
          var pe = bl();
          z(() => Le(pe, "src", c.look && c.look.avatarImage || e(h).avatar)), v(be, pe);
        }, Se = (be) => {
          var pe = Yu(), Q = C(pe, !0);
          z((j) => w(Q, j), [() => p(e(h).name)]), v(be, pe);
        };
        S(de, (be) => {
          c.look && c.look.avatarImage || e(h).avatar ? be(ye) : be(Se, -1);
        });
      }
      z(() => {
        H = Be(X, 1, "fb svelte-1qgs1jv", null, H, { open: c.friendsOpen }), Le(X, "aria-expanded", c.friendsOpen), U = Be(F, 1, "me svelte-1qgs1jv", null, U, { open: e(d) }), Le(F, "aria-expanded", e(d)), Le(F, "title", e(h).name);
      }), k("click", X, () => {
        m(d, !1), c.activityOpen = !1, c.friendsOpen = !c.friendsOpen;
      }), k("click", F, g), v(E, D);
    };
    S(N, (E) => {
      s() && e(h) && E(M);
    });
  }
  var Y = n(N, 2), V = i(Y), re = n(V, 2), se = n(q, 2);
  {
    var $ = (E) => {
      var D = Zu(), X = Te(D);
      At(X, (j, A) => Vs?.(j, A), () => () => m(d, !1));
      var H = n(X, 2), G = n(i(H), 2);
      We(G, 19, () => fa.profiles, (j) => j.steamId, (j, A, ie) => {
        var we = Xu();
        let B;
        var ae = i(we), Z = i(ae);
        {
          var W = (oe) => {
            var Ce = bl();
            z(() => Le(Ce, "src", e(A).avatar)), v(oe, Ce);
          }, ve = (oe) => {
            var Ce = $u(), Ue = C(Ce, !0);
            z((De) => w(Ue, De), [() => p(e(A).name)]), v(oe, Ce);
          };
          S(Z, (oe) => {
            e(A).avatar ? oe(W) : oe(ve, -1);
          });
        }
        var me = n(ae, 2), Me = i(me), le = n(Me), ze = C(le, !0), Oe = n(me, 2);
        {
          var fe = (oe) => {
            var Ce = Ku(), Ue = i(Ce);
            ge(Ue, { name: "check", size: 16, stroke: 3 }), v(oe, Ce);
          };
          S(Oe, (oe) => {
            e(A).steamId === fa.activeId && oe(fe);
          });
        }
        z(() => {
          B = Be(we, 1, "acc svelte-1qgs1jv", null, B, { cur: e(A).steamId === fa.activeId }), xt(we, `--i:${e(ie) ?? ""}`), w(Me, e(A).name || e(A).steamId), w(ze, e(A).steamId === fa.activeId ? "Signed in" : "Switch to this account");
        }), k("click", we, () => _(e(A).steamId)), v(j, we);
      });
      var F = n(G, 4), U = i(F);
      ge(U, { name: "cog", size: 18 });
      var de = n(F, 2), ye = i(de);
      ge(ye, { name: "user", size: 18 });
      var Se = n(de, 2), be = i(Se);
      ge(be, { name: "plus", size: 18 });
      var pe = n(Se, 2), Q = i(pe);
      ge(Q, { name: "logout", size: 18 }), k("click", X, () => m(d, !1)), k("click", F, () => y("account")), k("click", de, () => y("profile")), k("click", Se, () => {
        m(d, !1), c.addAccount = !0;
      }), k("click", pe, b), jt(3, H, () => as, () => ({ y: -14, duration: 380, easing: ja })), v(E, D);
    };
    S(se, (E) => {
      e(d) && s() && E($);
    });
  }
  z(() => I = Be(q, 1, "bar svelte-1qgs1jv", null, I, {
    searching: r(),
    chrome: s(),
    side: s() && c.settings.navigationLayout === "left"
  })), k("click", V, () => window.sl.minimize()), k("click", re, () => c.running && c.settings.confirmClose !== !1 && !c.settings.closeToTray ? c.confirmClose = !0 : window.sl.close()), v(a, T), Mt();
}
Nt(["click"]);
var ef = /* @__PURE__ */ u('<button><span class="ic svelte-1njg66l"><!></span> <span class="tip svelte-1njg66l"> </span></button>'), tf = /* @__PURE__ */ u('<i class="sep svelte-1njg66l"></i> <button class="now svelte-1njg66l"><span class="orb svelte-1njg66l"><i class="svelte-1njg66l"></i></span><span class="nm svelte-1njg66l"><small class="svelte-1njg66l"> </small><b class="ellipsis svelte-1njg66l"> </b></span></button>', 1), af = /* @__PURE__ */ u('<nav class="dock svelte-1njg66l" aria-label="Main"><div class="list svelte-1njg66l"><div class="blob svelte-1njg66l"></div> <!></div> <!></nav>');
function sf(a, t) {
  St(t, !0);
  const s = [
    ["home", "Home", "home"],
    ["library", "Library", "library"],
    ["news", "News", "news"],
    ["activity", "Activity", "pulse"],
    ["downloads", "Downloads", "download"],
    ["customise", "Customise", "sliders"],
    ["settings", "Settings", "cog"]
  ], r = /* @__PURE__ */ x(() => [
    ...cv(s.filter((se) => !["customise", "settings"].includes(se[0]) && !vv(se[0]))),
    ...s.filter((se) => ["customise", "settings"].includes(se[0]))
  ]), l = /* @__PURE__ */ x(() => c.running && (Rs(c.running.id) || { name: c.running.name })), o = /* @__PURE__ */ x(() => c.view === "game" ? "library" : c.view), d = /* @__PURE__ */ x(() => e(r).findIndex((se) => se[0] === e(o))), f = 54, h = 0.24, p = 70;
  let g, _, y = Ut([]), b = [];
  const T = new Is(0, { k: 360, c: 30, eps: 0.1 }), q = new Is(0, { k: 260, c: 27, eps: 0.1 }), I = () => {
    _ && (_.style.transform = "translate3d(" + T.x.toFixed(2) + "px,0,0)", _.style.width = Math.max(12, q.x - T.x).toFixed(2) + "px");
  };
  T.on(I), q.on(I);
  const L = (se) => {
    const $ = y[e(d)];
    if (!$ || !_) {
      _ && (_.style.opacity = 0);
      return;
    }
    _.style.opacity = 1;
    const E = $.offsetLeft, D = $.offsetLeft + $.offsetWidth;
    se ? (T.set(E), q.set(D)) : (T.to(E), q.to(D));
  };
  qt(() => {
    e(d), e(r).length, queueMicrotask(() => L(!1));
  }), ga(() => {
    setTimeout(() => L(!0), 30);
  });
  function O(se, $) {
    const E = y[se];
    E && (E.style.width = (f * $).toFixed(2) + "px", E.style.height = (f * $).toFixed(2) + "px", E.firstElementChild.style.transform = "scale(" + (0.9 + 0.1 * $).toFixed(3) + ")");
  }
  function J() {
    e(r).forEach((se, $) => {
      if (!b[$]) {
        const E = new Is(1, { k: 300, c: 30, eps: 2e-3 });
        E.on((D) => {
          O($, D), L(!0);
        }), b[$] = E;
      }
    });
  }
  function ne(se) {
    J(), e(r).forEach(($, E) => {
      const D = y[E];
      if (!D) return;
      const X = D.getBoundingClientRect(), H = Math.abs(se.clientX - (X.left + X.width / 2));
      b[E].to(1 + h * Math.exp(-((H / p) ** 2)));
    });
  }
  function R() {
    b.forEach((se) => se && se.to(1));
  }
  var P = af(), N = i(P), M = i(N);
  Xt(M, (se) => _ = se, () => _);
  var Y = n(M, 2);
  We(Y, 17, () => e(r), yt, (se, $, E) => {
    var D = /* @__PURE__ */ x(() => Ca(e($), 3));
    let X = () => e(D)[0], H = () => e(D)[1], G = () => e(D)[2];
    var F = ef();
    let U;
    var de = i(F), ye = i(de);
    ge(ye, {
      get name() {
        return G();
      },
      size: 23
    });
    var Se = n(de, 2), be = C(Se, !0);
    Xt(F, (pe, Q) => y[Q] = pe, (pe) => y?.[pe], () => [E]), z(() => {
      Le(F, "aria-label", H()), U = Be(F, 1, "svelte-1njg66l", null, U, { on: e(o) === X() }), w(be, H());
    }), k("click", F, (pe) => {
      xa(X()), pe.currentTarget.blur();
    }), v(se, F);
  }), Xt(N, (se) => g = se, () => g);
  var V = n(N, 2);
  {
    var re = (se) => {
      var $ = tf(), E = n(Te($), 2), D = n(i(E)), X = i(D), H = C(X, !0), G = n(X), F = C(G, !0);
      z(() => {
        Le(E, "title", "Playing " + e(l).name), w(H, c.running.starting ? "Starting" : "Playing"), w(F, e(l).name);
      }), k("click", E, (U) => {
        xa("game", c.running.id), U.currentTarget.blur();
      }), v(se, $);
    };
    S(V, (se) => {
      e(l) && se(re);
    });
  }
  k("pointermove", P, ne), Tt("pointerleave", P, R), v(a, P), Mt();
}
Nt(["pointermove", "click"]);
var rf = /* @__PURE__ */ u('<span class="svelte-vprbkf"> </span>'), nf = /* @__PURE__ */ u('<div class="logo svelte-vprbkf"><span class="ring svelte-vprbkf"></span><span class="ring r2 svelte-vprbkf"></span><img src="/icon.png" alt="" draggable="false" class="svelte-vprbkf"/></div> <h1 class="big svelte-vprbkf"></h1>', 1), lf = /* @__PURE__ */ u('<h2 class="svelte-vprbkf"> </h2>'), of = /* @__PURE__ */ u('<button><span class="ic svelte-vprbkf"><!></span></button>'), vf = /* @__PURE__ */ u('<div class="demo dockdemo svelte-vprbkf"><div class="mdock svelte-vprbkf"><div class="blob svelte-vprbkf"></div> <!></div></div>'), cf = /* @__PURE__ */ u('<div class="demo springs svelte-vprbkf"><div class="btns svelte-vprbkf"><button class="btn primary svelte-vprbkf">Press me</button><button class="btn svelte-vprbkf">And me</button><button class="btn svelte-vprbkf">Squash</button></div> <div class="pad svelte-vprbkf"><div class="drag svelte-vprbkf" role="button" tabindex="-1" aria-label="A card to drag"><!><b class="svelte-vprbkf">Drag me</b></div></div></div>'), df = /* @__PURE__ */ u('<div class="srow svelte-vprbkf"><i class="svelte-vprbkf"></i><span class="svelte-vprbkf"> </span><em class="svelte-vprbkf"></em></div>'), uf = /* @__PURE__ */ u('<div class="demo sbox svelte-vprbkf"><div class="sh svelte-vprbkf"><b class="svelte-vprbkf">Your library</b><span class="svelte-vprbkf">12 games</span></div> <div class="sscroll svelte-vprbkf"><div class="stretch svelte-vprbkf"></div></div></div>'), ff = /* @__PURE__ */ u('<div class="demo makeit svelte-vprbkf"><div class="mk svelte-vprbkf"><div class="sw s1 svelte-vprbkf"></div><div class="sw s2 svelte-vprbkf"></div><div class="sw s3 svelte-vprbkf"></div><b class="svelte-vprbkf">Themes</b><small class="svelte-vprbkf">Ready-made looks</small></div> <div class="mk svelte-vprbkf"><div class="sw m1 svelte-vprbkf"></div><div class="sw m2 svelte-vprbkf"></div><div class="sw m3 svelte-vprbkf"></div><b class="svelte-vprbkf">Modules</b><small class="svelte-vprbkf">Your colours, corners and logo</small></div> <button class="btn svelte-vprbkf"><!>Open Customise</button></div>'), hf = /* @__PURE__ */ u('<div class="hint svelte-vprbkf"><!> </div>'), pf = /* @__PURE__ */ u('<div class="step svelte-vprbkf"><!> <p class="muted svelte-vprbkf"> </p> <!> <!></div>'), mf = /* @__PURE__ */ u("<i></i>"), gf = /* @__PURE__ */ u('<button class="btn svelte-vprbkf">Back</button>'), _f = /* @__PURE__ */ u('<div class="back svelte-vprbkf" role="dialog" aria-modal="true" aria-label="Tour of the 27.1 interface"><div class="orbs svelte-vprbkf" aria-hidden="true"><i class="svelte-vprbkf"></i><i class="svelte-vprbkf"></i></div> <div class="panel svelte-vprbkf"><div class="stage svelte-vprbkf"><!></div> <div class="dots svelte-vprbkf" aria-hidden="true"></div> <div class="foot svelte-vprbkf"><button class="btn svelte-vprbkf"> </button> <div class="grow svelte-vprbkf"></div> <!> <button class="btn primary svelte-vprbkf"> </button></div></div></div>');
function bf(a, t) {
  St(t, !0);
  const s = [
    {
      t: "Welcome to 27.1",
      d: "A new way to move around Haze. Everything here reacts to you: it swells, squashes, stretches and springs back. This takes under a minute, and you can try each part."
    },
    {
      t: "A dock that follows you",
      d: "The sidebar is now a floating dock. Icons swell toward the pointer and push their neighbours aside, and the highlight stretches from one icon to the next.",
      h: "Move your mouse over the dock, then click an icon."
    },
    {
      t: "Everything springs",
      d: "Buttons squash when you press them and spring back. Panels and covers lean toward the pointer. Nothing just appears: it arrives.",
      h: "Press the buttons, then drag the card and let go."
    },
    {
      t: "Stretchy scrolling",
      d: "Scrolling glides, and at the top and bottom the page stretches like rubber. The title and controls at the top of a page stay where they are while the content moves.",
      h: "Scroll inside the box, past either end."
    },
    {
      t: "Make it yours",
      d: "Customise has themes and modules: your own colours, corners, logos and backgrounds, shared on GitHub. A module can even include a theme.",
      h: "If anything ever misbehaves, press Ctrl + Alt + Shift + U to go back to the normal interface."
    }
  ];
  let r = /* @__PURE__ */ K(0);
  const l = (B) => {
    B > e(r), m(r, Math.max(0, Math.min(s.length - 1, B)), !0);
  }, o = /* @__PURE__ */ x(() => e(r) === s.length - 1);
  function d(B) {
    B.key === "Escape" ? t.onclose() : B.key === "ArrowRight" || B.key === "Enter" ? e(o) ? t.onclose() : l(e(r) + 1) : B.key === "ArrowLeft" && l(e(r) - 1);
  }
  const f = ["home", "library", "news", "chart", "sliders", "cog"];
  let h = /* @__PURE__ */ K(1), p, g, _ = Ut([]), y = [];
  const b = 52, T = 0.3, q = 66, I = new Is(0, { k: 360, c: 30, eps: 0.1 }), L = new Is(0, { k: 260, c: 27, eps: 0.1 }), O = () => {
    g && (g.style.transform = "translate3d(" + I.x.toFixed(2) + "px,0,0)", g.style.width = Math.max(12, L.x - I.x).toFixed(2) + "px");
  };
  I.on(O), L.on(O);
  const J = (B) => {
    const ae = _[e(h)];
    if (!ae || !g) return;
    const Z = ae.offsetLeft, W = Z + ae.offsetWidth;
    B ? (I.set(Z), L.set(W)) : (I.to(Z), L.to(W));
  };
  function ne(B, ae) {
    const Z = _[B];
    Z && (Z.style.width = Z.style.height = (b * ae).toFixed(2) + "px", Z.firstElementChild.style.transform = "scale(" + (0.9 + 0.1 * ae).toFixed(3) + ")");
  }
  function R() {
    f.forEach((B, ae) => {
      if (!y[ae]) {
        const Z = new Is(1, { k: 300, c: 30, eps: 2e-3 });
        Z.on((W) => {
          ne(ae, W), J(!0);
        }), y[ae] = Z;
      }
    });
  }
  function P(B) {
    R(), f.forEach((ae, Z) => {
      const W = _[Z];
      if (!W) return;
      const ve = W.getBoundingClientRect(), me = Math.abs(B.clientX - (ve.left + ve.width / 2));
      y[Z].to(1 + T * Math.exp(-((me / q) ** 2)));
    });
  }
  const N = () => y.forEach((B) => B && B.to(1));
  let M, Y = !1, V = 0, re = 0;
  const se = new Is(0, { k: 150, c: 11, eps: 0.05 }), $ = new Is(0, { k: 150, c: 11, eps: 0.05 }), E = () => {
    if (!M) return;
    const B = Math.hypot(se.x, $.x), ae = Math.min(0.42, B / 520), Z = Math.atan2($.x, se.x);
    M.style.transform = "translate3d(" + se.x.toFixed(1) + "px," + $.x.toFixed(1) + "px,0) rotate(" + Z.toFixed(3) + "rad) scale(" + (1 + ae).toFixed(3) + "," + (1 / (1 + ae * 0.8)).toFixed(3) + ") rotate(" + (-Z).toFixed(3) + "rad)";
  };
  se.on(E), $.on(E);
  const D = (B) => {
    Y = !0, V = B.clientX - se.x, re = B.clientY - $.x, M.setPointerCapture(B.pointerId), se.t = se.x, $.t = $.x;
  }, X = (B) => {
    if (!Y) return;
    const ae = B.clientX - V, Z = B.clientY - re, W = 0.6;
    se.set(ae * W), $.set(Z * W);
  }, H = () => {
    Y && (Y = !1, se.to(0), $.to(0));
  };
  ga(() => {
    addEventListener("keydown", d, !0);
    const B = setTimeout(() => J(!0), 60);
    return () => {
      removeEventListener("keydown", d, !0), clearTimeout(B);
    };
  }), qt(() => {
    e(r) === 1 && setTimeout(() => J(!0), 30);
  });
  const G = [
    "Counter-Strike 2",
    "Dota 2",
    "ELDEN RING",
    "Cyberpunk 2077",
    "The Witcher 3",
    "Terraria",
    "Stardew Valley",
    "Red Dead Redemption 2",
    "Don't Starve",
    "Hades",
    "Portal 2",
    "Hollow Knight"
  ];
  var F = _f(), U = n(i(F), 2), de = i(U), ye = i(de);
  Ha(ye, () => e(r), (B) => {
    var ae = pf(), Z = i(ae);
    {
      var W = (De) => {
        var $e = nf(), Ze = n(Te($e), 2);
        We(Ze, 20, () => "Haze 27.1".split(""), yt, (Xe, dt, _e) => {
          var ee = rf();
          xt(ee, `--n:${_e}`);
          var ke = C(ee, !0);
          z(() => w(ke, dt === " " ? " " : dt)), v(Xe, ee);
        }), v(De, $e);
      }, ve = (De) => {
        var $e = lf(), Ze = C($e, !0);
        z(() => w(Ze, s[e(r)].t)), v(De, $e);
      };
      S(Z, (De) => {
        e(r) === 0 ? De(W) : De(ve, -1);
      });
    }
    var me = n(Z, 2), Me = C(me, !0), le = n(me, 2);
    {
      var ze = (De) => {
        var $e = vf(), Ze = i($e), Xe = i(Ze);
        Xt(Xe, (_e) => g = _e, () => g);
        var dt = n(Xe, 2);
        We(dt, 17, () => f, yt, (_e, ee, ke) => {
          var Ge = of();
          let ue;
          var he = i(Ge), Ie = i(he);
          ge(Ie, {
            get name() {
              return e(ee);
            },
            size: 23
          }), Xt(Ge, (Pe, ce) => _[ce] = Pe, (Pe) => _?.[Pe], () => [ke]), z(() => {
            Le(Ge, "aria-label", e(ee)), ue = Be(Ge, 1, "svelte-vprbkf", null, ue, { on: e(h) === ke });
          }), k("click", Ge, () => {
            m(h, ke, !0), J(!1);
          }), v(_e, Ge);
        }), Xt(Ze, (_e) => p = _e, () => p), k("pointermove", Ze, P), Tt("pointerleave", Ze, N), v(De, $e);
      }, Oe = (De) => {
        var $e = cf(), Ze = n(i($e), 2), Xe = i(Ze), dt = i(Xe);
        ge(dt, { name: "library", size: 26 }), Xt(Xe, (_e) => M = _e, () => M), k("pointerdown", Xe, D), k("pointermove", Xe, X), k("pointerup", Xe, H), Tt("pointercancel", Xe, H), v(De, $e);
      }, fe = (De) => {
        var $e = uf(), Ze = n(i($e), 2), Xe = i(Ze);
        We(Xe, 21, () => G, yt, (dt, _e, ee) => {
          var ke = df(), Ge = i(ke);
          xt(Ge, `--h:${ee * 47 % 360}`);
          var ue = n(Ge), he = C(ue, !0), Ie = n(ue);
          Ie.textContent = `${(ee * 7 + 3) % 40} h`, z(() => w(he, e(_e))), v(dt, ke);
        }), At(Ze, (dt) => lv?.(dt)), v(De, $e);
      }, oe = (De) => {
        var $e = ff(), Ze = n(i($e), 4), Xe = i(Ze);
        ge(Xe, { name: "sliders", size: 16 }), k("click", Ze, () => {
          t.onclose(), xa("customise");
        }), v(De, $e);
      };
      S(le, (De) => {
        e(r) === 1 ? De(ze) : e(r) === 2 ? De(Oe, 1) : e(r) === 3 ? De(fe, 2) : e(r) === 4 && De(oe, 3);
      });
    }
    var Ce = n(le, 2);
    {
      var Ue = (De) => {
        var $e = hf(), Ze = i($e);
        ge(Ze, { name: "check", size: 14 });
        var Xe = n(Ze, 1, !0);
        z(() => w(Xe, s[e(r)].h)), v(De, $e);
      };
      S(Ce, (De) => {
        s[e(r)].h && De(Ue);
      });
    }
    z(() => w(Me, s[e(r)].d)), jt(1, ae, () => iv, () => ({ duration: 800 })), v(B, ae);
  });
  var Se = n(de, 2);
  We(Se, 21, () => s, yt, (B, ae, Z) => {
    var W = mf();
    let ve;
    z(() => ve = Be(W, 1, "svelte-vprbkf", null, ve, { on: Z === e(r) })), v(B, W);
  });
  var be = n(Se, 2), pe = i(be), Q = C(pe, !0), j = n(pe, 4);
  {
    var A = (B) => {
      var ae = gf();
      k("click", ae, () => l(e(r) - 1)), v(B, ae);
    };
    S(j, (B) => {
      e(r) > 0 && B(A);
    });
  }
  var ie = n(j, 2), we = C(ie, !0);
  z(() => {
    w(Q, e(o) ? "Close" : "Skip the tour"), w(we, e(o) ? "Start using 27.1" : e(r) === 0 ? "Take the tour" : "Next");
  }), k("click", pe, function(...B) {
    t.onclose?.apply(this, B);
  }), k("click", ie, () => e(o) ? t.onclose() : l(e(r) + 1)), jt(3, F, () => Oa, () => ({ duration: 260 })), v(a, F), Mt();
}
Nt(["pointermove", "click", "pointerdown", "pointerup"]);
var yf = /* @__PURE__ */ u('<div class="splash svelte-dkdjar" role="status" aria-label="Starting Haze"><!></div>');
function wf(a, t) {
  St(t, !0);
  let s = pt(t, "duration", 3, 800), r = pt(t, "ready", 3, !0), l = /* @__PURE__ */ K(!1);
  ga(() => {
    const h = setTimeout(() => m(l, !0), s());
    return () => clearTimeout(h);
  }), qt(() => {
    e(l) && r() && t.ondone?.();
  });
  function o() {
    return { duration: wa() ? 0 : 320, css: (h) => "opacity:" + h };
  }
  var d = yf(), f = i(d);
  ov(f, { wordmark: !0 }), jt(2, d, () => o), v(a, d), Mt();
}
function uv(a, { from: t, to: s }, r = {}) {
  var { delay: l = 0, duration: o = (P) => Math.sqrt(P) * 120, easing: d = gd } = r, f = getComputedStyle(a), h = f.transform === "none" ? "" : f.transform, [p, g] = f.transformOrigin.split(" ").map(parseFloat);
  p /= a.clientWidth, g /= a.clientHeight;
  var _ = kf(a), y = a.clientWidth / s.width / _, b = a.clientHeight / s.height / _, T = t.left + t.width * p, q = t.top + t.height * g, I = s.left + s.width * p, L = s.top + s.height * g, O = (T - I) * y, J = (q - L) * b, ne = t.width / s.width, R = t.height / s.height;
  return {
    delay: l,
    duration: typeof o == "function" ? o(Math.sqrt(O * O + J * J)) : o,
    easing: d,
    css: (P, N) => {
      var M = N * O, Y = N * J, V = P + N * ne, re = P + N * R;
      return `transform: ${h} translate(${M}px, ${Y}px) scale(${V}, ${re});`;
    }
  };
}
function kf(a) {
  if ("currentCSSZoom" in a)
    return (
      /** @type {number} */
      a.currentCSSZoom
    );
  for (var t = a, s = 1; t !== null; )
    s *= +getComputedStyle(t).zoom, t = /** @type {Element | null} */
    t.parentElement;
  return s;
}
var xf = /* @__PURE__ */ u('<button class="act svelte-4089l0"> </button>'), Sf = /* @__PURE__ */ u('<div><i class="svelte-4089l0"></i><span> </span><!></div>'), Mf = /* @__PURE__ */ u('<div class="t svelte-4089l0"></div>');
function zf(a, t) {
  St(t, !1), Cn();
  var s = Mf();
  We(s, 13, () => c.toasts, (r) => r.id, (r, l) => {
    var o = Sf(), d = n(i(o)), f = C(d, !0), h = n(d);
    {
      var p = (g) => {
        var _ = xf(), y = C(_, !0);
        z(() => w(y, e(l).action.label)), k("click", _, () => {
          e(l).action.fn(), $o(e(l).id);
        }), v(g, _);
      };
      S(h, (g) => {
        e(l).action && g(p);
      });
    }
    z(() => {
      Be(o, 1, `toast ${e(l).kind ?? ""}`, "svelte-4089l0"), w(f, e(l).text);
    }), Fo(o, () => uv, () => ({ duration: 300 })), jt(1, o, () => as, () => ({ x: 60, duration: 500, easing: pd })), jt(2, o, () => as, () => ({ x: 40, duration: 260, easing: md })), v(r, o);
  }), v(a, s), Mt();
}
Nt(["click"]);
var yl = /* @__PURE__ */ u('<div class="err svelte-z3vq2p"> </div>'), Cf = /* @__PURE__ */ u('<button class="btn">Continue for now</button>'), Ef = /* @__PURE__ */ u('<button class="btn">Cancel</button>'), Af = /* @__PURE__ */ u(`<div class="col svelte-z3vq2p"><button class="steam svelte-z3vq2p"><img src="/steam-signin.png" alt="" draggable="false" class="svelte-z3vq2p"/> </button> <p class="muted small svelte-z3vq2p">This opens Steam's own sign-in page in your browser. Haze never sees your password.</p> <!> <!> <!></div>`), Tf = /* @__PURE__ */ u('<div class="col wait svelte-z3vq2p"><div class="ring svelte-z3vq2p" aria-hidden="true"><i class="svelte-z3vq2p"></i><img src="/icon.png" alt="" draggable="false" class="svelte-z3vq2p"/></div> <b>Waiting for you to sign in on Steam...</b> <p class="muted small svelte-z3vq2p">Finish signing in in your browser. This page updates by itself.</p> <div class="row svelte-z3vq2p"><button class="btn sm"><!>Open the page again</button><button class="btn sm">Cancel</button></div></div>'), If = /* @__PURE__ */ u('<div class="col svelte-z3vq2p"><b> </b> <p class="muted small svelte-z3vq2p">Haze needs a free Steam Web API key to read your library. Paste it here once. It is saved for your account.</p> <input type="password" placeholder="32 letters and numbers" autocomplete="off"/> <a class="hint svelte-z3vq2p" href="#top">Get a free API key from Steam<!></a> <!> <button class="btn primary big"> </button></div>'), Lf = /* @__PURE__ */ u('<div class="col svelte-z3vq2p"><b>Signed in.</b></div>'), Pf = /* @__PURE__ */ u('<div class="sl svelte-z3vq2p"><!></div>');
function fv(a, t) {
  St(t, !0);
  let s = pt(t, "keep", 3, !1), r = pt(t, "allowSkip", 3, !1), l = /* @__PURE__ */ K("idle"), o = /* @__PURE__ */ K(""), d = /* @__PURE__ */ K(""), f = /* @__PURE__ */ K(""), h = /* @__PURE__ */ K(!1), p = /* @__PURE__ */ K(!1), g = 0;
  async function _() {
    m(o, ""), m(p, !1), m(h, !0);
    const N = await Ee("account:steamLogin", { keep: s() });
    if (m(h, !1), !N.ok) {
      m(o, N.error || "Haze could not start the sign-in. Check your internet connection and try again.", !0), m(p, !!N.unreachable);
      return;
    }
    m(l, "waiting"), y();
  }
  function y() {
    clearInterval(g), g = setInterval(
      async () => {
        let N;
        try {
          N = await Ee("account:steamLoginCheck");
        } catch {
          return;
        }
        if (N.expired) {
          clearInterval(g), m(l, "idle"), m(o, 'The sign-in was not finished in the browser in time. Press "Sign in with Steam" to try again.');
          return;
        }
        N.done && (clearInterval(g), b(N));
      },
      1800
    );
  }
  function b(N) {
    if (N.failed) {
      m(l, "idle"), m(o, N.error || 'Steam did not confirm the sign-in. Press "Sign in with Steam" to try again and finish it in the browser window.', !0);
      return;
    }
    if (N.needKey) {
      m(l, "key"), m(d, N.name || "", !0), m(o, N.error || "", !0);
      return;
    }
    m(l, "done"), t.onDone && t.onDone(N);
  }
  async function T() {
    m(h, !0), m(o, "");
    const N = await Ee("account:saveKey", { key: e(f) });
    m(h, !1), b(N);
  }
  async function q() {
    clearInterval(g), await Ee("account:steamLoginCancel"), m(l, "idle"), m(o, ""), t.onCancel && t.onCancel();
  }
  const I = (N, M) => {
    N.preventDefault(), Ee("app:openUrl", M);
  };
  Zr(() => clearInterval(g));
  var L = Pf(), O = i(L);
  {
    var J = (N) => {
      var M = Af(), Y = i(M), V = n(i(Y), 1, !0), re = n(Y, 4);
      {
        var se = (H) => {
          var G = yl(), F = C(G, !0);
          z(() => w(F, e(o))), v(H, G);
        };
        S(re, (H) => {
          e(o) && H(se);
        });
      }
      var $ = n(re, 2);
      {
        var E = (H) => {
          var G = Cf();
          k("click", G, () => t.onSkip && t.onSkip()), v(H, G);
        };
        S($, (H) => {
          e(p) && r() && H(E);
        });
      }
      var D = n($, 2);
      {
        var X = (H) => {
          var G = Ef();
          k("click", G, () => t.onCancel && t.onCancel()), v(H, G);
        };
        S(D, (H) => {
          s() && H(X);
        });
      }
      z(() => {
        Y.disabled = e(h), w(V, e(h) ? "Opening Steam..." : s() ? "Add an account with Steam" : "Sign in with Steam");
      }), k("click", Y, _), jt(1, M, () => Oa, () => ({ duration: 250 })), v(N, M);
    }, ne = (N) => {
      var M = Tf(), Y = n(i(M), 6), V = i(Y), re = i(V);
      ge(re, { name: "ext", size: 15 });
      var se = n(V);
      k("click", V, () => Ee("account:steamLoginReopen")), k("click", se, q), jt(1, M, () => Ys, () => ({ start: 0.96, duration: 400, easing: ja })), v(N, M);
    }, R = (N) => {
      var M = If(), Y = i(M), V = C(Y), re = n(Y, 4), se = n(re, 2), $ = n(i(se));
      ge($, { name: "ext", size: 13 });
      var E = n(se, 2);
      {
        var D = (G) => {
          var F = yl(), U = C(F, !0);
          z(() => w(U, e(o))), v(G, F);
        };
        S(E, (G) => {
          e(o) && G(D);
        });
      }
      var X = n(E, 2), H = C(X, !0);
      z(() => {
        w(V, `${e(d) ? "Welcome, " + e(d) + "." : "Signed in."} One more step.`), X.disabled = e(h) || !e(f), w(H, e(h) ? "Saving..." : "Continue");
      }), ca(re, () => e(f), (G) => m(f, G)), k("click", se, (G) => I(G, "https://steamcommunity.com/dev/apikey")), k("click", X, T), jt(1, M, () => Oa, () => ({ duration: 250 })), v(N, M);
    }, P = (N) => {
      var M = Lf();
      jt(1, M, () => Oa, () => ({ duration: 250 })), v(N, M);
    };
    S(O, (N) => {
      e(l) === "idle" ? N(J) : e(l) === "waiting" ? N(ne, 1) : e(l) === "key" ? N(R, 2) : N(P, -1);
    });
  }
  v(a, L), Mt();
}
Nt(["click"]);
var Va = Go(() => c), qf = /* @__PURE__ */ u('<div class="back svelte-1x5nu92" role="presentation"><div class="dlg glass svelte-1x5nu92" role="dialog" tabindex="-1" aria-label="Add an account"><button class="x btn icon sm svelte-1x5nu92" aria-label="Close"><!></button> <img class="logo svelte-1x5nu92" src="/icon.png" alt="" draggable="false"/> <h2 class="svelte-1x5nu92">Add an account</h2> <p class="muted svelte-1x5nu92">Sign in with another Steam account. Each account keeps its own play time and favorites, and you can switch between them from your picture at the top right.</p> <!></div></div>');
function Hf(a, t) {
  St(t, !1);
  const s = () => {
    Ee("account:steamLoginCancel"), Va(Va().addAccount = !1);
  };
  async function r(p) {
    Va(Va().steamId = p.steamId || (await Ee("app:boot")).steamId), Va(Va().games = []), Va(Va().favorites = []), Va(Va().hidden = []), Va(Va().collections = {}), await qs(), qa(), Va(Va().addAccount = !1), mt("Added " + (p.name || "the account") + ".");
  }
  Cn();
  var l = qf(), o = i(l), d = i(o), f = i(d);
  ge(f, { name: "x", size: 16 });
  var h = n(d, 8);
  fv(h, { keep: !0, onDone: r, onCancel: s }), At(l, (p, g) => Vs?.(p, g), () => s), k("click", l, s), k("click", o, (p) => p.stopPropagation()), k("keydown", o, () => {
  }), k("click", d, s), jt(1, o, () => Ys, () => ({ start: 0.92, duration: 450, easing: ja })), jt(3, l, () => Oa, () => ({ duration: 250 })), v(a, l), Mt();
}
Nt(["click", "keydown"]);
var Df = /* @__PURE__ */ u('<div class="back svelte-124xt8o" role="presentation"><div class="dlg glass svelte-124xt8o" role="alertdialog" tabindex="-1" aria-label="Close Haze?"><span class="ic svelte-124xt8o"><!></span> <h2 class="svelte-124xt8o">Close Haze?</h2> <p class="muted svelte-124xt8o"><b> </b> is still running. If you close Haze now, it stops counting your play time for this session.</p> <div class="row svelte-124xt8o"><button class="btn">Keep playing</button><button class="btn danger">Close anyway</button></div></div></div>');
function Nf(a, t) {
  St(t, !0);
  const s = /* @__PURE__ */ x(() => c.running && (Rs(c.running.id) || {}).name || c.running && c.running.name || "your game"), r = () => {
    c.confirmClose = !1;
  }, l = () => window.sl.close();
  var o = Df(), d = i(o), f = i(d), h = i(f);
  ge(h, { name: "stop", size: 22 });
  var p = n(f, 4), g = i(p), _ = C(g, !0), y = n(p, 2), b = i(y), T = n(b);
  At(o, (q, I) => Vs?.(q, I), () => r), z(() => w(_, e(s))), k("click", o, r), k("click", d, (q) => q.stopPropagation()), k("keydown", d, () => {
  }), k("click", b, r), k("click", T, l), jt(1, d, () => Ys, () => ({ start: 0.92, duration: 420, easing: ja })), jt(3, o, () => Oa, () => ({ duration: 220 })), v(a, o), Mt();
}
Nt(["click", "keydown"]);
var Of = /* @__PURE__ */ u('<span class="b svelte-1gl3gsj">.beta</span>'), jf = /* @__PURE__ */ u('<span class="ver"> <!></span>');
function Or(a, t) {
  St(t, !0);
  let s = pt(t, "v", 3, "");
  const r = /* @__PURE__ */ x(() => /\.beta$/i.test(s())), l = /* @__PURE__ */ x(() => s().replace(/\.beta$/i, ""));
  var o = jf(), d = i(o), f = n(d);
  {
    var h = (p) => {
      var g = Of();
      v(p, g);
    };
    S(f, (p) => {
      e(r) && p(h);
    });
  }
  z(() => w(d, e(l))), v(a, o), Mt();
}
var Rf = /* @__PURE__ */ u('<li class="svelte-1yltabx"></li>'), Ff = /* @__PURE__ */ u('<h4 class="svelte-1yltabx"></h4>'), Bf = /* @__PURE__ */ u('<p class="muted svelte-1yltabx"></p>'), Wf = /* @__PURE__ */ u('<ul class="svelte-1yltabx"></ul>'), Uf = /* @__PURE__ */ u('<p class="muted svelte-1yltabx">This version has no release notes yet.</p>'), Gf = /* @__PURE__ */ u('<div class="grow"><b>Downloaded.</b><div class="muted">Haze is closing and the installer is opening. Your settings and data are kept.</div></div> <button class="btn primary big">Open the installer</button>', 1), Yf = /* @__PURE__ */ u('<div class="grow"><b> </b><div class="track svelte-1yltabx"><i class="svelte-1yltabx"></i></div></div> <button class="btn">Hide</button>', 1), Vf = /* @__PURE__ */ u('<div class="grow muted">Your settings and data are kept.</div> <button class="btn">Later</button> <button class="btn primary big"><!>Update now</button>', 1), $f = /* @__PURE__ */ u(`<div class="back svelte-1yltabx" role="presentation"><div class="dlg glass svelte-1yltabx" role="dialog" tabindex="-1" aria-label="Update available"><div class="head svelte-1yltabx"><span class="ic svelte-1yltabx"><!></span> <div class="grow"><div class="eyebrow">Update available</div> <h2 class="svelte-1yltabx">Haze <!></h2> <div class="vers muted svelte-1yltabx">You have <!> <!> <b><!></b></div></div> <button class="btn icon sm" aria-label="Close"><!></button></div> <div class="notes svelte-1yltabx"><h3 class="svelte-1yltabx">What's new</h3> <!></div> <div class="foot svelte-1yltabx"><!></div></div></div>`);
function Kf(a, t) {
  St(t, !0);
  const s = /* @__PURE__ */ x(() => ru(c.update && c.update.notes)), r = /* @__PURE__ */ x(() => c.updateState === "downloading");
  async function l() {
    c.updateState = "downloading", c.updatePct = 0;
    const D = await Ee("update:install");
    if (!D.ok) {
      c.updateState = "", mt(D.error || "The update could not be downloaded.", "bad");
      return;
    }
    o();
  }
  async function o() {
    await Ee("update:restart") || mt("Could not start the installer.", "bad");
  }
  const d = () => {
    c.updateHidden = !0;
  };
  var f = $f(), h = i(f), p = i(h), g = i(p), _ = i(g);
  ge(_, { name: "download", size: 26 });
  var y = n(g, 2), b = n(i(y), 2), T = n(i(b));
  Or(T, {
    get v() {
      return c.update.version;
    }
  });
  var q = n(b, 2), I = n(i(q));
  Or(I, {
    get v() {
      return c.version;
    }
  });
  var L = n(I, 2);
  ge(L, { name: "back", size: 13 });
  var O = n(L, 2), J = i(O);
  Or(J, {
    get v() {
      return c.update.version;
    }
  });
  var ne = n(y, 2), R = i(ne);
  ge(R, { name: "x", size: 16 });
  var P = n(p, 2), N = n(i(P), 2);
  {
    var M = (D) => {
      var X = Wf();
      We(X, 21, () => e(s), yt, (H, G) => {
        var F = Kt(), U = Te(F);
        {
          var de = (be) => {
            var pe = Rf();
            is(pe, () => e(G).html, !0), v(be, pe);
          }, ye = (be) => {
            var pe = Ff();
            is(pe, () => e(G).html, !0), v(be, pe);
          }, Se = (be) => {
            var pe = Bf();
            is(pe, () => e(G).html, !0), v(be, pe);
          };
          S(U, (be) => {
            e(G).t === "li" ? be(de) : e(G).t === "h" ? be(ye, 1) : be(Se, -1);
          });
        }
        v(H, F);
      }), v(D, X);
    }, Y = (D) => {
      var X = Uf();
      v(D, X);
    };
    S(N, (D) => {
      e(s).length ? D(M) : D(Y, -1);
    });
  }
  var V = n(P, 2), re = i(V);
  {
    var se = (D) => {
      var X = Gf(), H = n(Te(X), 2);
      k("click", H, o), v(D, X);
    }, $ = (D) => {
      var X = Yf(), H = Te(X), G = i(H), F = C(G), U = n(G), de = C(U), ye = n(H, 2);
      z(() => {
        w(F, `Downloading ${c.updatePct ?? ""}%`), xt(de, `width:${c.updatePct ?? ""}%`);
      }), k("click", ye, d), v(D, X);
    }, E = (D) => {
      var X = Vf(), H = n(Te(X), 2), G = n(H, 2), F = i(G);
      ge(F, { name: "download", size: 18 }), k("click", H, d), k("click", G, l), v(D, X);
    };
    S(re, (D) => {
      c.updateState === "ready" ? D(se) : e(r) ? D($, 1) : D(E, -1);
    });
  }
  At(f, (D, X) => Vs?.(D, X), () => d), k("click", f, d), k("click", h, (D) => D.stopPropagation()), k("keydown", h, () => {
  }), k("click", ne, d), jt(1, h, () => Ys, () => ({ start: 0.93, duration: 480, easing: ja })), jt(3, f, () => Oa, () => ({ duration: 250 })), v(a, f), Mt();
}
Nt(["click", "keydown"]);
var La = Go(() => c), Xf = /* @__PURE__ */ u('<button class="btn primary">Open the installer</button>'), Zf = /* @__PURE__ */ u('<div class="track svelte-1hg8ima"><i class="svelte-1hg8ima"></i></div>'), Jf = /* @__PURE__ */ u('<button class="btn primary">Update</button><button class="btn">Later</button>', 1), Qf = /* @__PURE__ */ u('<div class="wrap svelte-1hg8ima"><div class="bar glass svelte-1hg8ima"><span class="ic svelte-1hg8ima"><!></span> <div class="grow"><b> </b> <div class="muted"> </div></div> <!></div></div>');
function e1(a, t) {
  St(t, !1);
  async function s() {
    La(La().updateState = "downloading"), La(La().updatePct = 0);
    const f = await Ee("update:install");
    if (!f.ok) {
      La(La().updateState = ""), mt(f.error || "The update could not be downloaded.", "bad");
      return;
    }
    r();
  }
  async function r() {
    await Ee("update:restart") || mt("Could not start the installer.", "bad");
  }
  Cn();
  var l = Kt(), o = Te(l);
  {
    var d = (f) => {
      var h = Qf(), p = i(h), g = i(p), _ = i(g);
      ge(_, { name: "download", size: 19 });
      var y = n(g, 2), b = i(y), T = C(b), q = n(b, 2), I = C(q, !0), L = n(y, 2);
      {
        var O = (R) => {
          var P = Xf();
          k("click", P, r), v(R, P);
        }, J = (R) => {
          var P = Zf(), N = C(P);
          z(() => xt(N, `width:${La().updatePct ?? ""}%`)), v(R, P);
        }, ne = (R) => {
          var P = Jf(), N = Te(P), M = n(N);
          k("click", N, s), k("click", M, () => La(La().update = null)), v(R, P);
        };
        S(L, (R) => {
          La().updateState === "ready" ? R(O) : La().updateState === "downloading" ? R(J, 1) : R(ne, -1);
        });
      }
      z(() => {
        w(T, `Haze ${La().update.version ?? ""} is ready to download`), w(I, La().updateState === "downloading" ? "Downloading " + La().updatePct + "%" : La().updateState === "ready" ? "Downloaded. Opening the installer..." : "A new version is available.");
      }), jt(3, h, () => Yo, () => ({ duration: 450, easing: ja })), v(f, h);
    };
    S(o, (f) => {
      La().update && La().updateHidden && La().updateState && f(d);
    });
  }
  v(a, l), Mt();
}
Nt(["click"]);
var t1 = /* @__PURE__ */ u('<div class="box glass svelte-l1k67z" style="z-index:1"><img class="logo rise svelte-l1k67z" style="--i:0" src="/icon.png" alt="Haze" draggable="false"/> <h1 class="rise svelte-l1k67z" style="--i:1"> </h1> <p class="muted rise svelte-l1k67z" style="--i:2"> </p> <div class="rise svelte-l1k67z" style="--i:3"><!></div></div>');
function a1(a, t) {
  St(t, !0);
  const s = /* @__PURE__ */ x(() => c.signedIn && c.migrate);
  async function r() {
    const y = await Ee("app:boot");
    c.signedIn = !0, c.migrate = !1, c.steamId = y.steamId, c.settings = y.settings, qa(), qs(), Jr().then(() => {
      c.me && c.me.linked && !c.me.prompted && (c.onboard = !0);
    });
  }
  const l = () => {
    c.migrate = !1;
  };
  var o = t1(), d = n(i(o), 2), f = i(d);
  f.nodeValue = "Sign in with Steam";
  var h = n(d, 2), p = C(h, !0), g = n(h, 2), _ = i(g);
  fv(_, {
    get allowSkip() {
      return e(s);
    },
    onDone: r,
    onSkip: l
  }), z(() => w(p, e(s) ? "Haze now signs in through Steam. Your library, favorites, collections and play time are kept. You only need to do this once." : "Haze shows your Steam games and counts your play time. Sign in to load your library.")), v(a, o), Mt();
}
function Pa(a) {
  if (a > 0 && a < 60) return "<1 min";
  const t = Math.round(a / 60);
  return t < 60 ? t + " min" : Math.floor(t / 60) + "h " + String(t % 60).padStart(2, "0") + "m";
}
const wl = new Intl.DateTimeFormat(void 0, { hour: "2-digit", minute: "2-digit", hourCycle: "h23" }), hi = (a) => wl.format(a) + "–" + wl.format(a + 36e5);
var s1 = /* @__PURE__ */ u('<img decoding="async" loading="lazy" draggable="false"/>'), r1 = /* @__PURE__ */ u('<span class="svelte-wo88vl"> </span>'), n1 = /* @__PURE__ */ u("<div><!></div>"), i1 = /* @__PURE__ */ u("<div><!> <!></div>");
function Ra(a, t) {
  St(t, !0);
  let s = pt(t, "kind", 3, "capsule"), r = pt(t, "alt", 3, ""), l = pt(t, "zoom", 3, !1), o = /* @__PURE__ */ K(Ut([])), d = /* @__PURE__ */ K(Ut([])), f = /* @__PURE__ */ K(!1), h = !1;
  const p = /* @__PURE__ */ x(() => ev.list(t.g, s())), g = /* @__PURE__ */ x(() => [
    ...e(p).slice(0, 1),
    ...e(d),
    ...e(p).slice(1)
  ]), _ = /* @__PURE__ */ x(() => e(g).find((R) => !e(o).includes(R)));
  let y;
  qt(() => {
    t.g.id !== y && (y = t.g.id, m(o, [], !0), m(d, [], !0), h = !1, m(f, !1));
  });
  function b(R) {
    if (m(f, !1), m(o, [...e(o), R], !0), !h && !t.g.nonSteam && /^\d+$/.test(String(t.g.id))) {
      h = !0;
      const P = t.g.id;
      Ee("art:resolve", P).then((N) => {
        N && t.g.id === P && m(d, (N[s()] || N.capsule || []).filter((M) => M.startsWith("https://")), !0);
      }).catch(() => {
      });
    }
  }
  const T = /* @__PURE__ */ x(() => [...t.g.name || "?"].reduce((R, P) => R + P.charCodeAt(0), 0) % 360);
  var q = i1();
  let I;
  var L = i(q);
  {
    var O = (R) => {
      var P = s1();
      let N;
      z(() => {
        Le(P, "src", e(_)), Le(P, "alt", r() || t.g.name), N = Be(P, 1, "svelte-wo88vl", null, N, { in: e(f) });
      }), Tt("load", P, () => m(f, !0)), Tt("error", P, () => b(e(_))), v(R, P);
    };
    S(L, (R) => {
      e(_) && R(O);
    });
  }
  var J = n(L, 2);
  {
    var ne = (R) => {
      var P = n1();
      let N;
      var M = i(P);
      {
        var Y = (V) => {
          var re = r1(), se = C(re, !0);
          z(($) => w(se, $), [() => (t.g.name || "?").trim()[0]?.toUpperCase()]), v(V, re);
        };
        S(M, (V) => {
          e(_) || V(Y);
        });
      }
      z(() => {
        N = Be(P, 1, "ph svelte-wo88vl", null, N, { skel: !!e(_) }), xt(P, `--h:${e(T) ?? ""}`);
      }), v(R, P);
    };
    S(J, (R) => {
      (!e(_) || !e(f)) && R(ne);
    });
  }
  z(() => I = Be(q, 1, "c svelte-wo88vl", null, I, { zoom: l() })), v(a, q), Mt();
}
var l1 = /* @__PURE__ */ u('<img alt="" draggable="false" class="svelte-6ho1go"/>'), o1 = /* @__PURE__ */ u('<span class="badge-art svelte-6ho1go" aria-hidden="true"><!></span>');
function pi(a, t) {
  St(t, !0);
  const s = /* @__PURE__ */ x(() => c.games.find((p) => String(p.id) === t.game.id) || { ...t.game, nonSteam: !/^\d+$/.test(t.game.id) }), r = /* @__PURE__ */ x(() => /^[a-f0-9]{40}$/i.test(e(s).iconHash || "") && /^\d+$/.test(e(s).id) ? "https://media.steampowered.com/steamcommunity/public/images/apps/" + e(s).id + "/" + e(s).iconHash + ".jpg" : "");
  let l = /* @__PURE__ */ K("");
  var o = o1(), d = i(o);
  {
    var f = (p) => {
      var g = l1();
      z(() => Le(g, "src", e(r))), Tt("error", g, () => m(l, e(r), !0)), v(p, g);
    }, h = (p) => {
      Ra(p, {
        get g() {
          return e(s);
        }
      });
    };
    S(d, (p) => {
      e(r) && e(l) !== e(r) ? p(f) : p(h, -1);
    });
  }
  v(a, o), Mt();
}
var v1 = /* @__PURE__ */ u('<span class="weekday svelte-8bi1sb"> </span>'), c1 = /* @__PURE__ */ u('<button class="svelte-8bi1sb"><!></button>'), d1 = /* @__PURE__ */ u('<span class="guide svelte-8bi1sb"></span>'), u1 = /* @__PURE__ */ u('<span class="art svelte-8bi1sb"><!></span>'), f1 = /* @__PURE__ */ u('<strong class="svelte-8bi1sb"> </strong> <span class="svelte-8bi1sb"> </span>', 1), h1 = /* @__PURE__ */ u('<div class="anchor svelte-8bi1sb" aria-hidden="true"><!> <div class="details svelte-8bi1sb"><small class="svelte-8bi1sb"> </small> <!></div></div>'), p1 = /* @__PURE__ */ u('<div><div class="plot svelte-8bi1sb" role="group" aria-label="Playtime over the last seven days"><svg aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none" class="svelte-8bi1sb"><defs><linearGradient x2="0" y2="1"><stop stop-color="currentColor" stop-opacity=".28"></stop><stop offset="1" stop-color="currentColor" stop-opacity="0"></stop></linearGradient></defs><polygon></polygon><polyline fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round" vector-effect="non-scaling-stroke"></polyline></svg> <!> <!> <i class="point svelte-8bi1sb"></i> <!></div></div>');
function hv(a, t) {
  const s = qc();
  St(t, !0);
  let r = pt(t, "compact", 3, !1), l = /* @__PURE__ */ K(null), o = /* @__PURE__ */ K(null);
  const d = /* @__PURE__ */ x(() => e(l) ?? e(o));
  qt(() => {
    t.oninspect?.(e(d));
  });
  const f = /* @__PURE__ */ x(() => Math.max(1, ...t.days.map((E) => E.seconds))), h = /* @__PURE__ */ x(() => t.days.map((E, D) => ({
    ...E,
    x: (D + 0.5) * 100 / 7,
    y: 90 - 80 * E.seconds / e(f)
  }))), p = /* @__PURE__ */ x(() => e(h).map((E) => E.x + "," + E.y).join(" ")), g = /* @__PURE__ */ x(() => e(h)[e(d)]), _ = (E) => new Date(E).toLocaleDateString(void 0, { weekday: "short" }), y = (E) => _(E.start) + " · " + Pa(E.seconds) + (E.peak ? ", peak " + hi(E.peak.start) + ", " + E.peak.game.name + " for " + Pa(E.peak.game.seconds) : "");
  let b;
  function T(E, D) {
    function X() {
      const G = b.getBoundingClientRect(), F = G.left + G.width * D.x / 100, U = G.top + G.height * D.y / 100, de = E.offsetWidth, ye = r() ? 12 : G.left - 12, Se = r() ? innerWidth - 12 : G.right + 12;
      E.style.left = Math.min(Se - de - F, Math.max(ye - F, -de / 2)) + "px";
      const be = (D.peak ? 49 : 12) + E.offsetHeight, pe = r() ? G.bottom - U + 10 : 14, Q = (r() || U - be < 150) && U + E.offsetHeight + pe < innerHeight;
      E.style.bottom = Q ? "auto" : D.peak ? "49px" : "12px", E.style.top = Q ? pe + "px" : "auto";
    }
    const H = new ResizeObserver(X);
    return H.observe(E), H.observe(b), window.addEventListener("scroll", X, !0), X(), {
      update(G) {
        D = G, X();
      },
      destroy() {
        H.disconnect(), window.removeEventListener("scroll", X, !0);
      }
    };
  }
  var q = p1();
  let I;
  var L = i(q), O = i(L), J = i(O), ne = C(J), R = n(J), P = n(R), N = n(O, 2);
  We(N, 17, () => e(h), yt, (E, D, X) => {
    var H = c1();
    xt(H, "", {}, { left: X * 100 / 7 + "%" });
    var G = i(H);
    {
      var F = (U) => {
        var de = v1(), ye = C(de, !0);
        z((Se) => w(ye, Se), [() => _(e(D).start)]), v(U, de);
      };
      S(G, (U) => {
        r() || U(F);
      });
    }
    z((U) => Le(H, "aria-label", U), [() => y(e(D))]), Tt("pointerenter", H, () => m(l, X, !0)), Tt("focus", H, (U) => {
      U.currentTarget.matches(":focus-visible") && m(o, X, !0);
    }), Tt("blur", H, () => m(o, null)), k("click", H, (U) => {
      (!U.detail || U.pointerType === "touch") && m(o, X, !0);
    }), k("keydown", H, (U) => {
      U.key === "Escape" && (m(l, null), m(o, null));
    }), v(E, H);
  });
  var M = n(N, 2);
  {
    var Y = (E) => {
      var D = d1();
      let X;
      z(() => X = xt(D, "", X, { left: e(g).x + "%" })), v(E, D);
    };
    S(M, (E) => {
      e(g) && E(Y);
    });
  }
  var V = n(M, 2);
  let re;
  var se = n(V, 2);
  {
    var $ = (E) => {
      var D = h1();
      let X;
      var H = i(D);
      {
        var G = (be) => {
          var pe = Kt(), Q = Te(pe);
          Ha(Q, () => e(g).peak.game.id, (j) => {
            var A = u1(), ie = i(A);
            pi(ie, {
              get game() {
                return e(g).peak.game;
              }
            }), v(j, A);
          }), v(be, pe);
        };
        S(H, (be) => {
          e(g).peak && be(G);
        });
      }
      var F = n(H, 2), U = i(F), de = C(U), ye = n(U, 2);
      {
        var Se = (be) => {
          var pe = f1(), Q = Te(pe), j = C(Q, !0), A = n(Q, 2), ie = C(A);
          z(
            (we, B) => {
              w(j, e(g).peak.game.name), w(ie, `${we ?? ""} · ${B ?? ""}`);
            },
            [
              () => hi(e(g).peak.start),
              () => Pa(e(g).peak.game.seconds)
            ]
          ), v(be, pe);
        };
        S(ye, (be) => {
          e(g).peak && be(Se);
        });
      }
      At(F, (be, pe) => T?.(be, pe), () => e(g)), z(
        (be, pe) => {
          X = xt(D, "", X, { left: e(g).x + "%", top: e(g).y + "%" }), w(de, `${be ?? ""} · ${pe ?? ""} total`);
        },
        [
          () => _(e(g).start),
          () => Pa(e(g).seconds)
        ]
      ), v(E, D);
    };
    S(se, (E) => {
      e(g) && E($);
    });
  }
  Xt(L, (E) => b = E, () => b), z(() => {
    I = Be(q, 1, "timeline svelte-8bi1sb", null, I, { compact: r() }), Le(ne, "id", s), Le(R, "points", e(h)[0].x + ",100 " + e(p) + " " + e(h)[6].x + ",100"), Le(R, "fill", "url(#" + s + ")"), Le(P, "points", e(p)), Le(P, "stroke-width", r() ? 1.8 : 2.3), re = xt(V, "", re, {
      left: (e(g) || e(h)[6]).x + "%",
      top: (e(g) || e(h)[6]).y + "%"
    });
  }), Tt("pointerleave", L, () => m(l, null)), v(a, q), Mt();
}
Nt(["click", "keydown"]);
function Da(a, t) {
  St(t, !0);
  let s = pt(t, "value", 3, 0), r = pt(t, "format", 3, (g) => Math.round(g).toLocaleString()), l = pt(t, "duration", 3, 900), o = /* @__PURE__ */ K(0), d = 0, f = 0;
  function h(g) {
    if (wa() || !l() || document.hidden || !document.hasFocus()) {
      cancelAnimationFrame(f), m(o, d = g, !0);
      return;
    }
    cancelAnimationFrame(f);
    const _ = performance.now(), y = d, b = (T) => {
      const q = document.hidden || !document.hasFocus() ? 1 : Math.min(1, (T - _) / l()), I = 1 - Math.pow(1 - q, 4);
      m(o, d = y + (g - y) * I, !0), q < 1 ? f = requestAnimationFrame(b) : d = g;
    };
    f = requestAnimationFrame(b);
  }
  qt(() => (h(Number(s()) || 0), () => cancelAnimationFrame(f)));
  var p = za();
  z((g) => w(p, g), [() => r()(e(o))]), v(a, p), Mt();
}
var m1 = /* @__PURE__ */ u('<div class="frame svelte-hc2643"><div><!></div></div>');
function g1(a, t) {
  St(t, !0);
  let s;
  function r(f) {
    let h = f.offsetHeight, p;
    const g = new ResizeObserver(() => {
      const _ = f.offsetHeight;
      if (_ === h) return;
      const y = p?.playState === "running" ? s.getBoundingClientRect().height : h;
      p?.cancel(), wa() || (p = s.animate([{ height: y + "px" }, { height: _ + "px" }], { duration: 400, easing: "cubic-bezier(.22,.8,.28,1)" })), h = _;
    });
    return g.observe(f), {
      destroy() {
        g.disconnect(), p?.cancel();
      }
    };
  }
  var l = m1(), o = i(l), d = i(o);
  mn(d, () => t.children), At(o, (f) => r?.(f)), Xt(l, (f) => s = f, () => s), v(a, l), Mt();
}
var _1 = /* @__PURE__ */ u('<div class="note svelte-hsc1uf"><span> </span> </div>'), b1 = /* @__PURE__ */ u('<button class="btn">Retry loading activity</button>'), y1 = /* @__PURE__ */ u('<div class="skel" style="height:114px;border-radius:16px"></div>'), rn = /* @__PURE__ */ u('<div class="note svelte-hsc1uf"> </div>'), kl = /* @__PURE__ */ u('<button><i class="svelte-hsc1uf"><span class="svelte-hsc1uf"></span></i></button>'), w1 = /* @__PURE__ */ u('<small class="svelte-hsc1uf"> </small>'), k1 = /* @__PURE__ */ u('<div class="note svelte-hsc1uf"><b class="name svelte-hsc1uf"> </b></div>'), x1 = /* @__PURE__ */ u('<button class="svelte-hsc1uf"> </button>'), S1 = /* @__PURE__ */ u('<button class="rank svelte-hsc1uf"><small class="svelte-hsc1uf"></small> <span class="picture svelte-hsc1uf"><!></span> <span class="result"><span class="line svelte-hsc1uf"><strong class="svelte-hsc1uf"> </strong> </span> <span class="meter svelte-hsc1uf"><i class="svelte-hsc1uf"></i></span></span></button>'), M1 = /* @__PURE__ */ u('<div class="columns svelte-hsc1uf"><div class="overview svelte-hsc1uf"><p class="svelte-hsc1uf">Monthly playtime</p> <div class="number svelte-hsc1uf"><!></div> <div class="winner svelte-hsc1uf"><span class="picture svelte-hsc1uf"><!></span> <div><div class="gold svelte-hsc1uf"><!> #1 GAME OF THE MONTH</div> <strong class="svelte-hsc1uf"> </strong> <p class="svelte-hsc1uf"> </p></div></div> <div class="meter svelte-hsc1uf"><i class="svelte-hsc1uf"></i></div> <footer class="svelte-hsc1uf"><div><p class="svelte-hsc1uf">Active days</p> </div> <div><p class="svelte-hsc1uf">Best streak</p> </div> <div><p class="svelte-hsc1uf">Peak hour</p> </div></footer></div> <div class="podium svelte-hsc1uf"><p class="svelte-hsc1uf">Monthly podium</p> <!> <footer class="svelte-hsc1uf"><p class="svelte-hsc1uf"><!>Longest session</p><span> </span></footer></div></div>'), z1 = /* @__PURE__ */ u('<p class="empty svelte-hsc1uf"> </p>'), C1 = /* @__PURE__ */ u('<div class="metrics svelte-hsc1uf"><div class="metric svelte-hsc1uf"><div class="caption svelte-hsc1uf">Today <small class="svelte-hsc1uf">3 days</small></div> <div class="number svelte-hsc1uf"><!></div> <!> <div class="bars svelte-hsc1uf" role="group" aria-label="Recent days"></div></div> <div class="metric weekly svelte-hsc1uf"><div class="caption svelte-hsc1uf">Last 7 days <!></div> <div class="number svelte-hsc1uf"><!></div> <!> <div class="week-plot svelte-hsc1uf"><!></div></div> <div class="metric monthstat svelte-hsc1uf"><div class="caption svelte-hsc1uf">Last 30 days <small class="svelte-hsc1uf"> </small></div> <div class="number svelte-hsc1uf"><!></div> <div class="note average svelte-hsc1uf">Avg <b class="svelte-hsc1uf"> </b> / session</div> <div class="note active-days svelte-hsc1uf"> </div> <button class="ring svelte-hsc1uf"><svg viewBox="0 0 48 48" aria-hidden="true" class="svelte-hsc1uf"><circle cx="24" cy="24" r="20" class="svelte-hsc1uf"></circle><circle cx="24" cy="24" r="20" pathLength="100" stroke-dasharray="100" class="svelte-hsc1uf"></circle></svg> <b class="svelte-hsc1uf"> </b></button></div> <div class="metric svelte-hsc1uf"><div class="caption svelte-hsc1uf">Total playtime <small class="svelte-hsc1uf"> </small></div> <div class="number svelte-hsc1uf"><!></div> <!> <div class="bars totals svelte-hsc1uf" role="group" aria-label="Top games"></div></div></div> <section class="recap svelte-hsc1uf" aria-label="Monthly recap"><header class="svelte-hsc1uf"><!> <div class="titleblock svelte-hsc1uf"><h3 class="svelte-hsc1uf"> </h3> <p class="svelte-hsc1uf"> </p></div> <div class="picker svelte-hsc1uf"></div></header> <!></section>', 1), E1 = /* @__PURE__ */ u('<section class="activity svelte-hsc1uf" aria-label="Activity"><!></section>');
function A1(a, t) {
  St(t, !0);
  const s = (H, G = Ka, F = Ka, U = Ka) => {
    var de = _1(), ye = i(de);
    let Se;
    var be = C(ye, !0), pe = n(ye);
    z(
      (Q) => {
        Se = Be(ye, 1, "change svelte-hsc1uf", null, Se, { down: G() < F(), up: G() > F() }), w(be, Q), w(pe, ` ${U() ?? ""}`);
      },
      [() => re(G(), F())]
    ), v(H, de);
  };
  let r = /* @__PURE__ */ K(null), l = /* @__PURE__ */ K(0), o = /* @__PURE__ */ K(!1), d = /* @__PURE__ */ K(0);
  qt(() => {
    t.owner === c.steamId && c.running, e(d);
    let H = !0;
    return m(o, !1), Ee("activity:overview", t.owner).then((G) => {
      H && (m(r, G, !0), m(o, !G));
    }).catch(() => {
      H && m(o, !0);
    }), () => {
      H = !1;
    };
  });
  const f = /* @__PURE__ */ x(() => e(r)?.week), h = /* @__PURE__ */ x(() => e(r)?.month), p = /* @__PURE__ */ x(() => e(r)?.recaps[e(l)]), g = /* @__PURE__ */ x(() => e(p)?.games[0]), _ = /* @__PURE__ */ x(() => e(r)?.saved?.total ?? t.games.reduce((H, G) => H + da(G), 0)), y = /* @__PURE__ */ x(() => t.games.reduce((H, G) => H + (G.size || 0), 0)), b = /* @__PURE__ */ x(() => e(r)?.saved?.ranked ?? t.games.map((H) => ({ id: String(H.id), name: H.name, seconds: da(H) })).filter((H) => H.seconds > 0).sort((H, G) => G.seconds - H.seconds).slice(0, 8));
  let T = /* @__PURE__ */ K(null), q = /* @__PURE__ */ K(null), I = /* @__PURE__ */ K(null);
  const L = /* @__PURE__ */ x(() => e(f)?.days[e(q)]), O = /* @__PURE__ */ x(() => e(b)[e(I)]), J = new Intl.DateTimeFormat(void 0, { weekday: "short", day: "numeric", month: "short" }), ne = (H) => J.format(H), R = (H) => H && H < 3600 ? Pa(H) : (H / 3600).toLocaleString(void 0, { maximumFractionDigits: H < 36e4 ? 1 : 0 }) + " h", P = /* @__PURE__ */ x(() => e(f)?.days.slice(-3) || []), N = /* @__PURE__ */ x(() => e(P)[e(T)]), M = /* @__PURE__ */ x(() => Math.max(1, ...e(P).map((H) => H.seconds))), Y = /* @__PURE__ */ x(() => Math.round((e(h)?.active || 0) * 100 / 30)), V = /* @__PURE__ */ x(() => new Set(t.games.map((H) => String(H.id))));
  function re(H, G) {
    if (!G) return H ? "New" : "—";
    const F = Math.round(100 * (H - G) / G);
    return (F > 0 ? "↑ " : F < 0 ? "↓ " : "") + Math.abs(F) + "%";
  }
  var se = E1(), $ = i(se);
  {
    var E = (H) => {
      var G = b1();
      k("click", G, () => Dr(d)), v(H, G);
    }, D = (H) => {
      var G = y1();
      v(H, G);
    }, X = (H) => {
      var G = C1(), F = Te(G), U = i(F), de = n(i(U), 2), ye = i(de);
      {
        let je = /* @__PURE__ */ x(() => e(N)?.seconds ?? e(P)[2].seconds);
        Da(ye, {
          get value() {
            return e(je);
          },
          get format() {
            return Pa;
          },
          duration: 630
        });
      }
      var Se = n(de, 2);
      {
        var be = (je) => {
          var ct = rn(), Ke = C(ct);
          z((vt, st) => w(Ke, `${vt ?? ""} · ${st ?? ""}`), [
            () => e(T) === 2 ? "Today" : ne(e(N).start),
            () => Pa(e(N).seconds)
          ]), v(je, ct);
        }, pe = (je) => {
          s(je, () => e(P)[2].seconds, () => e(f).total / 7, () => "vs 7d avg");
        };
        S(Se, (je) => {
          e(N) ? je(be) : je(pe, -1);
        });
      }
      var Q = n(Se, 2);
      We(Q, 21, () => e(P), yt, (je, ct, Ke) => {
        var vt = kl();
        let st;
        var It = i(vt), $t = i(It);
        let ta;
        z(
          (Ct) => {
            Le(vt, "aria-label", Ct), st = Be(vt, 1, "svelte-hsc1uf", null, st, { lit: (e(T) ?? 2) === Ke }), ta = xt($t, "", ta, { height: 100 * e(ct).seconds / e(M) + "%" });
          },
          [
            () => ne(e(ct).start) + " · " + Pa(e(ct).seconds)
          ]
        ), Tt("pointerenter", vt, () => m(T, Ke, !0)), Tt("focus", vt, () => m(T, Ke, !0)), Tt("blur", vt, () => m(T, null)), k("click", vt, () => m(T, Ke, !0)), v(je, vt);
      });
      var j = n(U, 2), A = i(j), ie = n(i(A));
      {
        var we = (je) => {
          var ct = w1(), Ke = C(ct);
          z(() => w(Ke, `${e(f).sessions ?? ""} ${e(f).sessions === 1 ? "session" : "sessions"}`)), v(je, ct);
        };
        S(ie, (je) => {
          e(L) || je(we);
        });
      }
      var B = n(A, 2), ae = i(B);
      {
        let je = /* @__PURE__ */ x(() => e(L)?.seconds ?? e(f).total);
        Da(ae, {
          get value() {
            return e(je);
          },
          get format() {
            return Pa;
          },
          duration: 640
        });
      }
      var Z = n(B, 2);
      {
        var W = (je) => {
          var ct = rn(), Ke = C(ct);
          z((vt, st) => w(Ke, `${vt ?? ""} · ${st ?? ""}`), [
            () => e(q) === 6 ? "Today" : ne(e(L).start),
            () => Pa(e(L).seconds)
          ]), v(je, ct);
        }, ve = (je) => {
          s(je, () => e(f).total, () => e(f).previous, () => "vs prev 7d");
        };
        S(Z, (je) => {
          e(L) ? je(W) : je(ve, -1);
        });
      }
      var me = n(Z, 2), Me = i(me);
      hv(Me, {
        get days() {
          return e(f).days;
        },
        compact: !0,
        oninspect: (je) => m(q, je, !0)
      });
      var le = n(j, 2), ze = i(le), Oe = n(i(ze)), fe = C(Oe), oe = n(ze, 2), Ce = i(oe);
      Da(Ce, {
        get value() {
          return e(h).total;
        },
        get format() {
          return Pa;
        },
        duration: 680
      });
      var Ue = n(oe, 2), De = n(i(Ue)), $e = C(De, !0), Ze = n(Ue, 2), Xe = C(Ze), dt = n(Ze, 2), _e = i(dt), ee = n(i(_e)), ke = n(_e, 2), Ge = C(ke), ue = n(le, 2), he = i(ue), Ie = n(i(he)), Pe = C(Ie, !0), ce = n(he, 2), Re = i(ce);
      {
        let je = /* @__PURE__ */ x(() => e(O)?.seconds ?? e(_));
        Da(Re, {
          get value() {
            return e(je);
          },
          format: R,
          duration: 660
        });
      }
      var qe = n(ce, 2);
      {
        var Ae = (je) => {
          var ct = k1(), Ke = i(ct), vt = C(Ke);
          z(() => w(vt, `#${e(I) + 1} · ${e(O).name ?? ""}`)), v(je, ct);
        }, Ne = (je) => {
          var ct = rn(), Ke = C(ct);
          z(() => w(Ke, `${e(r).saved.count ?? ""} ${e(r).saved.count === 1 ? "game" : "games"} · ${e(r).saved.cached ? "Last synced" : "Tracked on this PC"}`)), v(je, ct);
        }, at = (je) => {
          var ct = rn(), Ke = C(ct);
          z(() => w(Ke, `${t.games.length ?? ""} games · ${t.installed ?? ""} installed · ${t.favorites ?? ""} ${t.favorites === 1 ? "favorite" : "favorites"}`)), v(je, ct);
        };
        S(qe, (je) => {
          e(O) ? je(Ae) : e(r).saved ? je(Ne, 1) : je(at, -1);
        });
      }
      var Je = n(qe, 2);
      We(Je, 21, () => e(b), yt, (je, ct, Ke) => {
        var vt = kl();
        let st;
        var It = i(vt), $t = i(It);
        let ta;
        z(
          (Ct) => {
            Le(vt, "aria-label", Ct), st = Be(vt, 1, "svelte-hsc1uf", null, st, { lit: (e(I) ?? 0) === Ke }), ta = xt($t, "", ta, {
              height: 100 * e(ct).seconds / e(b)[0].seconds + "%"
            });
          },
          [() => e(ct).name + " · " + Pa(e(ct).seconds)]
        ), Tt("pointerenter", vt, () => m(I, Ke, !0)), Tt("focus", vt, () => m(I, Ke, !0)), Tt("blur", vt, () => m(I, null)), k("click", vt, () => m(I, Ke, !0)), v(je, vt);
      });
      var nt = n(F, 2), ot = i(nt), ft = i(ot);
      ge(ft, { name: "chart", size: 19 });
      var wt = n(ft, 2), kt = i(wt), ht = C(kt), Fe = n(kt, 2), tt = C(Fe), Qe = n(wt, 2);
      let it;
      We(Qe, 20, () => ["This month", "Last month"], yt, (je, ct, Ke) => {
        var vt = x1(), st = C(vt, !0);
        z(() => {
          Le(vt, "aria-pressed", e(l) === Ke), w(st, ct);
        }), k("click", vt, () => m(l, Ke, !0)), v(je, vt);
      });
      var gt = n(ot, 2);
      g1(gt, {
        children: (je, ct) => {
          var Ke = Kt(), vt = Te(Ke);
          Ha(vt, () => e(l), (st) => {
            var It = Kt(), $t = Te(It);
            {
              var ta = (Lt) => {
                var Rt = M1(), Qt = i(Rt), Ft = n(i(Qt), 2), _t = i(Ft);
                Da(_t, {
                  get value() {
                    return e(p).total;
                  },
                  get format() {
                    return Pa;
                  },
                  duration: 650
                });
                var te = n(Ft, 2), He = i(te), Ye = i(He);
                pi(Ye, {
                  get game() {
                    return e(g);
                  }
                });
                var xe = n(He, 2), lt = i(xe), Ve = i(lt);
                ge(Ve, { name: "trophy", size: 14 });
                var rt = n(lt, 2), bt = C(rt, !0), Et = n(rt, 2), Yt = C(Et), Ot = n(te, 2), aa = i(Ot);
                let Zt;
                var Gt = n(Ot, 2), sa = i(Gt), la = n(i(sa)), oa = n(sa, 2), Bt = n(i(oa)), Dt = n(oa, 2), Vt = n(i(Dt)), Ta = n(Qt, 2), _a = n(i(Ta), 2);
                We(_a, 17, () => e(p).games.slice(0, 3), yt, (Ia, pa, Cs) => {
                  var rs = S1(), et = i(rs);
                  et.textContent = `#${Cs + 1}`;
                  var Pt = n(et, 2), ra = i(Pt);
                  pi(ra, {
                    get game() {
                      return e(pa);
                    }
                  });
                  var ua = n(Pt, 2), zt = i(ua), ut = i(zt), Ht = C(ut, !0), na = n(ut, 1, !0), Ba = n(zt, 2), Mr = i(Ba);
                  let ys;
                  z(
                    (en, bv) => {
                      rs.disabled = en, w(Ht, e(pa).name), w(na, bv), ys = xt(Mr, "", ys, { width: e(pa).seconds * 100 / e(g).seconds + "%" });
                    },
                    [
                      () => t.owner !== c.steamId || !e(V).has(e(pa).id),
                      () => Pa(e(pa).seconds)
                    ]
                  ), k("click", rs, () => Aa(e(pa).id)), v(Ia, rs);
                });
                var Fa = n(_a, 2), Ya = i(Fa), Sa = i(Ya);
                ge(Sa, { name: "clock", size: 14 });
                var Qa = n(Ya), ds = C(Qa);
                z(
                  (Ia, pa, Cs, rs, et) => {
                    w(bt, e(g).name), w(Yt, `${Ia ?? ""} · ${pa ?? ""}% of month`), Zt = xt(aa, "", Zt, { width: e(g).seconds * 100 / e(p).total + "%" }), w(la, `${e(p).active ?? ""} d`), w(Bt, `${e(p).best ?? ""} d`), w(Vt, `${Cs ?? ""} · ${rs ?? ""}`), w(ds, `${et ?? ""} · ${e(p).longest.name ?? ""}`);
                  },
                  [
                    () => Pa(e(g).seconds),
                    () => Math.round(e(g).seconds * 100 / e(p).total),
                    () => new Date(e(p).peak.start).toLocaleDateString(void 0, { weekday: "short" }),
                    () => hi(e(p).peak.start),
                    () => Pa(e(p).longest.seconds)
                  ]
                ), v(Lt, Rt);
              }, Ct = (Lt) => {
                var Rt = z1(), Qt = C(Rt);
                z(() => w(Qt, `No sessions recorded ${e(l) ? "last" : "this"} month.`)), v(Lt, Rt);
              };
              S($t, (Lt) => {
                e(g) ? Lt(ta) : Lt(Ct, -1);
              });
            }
            v(st, It);
          }), v(je, Ke);
        },
        $$slots: { default: !0 }
      }), z(
        (je, ct, Ke, vt) => {
          w(fe, `${e(h).active ?? ""}/30 d`), w($e, je), w(Xe, `${e(h).active ?? ""} active ${e(h).active === 1 ? "day" : "days"} · ${ct ?? ""}/day`), Le(dt, "aria-label", `Active on ${e(h).active ?? ""} of 30 days`), Le(ee, "stroke-dashoffset", 100 - e(Y)), w(Ge, `${e(Y) ?? ""}%`), w(Pe, Ke), w(ht, `Monthly recap · ${vt ?? ""}`), w(tt, `Your highlights and personal bests ${e(l) ? "last" : "this"} month`), it = xt(Qe, "", it, { "--month": e(l) });
        },
        [
          () => Pa(e(h).total / (e(h).sessions || 1)),
          () => Pa(e(h).total / (e(h).active || 1)),
          () => e(r).saved ? e(r).saved.cached ? "Saved library" : "Local only" : $a(e(y)),
          () => new Date(e(p).from).toLocaleDateString(void 0, { month: "long", year: "numeric" })
        ]
      ), Tt("pointerleave", Q, () => m(T, null)), k("click", dt, (je) => je.currentTarget.focus()), Tt("pointerleave", Je, () => m(I, null)), v(H, G);
    };
    S($, (H) => {
      e(o) ? H(E) : e(f) ? H(X, -1) : H(D, 1);
    });
  }
  v(a, se), Mt();
}
Nt(["click"]);
const xl = (a, t = Ka) => {
  var s = I1(), r = i(s);
  {
    var l = (d) => {
      var f = T1();
      z(() => Le(f, "src", t().avatar)), v(d, f);
    }, o = (d) => {
      var f = za();
      z((h) => w(f, h), [() => (t().name || "?")[0].toUpperCase()]), v(d, f);
    };
    S(r, (d) => {
      t().avatar ? d(l) : d(o, -1);
    });
  }
  v(a, s);
};
var T1 = /* @__PURE__ */ u('<img alt="" class="svelte-q40tt"/>'), I1 = /* @__PURE__ */ u('<span class="avatar svelte-q40tt"><!></span>'), L1 = /* @__PURE__ */ u('<button role="option" class="svelte-q40tt"><!> <span class="identity svelte-q40tt"><b class="svelte-q40tt"> </b><small class="svelte-q40tt"> </small></span> <!></button>'), P1 = /* @__PURE__ */ u('<div class="options svelte-q40tt" role="listbox" aria-label="View account activity"></div>'), q1 = /* @__PURE__ */ u('<div class="picker svelte-q40tt"><button class="trigger svelte-q40tt" aria-haspopup="listbox"><!><b class="svelte-q40tt"> </b><span><!></span></button> <!></div>'), H1 = /* @__PURE__ */ u('<div class="page"><div class="phead svelte-q40tt"><h1 class="title svelte-q40tt">Activity</h1> <button class="weekly svelte-q40tt">Weekly Wrapped <!></button> <!></div> <!></div>');
function D1(a, t) {
  St(t, !0);
  let s = /* @__PURE__ */ K(""), r = /* @__PURE__ */ K(!1), l = /* @__PURE__ */ K(void 0), o = /* @__PURE__ */ K(void 0);
  const d = /* @__PURE__ */ x(() => fa.profiles.find((R) => R.steamId === e(s)) || fa.profiles.find((R) => R.steamId === c.steamId)), f = /* @__PURE__ */ x(() => e(d)?.steamId || c.steamId), h = /* @__PURE__ */ x(() => new Set(c.hidden)), p = /* @__PURE__ */ x(() => c.games.filter((R) => !e(h).has(R.id))), g = /* @__PURE__ */ x(() => e(p).filter((R) => c.favorites.includes(R.id)).length), _ = /* @__PURE__ */ x(() => e(p).filter((R) => R.installed).length);
  qt(() => {
    c.steamId, m(s, ""), m(r, !1);
  });
  function y() {
    m(r, !1), e(o)?.focus({ preventScroll: !0 });
  }
  async function b(R) {
    if (!e(l)?.contains(R.target)) return;
    if (R.key === "Escape" && e(r)) {
      R.preventDefault(), y();
      return;
    }
    if (!["ArrowUp", "ArrowDown", "Home", "End"].includes(R.key)) return;
    R.preventDefault(), m(r, !0), await cs();
    const P = [...e(l).querySelectorAll("[role=option]")];
    if (!P.length) return;
    const N = P.indexOf(R.target), M = R.key === "Home" ? 0 : R.key === "End" ? P.length - 1 : N < 0 ? P.findIndex((Y) => Y.ariaSelected === "true") : (N + (R.key === "ArrowDown" ? 1 : -1) + P.length) % P.length;
    P[Math.max(0, M)].focus();
  }
  var T = H1();
  Tt("keydown", Za, b), Tt("pointerdown", Za, (R) => {
    e(r) && !e(l)?.contains(R.target) && m(r, !1);
  }), Tt("focusin", Za, (R) => {
    e(r) && !e(l)?.contains(R.target) && m(r, !1);
  }), Tt("blur", Za, () => m(r, !1));
  var q = i(T), I = n(i(q), 2), L = n(i(I));
  ge(L, { name: "right", size: 14 });
  var O = n(I, 2);
  {
    var J = (R) => {
      var P = q1(), N = i(P), M = i(N);
      xl(M, () => e(d));
      var Y = n(M), V = C(Y, !0), re = n(Y);
      let se;
      var $ = i(re);
      ge($, { name: "down", size: 17 }), Xt(N, (X) => m(o, X), () => e(o));
      var E = n(N, 2);
      {
        var D = (X) => {
          var H = P1();
          We(H, 21, () => fa.profiles, (G) => G.steamId, (G, F) => {
            var U = L1(), de = i(U);
            xl(de, () => e(F));
            var ye = n(de, 2), Se = i(ye), be = C(Se, !0), pe = n(Se), Q = C(pe, !0), j = n(ye, 2);
            {
              var A = (ie) => {
                ge(ie, { name: "check", size: 16 });
              };
              S(j, (ie) => {
                e(f) === e(F).steamId && ie(A);
              });
            }
            z(() => {
              Le(U, "aria-selected", e(F).steamId === e(f)), w(be, e(F).name || e(F).steamId), w(Q, e(F).steamId === c.steamId ? "Signed in" : e(F).steamId);
            }), k("click", U, () => {
              m(s, e(F).steamId, !0), y();
            }), v(G, U);
          }), v(X, H);
        };
        S(E, (X) => {
          e(r) && X(D);
        });
      }
      Xt(P, (X) => m(l, X), () => e(l)), z(() => {
        Le(N, "aria-label", "View activity for " + e(d).name), Le(N, "aria-expanded", e(r)), w(V, e(d).name || e(f)), se = Be(re, 1, "arrow svelte-q40tt", null, se, { up: e(r) });
      }), k("click", N, () => m(r, !e(r))), v(R, P);
    };
    S(O, (R) => {
      e(d) && R(J);
    });
  }
  var ne = n(q, 2);
  Ha(ne, () => e(f), (R) => {
    A1(R, {
      get owner() {
        return e(f);
      },
      get games() {
        return e(p);
      },
      get favorites() {
        return e(g);
      },
      get installed() {
        return e(_);
      }
    });
  }), k("click", I, () => Wr(e(f))), v(a, T), Mt();
}
Nt(["click"]);
const pv = "cubic-bezier(.22,.85,.28,1.13)";
function mv(a, t) {
  let s, r, l, o = !1;
  const d = new AbortController(), f = (y, b, T = !1) => a.addEventListener(y, b, { signal: d.signal, capture: T });
  function h(y) {
    if (y.button !== 0 || !y.isPrimary || s) return;
    o = !1;
    const b = t(y);
    if (!b) return;
    const { bar: T, stops: q, active: I } = b;
    l?.cancel(), s = {
      ...b,
      id: y.pointerId,
      x: y.clientX,
      origin: q[I],
      goal: 0,
      pos: 0,
      stretch: 0,
      near: I,
      moved: !1,
      width: T.offsetWidth,
      last: 0
    }, b.target.setPointerCapture(y.pointerId);
  }
  function p(y) {
    const b = s;
    if (r = 0, !b) return;
    const T = b.last ? Math.max(0, y - b.last) : 16;
    b.last = y, b.pos += (b.goal - b.pos) * (b.instant ? 1 : 1 - Math.exp(-T / 54));
    const q = Math.abs(b.goal - b.pos), I = b.instant ? 0 : Math.min(0.2, (q * 0.13 + Math.abs(b.stretch) * 0.55) / b.width);
    b.bar.style.translate = b.pos + "px 0", b.bar.style.scale = 1 + I + " " + (1 - I * 0.42), q > 0.06 ? r = requestAnimationFrame(p) : b.last = 0;
  }
  function g(y) {
    const b = s;
    if (!b || y.pointerId !== b.id) return;
    const T = y.clientX - b.x;
    if (!b.moved) {
      if (Math.abs(T) < 4) return;
      b.moved = !0, b.instant = wa(), a.classList.add("grabbing"), b.bar.classList.add("held");
    }
    const q = b.origin + T, I = Math.max(b.stops[0], Math.min(b.stops.at(-1), q)), L = Math.min(15, b.width * 0.28);
    b.stretch = b.instant ? 0 : L * Math.tanh((q - I) / (L * 2.7)), b.goal = I - b.origin + b.stretch;
    const O = b.stops.reduce((J, ne, R) => Math.abs(ne - q) < Math.abs(b.stops[J] - q) ? R : J, 0);
    O !== b.near && (b.buttons?.[b.near].removeAttribute("data-near"), b.near = O, b.buttons?.[O].setAttribute("data-near", "")), r || (r = requestAnimationFrame(p));
  }
  async function _(y) {
    const b = s;
    if (!b || b.id !== y.pointerId || (s = null, cancelAnimationFrame(r), r = 0, !b.moved)) return;
    o = !0, a.classList.remove("grabbing"), b.buttons?.[b.near].removeAttribute("data-near");
    const T = y.type === "pointerup" ? b.near : b.active;
    T !== b.active && b.select(T), await cs();
    const q = b.bar, I = b.pos + b.origin - b.stops[T], L = q.style.scale;
    q.style.translate = q.style.scale = "", q.offsetWidth, q.classList.remove("held"), !(!q.isConnected || wa()) && (l = q.animate([
      { translate: I + "px 0", scale: L, filter: gs() ? "none" : "blur(1px)" },
      { translate: "0px 0", scale: "1 1", filter: "none" }
    ], { duration: 430, easing: pv }));
  }
  return f("pointerdown", h), f("pointermove", g), f("pointerup", _), f("pointercancel", _), f("lostpointercapture", _), f("click", (y) => {
    o && y.detail && (y.preventDefault(), y.stopImmediatePropagation(), o = !1);
  }, !0), { destroy() {
    d.abort(), cancelAnimationFrame(r), l?.cancel();
  } };
}
function En(a) {
  return a.dataset.magnetAxis = "x", mv(a, (t) => {
    const s = [...a.querySelectorAll(":scope > button:not(:disabled)")], r = s.findIndex((d) => d.matches(".on,[aria-checked=true]")), l = t.target.closest("button"), o = a.querySelector(":scope > .ind, :scope > .pill");
    if (!(!o || s.length < 2 || !l || s[r] !== l))
      return {
        buttons: s,
        active: r,
        bar: o,
        target: l,
        stops: s.map((d) => d.offsetLeft + d.offsetWidth / 2),
        select: (d) => s[d].click()
      };
  });
}
function N1(a) {
  return mv(a, () => ({
    bar: a.querySelector("i"),
    target: a,
    stops: [0, 20],
    active: a.getAttribute("aria-checked") === "true" ? 1 : 0,
    select: () => a.click()
  }));
}
var O1 = /* @__PURE__ */ u('<i class="burst svelte-9iy8lm" aria-hidden="true"></i>'), j1 = /* @__PURE__ */ u('<span class="t svelte-9iy8lm"> </span>'), R1 = /* @__PURE__ */ u('<span class="pb svelte-9iy8lm"><!> <button><span class="fx svelte-9iy8lm" aria-hidden="true"></span> <span class="ic svelte-9iy8lm" aria-hidden="true"><span><!></span> <span><!></span> <span><!></span> <span><!></span></span> <span class="lbl svelte-9iy8lm"><!></span></button></span>');
function F1(a, t) {
  St(t, !0);
  let s = pt(t, "installLabel", 3, "Install");
  const r = /* @__PURE__ */ x(() => !!(c.running && c.running.id === t.g.id)), l = /* @__PURE__ */ x(() => !e(
    r
    // Steam is downloading, installing or updating it: nothing to press until it is done
  ) && !!c.progress[t.g.id]), o = /* @__PURE__ */ x(() => e(r) ? c.running.starting ? "cancel" : "stop" : e(l) ? "installing" : t.g.installed ? "play" : "install"), d = /* @__PURE__ */ x(() => e(o) === "cancel" ? "Cancel" : e(o) === "stop" ? "Stop" : e(o) === "play" ? "Play" : e(o) === "installing" ? "Installing..." : s()), f = /* @__PURE__ */ x(() => s() === "Install" ? "download" : "ext"), h = /* @__PURE__ */ x(() => e(
    o
    // another game is running: Play waits
  ) === "play" && !!c.running), p = () => {
    e(o) === "play" ? yn(t.g) : e(o) === "stop" || e(o) === "cancel" ? Zo(t.g) : t.onInstall && t.onInstall();
  };
  let g, _ = 0, y = /* @__PURE__ */ K(0), b = "";
  const T = () => document.documentElement.dataset.performance === "1" || matchMedia("(prefers-reduced-motion: reduce)").matches || document.documentElement.dataset.motion === "reduced";
  qt(() => {
    const G = e(o);
    if (!g) return;
    const F = g.offsetWidth;
    b && b !== G && (m(y, e(y) + 1), !T() && _ && Math.abs(_ - F) > 1 && g.animate([{ width: _ + "px" }, { width: F + "px" }], { duration: 560, easing: pv })), b = G, _ = F;
  });
  var q = R1(), I = i(q);
  Ha(I, () => e(y), (G) => {
    var F = Kt(), U = Te(F);
    {
      var de = (ye) => {
        var Se = O1();
        v(ye, Se);
      };
      S(U, (ye) => {
        e(y) > 0 && ye(de);
      });
    }
    v(G, F);
  });
  var L = n(I, 2);
  let O;
  var J = n(i(L), 2), ne = i(J);
  let R;
  var P = i(ne);
  ge(P, { name: "play", size: 18 });
  var N = n(ne, 2);
  let M;
  var Y = i(N);
  ge(Y, { name: "stop", size: 16 });
  var V = n(N, 2);
  let re;
  var se = i(V);
  ge(se, { name: "x", size: 17 });
  var $ = n(V, 2);
  let E;
  var D = i($);
  ge(D, {
    get name() {
      return e(f);
    },
    size: 18
  });
  var X = n(J, 2), H = i(X);
  Ha(H, () => e(d), (G) => {
    var F = j1(), U = C(F, !0);
    z(() => w(U, e(d))), jt(1, F, () => as, () => ({ y: 16, duration: 380, delay: 60 })), jt(2, F, () => as, () => ({ y: -16, duration: 240 })), v(G, F);
  }), Xt(L, (G) => g = G, () => g), z(() => {
    Le(q, "data-st", e(o)), O = Be(L, 1, "btn big pbtn svelte-9iy8lm", null, O, {
      primary: e(o) === "play" || e(o) === "install",
      play: e(o) === "play",
      danger: e(o) === "stop" || e(o) === "cancel"
    }), L.disabled = e(h) || e(o) === "installing", R = Be(ne, 1, "i svelte-9iy8lm", null, R, { on: e(o) === "play" }), M = Be(N, 1, "i svelte-9iy8lm", null, M, { on: e(o) === "stop" }), re = Be(V, 1, "i svelte-9iy8lm", null, re, { on: e(o) === "cancel" }), E = Be($, 1, "i dl svelte-9iy8lm", null, E, { on: e(o) === "install" || e(o) === "installing" });
  }), k("click", L, p), v(a, q), Mt();
}
Nt(["click"]);
var B1 = /* @__PURE__ */ u('<button class="item svelte-v5k261" role="checkbox"><span><!></span> </button>'), W1 = /* @__PURE__ */ u('<div class="menu svelte-v5k261"><!> <form class="svelte-v5k261"><input placeholder="New collection" aria-label="New collection" class="svelte-v5k261"/> <button aria-label="Create collection" class="svelte-v5k261"><!></button></form></div>'), U1 = /* @__PURE__ */ u('<div role="presentation"><button class="trigger svelte-v5k261" aria-label="Collections"><!></button> <!></div>');
function gv(a, t) {
  St(t, !0);
  let s = pt(t, "compact", 3, !1), r = /* @__PURE__ */ K(!1), l = /* @__PURE__ */ K(""), o = /* @__PURE__ */ K(void 0);
  const d = /* @__PURE__ */ x(() => Object.keys(c.collections)), f = (L) => (c.collections[L] || []).map(String).includes(String(t.id));
  async function h(L) {
    const O = (c.collections[L] || []).map(String);
    c.collections[L] = f(L) ? O.filter((J) => J !== String(t.id)) : [...O, String(t.id)], await Ua();
  }
  async function p() {
    const L = e(l).trim();
    L && (c.collections[L] ? f(L) || (c.collections[L] = [...c.collections[L], String(t.id)]) : c.collections[L] = [String(t.id)], m(l, ""), await Ua());
  }
  function g(L) {
    e(r) && !e(o)?.contains(L.target) && m(r, !1);
  }
  var _ = U1();
  Tt("pointerdown", Za, g), Tt("keydown", Za, (L) => {
    L.key === "Escape" && m(r, !1);
  });
  let y;
  var b = i(_), T = i(b);
  ge(T, { name: "folder", size: 17 });
  var q = n(b, 2);
  {
    var I = (L) => {
      var O = W1(), J = i(O);
      We(J, 17, () => e(d), yt, (M, Y) => {
        var V = B1(), re = i(V);
        let se;
        var $ = i(re);
        {
          var E = (H) => {
            ge(H, { name: "check", size: 12, stroke: 3 });
          }, D = /* @__PURE__ */ x(() => f(e(Y)));
          S($, (H) => {
            e(D) && H(E);
          });
        }
        var X = n(re, 1, !0);
        z(
          (H, G) => {
            Le(V, "aria-checked", H), se = Be(re, 1, "svelte-v5k261", null, se, { checked: G }), w(X, e(Y));
          },
          [() => f(e(Y)), () => f(e(Y))]
        ), k("click", V, () => h(e(Y))), v(M, V);
      });
      var ne = n(J, 2), R = i(ne), P = n(R, 2), N = i(P);
      ge(N, { name: "plus", size: 15 }), z((M) => P.disabled = M, [() => !e(l).trim()]), Tt("submit", ne, (M) => {
        M.preventDefault(), p();
      }), ca(R, () => e(l), (M) => m(l, M)), v(L, O);
    };
    S(q, (L) => {
      e(r) && L(I);
    });
  }
  Xt(_, (L) => m(o, L), () => e(o)), z(() => {
    y = Be(_, 1, "wrap svelte-v5k261", null, y, { compact: s() }), Le(b, "aria-expanded", e(r));
  }), k("click", _, (L) => L.stopPropagation()), k("click", b, () => m(r, !e(r))), v(a, _), Mt();
}
Nt(["click"]);
var G1 = /* @__PURE__ */ u('<button class="back svelte-1oritr0"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5m7-7-7 7 7 7"></path></svg>Back</button>'), Y1 = /* @__PURE__ */ u('<div class="wordmark svelte-1oritr0"><img class="svelte-1oritr0"/></div>'), V1 = /* @__PURE__ */ u('<div class="wordmark title svelte-1oritr0"><h1 class="svelte-1oritr0"> </h1></div>'), $1 = /* @__PURE__ */ u('<i class="svelte-1oritr0"></i><span class="svelte-1oritr0"><!> </span>', 1), K1 = /* @__PURE__ */ u('<span class="svelte-1oritr0"> </span>'), X1 = /* @__PURE__ */ u('<i class="svelte-1oritr0"></i>'), Z1 = /* @__PURE__ */ u('<i class="svelte-1oritr0"></i><span class="svelte-1oritr0"> </span>', 1), J1 = /* @__PURE__ */ u('<button class="action svelte-1oritr0">View details</button>'), Q1 = /* @__PURE__ */ u('<button class="action svelte-1oritr0"><!>Details</button>'), eh = /* @__PURE__ */ u('<section><div class="picture svelte-1oritr0" aria-hidden="true"><!></div> <div class="veil svelte-1oritr0" aria-hidden="true"></div> <!> <div class="copy svelte-1oritr0"><!> <div class="meta svelte-1oritr0"><b class="svelte-1oritr0"> </b> <!> <!> <!><span class="svelte-1oritr0"><!> </span> <!></div> <div class="actions svelte-1oritr0"><!> <!> <button><!></button> <!> <!></div></div></section>');
function Fi(a, t) {
  St(t, !0);
  let s = pt(t, "mode", 3, "home"), r = pt(t, "onInstall", 3, () => {
  });
  pt(t, "onFolder", 3, () => {
  }), pt(t, "onCollections", 3, () => {
  });
  let l = /* @__PURE__ */ K(!1);
  qt(() => {
    t.game?.id, m(l, !1);
  });
  const o = /* @__PURE__ */ x(() => t.game && !t.game.nonSteam && /^\d+$/.test(String(t.game.id)) ? "https://cdn.cloudflare.steamstatic.com/steam/apps/" + t.game.id + "/logo.png" : ""), d = /* @__PURE__ */ x(() => t.game?.original ? t.game.owner : t.game?.epic ? "Epic Games" : t.game?.launcherName || (t.game?.nonSteam ? "Local game" : "Steam")), f = /* @__PURE__ */ x(() => t.game && c.favorites.includes(t.game.id)), h = (y) => new Date(y).toLocaleDateString();
  var p = Kt(), g = Te(p);
  {
    var _ = (y) => {
      var b = eh();
      let T;
      var q = i(b), I = i(q);
      Ra(I, {
        get g() {
          return t.game;
        },
        kind: "hero"
      });
      var L = n(q, 4);
      {
        var O = (W) => {
          var ve = G1();
          k("click", ve, function(...me) {
            yr?.apply(this, me);
          }), v(W, ve);
        };
        S(L, (W) => {
          s() === "game" && c.settings.navigationLayout !== "left" && W(O);
        });
      }
      var J = n(L, 2), ne = i(J);
      {
        var R = (W) => {
          var ve = Y1(), me = C(ve);
          z(() => {
            Le(me, "src", e(o)), Le(me, "alt", t.game.name);
          }), Tt("error", me, () => m(l, !0)), v(W, ve);
        }, P = (W) => {
          var ve = V1(), me = i(ve), Me = C(me, !0);
          z(() => w(Me, t.game.name)), v(W, ve);
        };
        S(ne, (W) => {
          s() !== "home" && e(o) && !e(l) ? W(R) : W(P, -1);
        });
      }
      var N = n(ne, 2), M = i(N), Y = C(M, !0), V = n(M, 2);
      {
        var re = (W) => {
          var ve = $1(), me = n(Te(ve)), Me = i(me);
          ge(Me, { name: "clock", size: 14 });
          var le = n(Me, 1, !0);
          z((ze) => w(le, ze), [() => ya(da(t.game))]), v(W, ve);
        };
        S(V, (W) => {
          s() === "home" && W(re);
        });
      }
      var se = n(V, 2);
      {
        var $ = (W) => {
          var ve = K1(), me = C(ve, !0);
          z((Me) => w(me, Me), [() => ya(da(t.game))]), v(W, ve);
        }, E = /* @__PURE__ */ x(() => s() === "library" && da(t.game));
        S(se, (W) => {
          e(E) && W($);
        });
      }
      var D = n(se, 2);
      {
        var X = (W) => {
          var ve = X1();
          v(W, ve);
        };
        S(D, (W) => {
          s() === "home" && W(X);
        });
      }
      var H = n(D), G = i(H);
      {
        var F = (W) => {
          ge(W, { name: "clock", size: 14 });
        };
        S(G, (W) => {
          s() === "home" && W(F);
        });
      }
      var U = n(G, 1, !0), de = n(H, 2);
      {
        var ye = (W) => {
          var ve = Z1(), me = n(Te(ve)), Me = C(me, !0);
          z((le) => w(Me, le), [() => $a(t.game.size)]), v(W, ve);
        };
        S(de, (W) => {
          s() !== "library" && t.game.size && W(ye);
        });
      }
      var Se = n(N, 2), be = i(Se);
      F1(be, {
        get g() {
          return t.game;
        },
        get onInstall() {
          return r();
        }
      });
      var pe = n(be, 2);
      {
        var Q = (W) => {
          var ve = J1();
          k("click", ve, () => Aa(t.game.id)), v(W, ve);
        };
        S(pe, (W) => {
          s() === "library" && W(Q);
        });
      }
      var j = n(pe, 2);
      let A;
      var ie = i(j);
      ge(ie, { name: "star", size: 18 });
      var we = n(j, 2);
      {
        var B = (W) => {
          var ve = Q1(), me = i(ve);
          ge(me, { name: "info", size: 18 }), k("click", ve, () => Aa(t.game.id)), v(W, ve);
        };
        S(we, (W) => {
          s() === "home" && W(B);
        });
      }
      var ae = n(we, 2);
      {
        var Z = (W) => {
          gv(W, {
            get id() {
              return t.game.id;
            }
          });
        };
        S(ae, (W) => {
          s() === "game" && W(Z);
        });
      }
      z(
        (W) => {
          T = Be(b, 1, "spot svelte-1oritr0", null, T, {
            home: s() === "home",
            library: s() === "library",
            detail: s() === "game"
          }), w(Y, e(d)), w(U, W), A = Be(j, 1, "round svelte-1oritr0", null, A, { fav: e(f) }), Le(j, "aria-label", e(f) ? "Remove from favorites" : "Add to favorites");
        },
        [
          () => t.game.lastPlayed ? "Last played " + h(t.game.lastPlayed) : "Never played"
        ]
      ), k("click", j, () => Ur(t.game.id)), v(y, b);
    };
    S(g, (y) => {
      t.game && y(_);
    });
  }
  v(a, p), Mt();
}
Nt(["click"]);
var th = /* @__PURE__ */ u('<span class="star svelte-7fmnsw"><!></span>'), ah = /* @__PURE__ */ u("<button><!> <!></button>"), sh = /* @__PURE__ */ u('<section class="recent svelte-7fmnsw"><header class="svelte-7fmnsw"><h2 class="svelte-7fmnsw">Recently played</h2><button class="svelte-7fmnsw">See all <!></button></header> <div class="track svelte-7fmnsw"><button aria-label="Scroll recently played left"><!></button> <div class="rail home-shelf-track svelte-7fmnsw"></div> <button aria-label="Scroll recently played right"><!></button></div></section>');
function rh(a, t) {
  St(t, !0);
  let s = pt(t, "games", 19, () => []), r = pt(t, "selected", 3, null), l = pt(t, "onSelect", 3, () => {
  }), o, d = /* @__PURE__ */ K(!1), f = /* @__PURE__ */ K(!0);
  function h() {
    o && (m(d, o.scrollLeft > 2), m(f, o.scrollLeft + o.clientWidth < o.scrollWidth - 2));
  }
  function p(P) {
    o?.scrollBy({
      left: P * o.clientWidth * 0.8,
      behavior: document.documentElement.dataset.performance === "1" ? "instant" : "smooth"
    });
  }
  var g = sh(), _ = i(g), y = n(i(_)), b = n(i(y));
  ge(b, { name: "right", size: 14 });
  var T = n(_, 2), q = i(T);
  let I;
  var L = i(q);
  ge(L, { name: "back", size: 18 });
  var O = n(q, 2);
  We(O, 21, s, (P) => P.id, (P, N) => {
    var M = ah();
    let Y;
    var V = i(M);
    Ra(V, {
      get g() {
        return e(N);
      }
    });
    var re = n(V, 2);
    {
      var se = (E) => {
        var D = th(), X = i(D);
        ge(X, { name: "star", size: 15 }), v(E, D);
      }, $ = /* @__PURE__ */ x(() => c.favorites.includes(e(N).id));
      S(re, (E) => {
        e($) && E(se);
      });
    }
    z(() => {
      Y = Be(M, 1, "tile svelte-7fmnsw", null, Y, { chosen: r() === e(N).id }), Le(M, "title", e(N).name), Le(M, "aria-label", e(N).name);
    }), k("click", M, () => l()(e(N).id)), k("dblclick", M, () => Aa(e(N).id)), v(P, M);
  }), Xt(O, (P) => o = P, () => o), At(O, (P) => rv?.(P));
  var J = n(O, 2);
  let ne;
  var R = i(J);
  ge(R, { name: "right", size: 18 }), z(() => {
    I = Be(q, 1, "arrow svelte-7fmnsw", null, I, { off: !e(d) }), ne = Be(J, 1, "arrow svelte-7fmnsw", null, ne, { off: !e(f) });
  }), k("click", y, () => xa("library")), k("click", q, () => p(-1)), Tt("scroll", O, h), k("click", J, () => p(1)), v(a, g), Mt();
}
Nt(["click", "dblclick"]);
var nh = /* @__PURE__ */ u('<span class="uninstalled svelte-ddf1q8">Not installed</span>'), ih = /* @__PURE__ */ u('<span class="pickmark svelte-ddf1q8"><!></span>'), lh = /* @__PURE__ */ u('<div class="prog svelte-ddf1q8"><i class="svelte-ddf1q8"></i></div>'), oh = /* @__PURE__ */ u('<span class="live svelte-ddf1q8"><i class="svelte-ddf1q8"></i>Playing</span>'), vh = /* @__PURE__ */ u('<span class="star svelte-ddf1q8" title="Favorite"><!></span>'), ch = /* @__PURE__ */ u("<button><!></button>"), dh = /* @__PURE__ */ u('<button class="install-card svelte-ddf1q8"><!>Install</button>'), uh = /* @__PURE__ */ u('<div class="quick svelte-ddf1q8" role="presentation"><!> <button><!></button></div>'), fh = /* @__PURE__ */ u('<span class="st on svelte-ddf1q8"> </span>'), hh = /* @__PURE__ */ u("<span> </span>"), ph = /* @__PURE__ */ u('<div class="line svelte-ddf1q8"><!><span class="dotsep svelte-ddf1q8">·</span><span> </span></div> <div class="line faint svelte-ddf1q8"> </div>', 1), mh = /* @__PURE__ */ u('<button class="list-action svelte-ddf1q8"> </button>'), gh = /* @__PURE__ */ u('<div role="button" tabindex="0"><div class="art svelte-ddf1q8"><!> <!> <!> <!> <!> <!> <div class="acts svelte-ddf1q8"><button><!></button> <!></div> <!></div> <!> <div class="meta svelte-ddf1q8"><div class="name ellipsis svelte-ddf1q8"> </div> <!></div> <!></div>');
function Zs(a, t) {
  St(t, !0);
  let s = pt(t, "i", 3, 0), r = pt(t, "wide", 3, !1), l = pt(t, "compact", 3, !1), o = pt(t, "list", 3, !1);
  const d = /* @__PURE__ */ x(() => c.running && c.running.id === t.g.id), f = /* @__PURE__ */ x(() => c.favorites.includes(t.g.id)), h = /* @__PURE__ */ x(() => c.sel.includes(t.g.id)), p = /* @__PURE__ */ x(() => c.progress[t.g.id]), g = {
    downloading: "Downloading",
    installing: "Installing",
    updating: "Updating",
    verifying: "Verifying",
    paused: "Paused",
    waiting: "Waiting"
  };
  let _ = /* @__PURE__ */ K(null);
  const y = (B) => {
    B && (B.ctrlKey || B.metaKey || B.shiftKey || c.sel.length) ? (B.preventDefault(), Hi(t.g.id, B)) : Aa(t.g.id, e(_) && e(_).querySelector(".art"));
  }, b = (B) => {
    B.target === B.currentTarget && (B.key === "Enter" || B.key === " ") && (B.preventDefault(), y());
  };
  async function T(B) {
    if (B.stopPropagation(), t.g.installed) return yn(t.g);
    if (t.g.original) {
      await Ee("originals:install", t.g.id);
      return;
    }
    if (t.g.epic) {
      c.epicInstall = t.g.id;
      return;
    }
    t.g.nonSteam || await Ee("game:steamAction", { id: t.g.id, action: "install" });
  }
  const q = /* @__PURE__ */ x(() => t.g.lastPlayed ? "Last played " + Gr(t.g.lastPlayed).toLowerCase() : "Never played");
  var I = gh();
  let L;
  var O = i(I), J = i(O);
  {
    let B = /* @__PURE__ */ x(() => r() ? "header" : "capsule");
    Ra(J, {
      get g() {
        return t.g;
      },
      get kind() {
        return e(B);
      }
    });
  }
  var ne = n(J, 2);
  {
    var R = (B) => {
      var ae = nh();
      v(B, ae);
    };
    S(ne, (B) => {
      l() && !t.g.installed && !e(p) && B(R);
    });
  }
  var P = n(ne, 2);
  {
    var N = (B) => {
      var ae = ih(), Z = i(ae);
      ge(Z, { name: "check", size: 15, stroke: 3 }), v(B, ae);
    };
    S(P, (B) => {
      e(h) && B(N);
    });
  }
  var M = n(P, 2);
  {
    var Y = (B) => {
      var ae = lh(), Z = C(ae);
      z((W) => xt(Z, `width:${W ?? ""}%`), [() => Math.round(e(p).p * 100)]), v(B, ae);
    };
    S(M, (B) => {
      e(p) && B(Y);
    });
  }
  var V = n(M, 2);
  {
    var re = (B) => {
      var ae = oh();
      v(B, ae);
    };
    S(V, (B) => {
      e(d) && B(re);
    });
  }
  var se = n(V, 2);
  {
    var $ = (B) => {
      var ae = vh(), Z = i(ae);
      ge(Z, { name: "star", size: 13 }), v(B, ae);
    };
    S(se, (B) => {
      e(f) && B($);
    });
  }
  var E = n(se, 2), D = i(E);
  let X;
  var H = i(D);
  ge(H, { name: "star", size: 16 });
  var G = n(D, 2);
  {
    var F = (B) => {
      var ae = ch();
      let Z;
      var W = i(ae);
      ge(W, { name: "play", size: 18 }), z(() => {
        Z = Be(ae, 1, "go svelte-ddf1q8", null, Z, { wait: !!e(p) }), Le(ae, "aria-label", e(p) ? "Installing " + t.g.name : "Play " + t.g.name), Le(ae, "title", e(p) ? "Installing..." : ""), ae.disabled = !!c.running || !!e(p);
      }), k("click", ae, (ve) => {
        ve.stopPropagation(), yn(t.g);
      }), v(B, ae);
    };
    S(G, (B) => {
      t.g.installed && !e(d) && B(F);
    });
  }
  var U = n(E, 2);
  {
    var de = (B) => {
      var ae = dh(), Z = i(ae);
      ge(Z, { name: "download", size: 14 }), k("click", ae, T), v(B, ae);
    };
    S(U, (B) => {
      l() && !t.g.installed && !e(p) && B(de);
    });
  }
  var ye = n(O, 2);
  {
    var Se = (B) => {
      var ae = uh(), Z = i(ae);
      gv(Z, {
        get id() {
          return t.g.id;
        },
        compact: !0
      });
      var W = n(Z, 2);
      let ve;
      var me = i(W);
      ge(me, { name: "star", size: 16 }), z(() => {
        ve = Be(W, 1, "quick-fav svelte-ddf1q8", null, ve, { on: e(f) }), Le(W, "aria-label", e(f) ? "Remove from favorites" : "Add to favorites");
      }), k("click", ae, (Me) => Me.stopPropagation()), k("click", W, (Me) => {
        Me.stopPropagation(), Ur(t.g.id);
      }), v(B, ae);
    };
    S(ye, (B) => {
      l() && B(Se);
    });
  }
  var be = n(ye, 2), pe = i(be), Q = C(pe, !0), j = n(pe, 2);
  {
    var A = (B) => {
      var ae = ph(), Z = Te(ae), W = i(Z);
      {
        var ve = (fe) => {
          var oe = fh(), Ce = C(oe);
          z((Ue) => w(Ce, `${(g[e(p).a] || "Working") ?? ""}${Ue ?? ""}`), [
            () => e(p).a === "downloading" || e(p).a === "installing" || e(p).a === "paused" ? " " + Math.round(e(p).p * 100) + "%" : ""
          ]), v(fe, oe);
        }, me = (fe) => {
          var oe = hh();
          let Ce;
          var Ue = C(oe, !0);
          z(() => {
            Ce = Be(oe, 1, "st svelte-ddf1q8", null, Ce, { on: t.g.installed }), w(Ue, t.g.installed ? "Installed" : "Not installed");
          }), v(fe, oe);
        };
        S(W, (fe) => {
          e(p) ? fe(ve) : fe(me, -1);
        });
      }
      var Me = n(W, 2), le = C(Me, !0), ze = n(Z, 2), Oe = C(ze);
      z(
        (fe, oe) => {
          w(le, fe), w(Oe, `${e(q) ?? ""}${oe ?? ""}`);
        },
        [
          () => da(t.g) ? ya(da(t.g)) + " played" : "No play time",
          () => t.g.installed && t.g.size ? " · " + $a(t.g.size) : ""
        ]
      ), v(B, ae);
    };
    S(j, (B) => {
      l() || B(A);
    });
  }
  var ie = n(be, 2);
  {
    var we = (B) => {
      var ae = mh(), Z = C(ae, !0);
      z(() => {
        ae.disabled = !!e(p) || !!c.running && t.g.installed, w(Z, t.g.installed ? "Play" : "Install");
      }), k("click", ae, T), v(B, ae);
    };
    S(ie, (B) => {
      o() && B(we);
    });
  }
  Xt(I, (B) => m(_, B), () => e(_)), z(
    (B) => {
      Le(I, "data-game", t.g.id), L = Be(I, 1, "gc rise svelte-ddf1q8", null, L, {
        compact: l(),
        wide: r(),
        sel: e(h),
        off: !t.g.installed && !t.g.original
      }), xt(I, `--i:${B ?? ""}`), Le(I, "title", t.g.name), X = Be(D, 1, "fav svelte-ddf1q8", null, X, { on: e(f) }), Le(D, "aria-label", e(f) ? "Remove from favorites" : "Add to favorites"), w(Q, t.g.name);
    },
    [() => Math.min(s(), 14)]
  ), k("click", I, (B) => y(B)), k("keydown", I, b), k("click", D, (B) => {
    B.stopPropagation(), Ur(t.g.id);
  }), v(a, I), Mt();
}
Nt(["click", "keydown"]);
var _h = /* @__PURE__ */ u('<div class="shelf svelte-tleokw"><button aria-label="Scroll left"><!></button> <div class="track svelte-tleokw"><!></div> <button aria-label="Scroll right"><!></button></div>');
function Tr(a, t) {
  St(t, !0);
  let s = /* @__PURE__ */ K(null), r = /* @__PURE__ */ K(!0), l = /* @__PURE__ */ K(!1);
  const o = () => {
    e(s) && (m(r, e(s).scrollLeft < 8), m(l, e(s).scrollLeft + e(s).clientWidth > e(s).scrollWidth - 8));
  }, d = (I) => e(s).scrollBy({
    left: I * e(s).clientWidth * 0.8,
    behavior: wa() ? "instant" : "smooth"
  });
  qt(() => {
    if (!e(s)) return;
    const I = new ResizeObserver(o), L = new MutationObserver(o);
    return I.observe(e(s)), L.observe(e(s), { childList: !0 }), o(), () => {
      I.disconnect(), L.disconnect();
    };
  });
  var f = _h(), h = i(f);
  let p;
  var g = i(h);
  ge(g, { name: "back", size: 20 });
  var _ = n(h, 2), y = i(_);
  mn(y, () => t.children), Xt(_, (I) => m(s, I), () => e(s)), At(_, (I) => uu?.(I));
  var b = n(_, 2);
  let T;
  var q = i(b);
  ge(q, { name: "back", size: 20 }), At(f, (I) => va?.(I)), z(() => {
    p = Be(h, 1, "ar l svelte-tleokw", null, p, { hide: e(r) }), h.disabled = e(r), T = Be(b, 1, "ar r svelte-tleokw", null, T, { hide: e(l) }), b.disabled = e(l);
  }), k("click", h, () => d(-1)), Tt("scroll", _, o), k("click", b, () => d(1)), v(a, f), Mt();
}
Nt(["click"]);
function bh(a, t = [], s = Date.now()) {
  const r = new Set(t.map(String));
  return a.filter((l) => l.installed && !r.has(String(l.id)) && l.id).map((l) => {
    const o = Math.max(0, Number(da(l)) || 0), d = Number(l.lastPlayed) || 0, f = d ? Math.max(0, (s - (d < 1e12 ? d * 1e3 : d)) / 864e5) : 1 / 0, h = (o === 0 ? 100 : o < 3600 ? 55 : 0) + Math.min(f, 90) / 3, p = o === 0 ? "Never played" : f >= 30 ? "Not played recently" : o < 3600 ? "Less than an hour played" : "From your installed library";
    return { game: l, score: h, reason: p };
  }).sort((l, o) => o.score - l.score || String(l.game.name).localeCompare(String(o.game.name)));
}
var yh = /* @__PURE__ */ u('<div class="details svelte-13y8vaf"><h2 class="svelte-13y8vaf"> </h2><p class="muted svelte-13y8vaf"> </p></div>'), wh = /* @__PURE__ */ u('<section class="card next svelte-13y8vaf" aria-label="Play Next"><div class="art svelte-13y8vaf" aria-hidden="true"><!></div> <div class="body svelte-13y8vaf"><div class="eyebrow">Play Next</div> <!></div> <div class="actions svelte-13y8vaf"><button class="btn primary">View game</button> <button class="btn"><!> Another</button></div></section>');
function kh(a, t) {
  St(t, !0);
  let s = /* @__PURE__ */ K(Ut([])), r = /* @__PURE__ */ K("");
  const l = /* @__PURE__ */ x(() => bh(c.games, c.hidden)), o = /* @__PURE__ */ x(() => e(l).find((g) => String(g.game.id) === e(r)) || e(l)[0]);
  function d() {
    if (e(l).length < 2) return;
    const g = String(e(o).game.id), _ = [.../* @__PURE__ */ new Set([...e(s), g])];
    let y = e(l).filter((b) => !_.includes(String(b.game.id)));
    y.length ? m(s, _, !0) : (m(s, [], !0), y = e(l).filter((b) => String(b.game.id) !== g)), m(r, String(y[0].game.id), !0);
  }
  var f = Kt(), h = Te(f);
  {
    var p = (g) => {
      var _ = wh(), y = i(_), b = i(y);
      Ra(b, {
        get g() {
          return e(o).game;
        }
      });
      var T = n(y, 2), q = n(i(T), 2);
      Ha(q, () => e(o).game.id, (ne) => {
        var R = yh(), P = i(R), N = C(P, !0), M = n(P), Y = C(M, !0);
        z(() => {
          w(N, e(o).game.name), w(Y, e(o).reason);
        }), jt(1, R, () => as, () => ({ y: 8, duration: 260 })), v(ne, R);
      });
      var I = n(T, 2), L = i(I), O = n(L, 2), J = i(O);
      ge(J, { name: "refresh", size: 17 }), z(() => O.disabled = e(l).length < 2), k("click", L, () => Aa(e(o).game.id)), k("click", O, d), v(g, _);
    };
    S(h, (g) => {
      e(o) && g(p);
    });
  }
  v(a, f), Mt();
}
Nt(["click"]);
var xh = /* @__PURE__ */ u('<div class="loading svelte-1rta8r" role="status"><span class="spinner svelte-1rta8r"></span>Loading your library from Steam...</div> <div class="skel herosk svelte-1rta8r"></div>', 1), Sh = /* @__PURE__ */ u('<div class="card empty rise svelte-1rta8r"><h2>Your library did not load</h2><p class="muted"> </p><div class="row"><button class="btn primary">Try again</button></div></div>'), Mh = /* @__PURE__ */ u('<div class="card empty rise svelte-1rta8r"><h2>No games found</h2><p class="muted">Steam returned no games for this account. If your profile is private, Haze cannot see them. Set "Game details" to Public in Steam, then refresh.</p> <div class="row"><button class="btn primary">Open Steam privacy settings</button><button class="btn">Refresh library</button></div></div>'), zh = /* @__PURE__ */ u('<div class="sech svelte-1rta8r"><h2>Games</h2></div> <!>', 1), Ch = /* @__PURE__ */ u("<!> <!>", 1), Eh = /* @__PURE__ */ u('<div class="muted off svelte-1rta8r">You are offline. This is the last saved copy of your library. Reconnect and press refresh in the library to update it.</div>'), Ah = /* @__PURE__ */ u('<div class="sech svelte-1rta8r"><h2>Recently played</h2></div><!>', 1), Th = /* @__PURE__ */ u('<div class="sech svelte-1rta8r"><h2>Most played</h2></div><!>', 1), Ih = /* @__PURE__ */ u('<div class="sech svelte-1rta8r"><h2>Favorites</h2></div><!>', 1), Lh = /* @__PURE__ */ u('<button class="card item svelte-1rta8r"><div class="eyebrow"> </div><b class="svelte-1rta8r"> </b><div class="faint"> </div></button>'), Ph = /* @__PURE__ */ u('<div class="sech svelte-1rta8r"><h2>News from your games</h2><div class="grow"></div><button class="btn sm">All news</button></div> <div class="news svelte-1rta8r"></div>', 1), qh = /* @__PURE__ */ u("<!> <!> <!> <!> <!> <!> <!>", 1), Hh = /* @__PURE__ */ u("<div><!></div>");
function Sl(a, t) {
  St(t, !0);
  const s = /* @__PURE__ */ x(() => new Set(c.hidden)), r = /* @__PURE__ */ x(() => new Set(c.favorites)), l = /* @__PURE__ */ x(() => c.games.filter((R) => !e(s).has(R.id))), o = /* @__PURE__ */ x(() => [...e(l)].filter((R) => R.lastPlayed).sort((R, P) => P.lastPlayed - R.lastPlayed)), d = /* @__PURE__ */ x(() => [...e(o), ...e(l).filter((R) => !R.lastPlayed)].slice(0, 16)), f = /* @__PURE__ */ x(() => [...e(l)].sort((R, P) => da(P) - da(R)).filter((R) => da(R)).slice(0, 12)), h = /* @__PURE__ */ x(() => e(l).filter((R) => e(r).has(R.id)));
  let p = /* @__PURE__ */ K(Ut([])), g = /* @__PURE__ */ K(0);
  const _ = /* @__PURE__ */ x(() => e(d)[e(g) % Math.max(e(d).length, 1)]);
  ga(() => {
    Ee("news:feed").then((R) => m(p, R.slice(0, 4), !0)).catch(() => {
    });
  }), qt(() => {
    e(_) && !c.settings.performanceMode && c.settings.artColour !== !1 && av(e(_));
  });
  const y = (R) => {
    m(g, Math.max(0, R), !0);
  }, b = (R) => Ee("app:openUrl", R);
  var T = Hh();
  let q;
  var I = i(T);
  {
    var L = (R) => {
      var P = xh();
      v(R, P);
    }, O = (R) => {
      var P = Sh(), N = n(i(P)), M = C(N, !0), Y = n(N), V = C(Y);
      z(() => w(M, c.libError)), k("click", V, () => qa()), v(R, P);
    }, J = (R) => {
      var P = Mh(), N = n(i(P), 3), M = i(N), Y = n(M);
      k("click", M, () => b("https://steamcommunity.com/my/edit/settings?tab=privacy")), k("click", Y, () => qa()), v(R, P);
    }, ne = (R) => {
      var P = qh(), N = Te(P);
      {
        var M = (A) => {
          var ie = zh(), we = n(Te(ie), 2);
          Tr(we, {
            children: (B, ae) => {
              var Z = Kt(), W = Te(Z);
              We(W, 19, () => e(d), (ve) => ve.id, (ve, me, Me) => {
                Zs(ve, {
                  get g() {
                    return e(me);
                  },
                  get i() {
                    return e(Me);
                  }
                });
              }), v(B, Z);
            },
            $$slots: { default: !0 }
          }), v(A, ie);
        }, Y = (A) => {
          var ie = Ch(), we = Te(ie);
          Fi(we, {
            get game() {
              return e(_);
            },
            mode: "home",
            onInstall: () => e(_)?.epic ? c.epicInstall = e(_).id : Ee("game:steamAction", { id: e(_).id, action: "install" })
          });
          var B = n(we, 2);
          {
            var ae = (W) => {
              {
                let ve = /* @__PURE__ */ x(() => e(_)?.id);
                rh(W, {
                  get games() {
                    return e(d);
                  },
                  get selected() {
                    return e(ve);
                  },
                  onSelect: (me) => y(e(d).findIndex((Me) => Me.id === me))
                });
              }
            }, Z = /* @__PURE__ */ x(() => !Os("recent"));
            S(B, (W) => {
              e(Z) && W(ae);
            });
          }
          v(A, ie);
        }, V = /* @__PURE__ */ x(() => !Os("hero")), re = (A) => {
          Tr(A, {
            children: (ie, we) => {
              var B = Kt(), ae = Te(B);
              We(ae, 19, () => e(d), (Z) => Z.id, (Z, W, ve) => {
                Zs(Z, {
                  get g() {
                    return e(W);
                  },
                  get i() {
                    return e(ve);
                  }
                });
              }), v(ie, B);
            },
            $$slots: { default: !0 }
          });
        }, se = /* @__PURE__ */ x(() => !Os("recent"));
        S(N, (A) => {
          c.settings.performanceMode ? A(M) : e(V) ? A(Y, 1) : e(se) && A(re, 2);
        });
      }
      var $ = n(N, 2);
      kh($, {});
      var E = n($, 2);
      {
        var D = (A) => {
          var ie = Eh();
          v(A, ie);
        };
        S(E, (A) => {
          c.offline && A(D);
        });
      }
      var X = n(E, 2);
      {
        var H = (A) => {
          var ie = Ah(), we = Te(ie);
          At(we, (ae) => va?.(ae));
          var B = n(we);
          Tr(B, {
            children: (ae, Z) => {
              var W = Kt(), ve = Te(W);
              We(ve, 19, () => e(o).slice(5, 17), (me) => me.id, (me, Me, le) => {
                Zs(me, {
                  get g() {
                    return e(Me);
                  },
                  get i() {
                    return e(le);
                  }
                });
              }), v(ae, W);
            },
            $$slots: { default: !0 }
          }), v(A, ie);
        }, G = /* @__PURE__ */ x(() => e(o).length > 5 && !Os("recent"));
        S(X, (A) => {
          e(G) && A(H);
        });
      }
      var F = n(X, 2);
      {
        var U = (A) => {
          var ie = Th(), we = Te(ie);
          At(we, (ae) => va?.(ae));
          var B = n(we);
          Tr(B, {
            children: (ae, Z) => {
              var W = Kt(), ve = Te(W);
              We(ve, 19, () => e(f), (me) => me.id, (me, Me, le) => {
                Zs(me, {
                  get g() {
                    return e(Me);
                  },
                  get i() {
                    return e(le);
                  }
                });
              }), v(ae, W);
            },
            $$slots: { default: !0 }
          }), v(A, ie);
        }, de = /* @__PURE__ */ x(() => e(f).length && !Os("most"));
        S(F, (A) => {
          e(de) && A(U);
        });
      }
      var ye = n(F, 2);
      {
        var Se = (A) => {
          var ie = Ih(), we = Te(ie);
          At(we, (ae) => va?.(ae));
          var B = n(we);
          Tr(B, {
            children: (ae, Z) => {
              var W = Kt(), ve = Te(W);
              We(ve, 19, () => e(h), (me) => me.id, (me, Me, le) => {
                Zs(me, {
                  get g() {
                    return e(Me);
                  },
                  get i() {
                    return e(le);
                  }
                });
              }), v(ae, W);
            },
            $$slots: { default: !0 }
          }), v(A, ie);
        }, be = /* @__PURE__ */ x(() => e(h).length && !Os("favorites"));
        S(ye, (A) => {
          e(be) && A(Se);
        });
      }
      var pe = n(ye, 2);
      {
        var Q = (A) => {
          var ie = Ph(), we = Te(ie), B = n(i(we), 2);
          At(we, (Z) => va?.(Z));
          var ae = n(we, 2);
          We(ae, 23, () => e(p), (Z) => Z.gid, (Z, W) => {
            var ve = Lh(), me = i(ve), Me = C(me, !0), le = n(me), ze = C(le, !0), Oe = n(le), fe = C(Oe, !0);
            z(
              (oe) => {
                w(Me, e(W).game), w(ze, e(W).title), w(fe, oe);
              },
              [() => wn(e(W).date)]
            ), k("click", ve, () => e(W).url && Ee("app:openUrl", e(W).url)), v(Z, ve);
          }), At(ae, (Z) => va?.(Z)), k("click", B, () => xa("news")), v(A, ie);
        }, j = /* @__PURE__ */ x(() => e(p).length && !Os("news"));
        S(pe, (A) => {
          e(j) && A(Q);
        });
      }
      v(R, P);
    };
    S(I, (R) => {
      c.libLoading && !c.games.length ? R(L) : c.libError && !c.games.length ? R(O, 1) : c.games.length ? R(ne, -1) : R(J, 2);
    });
  }
  z((R) => q = Be(T, 1, "page home svelte-1rta8r", null, q, { compact: R }), [
    () => c.settings.performanceMode || Os("hero") || !c.games.length
  ]), v(a, T), Mt();
}
Nt(["click"]);
var Dh = /* @__PURE__ */ u('<em class="svelte-1qx6xq5">Not downloaded</em>'), Nh = /* @__PURE__ */ u('<div role="button" tabindex="0"><span class="identity svelte-1qx6xq5"><span class="cover svelte-1qx6xq5"><!></span> <span class="label svelte-1qx6xq5"><b class="svelte-1qx6xq5"> </b><small class="svelte-1qx6xq5"> <!></small></span></span> <span class="value svelte-1qx6xq5"> </span> <span class="value svelte-1qx6xq5"> </span> <span class="value svelte-1qx6xq5"> </span> <button><!></button></div>');
function Oh(a, t) {
  St(t, !0);
  let s = pt(t, "onpreview", 3, () => {
  });
  const r = /* @__PURE__ */ x(() => c.favorites.includes(t.g.id)), l = /* @__PURE__ */ x(() => c.sel.includes(t.g.id)), o = /* @__PURE__ */ x(() => t.g.original ? t.g.owner : t.g.epic ? "Epic" : t.g.launcherName || (t.g.nonSteam ? "Local game" : "Steam")), d = /* @__PURE__ */ x(() => t.g.lastPlayed ? new Date(t.g.lastPlayed).toLocaleDateString() : "—");
  function f($) {
    $.ctrlKey || $.metaKey || $.shiftKey || c.sel.length ? Hi(t.g.id, $) : Aa(t.g.id);
  }
  var h = Nh();
  let p;
  var g = i(h), _ = i(g), y = i(_);
  Ra(y, {
    get g() {
      return t.g;
    }
  });
  var b = n(_, 2), T = i(b), q = C(T, !0), I = n(T), L = i(I), O = n(L);
  {
    var J = ($) => {
      var E = Dh();
      v($, E);
    };
    S(O, ($) => {
      !t.g.installed && !t.g.original && $(J);
    });
  }
  var ne = n(g, 2), R = C(ne, !0), P = n(ne, 2), N = C(P, !0), M = n(P, 2), Y = C(M, !0), V = n(M, 2);
  let re;
  var se = i(V);
  ge(se, { name: "star", size: 16 }), z(
    ($, E) => {
      p = Be(h, 1, "row svelte-1qx6xq5", null, p, { selected: e(l) }), w(q, t.g.name), w(L, e(o)), w(R, e(d)), w(N, $), w(Y, E), re = Be(V, 1, "favorite svelte-1qx6xq5", null, re, { marked: e(r) }), Le(V, "aria-label", e(r) ? "Remove from favorites" : "Add to favorites");
    },
    [
      () => da(t.g) ? ya(da(t.g)) : "—",
      () => t.g.size ? $a(t.g.size) : "—"
    ]
  ), k("keydown", h, ($) => {
    $.target === $.currentTarget && ($.key === "Enter" || $.key === " ") && ($.preventDefault(), f($));
  }), Tt("pointerenter", h, () => s()(t.g.id)), Tt("focus", h, () => s()(t.g.id)), k("click", h, f), k("click", V, ($) => {
    $.stopPropagation(), Ur(t.g.id);
  }), v(a, h), Mt();
}
Nt(["keydown", "click"]);
var jh = /* @__PURE__ */ u(`<div class="back svelte-wq0ed3" role="presentation"><div class="dlg glass svelte-wq0ed3" role="dialog" tabindex="-1" aria-label="Add a non-Steam game"><div class="row"><h2 class="grow svelte-wq0ed3">Add a game</h2><button class="btn icon sm" aria-label="Close"><!></button></div> <p class="muted">Add a game that is not on Steam. Haze will launch it and count your play time.</p> <label class="svelte-wq0ed3">Game file<div class="row"><input class="grow" readonly="" placeholder="Choose the game's .exe"/><button class="btn"><!>Browse</button></div></label> <label class="svelte-wq0ed3">Name<input placeholder="Game name"/></label> <label class="svelte-wq0ed3">Launch options <span class="faint">(optional)</span><input placeholder="-windowed"/></label> <div class="row end svelte-wq0ed3"><button class="btn">Cancel</button><button class="btn primary">Add to library</button></div></div></div>`);
function Rh(a, t) {
  St(t, !0);
  let s = /* @__PURE__ */ K(""), r = /* @__PURE__ */ K(""), l = /* @__PURE__ */ K(""), o = /* @__PURE__ */ K(!1);
  async function d() {
    const Y = await Ee("dialog:exe");
    Y && (m(r, Y, !0), e(s) || m(s, Y.split("\\").pop().replace(/\.exe$/i, "").replace(/[_-]+/g, " "), !0));
  }
  async function f() {
    m(o, !0);
    const Y = await Ee("nonsteam:add", { name: e(s), exe: e(r), args: e(l) });
    if (m(o, !1), !Y.ok) return mt(Y.error, "bad");
    await qa(), mt(e(s) + " was added."), t.onclose();
  }
  var h = jh(), p = i(h), g = i(p), _ = n(i(g)), y = i(_);
  ge(y, { name: "x", size: 16 });
  var b = n(g, 4), T = n(i(b)), q = i(T), I = n(q), L = i(I);
  ge(L, { name: "folder", size: 17 });
  var O = n(b, 2), J = n(i(O)), ne = n(O, 2), R = n(i(ne), 2), P = n(ne, 2), N = i(P), M = n(N);
  At(h, (Y, V) => Vs?.(Y, V), () => t.onclose), z(() => {
    Ei(q, e(r)), M.disabled = e(o) || !e(s) || !e(r);
  }), k("click", h, function(...Y) {
    t.onclose?.apply(this, Y);
  }), k("click", p, (Y) => Y.stopPropagation()), k("keydown", p, () => {
  }), k("click", _, function(...Y) {
    t.onclose?.apply(this, Y);
  }), k("click", I, d), ca(J, () => e(s), (Y) => m(s, Y)), ca(R, () => e(l), (Y) => m(l, Y)), k("click", N, function(...Y) {
    t.onclose?.apply(this, Y);
  }), k("click", M, f), jt(1, p, () => Ys, () => ({ start: 0.92, duration: 450, easing: ja })), jt(3, h, () => Oa, () => ({ duration: 250 })), v(a, h), Mt();
}
Nt(["click", "keydown"]);
var Fh = /* @__PURE__ */ u('<button><span class="art svelte-nk3xva"><!></span> <span class="nm svelte-nk3xva"><b class="svelte-nk3xva"> </b><span class="svelte-nk3xva"> </span></span> <span><!></span></button>'), Bh = /* @__PURE__ */ u('<div class="empty muted svelte-nk3xva"> </div>'), Wh = /* @__PURE__ */ u('<div class="back svelte-nk3xva" role="presentation"></div> <div class="box svelte-nk3xva" role="dialog"><div class="head svelte-nk3xva"><div><h2 class="svelte-nk3xva"> </h2><div class="muted"> </div></div> <button class="x svelte-nk3xva" aria-label="Close"><!></button></div> <div class="tools svelte-nk3xva"><input class="grow" placeholder="Search your games" spellcheck="false"/> <button>In this collection</button></div> <div class="list svelte-nk3xva"></div> <div class="foot svelte-nk3xva"><button class="btn primary">Done</button></div></div>', 1);
function Uh(a, t) {
  St(t, !0);
  let s = /* @__PURE__ */ K(""), r = /* @__PURE__ */ K(!1), l, o = /* @__PURE__ */ K(120);
  const d = /* @__PURE__ */ x(() => (c.collections[t.name] || []).map(String)), f = /* @__PURE__ */ x(() => [...c.games].filter((H) => !c.hidden.includes(H.id)).sort((H, G) => H.name.localeCompare(G.name))), h = /* @__PURE__ */ x(() => e(f).filter((H) => (!e(r) || e(d).includes(H.id)) && (!e(s).trim() || H.name.toLowerCase().includes(e(s).trim().toLowerCase())))), p = /* @__PURE__ */ x(() => e(h).slice(0, e(o)));
  qt(() => {
    e(s), e(r), m(o, 120);
  });
  function g(H) {
    const G = e(d).includes(H.id) ? e(d).filter((F) => F !== H.id) : [...e(d), H.id];
    c.collections[t.name] = G, clearTimeout(l), l = setTimeout(() => Ua(), 250);
  }
  const _ = () => {
    clearTimeout(l), Ua(), t.onclose();
  }, y = (H) => {
    H.key === "Escape" && (H.stopPropagation(), _());
  }, b = (H) => {
    const G = H.currentTarget;
    G.scrollTop + G.clientHeight > G.scrollHeight - 300 && e(o) < e(h).length && m(o, e(o) + 120);
  }, T = (H) => H.focus();
  var q = Wh();
  Tt("keydown", Za, y);
  var I = Te(q), L = n(I, 2), O = i(L), J = i(O), ne = i(J), R = C(ne), P = n(ne), N = C(P), M = n(J, 2), Y = i(M);
  ge(Y, { name: "x", size: 18 });
  var V = n(O, 2), re = i(V);
  Gs(() => ca(re, () => e(s), (H) => m(s, H))), At(re, (H) => T?.(H));
  var se = n(re, 2);
  let $;
  var E = n(V, 2);
  We(
    E,
    21,
    () => e(p),
    (H) => H.id,
    (H, G) => {
      const F = /* @__PURE__ */ x(() => e(d).includes(e(G).id));
      var U = Fh();
      let de;
      var ye = i(U), Se = i(ye);
      Ra(Se, {
        get g() {
          return e(G);
        }
      });
      var be = n(ye, 2), pe = i(be), Q = C(pe, !0), j = n(pe), A = C(j, !0), ie = n(be, 2);
      let we;
      var B = i(ie);
      ge(B, { name: "check", size: 14, stroke: 3 }), z(() => {
        de = Be(U, 1, "r svelte-nk3xva", null, de, { inn: e(F) }), w(Q, e(G).name), w(A, e(G).installed ? "Installed" : "Not installed"), we = Be(ie, 1, "tick svelte-nk3xva", null, we, { on: e(F) });
      }), k("click", U, () => g(e(G))), v(H, U);
    },
    (H) => {
      var G = Bh(), F = C(G, !0);
      z(() => w(F, e(s) ? 'No games match "' + e(s) + '".' : "Nothing to show.")), v(H, G);
    }
  );
  var D = n(E, 2), X = C(D);
  z(() => {
    Le(L, "aria-label", "Add games to " + t.name), w(R, `Add games to ${t.name ?? ""}`), w(N, `${e(d).length ?? ""} ${e(d).length === 1 ? "game" : "games"} in it`), $ = Be(se, 1, "chip", null, $, { on: e(r) });
  }), k("click", I, _), jt(3, I, () => Oa, () => ({ duration: 180 })), k("click", M, _), k("click", se, () => m(r, !e(r))), Tt("scroll", E, b), k("click", X, _), jt(3, L, () => as, () => ({ y: 24, duration: 380, easing: ja })), v(a, q), Mt();
}
Nt(["click"]);
var Gh = /* @__PURE__ */ u('<button role="radio"> </button>'), Yh = /* @__PURE__ */ u('<div class="seg svelte-vud633" role="radiogroup"><div class="ind svelte-vud633"></div> <!></div>');
function Js(a, t) {
  St(t, !0);
  let s = pt(t, "options", 19, () => []), r = pt(t, "value", 3, ""), l = pt(t, "label", 3, "");
  const o = /* @__PURE__ */ x(() => Math.max(0, s().findIndex((p) => p[0] === r())));
  var d = Yh(), f = i(d), h = n(f, 2);
  We(h, 17, s, yt, (p, g) => {
    var _ = /* @__PURE__ */ x(() => Ca(e(g), 2));
    let y = () => e(_)[0], b = () => e(_)[1];
    var T = Gh();
    let q;
    var I = C(T, !0);
    z(() => {
      Le(T, "aria-checked", y() === r()), q = Be(T, 1, "svelte-vud633", null, q, { on: y() === r() }), w(I, b());
    }), k("click", T, () => t.onchange && t.onchange(y())), v(p, T);
  }), At(d, (p) => En?.(p)), z(() => {
    Le(d, "aria-label", l()), xt(d, `--n:${s().length ?? ""}`), xt(f, `transform: translateX(${e(o) * 100}%)`);
  }), v(a, d), Mt();
}
Nt(["click"]);
var Vh = /* @__PURE__ */ u('<button> <small class="svelte-khfokh"> </small></button>'), Un = /* @__PURE__ */ u('<button class="svelte-khfokh"> </button>'), $h = /* @__PURE__ */ u('<div class="native-menu svelte-khfokh"><!> <!> <button class="svelte-khfokh">New collection</button></div>'), Kh = /* @__PURE__ */ u("<button> </button>"), Xh = /* @__PURE__ */ u("<button><!></button>"), Zh = /* @__PURE__ */ u('<div class="native-collection svelte-khfokh"><input placeholder="Collection name"/></div>'), Jh = /* @__PURE__ */ u("<input/>"), Qh = /* @__PURE__ */ u('<b class="svelte-khfokh"> </b>'), ep = /* @__PURE__ */ u('<div class="strip svelte-khfokh"><div class="sn svelte-khfokh"><!></div> <div class="sa svelte-khfokh"><button class="btn">Add games</button><button class="btn">Rename</button><button class="btn">Delete</button></div></div>'), tp = /* @__PURE__ */ u('<div class="skel" style="aspect-ratio:2/3"></div>'), ap = /* @__PURE__ */ u('<div class="loading svelte-khfokh" role="status"><span class="spinner svelte-khfokh"></span>Loading your library from Steam...</div> <div class="grid svelte-khfokh"></div>', 1), sp = /* @__PURE__ */ u('<div class="none svelte-khfokh"><!><h3 class="svelte-khfokh">Your library did not load</h3><p class="muted svelte-khfokh"> </p><div class="row svelte-khfokh"><button class="btn primary">Try again</button></div></div>'), rp = /* @__PURE__ */ u('<div class="none svelte-khfokh"><!><h3 class="svelte-khfokh">No games found</h3><p class="muted svelte-khfokh">Steam returned no games for this account. If your profile is private, Haze cannot see them. Set "Game details" to Public in Steam, then refresh.</p> <div class="row svelte-khfokh"><button class="btn primary">Open Steam privacy settings</button><button class="btn">Refresh library</button></div></div>'), np = /* @__PURE__ */ u('<button class="btn primary"><!>Add games</button>'), ip = /* @__PURE__ */ u('<div class="none svelte-khfokh"><!><h3 class="svelte-khfokh"> </h3><p class="muted svelte-khfokh"> </p><div class="row svelte-khfokh"><!><button class="btn">Show all games</button></div></div>'), lp = /* @__PURE__ */ u('<div class="row-head svelte-khfokh"><span>Game</span><span>Last played</span><span>Playtime</span><span>Size</span><span></span></div>'), op = /* @__PURE__ */ u('<h3 class="group-title svelte-khfokh"> <small class="svelte-khfokh"> </small></h3>'), vp = /* @__PURE__ */ u('<div class="row-list svelte-khfokh"></div>'), Ml = /* @__PURE__ */ u('<div role="presentation"><!></div>'), cp = /* @__PURE__ */ u('<div class="grid grouped-grid svelte-khfokh"></div>'), zl = /* @__PURE__ */ u("<!> <!>", 1), dp = /* @__PURE__ */ u('<div class="vwrap svelte-khfokh"><div></div></div>'), up = /* @__PURE__ */ u('<span class="faint svelte-khfokh">No collections yet. Make one on a game page.</span>'), fp = /* @__PURE__ */ u('<div class="colmenu glass svelte-khfokh"></div>'), hp = /* @__PURE__ */ u('<div class="selbar glass svelte-khfokh" role="toolbar" aria-label="Selected games"><b class="svelte-khfokh"> </b> <button class="btn sm"><!>Favorite</button> <button class="btn sm"><!>Hide</button> <span class="colwrap svelte-khfokh"><button><!>Collection</button> <!></span> <button class="btn sm">Clear</button></div>'), pp = /* @__PURE__ */ u('<!> <div class="page library-page svelte-khfokh"><!> <div class="native-tools svelte-khfokh"><div class="native-filters svelte-khfokh"><!> <div class="fwrap svelte-khfokh"><button class="morefilter svelte-khfokh" aria-label="More library filters"><!><small class="svelte-khfokh"> </small></button> <!></div></div> <div class="native-controls svelte-khfokh"><label class="native-search svelte-khfokh"><!><input placeholder="Search..." data-library-search="" aria-label="Search your library" class="svelte-khfokh"/></label> <div class="native-seg svelte-khfokh"></div> <div class="native-seg layout-switch svelte-khfokh"><!> <button aria-label="Group by collection" title="Group by collection"><!></button></div> <button class="native-icon svelte-khfokh" aria-label="Refresh library"><!></button> <button class="native-icon svelte-khfokh" aria-label="Add game"><!></button></div></div> <!> <!> <!></div> <!> <!>', 1);
function mp(a, t) {
  St(t, !0);
  let s = /* @__PURE__ */ K(null), r = /* @__PURE__ */ K("grid");
  try {
    m(r, localStorage.getItem("haze-library-layout") || "grid", !0);
  } catch {
  }
  let l = /* @__PURE__ */ K(!1);
  try {
    m(l, localStorage.getItem("haze-library-grouped") === "1" || e(r) === "rows", !0);
  } catch {
  }
  e(r) === "rows" && m(r, "list"), qt(() => {
    try {
      localStorage.setItem("haze-library-grouped", e(l) ? "1" : "0");
    } catch {
    }
  }), qt(() => {
    try {
      localStorage.setItem("haze-library-layout", e(r));
    } catch {
    }
  });
  const o = 24, d = 26;
  let f = /* @__PURE__ */ K(null), h = /* @__PURE__ */ K(900), p = /* @__PURE__ */ K(700), g = /* @__PURE__ */ K(0), _ = /* @__PURE__ */ K(0), y = /* @__PURE__ */ K(0);
  const b = /* @__PURE__ */ x(() => e(r) === "list" ? 1 : Math.max(1, Math.floor((e(h) + o) / (E + o)))), T = /* @__PURE__ */ x(() => (e(h) - (e(b) - 1) * o) / e(b)), q = /* @__PURE__ */ x(() => (e(y) || e(T) * 1.5 + 78) + d), I = 500;
  let L = /* @__PURE__ */ K(I);
  qt(() => {
    e(
      V
      // a new view starts with the first 500 again
    ), e(re), e(Y), m(L, I);
  });
  const O = /* @__PURE__ */ x(() => e(X).length > e(L) ? e(X).slice(0, e(L)) : e(X)), J = /* @__PURE__ */ x(() => {
    if (!e(l)) return [];
    const te = /* @__PURE__ */ new Set(), He = [];
    for (const xe of e(D)) {
      const lt = new Set((c.collections[xe] || []).map(String)), Ve = e(O).filter((rt) => lt.has(String(rt.id)));
      Ve.length && (He.push({ name: xe, games: Ve }), Ve.forEach((rt) => te.add(rt.id)));
    }
    const Ye = e(O).filter((xe) => !te.has(xe.id));
    return Ye.length && He.push({ name: "Uncategorized", games: Ye }), He;
  }), ne = /* @__PURE__ */ x(() => Math.ceil(e(O).length / e(b))), R = /* @__PURE__ */ x(() => Math.max(0, Math.floor((e(g) - e(_)) / e(q)) - 3)), P = /* @__PURE__ */ x(() => Math.min(e(ne), Math.ceil((e(g) + e(p) - e(_)) / e(q)) + 3)), N = /* @__PURE__ */ x(() => e(O).slice(e(R) * e(b), e(P) * e(b)));
  qt(() => {
    e(L) < e(X).length && e(P) * e(b) >= e(L) - e(b) * 3 && m(L, Math.min(e(X).length, e(L) + I), !0);
  });
  let M = () => {
  };
  qt(() => {
    e(f), e(f) && queueMicrotask(() => M());
  }), qt(() => {
    e(N).length, e(b);
    const te = e(f);
    te && cs().then(() => {
      const He = te.querySelector(".gc"), Ye = He && He.parentElement ? Math.round(He.parentElement.getBoundingClientRect().height) : 0;
      Ye && Math.abs(Ye - ss(() => e(y))) > 1 && m(y, Ye, !0);
    });
  }), ga(() => {
    const te = document.querySelector("main");
    if (!te) return;
    let He = 0;
    M = () => {
      if (m(g, te.scrollTop, !0), m(p, te.clientHeight, !0), e(f)) {
        m(h, e(f).clientWidth, !0);
        const Ve = te.querySelector(".stretch");
        Ve && (Ve.style.transform || Ve.style.getPropertyValue("--pull")) || m(_, e(f).getBoundingClientRect().top - te.getBoundingClientRect().top + te.scrollTop);
      }
    };
    const Ye = () => {
      He || (He = requestAnimationFrame(() => {
        He = 0, M();
      }));
    }, xe = () => Ye();
    te.addEventListener("scroll", xe, { passive: !0 });
    const lt = new ResizeObserver(Ye);
    return lt.observe(te), e(f) && lt.observe(e(f)), window.addEventListener("resize", Ye), M(), () => {
      cancelAnimationFrame(He), lt.disconnect(), window.removeEventListener("resize", Ye), te.removeEventListener("scroll", xe);
    };
  }), qt(() => {
    c.focusSearch && e(s) && (e(s).focus(), e(s).select(), c.focusSearch = !1);
  });
  let Y = /* @__PURE__ */ K(""), V = /* @__PURE__ */ K(Ut(c.ui.filter || "all")), re = /* @__PURE__ */ K(Ut(c.ui.sort || c.settings.defaultSort || "recent")), se = /* @__PURE__ */ K(!1), $ = /* @__PURE__ */ K(!1), E = Ut(Number((() => {
    try {
      return localStorage.getItem("sl-size");
    } catch {
      return null;
    }
  })()) || c.mod && c.mod.layout && c.mod.layout.library && c.mod.layout.library.coverSize || 150);
  qt(() => {
    try {
      localStorage.setItem("sl-size", String(E));
    } catch {
    }
  });
  const D = /* @__PURE__ */ x(() => Object.keys(c.collections)), X = /* @__PURE__ */ x(() => {
    let te = c.games.filter((xe) => e(V) === "hidden" ? c.hidden.includes(xe.id) : !c.hidden.includes(xe.id));
    if (e(V) === "steam" && (te = te.filter((xe) => !xe.nonSteam && !xe.original && !xe.epic && !xe.launcher)), e(V) === "installed") te = te.filter((xe) => xe.installed);
    else if (e(V) === "originals") te = te.filter((xe) => xe.original);
    else if (e(V) === "favorites") te = te.filter((xe) => c.favorites.includes(xe.id));
    else if (e(V) === "nonsteam") te = te.filter((xe) => xe.nonSteam && !xe.epic && !xe.launcher);
    else if (e(V) === "epic") te = te.filter((xe) => xe.epic);
    else if (e(Se).some((xe) => xe[0] === e(V))) te = te.filter((xe) => xe.launcher === e(V));
    else if (e(V).startsWith("c:")) {
      const xe = new Set((c.collections[e(V).slice(2)] || []).map(String));
      te = te.filter((lt) => xe.has(lt.id));
    }
    const He = e(Y).trim().toLowerCase();
    He && (te = te.filter((xe) => xe.name.toLowerCase().includes(He)));
    const Ye = {
      name: (xe, lt) => xe.name.localeCompare(lt.name),
      played: (xe, lt) => da(lt) - da(xe),
      recent: (xe, lt) => (lt.lastPlayed || 0) - (xe.lastPlayed || 0),
      installed: (xe, lt) => (lt.installed ? 1 : 0) - (xe.installed ? 1 : 0) || xe.name.localeCompare(lt.name),
      size: (xe, lt) => (lt.size || 0) - (xe.size || 0) || xe.name.localeCompare(lt.name)
    };
    return [...te].sort(Ye[e(re)]);
  });
  let H = /* @__PURE__ */ K(null), G;
  const F = (te) => {
    clearTimeout(G), G = setTimeout(() => m(H, te, !0), 160);
  };
  Zr(() => clearTimeout(G));
  const U = /* @__PURE__ */ x(() => e(X).find((te) => te.id === e(H)) || e(X)[0]), de = /* @__PURE__ */ x(() => c.games.some((te) => te.nonSteam && !te.epic && !te.launcher)), ye = /* @__PURE__ */ x(() => c.games.some((te) => te.epic)), Se = /* @__PURE__ */ x(() => [
    ["riot", "Riot Games"],
    ["battlenet", "Battle.net"],
    ["xbox", "Xbox"]
  ].filter((te) => c.games.some((He) => He.launcher === te[0])));
  async function be() {
    m($, !0), await qa(), setTimeout(() => m($, !1), 400);
  }
  const pe = (te) => Ee("app:openUrl", te), Q = () => {
    m(Y, ""), m(V, "all");
  };
  qt(() => {
    (e(V).startsWith("c:") && !e(D).includes(e(V).slice(2)) || e(V) === "hidden" && !c.hidden.length || e(V) === "nonsteam" && !e(de) || e(V) === "epic" && !e(ye) || ["riot", "battlenet", "xbox"].includes(e(V)) && !e(Se).some((te) => te[0] === e(V))) && m(V, "all");
  });
  const j = (te) => te.focus();
  let A = !1;
  qt(() => {
    const te = e(V), He = e(re);
    A && br({ filter: te, sort: He });
  }), qt(() => {
    c.visible = e(O).map((te) => te.id);
  });
  let ie = /* @__PURE__ */ K(Ut([]));
  ga(() => (A = !0, window.addEventListener("keydown", we), Ee("library:storage").then((te) => {
    A && Array.isArray(te) && m(ie, te.filter((He) => typeof He?.drive == "string"), !0);
  }).catch(() => {
  }), () => {
    A = !1, window.removeEventListener("keydown", we), c.sel = [];
  }));
  const we = (te) => {
    te.key === "Escape" && c.sel.length && (c.sel = [], te.stopPropagation());
  };
  let B = /* @__PURE__ */ K(!1), ae = /* @__PURE__ */ K(!1), Z = /* @__PURE__ */ K(""), W = /* @__PURE__ */ K(!1), ve = /* @__PURE__ */ K("");
  async function me() {
    if (!e(
      W
      // Enter and the blur that follows it must not both run
    )) return;
    const te = e(ve).trim();
    if (m(W, !1), m(ve, ""), !!te) {
      if (c.collections[te]) {
        m(V, "c:" + te);
        return;
      }
      c.collections[te] = [], m(
        V,
        "c:" + te
        // the view changes at once, the save follows
      ), Ua(), mt("Created the collection " + te + ".");
    }
  }
  const Me = /* @__PURE__ */ x(() => [
    ["all", "All"],
    ["installed", "Installed"],
    ["favorites", "Favorites"],
    ["originals", "Haze Originals"],
    ...e(ye) ? [["epic", "Epic Games"]] : [],
    ...e(Se),
    ...e(de) ? [["nonsteam", "Non-Steam"]] : [],
    ...c.hidden.length ? [["hidden", "Hidden"]] : []
  ]), le = (te) => {
    if (te === "originals") return c.games.filter((xe) => xe.original && !c.hidden.includes(xe.id)).length;
    const He = c.games.filter((xe) => !c.hidden.includes(xe.id));
    if (te === "all") return He.length;
    if (te === "installed") return He.filter((xe) => xe.installed).length;
    if (te === "favorites") return He.filter((xe) => c.favorites.includes(xe.id)).length;
    if (te === "nonsteam") return He.filter((xe) => xe.nonSteam && !xe.epic && !xe.launcher).length;
    if (te === "epic") return He.filter((xe) => xe.epic).length;
    if (["riot", "battlenet", "xbox"].includes(te)) return He.filter((xe) => xe.launcher === te).length;
    if (te === "hidden") return c.games.length - He.length;
    const Ye = (c.collections[te.slice(2)] || []).map(String);
    return He.filter((xe) => Ye.includes(xe.id)).length;
  };
  let ze = /* @__PURE__ */ K(null);
  async function Oe(te) {
    const He = (e(ze) || "").trim();
    if (m(ze, null), !He || He === te) return;
    if (c.collections[He]) {
      mt("A collection called " + He + " already exists.", "bad");
      return;
    }
    const Ye = c.collections[te], xe = {};
    for (const lt of Object.keys(c.collections)) xe[lt === te ? He : lt] = lt === te ? Ye : c.collections[lt];
    c.collections = xe, m(V, "c:" + He), await Ua();
  }
  async function fe(te) {
    const He = c.collections[te];
    delete c.collections[te], m(V, "all"), await Ua(), mt("Deleted the collection " + te + ".", "", {
      label: "Undo",
      fn: async () => {
        c.collections[te] = He, await Ua();
      }
    });
  }
  const oe = (te) => {
    e(ae) && !te.target.closest(".fwrap") && m(ae, !1);
  };
  async function Ce(te) {
    const He = (c.collections[te] || []).map(String), Ye = [...c.sel];
    c.collections[te] = [.../* @__PURE__ */ new Set([...He, ...Ye])], await Ua(), m(B, !1), c.sel = [], mt("Added " + Ye.length + (Ye.length === 1 ? " game" : " games") + " to " + te + ".", "", {
      label: "Undo",
      fn: async () => {
        c.collections[te] = He, await Ua();
      }
    });
  }
  var Ue = pp();
  Tt("pointerdown", Za, oe), Tt("keydown", Za, (te) => te.key === "Escape" && m(ae, !1));
  var De = Te(Ue);
  {
    var $e = (te) => {
      Uh(te, {
        get name() {
          return e(Z);
        },
        onclose: () => m(Z, "")
      });
    };
    S(De, (te) => {
      e(Z) && te($e);
    });
  }
  var Ze = n(De, 2), Xe = i(Ze);
  {
    var dt = (te) => {
      Fi(te, {
        get game() {
          return e(U);
        },
        mode: "library",
        onInstall: async () => {
          if (e(U).original) {
            const He = await Ee("originals:install", e(U).id);
            He?.ok || mt(He?.error || "Could not install this game.", "bad");
          } else e(U).epic ? c.epicInstall = e(U).id : e(U).nonSteam || e(U).launcher ? Aa(e(U).id) : await Ee("game:steamAction", { id: e(U).id, action: "install" });
        }
      });
    };
    S(Xe, (te) => {
      e(U) && te(dt);
    });
  }
  var _e = n(Xe, 2), ee = i(_e), ke = i(ee);
  We(
    ke,
    17,
    () => [
      ["all", "All"],
      ["favorites", "Favorites"],
      ["steam", "Steam"],
      ...e(ye) ? [["epic", "Epic"]] : [],
      ...c.games.some((te) => te.original) ? [["originals", "Haze Originals"]] : []
    ],
    yt,
    (te, He) => {
      var Ye = /* @__PURE__ */ x(() => Ca(e(He), 2));
      let xe = () => e(Ye)[0], lt = () => e(Ye)[1];
      var Ve = Vh();
      let rt;
      var bt = i(Ve), Et = n(bt), Yt = C(Et, !0);
      z(
        (Ot) => {
          rt = Be(Ve, 1, "svelte-khfokh", null, rt, { active: e(V) === xe() }), w(bt, lt()), w(Yt, Ot);
        },
        [
          () => xe() === "steam" ? c.games.filter((Ot) => !Ot.nonSteam && !Ot.epic && !Ot.original && !Ot.launcher && !c.hidden.includes(Ot.id)).length : le(xe())
        ]
      ), k("click", Ve, () => m(V, xe(), !0)), v(te, Ve);
    }
  );
  var Ge = n(ke, 2), ue = i(Ge), he = i(ue);
  ge(he, { name: "plus", size: 14 });
  var Ie = n(he), Pe = C(Ie, !0), ce = n(ue, 2);
  {
    var Re = (te) => {
      var He = $h(), Ye = i(He);
      We(Ye, 17, () => e(Me), yt, (Ve, rt) => {
        var bt = /* @__PURE__ */ x(() => Ca(e(rt), 2));
        let Et = () => e(bt)[0], Yt = () => e(bt)[1];
        var Ot = Un(), aa = C(Ot, !0);
        z(() => w(aa, Yt())), k("click", Ot, () => {
          m(V, Et(), !0), m(ae, !1);
        }), v(Ve, Ot);
      });
      var xe = n(Ye, 2);
      We(xe, 17, () => e(D), yt, (Ve, rt) => {
        var bt = Un(), Et = C(bt, !0);
        z(() => w(Et, e(rt))), k("click", bt, () => {
          m(V, "c:" + e(rt)), m(ae, !1);
        }), v(Ve, bt);
      });
      var lt = n(xe, 2);
      k("click", lt, () => {
        m(W, !0), m(ae, !1);
      }), v(te, He);
    };
    S(ce, (te) => {
      e(ae) && te(Re);
    });
  }
  var qe = n(ee, 2), Ae = i(qe), Ne = i(Ae);
  ge(Ne, { name: "search", size: 15 });
  var at = n(Ne);
  Xt(at, (te) => m(s, te), () => e(s));
  var Je = n(Ae, 2);
  We(
    Je,
    20,
    () => [
      ["recent", "Recent"],
      ["played", "Time"],
      ["name", "A–Z"],
      ["size", "Size"]
    ],
    yt,
    (te, He) => {
      var Ye = /* @__PURE__ */ x(() => Ca(He, 2));
      let xe = () => e(Ye)[0], lt = () => e(Ye)[1];
      var Ve = Kh();
      let rt;
      var bt = C(Ve, !0);
      z(() => {
        rt = Be(Ve, 1, "svelte-khfokh", null, rt, { active: e(re) === xe() }), w(bt, lt());
      }), k("click", Ve, () => m(re, xe(), !0)), v(te, Ve);
    }
  );
  var nt = n(Je, 2), ot = i(nt);
  We(ot, 16, () => [["grid", "grid"], ["list", "list"]], yt, (te, He) => {
    var Ye = /* @__PURE__ */ x(() => Ca(He, 2));
    let xe = () => e(Ye)[0], lt = () => e(Ye)[1];
    var Ve = Xh();
    let rt;
    var bt = i(Ve);
    ge(bt, {
      get name() {
        return lt();
      },
      size: 16
    }), z(
      (Et) => {
        Le(Ve, "aria-label", xe() + " view"), Le(Ve, "title", Et), rt = Be(Ve, 1, "svelte-khfokh", null, rt, { active: e(r) === xe() });
      },
      [() => xe()[0].toUpperCase() + xe().slice(1) + " view"]
    ), k("click", Ve, () => {
      m(r, xe(), !0), m(y, 0);
    }), v(te, Ve);
  });
  var ft = n(ot, 2);
  let wt;
  var kt = i(ft);
  ge(kt, { name: "rows", size: 16 });
  var ht = n(nt, 2), Fe = i(ht);
  ge(Fe, { name: "reload", size: 16 });
  var tt = n(ht, 2), Qe = i(tt);
  ge(Qe, { name: "plus", size: 16 });
  var it = n(_e, 2);
  {
    var gt = (te) => {
      var He = Zh(), Ye = i(He);
      Gs(() => ca(Ye, () => e(ve), (xe) => m(ve, xe))), At(Ye, (xe) => j?.(xe)), k("keydown", Ye, (xe) => {
        xe.key === "Enter" ? me() : xe.key === "Escape" && (m(W, !1), m(ve, ""));
      }), Tt("blur", Ye, me), v(te, He);
    };
    S(it, (te) => {
      e(W) && te(gt);
    });
  }
  var je = n(it, 2);
  {
    var ct = (te) => {
      const He = /* @__PURE__ */ x(() => e(V).slice(2));
      var Ye = ep(), xe = i(Ye), lt = i(xe);
      {
        var Ve = (aa) => {
          var Zt = Jh();
          k("keydown", Zt, (Gt) => Gt.key === "Enter" && Oe(e(He))), Tt("blur", Zt, () => Oe(e(He))), ca(Zt, () => e(ze), (Gt) => m(ze, Gt)), v(aa, Zt);
        }, rt = (aa) => {
          var Zt = Qh(), Gt = C(Zt, !0);
          z(() => w(Gt, e(He))), v(aa, Zt);
        };
        S(lt, (aa) => {
          e(ze) !== null ? aa(Ve) : aa(rt, -1);
        });
      }
      var bt = n(xe, 2), Et = i(bt), Yt = n(Et), Ot = n(Yt);
      k("click", Et, () => m(Z, e(He), !0)), k("click", Yt, () => m(ze, e(He), !0)), k("click", Ot, () => fe(e(He))), v(te, Ye);
    }, Ke = /* @__PURE__ */ x(() => e(V).startsWith("c:"));
    S(je, (te) => {
      e(Ke) && te(ct);
    });
  }
  var vt = n(je, 2);
  {
    var st = (te) => {
      var He = ap(), Ye = n(Te(He), 2);
      We(Ye, 20, () => Array(12), yt, (xe, lt) => {
        var Ve = tp();
        v(xe, Ve);
      }), z(() => xt(Ye, `--size:${E ?? ""}px`)), v(te, He);
    }, It = (te) => {
      var He = sp(), Ye = i(He);
      ge(Ye, { name: "refresh", size: 30 });
      var xe = n(Ye, 2), lt = C(xe, !0), Ve = n(xe), rt = C(Ve);
      z(() => w(lt, c.libError)), k("click", rt, be), v(te, He);
    }, $t = (te) => {
      var He = rp(), Ye = i(He);
      ge(Ye, { name: "library", size: 30 });
      var xe = n(Ye, 4), lt = i(xe), Ve = n(lt);
      k("click", lt, () => pe("https://steamcommunity.com/my/edit/settings?tab=privacy")), k("click", Ve, be), v(te, He);
    }, ta = (te) => {
      var He = ip(), Ye = i(He);
      ge(Ye, { name: "search", size: 30 });
      var xe = n(Ye), lt = C(xe, !0), Ve = n(xe), rt = C(Ve, !0), bt = n(Ve), Et = i(bt);
      {
        var Yt = (Zt) => {
          var Gt = np(), sa = i(Gt);
          ge(sa, { name: "plus", size: 16, stroke: 2.4 }), k("click", Gt, () => m(Z, e(V).slice(2), !0)), v(Zt, Gt);
        }, Ot = /* @__PURE__ */ x(() => e(V).startsWith("c:") && !e(Y));
        S(Et, (Zt) => {
          e(Ot) && Zt(Yt);
        });
      }
      var aa = n(Et);
      z(
        (Zt) => {
          w(lt, e(Y) ? 'No games match "' + e(Y) + '"' : "No games in this view"), w(rt, Zt);
        },
        [
          () => e(Y) ? "Check the spelling, or search with fewer words." : e(V).startsWith("c:") ? "This collection is empty. Choose which games go in it." : "Try a different filter."
        ]
      ), k("click", aa, Q), v(te, He);
    }, Ct = (te) => {
      var He = zl(), Ye = Te(He);
      {
        var xe = (Ve) => {
          var rt = lp();
          v(Ve, rt);
        };
        S(Ye, (Ve) => {
          e(r) === "list" && Ve(xe);
        });
      }
      var lt = n(Ye, 2);
      We(lt, 17, () => e(l) ? e(J) : [{ name: "", games: e(O) }], (Ve) => Ve.name, (Ve, rt) => {
        var bt = zl(), Et = Te(bt);
        {
          var Yt = (Gt) => {
            var sa = op(), la = i(sa), oa = n(la), Bt = C(oa, !0);
            z(() => {
              w(la, `${e(rt).name ?? ""} `), w(Bt, e(rt).games.length);
            }), v(Gt, sa);
          };
          S(Et, (Gt) => {
            e(l) && Gt(Yt);
          });
        }
        var Ot = n(Et, 2);
        {
          var aa = (Gt) => {
            var sa = vp();
            We(sa, 21, () => e(rt).games, (la) => la.id, (la, oa) => {
              Oh(la, {
                get g() {
                  return e(oa);
                },
                onpreview: F
              });
            }), v(Gt, sa);
          }, Zt = (Gt) => {
            var sa = cp();
            We(sa, 23, () => e(rt).games, (la) => la.id, (la, oa, Bt) => {
              var Dt = Ml(), Vt = i(Dt);
              Zs(Vt, {
                get g() {
                  return e(oa);
                },
                get i() {
                  return e(Bt);
                },
                compact: !0
              }), Tt("pointerenter", Dt, () => F(e(oa).id)), Tt("pointerleave", Dt, () => clearTimeout(G)), v(la, Dt);
            }), z(() => xt(sa, `--size:${E ?? ""}px;grid-template-columns:repeat(auto-fill,minmax(${E ?? ""}px,1fr))`)), v(Gt, sa);
          };
          S(Ot, (Gt) => {
            e(r) === "list" ? Gt(aa) : Gt(Zt, -1);
          });
        }
        v(Ve, bt);
      }), v(te, He);
    }, Lt = (te) => {
      var He = Kt(), Ye = Te(He);
      Ha(Ye, () => e(V) + e(re), (xe) => {
        var lt = dp(), Ve = i(lt);
        let rt;
        We(Ve, 31, () => e(N), (bt) => bt.id, (bt, Et, Yt) => {
          var Ot = Ml(), aa = i(Ot);
          {
            let Zt = /* @__PURE__ */ x(() => e(r) === "list");
            Zs(aa, {
              get g() {
                return e(Et);
              },
              get i() {
                return e(Yt);
              },
              compact: !0,
              get list() {
                return e(Zt);
              }
            });
          }
          Tt("pointerenter", Ot, () => F(e(Et).id)), Tt("pointerleave", Ot, () => clearTimeout(G)), k("focusin", Ot, () => F(e(Et).id)), Fo(Ot, () => uv, () => ({ duration: e(X).length > 400 ? 0 : 400 })), v(bt, Ot);
        }), Xt(lt, (bt) => m(f, bt), () => e(f)), z(
          (bt) => {
            rt = Be(Ve, 1, "grid svelte-khfokh", null, rt, {
              "list-layout": e(r) === "list",
              "rows-layout": e(r) === "rows"
            }), xt(Ve, `--size:${E ?? ""}px; grid-template-columns: repeat(${e(b) ?? ""}, minmax(0, 1fr)); padding-top:${e(R) * e(q)}px; padding-bottom:${bt ?? ""}px`);
          },
          [
            () => Math.max(0, e(ne) - e(P)) * e(q)
          ]
        ), v(xe, lt);
      }), v(te, He);
    };
    S(vt, (te) => {
      c.libLoading && !c.games.length ? te(st) : c.libError && !c.games.length ? te(It, 1) : c.games.length ? e(X).length ? e(r) === "list" || e(l) ? te(Ct, 4) : te(Lt, -1) : te(ta, 3) : te($t, 2);
    });
  }
  var Rt = n(Ze, 2);
  {
    var Qt = (te) => {
      var He = hp(), Ye = i(He), xe = C(Ye), lt = n(Ye, 2), Ve = i(lt);
      ge(Ve, { name: "star", size: 15 });
      var rt = n(lt, 2), bt = i(rt);
      ge(bt, { name: "eye", size: 15 });
      var Et = n(rt, 2), Yt = i(Et);
      let Ot;
      var aa = i(Yt);
      ge(aa, { name: "layers", size: 15 });
      var Zt = n(Yt, 2);
      {
        var Gt = (la) => {
          var oa = fp();
          We(
            oa,
            21,
            () => e(D),
            yt,
            (Bt, Dt) => {
              var Vt = Un(), Ta = C(Vt, !0);
              z(() => w(Ta, e(Dt))), k("click", Vt, () => Ce(e(Dt))), v(Bt, Vt);
            },
            (Bt) => {
              var Dt = up();
              v(Bt, Dt);
            }
          ), v(la, oa);
        };
        S(Zt, (la) => {
          e(B) && la(Gt);
        });
      }
      var sa = n(Et, 2);
      z(() => {
        w(xe, `${c.sel.length ?? ""} selected`), Ot = Be(Yt, 1, "btn sm", null, Ot, { open: e(B) });
      }), k("click", lt, () => vi("fav", c.sel)), k("click", rt, () => vi("hide", c.sel)), k("click", Yt, () => m(B, !e(B))), k("click", sa, () => c.sel = []), jt(1, He, () => as, () => ({ y: 20, duration: 360, easing: ja })), jt(2, He, () => Oa, () => ({ duration: 160 })), v(te, He);
    };
    S(Rt, (te) => {
      c.sel.length && te(Qt);
    });
  }
  var Ft = n(Rt, 2);
  {
    var _t = (te) => {
      Rh(te, { onclose: () => m(se, !1) });
    };
    S(Ft, (te) => {
      e(se) && te(_t);
    });
  }
  z(
    (te) => {
      w(Pe, te), Le(ft, "aria-pressed", e(l)), wt = Be(ft, 1, "svelte-khfokh", null, wt, { active: e(l) });
    },
    [
      () => e(D).length + (c.games.some((te) => te.original) ? 1 : 0) || 1
    ]
  ), k("click", ue, () => m(ae, !e(ae))), ca(at, () => e(Y), (te) => m(Y, te)), k("click", ft, () => m(l, !e(l))), k("click", ht, be), k("click", tt, () => m(se, !0)), v(a, Ue), Mt();
}
Nt(["click", "keydown", "focusin"]);
var gp = /* @__PURE__ */ u('<div class="zoom-image svelte-130nldo"><div role="presentation"><img data-full="true" draggable="false" decoding="async" class="svelte-130nldo"/></div> <div class="zoom-controls svelte-130nldo" aria-label="Image zoom"><button aria-label="Zoom out" class="svelte-130nldo">−</button> <button aria-label="Reset zoom" class="svelte-130nldo"> </button> <button aria-label="Zoom in" class="svelte-130nldo">+</button></div></div>');
function _p(a, t) {
  let s = pt(t, "extra", 3, !1), r = /* @__PURE__ */ K(void 0), l = /* @__PURE__ */ K(void 0), o = /* @__PURE__ */ K(1), d = /* @__PURE__ */ K(0), f = /* @__PURE__ */ K(0), h = /* @__PURE__ */ K(!1), p = null;
  const g = ($, E, D) => Math.max(E, Math.min(D, $));
  function _($, E, D) {
    if (!e(r) || !e(l)) return;
    const X = e(r).clientWidth, H = e(r).clientHeight, G = e(l).naturalWidth / e(l).naturalHeight || X / H, F = Math.min(X, H * G), U = Math.min(H, X / G), de = Math.max(0, (F * D - X) / 2), ye = Math.max(0, (U * D - H) / 2);
    m(d, g($, -de, de), !0), m(f, g(E, -ye, ye), !0);
  }
  function y($, E = 0, D = 0) {
    const X = g($, 1, 5), H = X / e(o);
    _(E - (E - e(d)) * H, D - (D - e(f)) * H, X), m(o, X, !0);
  }
  function b($) {
    const E = e(r).getBoundingClientRect();
    return [
      $.clientX - E.left - E.width / 2,
      $.clientY - E.top - E.height / 2
    ];
  }
  function T($) {
    const E = (D) => {
      D.preventDefault();
      const [X, H] = b(D);
      y(e(o) * Math.exp(-D.deltaY * 2e-3), X, H);
    };
    return $.addEventListener("wheel", E, { passive: !1 }), {
      destroy() {
        $.removeEventListener("wheel", E);
      }
    };
  }
  function q($) {
    e(o) <= 1 || $.button !== 0 || (p = {
      id: $.pointerId,
      cx: $.clientX,
      cy: $.clientY,
      x: e(d),
      y: e(f)
    }, m(h, !0), e(r).setPointerCapture($.pointerId));
  }
  function I($) {
    !p || p.id !== $.pointerId || _(p.x + $.clientX - p.cx, p.y + $.clientY - p.cy, e(o));
  }
  function L($) {
    p?.id === $.pointerId && (p = null, m(h, !1));
  }
  function O() {
    m(o, 1), m(d, m(f, 0), !0);
  }
  var J = gp(), ne = i(J);
  let R;
  var P = i(ne);
  let N;
  Xt(P, ($) => m(l, $), () => e(l)), At(P, ($) => t.loadImage?.($)), Xt(ne, ($) => m(r, $), () => e(r)), At(ne, ($) => T?.($));
  var M = n(ne, 2), Y = i(M), V = n(Y, 2), re = C(V), se = n(V, 2);
  z(
    ($) => {
      R = Be(ne, 1, "viewport svelte-130nldo", null, R, { zoomed: e(o) > 1, held: e(h) }), Le(P, "data-extra", s()), Le(P, "data-file", t.file), Le(P, "alt", t.label), N = xt(P, "", N, {
        transform: "translate(" + e(d) + "px," + e(f) + "px) scale(" + e(o) + ")"
      }), Y.disabled = e(o) <= 1, w(re, `${$ ?? ""}%`), se.disabled = e(o) >= 5;
    },
    [() => Math.round(e(o) * 100)]
  ), k("pointerdown", ne, q), k("pointermove", ne, I), k("pointerup", ne, L), Tt("pointercancel", ne, L), Tt("lostpointercapture", ne, L), k("dblclick", ne, ($) => {
    if (e(o) > 1) O();
    else {
      const [E, D] = b($);
      y(2, E, D);
    }
  }), k("click", Y, () => y(e(o) / 1.35)), k("click", V, O), k("click", se, () => y(e(o) * 1.35)), v(a, J);
}
Nt([
  "pointerdown",
  "pointermove",
  "pointerup",
  "dblclick",
  "click"
]);
var bp = /* @__PURE__ */ u('<p class="svelte-1e1kvsd">No local screenshots for this game yet.</p>'), Cl = /* @__PURE__ */ u('<button class="tile svelte-1e1kvsd"><img decoding="async" class="svelte-1e1kvsd"/></button>'), yp = /* @__PURE__ */ u('<div class="strip svelte-1e1kvsd"></div>'), wp = /* @__PURE__ */ u('<input class="scrollbar svelte-1e1kvsd" type="range" min="0" step="1" aria-label="Scroll screenshots"/>'), El = /* @__PURE__ */ u("<!> <!>", 1), kp = /* @__PURE__ */ u('<button class="circle svelte-1e1kvsd" aria-label="All screenshots"><!></button>'), xp = /* @__PURE__ */ u('<p class="svelte-1e1kvsd"> </p> <button class="btn sm">Unlink folder</button>', 1), Sp = /* @__PURE__ */ u('<div class="sources svelte-1e1kvsd"><button class="btn sm"><!> </button> <!></div>'), Mp = /* @__PURE__ */ u('<p class="svelte-1e1kvsd">Choose a folder containing this game’s screenshots. Images stay on this computer.</p>'), zp = /* @__PURE__ */ u('<div class="gallery svelte-1e1kvsd"></div>'), Cp = /* @__PURE__ */ u('<div class="viewer svelte-1e1kvsd"><button class="circle svelte-1e1kvsd" aria-label="Previous screenshot"><!></button> <!> <button class="circle svelte-1e1kvsd" aria-label="Next screenshot"><!></button></div>'), Ep = /* @__PURE__ */ u('<dialog class="svelte-1e1kvsd"><header class="svelte-1e1kvsd"><!> <div><strong class="svelte-1e1kvsd"> </strong><p class="svelte-1e1kvsd"> </p></div> <button class="circle close svelte-1e1kvsd" aria-label="Close screenshots"><!></button></header> <!> <!></dialog>'), Ap = /* @__PURE__ */ u('<section class="captures svelte-1e1kvsd"><h2><button class="all-shots svelte-1e1kvsd"> <!></button></h2> <!> <!></section>'), Tp = /* @__PURE__ */ u('<p class="path svelte-1e1kvsd"> </p>'), Ip = /* @__PURE__ */ u('<button class="btn sm svelte-1e1kvsd">Use Steam</button>'), Lp = /* @__PURE__ */ u('<details class="launch svelte-1e1kvsd"><summary class="svelte-1e1kvsd">Launch options <span class="svelte-1e1kvsd"> </span></summary> <p class="svelte-1e1kvsd">Choose the game’s .exe to start it directly with Play. Some games still require Steam or open it automatically.</p> <!> <button class="btn sm svelte-1e1kvsd"> </button> <!></details>');
function Al(a, t) {
  St(t, !0);
  let s = pt(t, "launchOptions", 3, !0), r = pt(t, "previews", 3, null), l = pt(t, "onlaunch", 3, () => {
  }), o = /* @__PURE__ */ K(!1), d = /* @__PURE__ */ K(!1);
  const f = r() ? "Store previews" : "Screenshots";
  let h = /* @__PURE__ */ K(""), p = /* @__PURE__ */ K(!1), g = /* @__PURE__ */ K(0), _ = /* @__PURE__ */ K([]), y = /* @__PURE__ */ K(null), b = /* @__PURE__ */ K(!1), T = /* @__PURE__ */ K(void 0), q = /* @__PURE__ */ K(void 0), I = /* @__PURE__ */ K(-1), L = !1, O, J = /* @__PURE__ */ K(0), ne = /* @__PURE__ */ K(0), R = /* @__PURE__ */ K(1);
  const P = new Intl.DateTimeFormat(void 0, { dateStyle: "medium", timeStyle: "short" }), N = /* @__PURE__ */ x(() => e(_).slice(0, 10)), M = /* @__PURE__ */ new Set();
  let Y, V = 0;
  function re() {
    for (; V < 2 && M.size; ) {
      const Q = M.values().next().value;
      M.delete(Q);
      const j = Q.request = {};
      V++, Ee("game:screenshotImage", {
        id: t.id,
        file: Q.dataset.file,
        extra: Q.dataset.extra === "true",
        full: Q.dataset.full === "true"
      }).then((A) => {
        Q.request === j && (A ? Q.src = A : Q.alt = "Capture unavailable");
      }).catch(() => {
        Q.alt = "Capture unavailable";
      }).finally(() => {
        V--, re();
      });
    }
  }
  function se(Q) {
    M.delete(Q), Q.request = null, Q.removeAttribute("src");
  }
  function $(Q) {
    if (r()) {
      Q.loading = "lazy", Q.src = Q.dataset.file;
      return;
    }
    return Y.observe(Q), {
      destroy() {
        Y.unobserve(Q), se(Q);
      }
    };
  }
  ga(() => {
    if (r()) {
      m(_, r().map((Q) => ({ file: Q }))), m(d, !0);
      return;
    }
    return Y = new IntersectionObserver(
      (Q) => {
        for (const { target: j, isIntersecting: A } of Q)
          j.isConnected && (A ? M.add(j) : se(j));
        re();
      },
      { rootMargin: "120px" }
    ), E(), t.installed && s() && Ee("game:config", t.id).then((Q) => m(y, Q)).catch(() => {
    }), () => {
      Y.disconnect(), M.clear();
    };
  });
  async function E() {
    try {
      const Q = await Ee("game:screenshots", t.id);
      m(_, Q?.entries || []), m(h, Q?.folder || "", !0), m(J, m(ne, 0), !0), Dr(g);
    } catch {
      mt("Could not read screenshots.", "bad");
    } finally {
      m(d, !0);
    }
  }
  async function D(Q = !1) {
    m(p, !0);
    try {
      await Ee("game:screenshotFolder", { id: t.id, remove: Q }) && await E();
    } catch {
      mt("Could not update the screenshot folder.", "bad");
    } finally {
      m(p, !1);
    }
  }
  async function X(Q) {
    if (!e(b)) {
      m(b, !0);
      try {
        const j = Q ? await Ee("dialog:exe") : "";
        if (Q && !j) return;
        const A = { ...e(y), exePath: j };
        if (!await Ee("game:saveConfig", { ...A, id: t.id })) throw Error();
        m(y, A), mt(Q ? "Play will start the selected file." : "Play will launch through Steam.");
      } catch {
        mt("Could not save launch options.", "bad");
      } finally {
        m(b, !1);
      }
    }
  }
  function H(Q) {
    const j = new ResizeObserver(() => {
      m(ne, Q.scrollWidth - Q.clientWidth), m(R, Q.clientWidth / (Q.scrollWidth || 1));
    });
    j.observe(Q);
    const A = rv(Q);
    return {
      destroy() {
        j.disconnect(), A.destroy();
      }
    };
  }
  async function G(Q = -1) {
    const j = document.activeElement?.getBoundingClientRect();
    if (m(o, !0), m(I, Q, !0), await cs(), e(q) && !e(q).open && (e(q).showModal(), !wa())) {
      const A = e(q).getBoundingClientRect(), ie = j ? Math.max(-28, Math.min(28, j.left + j.width / 2 - A.left - A.width / 2)) : 0, we = j ? Math.max(-24, Math.min(24, j.top + j.height / 2 - A.top - A.height / 2)) : 12;
      O = e(q).animate(
        [
          {
            opacity: 0,
            transform: "translate(" + ie + "px," + we + "px) scale(.97)",
            filter: gs() ? "none" : "blur(3px)"
          },
          { opacity: 1, transform: "none", filter: "none" }
        ],
        {
          duration: gs() ? 190 : 380,
          easing: "cubic-bezier(.22,.85,.28,1.03)"
        }
      );
    }
  }
  function F() {
    if (!(!e(q)?.open || L)) {
      if (L = !0, O?.cancel(), wa()) {
        e(q).close();
        return;
      }
      e(q).classList.add("closing"), O = e(q).animate(
        [
          { opacity: 1, transform: "none", filter: "none" },
          {
            opacity: 0,
            transform: "translateY(10px) scale(.98)",
            filter: gs() ? "none" : "blur(2px)"
          }
        ],
        {
          duration: gs() ? 140 : 230,
          easing: "cubic-bezier(.4,0,.7,1)",
          fill: "forwards"
        }
      ), O.finished.catch(() => {
      }).then(() => {
        e(q)?.open && e(q).close();
      });
    }
  }
  function U(Q) {
    !e(q)?.open || e(I) < 0 || (Q.key === "ArrowRight" && m(I, Math.min(e(_).length - 1, e(I) + 1), !0), Q.key === "ArrowLeft" && m(I, Math.max(0, e(I) - 1), !0));
  }
  var de = El();
  Tt("keydown", Za, U);
  var ye = Te(de);
  {
    var Se = (Q) => {
      var j = Ap(), A = i(j), ie = i(A), we = i(ie), B = n(we);
      ge(B, { name: "right", size: 18 });
      var ae = n(A, 2);
      {
        var Z = (Me) => {
          var le = bp();
          v(Me, le);
        }, W = (Me) => {
          var le = El(), ze = Te(le);
          Ha(ze, () => e(g), (oe) => {
            var Ce = yp();
            We(Ce, 23, () => e(N), (Ue) => e(g) + ":" + !!Ue.extra + ":" + Ue.file, (Ue, De, $e) => {
              var Ze = Cl(), Xe = i(Ze);
              At(Xe, (dt) => $?.(dt)), z(
                (dt) => {
                  Le(Ze, "title", dt), Le(Xe, "data-extra", !!e(De).extra), Le(Xe, "data-file", e(De).file), Le(Xe, "alt", "Screenshot " + (e($e) + 1));
                },
                [
                  () => e(De).time ? P.format(e(De).time) : void 0
                ]
              ), k("click", Ze, () => G(e($e))), v(Ue, Ze);
            }), Xt(Ce, (Ue) => m(T, Ue), () => e(T)), At(Ce, (Ue) => H?.(Ue)), Tt("scroll", Ce, () => m(J, e(T).scrollLeft, !0)), v(oe, Ce);
          });
          var Oe = n(ze, 2);
          {
            var fe = (oe) => {
              var Ce = wp();
              let Ue;
              z(
                (De) => {
                  Le(Ce, "max", e(ne)), Ei(Ce, e(J)), Ue = xt(Ce, "", Ue, { "--thumb": De });
                },
                [() => Math.max(8, e(R) * 100) + "%"]
              ), k("input", Ce, (De) => e(T)?.__seekHorizontal(De.currentTarget.valueAsNumber)), v(oe, Ce);
            };
            S(Oe, (oe) => {
              e(ne) > 0 && oe(fe);
            });
          }
          v(Me, le);
        };
        S(ae, (Me) => {
          e(_).length ? Me(W, -1) : Me(Z);
        });
      }
      var ve = n(ae, 2);
      {
        var me = (Me) => {
          var le = Ep(), ze = i(le), Oe = i(ze);
          {
            var fe = (he) => {
              var Ie = kp(), Pe = i(Ie);
              ge(Pe, { name: "back", size: 18 }), k("click", Ie, () => G()), v(he, Ie);
            };
            S(Oe, (he) => {
              e(I) >= 0 && he(fe);
            });
          }
          var oe = n(Oe, 2), Ce = i(oe), Ue = C(Ce, !0), De = n(Ce), $e = C(De, !0), Ze = n(oe, 2), Xe = i(Ze);
          ge(Xe, { name: "x", size: 18 });
          var dt = n(ze, 2);
          {
            var _e = (he) => {
              var Ie = Sp(), Pe = i(Ie), ce = i(Pe);
              ge(ce, { name: "folder", size: 16 });
              var Re = n(ce, 1, !0), qe = n(Pe, 2);
              {
                var Ae = (Ne) => {
                  var at = xp(), Je = Te(at), nt = C(Je, !0), ot = n(Je, 2);
                  z(() => {
                    w(nt, e(h)), ot.disabled = e(p);
                  }), k("click", ot, () => D(!0)), v(Ne, at);
                };
                S(qe, (Ne) => {
                  e(h) && Ne(Ae);
                });
              }
              z(() => {
                Pe.disabled = e(p), w(Re, e(h) ? "Change folder" : "Add folder");
              }), k("click", Pe, () => D()), v(he, Ie);
            };
            S(dt, (he) => {
              !r() && e(I) < 0 && he(_e);
            });
          }
          var ee = n(dt, 2);
          {
            var ke = (he) => {
              var Ie = Mp();
              v(he, Ie);
            }, Ge = (he) => {
              var Ie = zp();
              We(Ie, 23, () => e(_), (Pe) => e(g) + ":" + !!Pe.extra + ":" + Pe.file, (Pe, ce, Re) => {
                var qe = Cl(), Ae = i(qe);
                At(Ae, (Ne) => $?.(Ne)), z(
                  (Ne) => {
                    Le(qe, "title", Ne), Le(Ae, "data-extra", !!e(ce).extra), Le(Ae, "data-file", e(ce).file), Le(Ae, "alt", "Screenshot " + (e(Re) + 1));
                  },
                  [
                    () => e(ce).time ? P.format(e(ce).time) : void 0
                  ]
                ), k("click", qe, () => G(e(Re))), v(Pe, qe);
              }), v(he, Ie);
            }, ue = (he) => {
              var Ie = Cp(), Pe = i(Ie), ce = i(Pe);
              ge(ce, { name: "back", size: 20 });
              var Re = n(Pe, 2);
              Ha(Re, () => e(I), (Ne) => {
                {
                  let at = /* @__PURE__ */ x(() => !!e(_)[e(I)].extra), Je = /* @__PURE__ */ x(() => (r() ? "Preview " : "Screenshot ") + (e(I) + 1));
                  _p(Ne, {
                    get file() {
                      return e(_)[e(I)].file;
                    },
                    get extra() {
                      return e(at);
                    },
                    get label() {
                      return e(Je);
                    },
                    loadImage: $
                  });
                }
              });
              var qe = n(Re, 2), Ae = i(qe);
              ge(Ae, { name: "right", size: 20 }), z(() => {
                Pe.disabled = !e(I), qe.disabled = e(I) === e(_).length - 1;
              }), k("click", Pe, () => Dr(I, -1)), k("click", qe, () => Dr(I)), v(he, Ie);
            };
            S(ee, (he) => {
              e(_).length ? e(I) < 0 ? he(Ge, 1) : he(ue, -1) : he(ke);
            });
          }
          Xt(le, (he) => m(q, he), () => e(q)), z(
            (he) => {
              Le(le, "aria-label", f + " for " + t.name), w(Ue, t.name), w($e, he);
            },
            [
              () => e(I) < 0 ? e(_).length + (r() ? " previews" : " screenshots") : (r() ? "" : P.format(e(_)[e(I)].time) + "  /  ") + (e(I) + 1) + " of " + e(_).length
            ]
          ), Tt("cancel", le, (he) => {
            he.preventDefault(), F();
          }), Tt("close", le, () => {
            O?.cancel(), L = !1, m(I, -1), m(o, !1);
          }), k("click", Ze, F), v(Me, le);
        };
        S(ve, (Me) => {
          e(o) && Me(me);
        });
      }
      z(() => w(we, `${f} `)), k("click", ie, () => G()), v(Q, j);
    };
    S(ye, (Q) => {
      e(d) && Q(Se);
    });
  }
  var be = n(ye, 2);
  {
    var pe = (Q) => {
      var j = Lp(), A = i(j), ie = n(i(A)), we = C(ie, !0), B = n(A, 4);
      {
        var ae = (Me) => {
          var le = Tp(), ze = C(le, !0);
          z(() => w(ze, e(y).exePath)), v(Me, le);
        };
        S(B, (Me) => {
          e(y).exePath && Me(ae);
        });
      }
      var Z = n(B, 2), W = C(Z, !0), ve = n(Z, 2);
      {
        var me = (Me) => {
          var le = Ip();
          z(() => le.disabled = e(b)), k("click", le, () => X(!1)), v(Me, le);
        };
        S(ve, (Me) => {
          e(y).exePath && Me(me);
        });
      }
      z(() => {
        w(we, e(y).exePath ? "Direct" : "Steam"), Z.disabled = e(b), w(W, e(y).exePath ? "Change executable" : "Choose executable");
      }), Tt("toggle", j, (Me) => l()(Me.currentTarget.open)), k("click", Z, () => X(!0)), v(Q, j);
    };
    S(be, (Q) => {
      e(y) && Q(pe);
    });
  }
  v(a, de), Mt();
}
Nt(["click", "input"]);
var Pp = /* @__PURE__ */ u('<button role="switch" aria-label="Toggle"><i class="svelte-whip8s"></i></button>');
function ia(a, t) {
  St(t, !0);
  let s = pt(t, "checked", 3, !1);
  var r = Pp();
  let l;
  At(r, (o) => N1?.(o)), z(() => {
    l = Be(r, 1, "tg svelte-whip8s", null, l, { on: s() }), Le(r, "aria-checked", s());
  }), k("click", r, () => t.onchange && t.onchange(!s())), v(a, r), Mt();
}
Nt(["click"]);
var qp = /* @__PURE__ */ u('<button class="btn"><!>Back</button>'), Hp = /* @__PURE__ */ u('<div class="page"><!><p class="muted" style="margin-top:16px">That game is no longer in your library.</p></div>'), Gn = /* @__PURE__ */ u('<div class="faint"> </div>'), Dp = /* @__PURE__ */ u('<section class="about-game svelte-1p390nl"><h2 class="svelte-1p390nl">About</h2><p> </p> <!> <!> <!></section>'), Np = /* @__PURE__ */ u('<button class="svelte-1p390nl"><!>Steam page</button>'), Op = /* @__PURE__ */ u('<button class="svelte-1p390nl"><!>Repository</button>'), jp = /* @__PURE__ */ u("<button> </button>"), Rp = /* @__PURE__ */ u('<div class="prog svelte-1p390nl"><div class="muted"> </div> <div class="row"><button class="btn"> </button> <button class="btn">Repository</button></div></div>'), Fp = /* @__PURE__ */ u('<div class="st rise svelte-1p390nl" style="--i:9"><span class="faint svelte-1p390nl">Achievements</span><b class="svelte-1p390nl"><!></b></div>'), Bp = /* @__PURE__ */ u('<!> <div class="stats svelte-1p390nl"><div class="st rise svelte-1p390nl" style="--i:6"><span class="faint svelte-1p390nl">Time played</span><b class="svelte-1p390nl"><!></b></div> <div class="st rise svelte-1p390nl" style="--i:7"><span class="faint svelte-1p390nl">Tracked here</span><b class="svelte-1p390nl"> </b></div> <div class="st rise svelte-1p390nl" style="--i:8"><span class="faint svelte-1p390nl">Launches</span><b class="svelte-1p390nl"><!></b></div> <!></div> <div class="sech notes svelte-1p390nl"><h2 class="svelte-1p390nl">Notes</h2></div> <textarea rows="5" placeholder="Anything worth remembering about this game" class="svelte-1p390nl"></textarea>', 1), Wp = /* @__PURE__ */ u('<div class="skel" style="height:72px"></div>'), Up = /* @__PURE__ */ u('<div class="achs svelte-1p390nl"></div>'), Gp = /* @__PURE__ */ u('<div class="muted">No achievements to show. The game may have none, or its stats are private.</div>'), Yp = /* @__PURE__ */ u('<img alt="" class="svelte-1p390nl"/>'), Vp = /* @__PURE__ */ u('<div><!><div><b> </b><div class="muted"> </div></div></div>'), $p = /* @__PURE__ */ u('<div class="prog svelte-1p390nl"><div class="row"><b class="grow"> </b><span class="muted"> </span></div><div class="track svelte-1p390nl"><i class="svelte-1p390nl"></i></div></div> <div class="achs svelte-1p390nl"></div>', 1), Kp = /* @__PURE__ */ u('<div class="skel" style="height:110px"></div>'), Xp = /* @__PURE__ */ u('<div class="muted">No news for this game.</div>'), Zp = /* @__PURE__ */ u('<button class="nw rise svelte-1p390nl"><div class="eyebrow"> </div><b class="svelte-1p390nl"> </b><p class="muted svelte-1p390nl"> </p></button>'), Jp = /* @__PURE__ */ u('<div class="or cr svelte-1p390nl"><button class="ck svelte-1p390nl"><span><!></span><span class="ot svelte-1p390nl"><b class="svelte-1p390nl"> </b><span class="svelte-1p390nl"> </span></span></button><button class="x svelte-1p390nl" title="Delete collection"><!></button></div>'), Qp = /* @__PURE__ */ u('<div class="or svelte-1p390nl"><div class="ot svelte-1p390nl"><b class="svelte-1p390nl">No collections yet</b><span class="svelte-1p390nl">Collections group games your own way, like Co-op or Finished. Make one below.</span></div></div>'), em = /* @__PURE__ */ u('<div class="opts svelte-1p390nl"><div class="card og svelte-1p390nl"><!> <div class="or mk svelte-1p390nl"><input class="oi svelte-1p390nl" placeholder="New collection name"/><button class="btn">Create and add this game</button></div></div></div>'), tm = /* @__PURE__ */ u('<div class="or svelte-1p390nl"><div class="ot svelte-1p390nl"><b class="svelte-1p390nl">Verify files</b><span class="svelte-1p390nl">Have Steam check the game for damaged or missing files.</span></div><button class="btn">Verify</button></div>'), am = /* @__PURE__ */ u('<div class="or svelte-1p390nl"><div class="ot svelte-1p390nl"><b class="svelte-1p390nl">Game folder</b><span class="svelte-1p390nl">Open the install folder in Explorer.</span></div><button class="btn"><!>Open</button></div> <!>', 1), sm = /* @__PURE__ */ u('<div class="or svelte-1p390nl"><div class="ot svelte-1p390nl"><b class="svelte-1p390nl">Uninstall</b><span class="svelte-1p390nl">Remove the game files from this PC.</span></div><button class="btn danger">Uninstall</button></div>'), rm = /* @__PURE__ */ u('<div class="or svelte-1p390nl"><div class="ot svelte-1p390nl"><b class="svelte-1p390nl">Uninstall</b><span class="svelte-1p390nl">Remove the game files installed by Haze from this PC.</span></div><button class="btn danger">Uninstall</button></div>'), nm = /* @__PURE__ */ u('<div class="or svelte-1p390nl"><div class="ot svelte-1p390nl"><b class="svelte-1p390nl">Remove</b><span class="svelte-1p390nl">Take this game out of Haze. Its files are not deleted.</span></div><button class="btn danger">Remove</button></div>'), im = /* @__PURE__ */ u('<div class="opts svelte-1p390nl"><div class="card og svelte-1p390nl"><div class="or svelte-1p390nl"><div class="ot svelte-1p390nl"><b class="svelte-1p390nl">Launch options</b><span class="svelte-1p390nl">Extra arguments passed to the game when it starts.</span></div><input class="oi svelte-1p390nl" placeholder="-windowed -novid" spellcheck="false"/></div> <div class="or svelte-1p390nl"><div class="ot svelte-1p390nl"><b class="svelte-1p390nl">Game file</b><span class="svelte-1p390nl">Run a different file than the one Steam uses. Leave empty for the default.</span></div><div class="ob svelte-1p390nl"><input class="oi svelte-1p390nl" placeholder="Default" spellcheck="false"/><button class="btn"><!>Browse</button></div></div> <div class="or svelte-1p390nl"><div class="ot svelte-1p390nl"><b class="svelte-1p390nl">Run as administrator</b><span class="svelte-1p390nl">Needed by a few older games and mods.</span></div><!></div> <div class="or sv svelte-1p390nl"><span class="faint svelte-1p390nl">Saved for this game only.</span><button class="btn primary">Save</button></div></div> <div class="card og svelte-1p390nl"><!> <div class="or svelte-1p390nl"><div class="ot svelte-1p390nl"><b class="svelte-1p390nl"> </b><span class="svelte-1p390nl">Hidden games stay installed and can be shown again.</span></div><button class="btn"><!> </button></div> <!> <!> <!></div></div>'), lm = /* @__PURE__ */ u("<div><!></div>"), om = /* @__PURE__ */ u('<div class="tabs rise svelte-1p390nl" style="--i:5"><div class="ind svelte-1p390nl"></div> <!></div> <!>', 1), vm = /* @__PURE__ */ u('<div class="page body native-detail svelte-1p390nl"><!> <div class="detail-columns svelte-1p390nl"><div class="detail-main svelte-1p390nl"><!> <!> <!></div> <aside class="detail-links svelte-1p390nl"><!> <!></aside></div> <!></div>');
function cm(a, t) {
  St(t, !0);
  const s = /* @__PURE__ */ x(() => Rs(c.gameId));
  let r = /* @__PURE__ */ K(null), l = /* @__PURE__ */ K("overview"), o = /* @__PURE__ */ K(null), d = /* @__PURE__ */ K(null), f = /* @__PURE__ */ K(""), h = /* @__PURE__ */ K(Ut({ args: "", exePath: "", admin: !1 })), p = /* @__PURE__ */ K(""), g;
  Ut([]);
  let _ = /* @__PURE__ */ K(!1);
  ga(async () => {
    e(s) && (av(e(s)), m(f, await Ee("game:notes", e(s).id), !0), m(h, await Ee("game:config", e(s).id), !0), !e(s).nonSteam && !e(s).original && !e(s).epic && !e(s).launcher && (Ee("game:storeDetails", e(s).id).then((F) => m(r, F, !0)).catch(() => {
    }), Ee("game:achievements", e(s).id).then((F) => m(o, F, !0)), Ee("game:news", e(s).id).then((F) => m(d, F, !0))));
  });
  const y = () => {
    clearTimeout(g), g = setTimeout(() => Ee("game:saveNotes", { id: e(s).id, text: e(f) }), 600);
  };
  async function b() {
    await Ee("game:saveConfig", { id: e(s).id, ...e(h) }), mt("Launch options saved.");
  }
  async function T() {
    const F = await Ee("dialog:exe");
    F && (e(h).exePath = F);
  }
  const q = (F) => (c.collections[F] || []).map(String).includes(e(s).id);
  async function I(F) {
    const U = (c.collections[F] || []).map(String);
    c.collections[F] = U.includes(e(s).id) ? U.filter((de) => de !== e(s).id) : [...U, e(s).id], await Ua();
  }
  async function L() {
    const F = e(p).trim();
    !F || c.collections[F] || (c.collections[F] = [e(s).id], m(p, ""), await Ua());
  }
  async function O(F) {
    const U = c.collections[F];
    delete c.collections[F], await Ua(), mt("Deleted the collection " + F + ".", "", {
      label: "Undo",
      fn: async () => {
        c.collections[F] = U, await Ua();
      }
    });
  }
  async function J() {
    await Ee("nonsteam:remove", e(s).id), await qa(), yr();
  }
  const ne = /* @__PURE__ */ x(() => e(o) ? e(o).filter((F) => F.achieved).length : 0), R = /* @__PURE__ */ x(() => e(o) && e(o).length ? Math.round(e(ne) / e(o).length * 100) : 0), P = (F) => Ee("game:steamAction", { id: e(s).id, action: F });
  async function N() {
    const F = await Ee("originals:install", e(s).id);
    (!F || !F.ok) && mt(F && F.error || "Could not start the installation.", "bad");
  }
  let M = /* @__PURE__ */ K(!1);
  async function Y() {
    m(M, !0);
    try {
      const F = await Ee("originals:check");
      await qa(), mt(
        F && F.online ? "Latest release: v" + F.games[0].latestVersion : "Could not check GitHub. Showing the last known version.",
        F && F.online ? "" : "bad"
      );
    } catch {
      mt("Could not check GitHub.", "bad");
    } finally {
      m(M, !1);
    }
  }
  const V = /* @__PURE__ */ x(() => [
    ["overview", "Overview"],
    ...e(s) && !e(s).nonSteam && !e(s).original && !e(s).epic && !e(s).launcher ? [
      [
        "ach",
        "Achievements" + (e(o) && e(o).length ? " " + e(ne) + "/" + e(o).length : "")
      ],
      ["news", "News"]
    ] : [],
    ["col", "Collections"],
    ["opt", "Options"]
  ]), re = /* @__PURE__ */ x(() => Math.max(0, e(V).findIndex((F) => F[0] === e(l))));
  let se = Ut([]);
  async function $() {
    m(l, "col"), await cs(), document.querySelector(".tabs")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }
  const E = /* @__PURE__ */ x(() => se[e(re)] ? {
    x: se[e(re)].offsetLeft,
    w: se[e(re)].offsetWidth
  } : { x: 0, w: 0 });
  var D = Kt(), X = Te(D);
  {
    var H = (F) => {
      var U = Hp(), de = i(U);
      {
        var ye = (Se) => {
          var be = qp(), pe = i(be);
          ge(pe, { name: "back", size: 17 }), k("click", be, function(...Q) {
            yr?.apply(this, Q);
          }), v(Se, be);
        };
        S(de, (Se) => {
          c.settings.navigationLayout !== "left" && Se(ye);
        });
      }
      v(F, U);
    }, G = (F) => {
      var U = vm(), de = i(U);
      Fi(de, {
        get game() {
          return e(s);
        },
        mode: "game",
        onInstall: () => e(s).original ? N() : e(s).epic ? c.epicInstall = e(s).id : P("install"),
        onCollections: $
      });
      var ye = n(de, 2), Se = i(ye), be = i(Se);
      Al(be, {
        get id() {
          return e(s).id;
        },
        get name() {
          return e(s).name;
        },
        get installed() {
          return e(s).installed;
        },
        onlaunch: (me) => m(_, me, !0)
      });
      var pe = n(be, 2);
      {
        var Q = (me) => {
          var Me = Dp(), le = n(i(Me)), ze = C(le, !0), Oe = n(le, 2);
          {
            var fe = ($e) => {
              var Ze = Gn(), Xe = C(Ze);
              z(() => w(Xe, `Release date · ${e(r).release_date ?? ""}`)), v($e, Ze);
            };
            S(Oe, ($e) => {
              e(r).release_date && $e(fe);
            });
          }
          var oe = n(Oe, 2);
          {
            var Ce = ($e) => {
              var Ze = Gn(), Xe = C(Ze);
              z((dt) => w(Xe, `Developer · ${dt ?? ""}`), [() => e(r).developers.join(", ")]), v($e, Ze);
            };
            S(oe, ($e) => {
              e(r).developers?.length && $e(Ce);
            });
          }
          var Ue = n(oe, 2);
          {
            var De = ($e) => {
              var Ze = Gn(), Xe = C(Ze, !0);
              z((dt) => w(Xe, dt), [() => e(r).genres.join(" · ")]), v($e, Ze);
            };
            S(Ue, ($e) => {
              e(r).genres?.length && $e(De);
            });
          }
          z(() => w(ze, e(r).short_description)), v(me, Me);
        };
        S(pe, (me) => {
          e(r)?.short_description && me(Q);
        });
      }
      var j = n(pe, 2);
      {
        var A = (me) => {
          Al(me, {
            get id() {
              return e(s).id;
            },
            get name() {
              return e(s).name;
            },
            get previews() {
              return e(r).screenshots;
            },
            installed: !1
          });
        };
        S(j, (me) => {
          e(r)?.screenshots?.length && me(A);
        });
      }
      var ie = n(Se, 2), we = i(ie);
      {
        var B = (me) => {
          var Me = Np(), le = i(Me);
          ge(le, { name: "ext", size: 15 }), k("click", Me, () => Ee("app:openUrl", "https://store.steampowered.com/app/" + e(s).id)), v(me, Me);
        };
        S(we, (me) => {
          !e(s).nonSteam && !e(s).original && !e(s).epic && !e(s).launcher && me(B);
        });
      }
      var ae = n(we, 2);
      {
        var Z = (me) => {
          var Me = Op(), le = i(Me);
          ge(le, { name: "ext", size: 15 }), k("click", Me, () => Ee("app:openUrl", e(s).repository)), v(me, Me);
        };
        S(ae, (me) => {
          e(s).original && e(s).repository && me(Z);
        });
      }
      var W = n(ye, 2);
      {
        var ve = (me) => {
          var Me = om(), le = Te(Me), ze = i(le), Oe = n(ze, 2);
          We(Oe, 17, () => e(V), yt, (oe, Ce, Ue) => {
            var De = /* @__PURE__ */ x(() => Ca(e(Ce), 2));
            let $e = () => e(De)[0], Ze = () => e(De)[1];
            var Xe = jp();
            let dt;
            var _e = C(Xe, !0);
            Xt(Xe, (ee, ke) => se[ke] = ee, (ee) => se?.[ee], () => [Ue]), z(() => {
              dt = Be(Xe, 1, "svelte-1p390nl", null, dt, { on: e(l) === $e() }), w(_e, Ze());
            }), k("click", Xe, () => m(l, $e(), !0)), v(oe, Xe);
          }), At(le, (oe) => En?.(oe));
          var fe = n(le, 2);
          Ha(fe, () => e(l), (oe) => {
            var Ce = lm(), Ue = i(Ce);
            {
              var De = (_e) => {
                var ee = Bp(), ke = Te(ee);
                {
                  var Ge = (ft) => {
                    var wt = Rp(), kt = i(wt), ht = C(kt), Fe = n(kt, 2), tt = i(Fe), Qe = C(tt, !0), it = n(tt, 2);
                    z(() => {
                      w(ht, `Haze Original · ${e(s).version ? "Installed v" + e(s).version : "Not installed"} · Latest v${e(s).latestVersion ?? ""}`), tt.disabled = e(M), w(Qe, e(M) ? "Checking…" : "Check for updates");
                    }), k("click", tt, Y), k("click", it, () => Ee("app:openUrl", e(s).repository)), v(ft, wt);
                  };
                  S(ke, (ft) => {
                    e(s).original && ft(Ge);
                  });
                }
                var ue = n(ke, 2), he = i(ue), Ie = n(i(he)), Pe = i(Ie);
                {
                  let ft = /* @__PURE__ */ x(() => da(e(s)) / 3600);
                  Da(Pe, {
                    get value() {
                      return e(ft);
                    },
                    format: (wt) => (wt < 10 ? wt.toFixed(1) : Math.round(wt)) + " h"
                  });
                }
                var ce = n(he, 2), Re = n(i(ce)), qe = C(Re, !0), Ae = n(ce, 2), Ne = n(i(Ae)), at = i(Ne);
                {
                  let ft = /* @__PURE__ */ x(() => e(s).launches || 0);
                  Da(at, {
                    get value() {
                      return e(ft);
                    }
                  });
                }
                var Je = n(Ae, 2);
                {
                  var nt = (ft) => {
                    var wt = Fp(), kt = n(i(wt)), ht = i(kt);
                    Da(ht, {
                      get value() {
                        return e(R);
                      },
                      format: (Fe) => Math.round(Fe) + "%"
                    }), v(ft, wt);
                  };
                  S(Je, (ft) => {
                    e(o) && e(o).length && ft(nt);
                  });
                }
                var ot = n(ue, 4);
                z((ft) => w(qe, ft), [() => ya(e(s).seconds)]), k("input", ot, y), ca(ot, () => e(f), (ft) => m(f, ft)), v(_e, ee);
              }, $e = (_e) => {
                var ee = Kt(), ke = Te(ee);
                {
                  var Ge = (Ie) => {
                    var Pe = Up();
                    We(Pe, 20, () => Array(6), yt, (ce, Re) => {
                      var qe = Wp();
                      v(ce, qe);
                    }), v(Ie, Pe);
                  }, ue = (Ie) => {
                    var Pe = Gp();
                    v(Ie, Pe);
                  }, he = (Ie) => {
                    var Pe = $p(), ce = Te(Pe), Re = i(ce), qe = i(Re), Ae = C(qe), Ne = n(qe), at = C(Ne), Je = n(Re), nt = C(Je), ot = n(ce, 2);
                    We(ot, 21, () => [...e(o)].sort((ft, wt) => wt.achieved - ft.achieved), yt, (ft, wt, kt) => {
                      var ht = Vp();
                      let Fe;
                      var tt = i(ht);
                      {
                        var Qe = (vt) => {
                          var st = Yp();
                          z(() => Le(st, "src", e(wt).icon)), v(vt, st);
                        };
                        S(tt, (vt) => {
                          e(wt).icon && vt(Qe);
                        });
                      }
                      var it = n(tt), gt = i(it), je = C(gt, !0), ct = n(gt), Ke = C(ct, !0);
                      z(
                        (vt) => {
                          Fe = Be(ht, 1, "ach rise svelte-1p390nl", null, Fe, { off: !e(wt).achieved }), xt(ht, `--i:${vt ?? ""}`), w(je, e(wt).name), w(Ke, e(wt).description);
                        },
                        [() => Math.min(kt, 12)]
                      ), v(ft, ht);
                    }), z(() => {
                      w(Ae, `${e(ne) ?? ""} of ${e(o).length ?? ""} unlocked`), w(at, `${e(R) ?? ""}%`), xt(nt, `width:${e(R) ?? ""}%`);
                    }), v(Ie, Pe);
                  };
                  S(ke, (Ie) => {
                    e(o) === null ? Ie(Ge) : e(o).length ? Ie(he, -1) : Ie(ue, 1);
                  });
                }
                v(_e, ee);
              }, Ze = (_e) => {
                var ee = Kt(), ke = Te(ee);
                {
                  var Ge = (Ie) => {
                    var Pe = Kp();
                    v(Ie, Pe);
                  }, ue = (Ie) => {
                    var Pe = Xp();
                    v(Ie, Pe);
                  }, he = (Ie) => {
                    var Pe = Kt(), ce = Te(Pe);
                    We(ce, 17, () => e(d), yt, (Re, qe, Ae) => {
                      var Ne = Zp();
                      xt(Ne, `--i:${Ae}`);
                      var at = i(Ne), Je = C(at, !0), nt = n(at), ot = C(nt, !0), ft = n(nt), wt = C(ft, !0);
                      z(
                        (kt) => {
                          w(Je, kt), w(ot, e(qe).title), w(wt, e(qe).text);
                        },
                        [() => wn(e(qe).date)]
                      ), k("click", Ne, () => e(qe).url && Ee("app:openUrl", e(qe).url)), v(Re, Ne);
                    }), v(Ie, Pe);
                  };
                  S(ke, (Ie) => {
                    e(d) === null ? Ie(Ge) : e(d).length ? Ie(he, -1) : Ie(ue, 1);
                  });
                }
                v(_e, ee);
              }, Xe = (_e) => {
                var ee = em(), ke = i(ee), Ge = i(ke);
                We(
                  Ge,
                  16,
                  () => Object.keys(c.collections),
                  (Pe) => Pe,
                  (Pe, ce) => {
                    var Re = Jp(), qe = i(Re), Ae = i(qe);
                    let Ne;
                    var at = i(Ae);
                    ge(at, { name: "check", size: 13, stroke: 3 });
                    var Je = n(Ae), nt = i(Je), ot = C(nt, !0), ft = n(nt), wt = C(ft), kt = n(qe), ht = i(kt);
                    ge(ht, { name: "x", size: 15 }), z(
                      (Fe, tt) => {
                        Ne = Be(Ae, 1, "box svelte-1p390nl", null, Ne, { on: Fe }), w(ot, ce), w(wt, `${(c.collections[ce] || []).length ?? ""} ${(c.collections[ce] || []).length === 1 ? "game" : "games"}${tt ?? ""}`), Le(kt, "aria-label", "Delete " + ce);
                      },
                      [
                        () => q(ce),
                        () => q(ce) ? " · this game is in it" : ""
                      ]
                    ), k("click", qe, () => I(ce)), k("click", kt, () => O(ce)), v(Pe, Re);
                  },
                  (Pe) => {
                    var ce = Qp();
                    v(Pe, ce);
                  }
                );
                var ue = n(Ge, 2), he = i(ue), Ie = n(he);
                z((Pe) => Ie.disabled = Pe, [() => !e(p).trim()]), k("keydown", he, (Pe) => Pe.key === "Enter" && L()), ca(he, () => e(p), (Pe) => m(p, Pe)), k("click", Ie, L), v(_e, ee);
              }, dt = (_e) => {
                var ee = im(), ke = i(ee), Ge = i(ke), ue = n(i(Ge)), he = n(Ge, 2), Ie = n(i(he)), Pe = i(Ie), ce = n(Pe), Re = i(ce);
                ge(Re, { name: "folder", size: 16 });
                var qe = n(he, 2), Ae = n(i(qe));
                ia(Ae, {
                  get checked() {
                    return e(h).admin;
                  },
                  onchange: (st) => e(h).admin = st
                });
                var Ne = n(qe, 2), at = n(i(Ne)), Je = n(ke, 2), nt = i(Je);
                {
                  var ot = (st) => {
                    var It = am(), $t = Te(It), ta = n(i($t)), Ct = i(ta);
                    ge(Ct, { name: "folder", size: 16 });
                    var Lt = n($t, 2);
                    {
                      var Rt = (Qt) => {
                        var Ft = tm(), _t = n(i(Ft));
                        k("click", _t, () => P("verify")), v(Qt, Ft);
                      };
                      S(Lt, (Qt) => {
                        !e(s).epic && !e(s).launcher && !e(s).original && Qt(Rt);
                      });
                    }
                    k("click", ta, () => Ee("game:openFolder", e(s).id)), v(st, It);
                  };
                  S(nt, (st) => {
                    (!e(s).nonSteam || e(s).epic || e(s).launcher) && e(s).installed && st(ot);
                  });
                }
                var ft = n(nt, 2), wt = i(ft), kt = i(wt), ht = C(kt, !0), Fe = n(wt), tt = i(Fe);
                ge(tt, { name: "eye", size: 16 });
                var Qe = n(tt, 1, !0), it = n(ft, 2);
                {
                  var gt = (st) => {
                    var It = sm(), $t = n(i(It));
                    k("click", $t, () => P("uninstall")), v(st, It);
                  };
                  S(it, (st) => {
                    !e(s).nonSteam && !e(s).original && e(s).installed && st(gt);
                  });
                }
                var je = n(it, 2);
                {
                  var ct = (st) => {
                    var It = rm(), $t = n(i(It));
                    k("click", $t, async () => {
                      const ta = await Ee("epic:uninstall", e(s).id);
                      ta && ta.ok ? (mt(e(s).name + " was uninstalled."), qa()) : mt(ta && ta.error || "Could not uninstall it.", "bad");
                    }), v(st, It);
                  };
                  S(je, (st) => {
                    e(s).epic && e(s).installed && e(s).epicVia === "legendary" && st(ct);
                  });
                }
                var Ke = n(je, 2);
                {
                  var vt = (st) => {
                    var It = nm(), $t = n(i(It));
                    k("click", $t, J), v(st, It);
                  };
                  S(Ke, (st) => {
                    e(s).nonSteam && !e(s).epic && !e(s).launcher && st(vt);
                  });
                }
                z(
                  (st, It) => {
                    w(ht, st), w(Qe, It);
                  },
                  [
                    () => c.hidden.includes(e(s).id) ? "Hidden from your library" : "Hide from library",
                    () => c.hidden.includes(e(s).id) ? "Unhide" : "Hide"
                  ]
                ), ca(ue, () => e(h).args, (st) => e(h).args = st), ca(Pe, () => e(h).exePath, (st) => e(h).exePath = st), k("click", ce, T), k("click", at, b), k("click", Fe, () => qi(e(s).id)), v(_e, ee);
              };
              S(Ue, (_e) => {
                e(l) === "overview" ? _e(De) : e(l) === "ach" ? _e($e, 1) : e(l) === "news" ? _e(Ze, 2) : e(l) === "col" ? _e(Xe, 3) : e(l) === "opt" && _e(dt, 4);
              });
            }
            jt(1, Ce, () => as, () => ({ y: 16, duration: 500, easing: ja })), v(oe, Ce);
          }), z(() => xt(ze, `transform: translateX(${e(E).x ?? ""}px); width:${e(E).w ?? ""}px`)), v(me, Me);
        };
        S(W, (me) => {
          (e(_) || !e(s).installed || e(s).nonSteam || e(s).original || e(s).epic || e(s).launcher) && me(ve);
        });
      }
      v(F, U);
    };
    S(X, (F) => {
      e(s) ? F(G, -1) : F(H);
    });
  }
  v(a, D), Mt();
}
Nt(["click", "input", "keydown"]);
var dm = /* @__PURE__ */ u('<div class="skel svelte-vvfy98" style="height:120px"></div>'), um = /* @__PURE__ */ u('<div class="muted svelte-vvfy98">Could not load the roadmap. Check your connection.</div>'), fm = /* @__PURE__ */ u('<p class="muted svelte-vvfy98"> </p>'), hm = /* @__PURE__ */ u('<li class="svelte-vvfy98"> </li>'), pm = /* @__PURE__ */ u('<ul class="svelte-vvfy98"></ul>'), mm = /* @__PURE__ */ u('<p class="note svelte-vvfy98"> </p>'), gm = /* @__PURE__ */ u('<span class="faint svelte-vvfy98"> </span>'), _m = /* @__PURE__ */ u('<div class="prog svelte-vvfy98" role="progressbar" aria-valuemin="0" aria-valuemax="100"><i class="svelte-vvfy98"></i></div> <div class="pl svelte-vvfy98"><span class="svelte-vvfy98"> </span><!></div>', 1), bm = /* @__PURE__ */ u('<article><div class="when svelte-vvfy98"><b class="svelte-vvfy98"> </b><small class="svelte-vvfy98"> </small></div> <div class="dot svelte-vvfy98"><i class="svelte-vvfy98"></i></div> <div class="card body svelte-vvfy98"><div class="top svelte-vvfy98"><h3 class="svelte-vvfy98"> </h3><span class="chip svelte-vvfy98"> </span></div> <!> <!> <!> <!></div></article>'), ym = /* @__PURE__ */ u('<div class="faint upd svelte-vvfy98"> </div>'), wm = /* @__PURE__ */ u('<div class="road svelte-vvfy98"></div> <!>', 1);
function km(a, t) {
  St(t, !0);
  let s = /* @__PURE__ */ K(null);
  ga(() => {
    Ee("news:roadmap").then((b) => m(s, b, !0)).catch(() => m(s, { items: [] }, !0));
  });
  const r = {
    shipped: "Released",
    progress: "In progress",
    planned: "Planned",
    delayed: "Delayed",
    conditional: "If ready"
  }, l = (b) => {
    const T = /* @__PURE__ */ new Date(b + "T12:00:00");
    return isNaN(T) ? b : T.toLocaleDateString(void 0, { month: "short", day: "numeric" });
  }, o = (b) => {
    const T = /* @__PURE__ */ new Date(b + "T12:00:00");
    return isNaN(T) ? "" : T.getFullYear();
  }, d = (b) => Math.max(0, Math.min(100, Number(b.progress) || 0)), f = /* @__PURE__ */ x(() => e(s) && Array.isArray(e(s).items) ? e(s).items : []);
  var h = Kt(), p = Te(h);
  {
    var g = (b) => {
      var T = Kt(), q = Te(T);
      We(q, 16, () => Array(3), yt, (I, L) => {
        var O = dm();
        v(I, O);
      }), v(b, T);
    }, _ = (b) => {
      var T = um();
      v(b, T);
    }, y = (b) => {
      var T = wm(), q = Te(T);
      We(q, 23, () => e(f), (O) => O.id || O.title, (O, J, ne) => {
        var R = bm();
        let P;
        var N = i(R), M = i(N), Y = C(M, !0), V = n(M), re = C(V, !0), se = n(N, 2), $ = n(se, 2), E = i($), D = i(E), X = C(D, !0), H = n(D), G = C(H, !0), F = n(E, 2);
        {
          var U = (j) => {
            var A = fm(), ie = C(A, !0);
            z(() => w(ie, e(J).text)), v(j, A);
          };
          S(F, (j) => {
            e(J).text && j(U);
          });
        }
        var de = n(F, 2);
        {
          var ye = (j) => {
            var A = pm();
            We(A, 21, () => e(J).features, yt, (ie, we) => {
              var B = hm(), ae = C(B, !0);
              z(() => w(ae, e(we))), v(ie, B);
            }), v(j, A);
          };
          S(de, (j) => {
            e(J).features && e(J).features.length && j(ye);
          });
        }
        var Se = n(de, 2);
        {
          var be = (j) => {
            var A = mm(), ie = C(A, !0);
            z(() => w(ie, e(J).note)), v(j, A);
          };
          S(Se, (j) => {
            e(J).note && j(be);
          });
        }
        var pe = n(Se, 2);
        {
          var Q = (j) => {
            var A = _m(), ie = Te(A), we = C(ie), B = n(ie, 2), ae = i(B), Z = C(ae), W = n(ae);
            {
              var ve = (me) => {
                var Me = gm(), le = C(Me, !0);
                z(() => w(le, e(J).progressLabel)), v(me, Me);
              };
              S(W, (me) => {
                e(J).progressLabel && me(ve);
              });
            }
            z(
              (me, Me, le) => {
                Le(ie, "aria-valuenow", me), xt(we, `width:${Me ?? ""}%`), w(Z, `${le ?? ""}%`);
              },
              [
                () => d(e(J)),
                () => d(e(J)),
                () => d(e(J))
              ]
            ), v(j, A);
          };
          S(pe, (j) => {
            (e(J).status !== "shipped" || e(J).progress !== void 0) && j(Q);
          });
        }
        z(
          (j, A) => {
            P = Be(R, 1, "step rise svelte-vvfy98", null, P, { done: e(J).status === "shipped" }), xt(R, `--i:${e(ne) ?? ""}`), w(Y, j), w(re, A), Le(se, "data-s", e(J).status), w(X, e(J).title), Le(H, "data-s", e(J).status), w(G, r[e(J).status] || e(J).status);
          },
          [() => l(e(J).date), () => o(e(J).date)]
        ), v(O, R);
      });
      var I = n(q, 2);
      {
        var L = (O) => {
          var J = ym(), ne = C(J);
          z(() => w(ne, `Updated ${e(s).updated ?? ""}. This list can change as we learn more.`)), v(O, J);
        };
        S(I, (O) => {
          e(s).updated && O(L);
        });
      }
      v(b, T);
    };
    S(p, (b) => {
      e(s) === null ? b(g) : e(f).length ? b(y, -1) : b(_, 1);
    });
  }
  v(a, h), Mt();
}
var xm = /* @__PURE__ */ u('<div class="skel" style="height:96px"></div>'), Sm = /* @__PURE__ */ u('<div class="skel" style="height:210px"></div><!>', 1), Mm = /* @__PURE__ */ u('<div class="empty card svelte-e7wisb"><!><h3 class="svelte-e7wisb"> </h3><p class="muted"> </p><button class="btn"><!>Try again</button></div>'), zm = /* @__PURE__ */ u("<button> </button>"), Cm = /* @__PURE__ */ u('<span class="cover svelte-e7wisb"></span>'), Tl = /* @__PURE__ */ u('<span class="new svelte-e7wisb">New</span>'), Em = /* @__PURE__ */ u('<span class="muted fsum svelte-e7wisb"> </span>'), Am = /* @__PURE__ */ u('<button class="feature card link rise svelte-e7wisb" style="--i:0"><!> <span class="ftext svelte-e7wisb"><span class="meta svelte-e7wisb"><span class="tag hot svelte-e7wisb"> </span><!><span class="faint"> </span></span> <b class="ftitle svelte-e7wisb"> </b> <!> <span class="more svelte-e7wisb">Read the post<!></span></span></button>'), Tm = /* @__PURE__ */ u('<span class="muted psum svelte-e7wisb"> </span>'), Im = /* @__PURE__ */ u('<span class="thumb svelte-e7wisb"></span>'), Lm = /* @__PURE__ */ u('<button class="card post link rise svelte-e7wisb"><span class="time svelte-e7wisb"> </span> <span class="pbody svelte-e7wisb"><span class="meta svelte-e7wisb"><span class="tag svelte-e7wisb"> </span><!></span> <b class="ptitle svelte-e7wisb"> </b> <!></span> <!></button>'), Pm = /* @__PURE__ */ u('<section class="day svelte-e7wisb"><h2 class="dh svelte-e7wisb"> </h2> <div class="posts svelte-e7wisb"></div></section>'), qm = /* @__PURE__ */ u('<div class="muted none svelte-e7wisb">No posts match your search.</div>'), Hm = /* @__PURE__ */ u('<button class="btn more-btn svelte-e7wisb"> </button>'), Dm = /* @__PURE__ */ u('<div class="tools svelte-e7wisb"><label class="search svelte-e7wisb"><!><input placeholder="Search news" aria-label="Search news" class="svelte-e7wisb"/></label> <div class="chips svelte-e7wisb"></div></div> <!> <!> <!> <!>', 1), Nm = /* @__PURE__ */ u('<div class="skel" style="height:110px"></div>'), Om = /* @__PURE__ */ u('<div class="muted">No news for your games right now.</div>'), jm = /* @__PURE__ */ u('<p class="muted svelte-e7wisb"> </p>'), Rm = /* @__PURE__ */ u('<button class="card gpost link rise svelte-e7wisb"><div class="meta svelte-e7wisb"><span class="tag svelte-e7wisb"> </span><span class="faint"> </span><span class="grow"></span><!></div><h3 class="svelte-e7wisb"> </h3><!></button>'), Fm = /* @__PURE__ */ u('<div class="list svelte-e7wisb"><!></div>'), Bm = /* @__PURE__ */ u('<div class="page mid"><div class="phead"><div class="hd rise svelte-e7wisb" style="--i:0"><h1 class="title">News</h1><p class="sub">What is new in Haze and in the games you play.</p></div> <div class="seg rise svelte-e7wisb" style="--i:1"><div class="ind svelte-e7wisb"></div><button>Haze</button><button>Roadmap</button><button>Your games</button></div></div> <!></div> <!>', 1);
function Wm(a, t) {
  St(t, !0);
  let s = /* @__PURE__ */ K("steamlite"), r = /* @__PURE__ */ K(null), l = /* @__PURE__ */ K(!1), o = /* @__PURE__ */ K(null), d = /* @__PURE__ */ K(""), f = /* @__PURE__ */ K("All"), h = /* @__PURE__ */ K(14), p = /* @__PURE__ */ K(null), g = /* @__PURE__ */ K("");
  const _ = "sl-news-seen", y = () => {
    try {
      return localStorage.getItem(_) || "";
    } catch {
      return "";
    }
  };
  async function b() {
    m(r, null), m(l, !1);
    const Q = await Ee("news:list").catch(() => ({ failed: !0 }));
    m(l, !!Q.failed), m(r, (Q.posts || []).slice().sort((j, A) => new Date(A.date) - new Date(j.date)), !0);
  }
  ga(() => {
    m(g, y(), !0), b(), Ee("news:feed").then((Q) => m(o, Q, !0)).catch(() => m(o, [], !0));
  }), qt(() => {
    if (e(s) === "steamlite" && e(r) && e(r).length) {
      const Q = setTimeout(
        () => {
          try {
            localStorage.setItem(_, e(r)[0].date);
          } catch {
          }
        },
        2500
      );
      return () => clearTimeout(Q);
    }
  });
  const T = (Q) => !!e(g) && new Date(Q.date) > new Date(e(g)), q = /* @__PURE__ */ x(() => e(r) ? ["All", ...new Set(e(r).map((Q) => Q.tag))] : ["All"]), I = /* @__PURE__ */ x(() => (e(r) || []).filter((Q) => (e(f) === "All" || Q.tag === e(f)) && (!e(d).trim() || (Q.title + " " + (Q.summary || "")).toLowerCase().includes(e(d).trim().toLowerCase())))), L = /* @__PURE__ */ x(() => !e(d).trim() && e(f) === "All" ? e(I).find((Q) => Q.pinned) || e(I)[0] : null), O = /* @__PURE__ */ x(() => e(I).filter((Q) => Q !== e(L))), J = /* @__PURE__ */ x(() => e(O).slice(0, e(h))), ne = (Q, j) => Q.getFullYear() === j.getFullYear() && Q.getMonth() === j.getMonth() && Q.getDate() === j.getDate();
  function R(Q) {
    const j = new Date(Q), A = /* @__PURE__ */ new Date(), ie = new Date(A.getTime() - 864e5);
    return ne(j, A) ? "Today" : ne(j, ie) ? "Yesterday" : j.toLocaleDateString(void 0, {
      weekday: "long",
      month: "long",
      day: "numeric",
      year: j.getFullYear() === A.getFullYear() ? void 0 : "numeric"
    });
  }
  const P = /* @__PURE__ */ x(() => {
    const Q = [];
    for (const j of e(J)) {
      const A = R(j.date), ie = Q[Q.length - 1];
      ie && ie.k === A ? ie.posts.push(j) : Q.push({ k: A, posts: [j] });
    }
    return Q;
  }), N = (Q) => new Date(Q).toLocaleTimeString(void 0, { hour: "numeric", minute: "2-digit" }), M = (Q) => {
    const j = Math.round((Date.now() - new Date(Q)) / 6e4);
    if (j < 1) return "just now";
    if (j < 60) return j + " min ago";
    const A = Math.round(j / 60);
    if (A < 24) return A + " h ago";
    const ie = Math.round(A / 24);
    return ie < 30 ? ie + " days ago" : "";
  }, Y = (Q) => Q && Ee("app:openUrl", Q), V = (Q, j) => {
    const A = Q.currentTarget;
    m(
      p,
      {
        item: {
          title: j.title,
          tag: j.tag,
          date: j.date,
          file: j.file,
          release: j.release
        },
        rect: A.getBoundingClientRect(),
        el: A
      },
      // the card is hidden while it is open: it is the card that grows
      !0
    ), A.style.visibility = "hidden";
  }, re = () => {
    e(p) && e(p).el && (e(p).el.style.visibility = ""), m(p, null);
  };
  var se = Bm(), $ = Te(se), E = i($), D = n(i(E), 2), X = i(D), H = n(X);
  let G;
  var F = n(H);
  let U;
  var de = n(F);
  let ye;
  At(D, (Q) => En?.(Q));
  var Se = n(E, 2);
  Ha(Se, () => e(s), (Q) => {
    var j = Fm(), A = i(j);
    {
      var ie = (W) => {
        var ve = Kt(), me = Te(ve);
        {
          var Me = (Oe) => {
            var fe = Sm(), oe = n(Te(fe));
            We(oe, 16, () => Array(3), yt, (Ce, Ue) => {
              var De = xm();
              v(Ce, De);
            }), v(Oe, fe);
          }, le = (Oe) => {
            var fe = Mm(), oe = i(fe);
            ge(oe, { name: "news", size: 28 });
            var Ce = n(oe), Ue = C(Ce, !0), De = n(Ce), $e = C(De, !0), Ze = n(De), Xe = i(Ze);
            ge(Xe, { name: "refresh", size: 16 }), z(() => {
              w(Ue, e(l) ? "The news did not load" : "No news yet"), w($e, e(l) ? "Haze could not reach GitHub. Check your connection, then try again." : "Nothing has been posted yet.");
            }), k("click", Ze, b), v(Oe, fe);
          }, ze = (Oe) => {
            var fe = Dm(), oe = Te(fe), Ce = i(oe), Ue = i(Ce);
            ge(Ue, { name: "search", size: 16 });
            var De = n(Ue), $e = n(Ce, 2);
            We($e, 21, () => e(q), yt, (ue, he) => {
              var Ie = zm();
              let Pe;
              var ce = C(Ie, !0);
              z(() => {
                Pe = Be(Ie, 1, "chip", null, Pe, { on: e(f) === e(he) }), w(ce, e(he));
              }), k("click", Ie, () => {
                m(f, e(he), !0), m(h, 14);
              }), v(ue, Ie);
            });
            var Ze = n(oe, 2);
            {
              var Xe = (ue) => {
                var he = Am(), Ie = i(he);
                {
                  var Pe = (Qe) => {
                    var it = Cm();
                    z(() => xt(it, `background-image:url(${e(L).cover ?? ""})`)), v(Qe, it);
                  };
                  S(Ie, (Qe) => {
                    e(L).cover && Qe(Pe);
                  });
                }
                var ce = n(Ie, 2), Re = i(ce), qe = i(Re), Ae = C(qe, !0), Ne = n(qe);
                {
                  var at = (Qe) => {
                    var it = Tl();
                    v(Qe, it);
                  }, Je = /* @__PURE__ */ x(() => T(e(L)));
                  S(Ne, (Qe) => {
                    e(Je) && Qe(at);
                  });
                }
                var nt = n(Ne), ot = C(nt, !0), ft = n(Re, 2), wt = C(ft, !0), kt = n(ft, 2);
                {
                  var ht = (Qe) => {
                    var it = Em(), gt = C(it, !0);
                    z(() => w(gt, e(L).summary)), v(Qe, it);
                  };
                  S(kt, (Qe) => {
                    e(L).summary && Qe(ht);
                  });
                }
                var Fe = n(kt, 2), tt = n(i(Fe));
                ge(tt, { name: "back", size: 15 }), z(
                  (Qe) => {
                    w(Ae, e(L).tag), w(ot, Qe), w(wt, e(L).title);
                  },
                  [
                    () => M(e(L).date) || wn(new Date(e(L).date) / 1e3)
                  ]
                ), k("click", he, (Qe) => V(Qe, e(L))), v(ue, he);
              };
              S(Ze, (ue) => {
                e(L) && ue(Xe);
              });
            }
            var dt = n(Ze, 2);
            We(dt, 19, () => e(P), (ue) => ue.k, (ue, he, Ie) => {
              var Pe = Pm(), ce = i(Pe), Re = C(ce, !0), qe = n(ce, 2);
              We(qe, 23, () => e(he).posts, (Ae) => Ae.id, (Ae, Ne, at) => {
                var Je = Lm(), nt = i(Je), ot = C(nt, !0), ft = n(nt, 2), wt = i(ft), kt = i(wt), ht = C(kt, !0), Fe = n(kt);
                {
                  var tt = (st) => {
                    var It = Tl();
                    v(st, It);
                  }, Qe = /* @__PURE__ */ x(() => T(e(Ne)));
                  S(Fe, (st) => {
                    e(Qe) && st(tt);
                  });
                }
                var it = n(wt, 2), gt = C(it, !0), je = n(it, 2);
                {
                  var ct = (st) => {
                    var It = Tm(), $t = C(It, !0);
                    z(() => w($t, e(Ne).summary)), v(st, It);
                  };
                  S(je, (st) => {
                    e(Ne).summary && st(ct);
                  });
                }
                var Ke = n(ft, 2);
                {
                  var vt = (st) => {
                    var It = Im();
                    z(() => xt(It, `background-image:url(${e(Ne).cover ?? ""})`)), v(st, It);
                  };
                  S(Ke, (st) => {
                    e(Ne).cover && st(vt);
                  });
                }
                z(
                  (st, It) => {
                    xt(Je, `--i:${st ?? ""}`), w(ot, It), w(ht, e(Ne).tag), w(gt, e(Ne).title);
                  },
                  [
                    () => Math.min(e(at) + e(Ie), 8),
                    () => N(e(Ne).date)
                  ]
                ), k("click", Je, (st) => V(st, e(Ne))), v(Ae, Je);
              }), z(() => w(Re, e(he).k)), v(ue, Pe);
            });
            var _e = n(dt, 2);
            {
              var ee = (ue) => {
                var he = qm();
                v(ue, he);
              };
              S(_e, (ue) => {
                e(I).length || ue(ee);
              });
            }
            var ke = n(_e, 2);
            {
              var Ge = (ue) => {
                var he = Hm(), Ie = C(he);
                z(() => w(Ie, `Show older posts (${e(O).length - e(h)} more)`)), k("click", he, () => m(h, e(h) + 14)), v(ue, he);
              };
              S(ke, (ue) => {
                e(O).length > e(h) && ue(Ge);
              });
            }
            k("input", De, () => m(h, 14)), ca(De, () => e(d), (ue) => m(d, ue)), v(Oe, fe);
          };
          S(me, (Oe) => {
            e(r) === null ? Oe(Me) : e(l) || !e(r).length ? Oe(le, 1) : Oe(ze, -1);
          });
        }
        v(W, ve);
      }, we = (W) => {
        km(W, {});
      }, B = (W) => {
        var ve = Kt(), me = Te(ve);
        We(me, 16, () => Array(4), yt, (Me, le) => {
          var ze = Nm();
          v(Me, ze);
        }), v(W, ve);
      }, ae = (W) => {
        var ve = Om();
        v(W, ve);
      }, Z = (W) => {
        var ve = Kt(), me = Te(ve);
        We(me, 19, () => e(o), (Me) => Me.gid, (Me, le, ze) => {
          var Oe = Rm(), fe = i(Oe), oe = i(fe), Ce = C(oe, !0), Ue = n(oe), De = C(Ue, !0), $e = n(Ue, 2);
          ge($e, { name: "ext", size: 15 });
          var Ze = n(fe), Xe = C(Ze, !0), dt = n(Ze);
          {
            var _e = (ee) => {
              var ke = jm(), Ge = C(ke, !0);
              z(() => w(Ge, e(le).text)), v(ee, ke);
            };
            S(dt, (ee) => {
              e(le).text && ee(_e);
            });
          }
          z(
            (ee, ke) => {
              xt(Oe, `--i:${ee ?? ""}`), w(Ce, e(le).game), w(De, ke), w(Xe, e(le).title);
            },
            [() => Math.min(e(ze), 10), () => wn(e(le).date)]
          ), k("click", Oe, () => Y(e(le).url)), v(Me, Oe);
        }), v(W, ve);
      };
      S(A, (W) => {
        e(s) === "steamlite" ? W(ie) : e(s) === "roadmap" ? W(we, 1) : e(o) === null ? W(B, 2) : e(o).length ? W(Z, -1) : W(ae, 3);
      });
    }
    jt(1, j, () => as, () => ({ y: 18, duration: 500, easing: ja })), v(Q, j);
  });
  var be = n($, 2);
  {
    var pe = (Q) => {
      Qo(Q, {
        get item() {
          return e(p).item;
        },
        get rect() {
          return e(p).rect;
        },
        onclose: re
      });
    };
    S(be, (Q) => {
      e(p) && Q(pe);
    });
  }
  z(() => {
    xt(X, `transform:translateX(${e(s) === "steamlite" ? 0 : e(s) === "roadmap" ? 100 : 200}%)`), G = Be(H, 1, "svelte-e7wisb", null, G, { on: e(s) === "steamlite" }), U = Be(F, 1, "svelte-e7wisb", null, U, { on: e(s) === "roadmap" }), ye = Be(de, 1, "svelte-e7wisb", null, ye, { on: e(s) === "games" });
  }), k("click", H, () => m(s, "steamlite")), k("click", F, () => m(s, "roadmap")), k("click", de, () => m(s, "games")), v(a, se), Mt();
}
Nt(["click", "input"]);
var Il = /* @__PURE__ */ u('<div class="bgi svelte-1rctp38"></div>'), Um = /* @__PURE__ */ u('<div class="bg svelte-1rctp38" aria-hidden="true"><!></div>'), Gm = /* @__PURE__ */ u('<img alt="" class="svelte-1rctp38"/>'), Ym = /* @__PURE__ */ u("<span> </span>"), Vm = /* @__PURE__ */ u('<span class="lv svelte-1rctp38" title="Steam level"> </span>'), $m = /* @__PURE__ */ u('<div class="eyebrow svelte-1rctp38"> </div>'), Km = /* @__PURE__ */ u('<div class="tag svelte-1rctp38"> </div>'), Xm = /* @__PURE__ */ u('<div class="hero rise svelte-1rctp38" style="--i:0"><div class="panorama svelte-1rctp38"><!> <div></div><div class="dimmer svelte-1rctp38"></div></div> <div class="hin svelte-1rctp38"><div><svg class="ringsvg svelte-1rctp38" viewBox="0 0 140 140" aria-hidden="true"><circle cx="70" cy="70" class="rt svelte-1rctp38"></circle><circle cx="70" cy="70" class="rp svelte-1rctp38" transform="rotate(-90 70 70)"></circle></svg> <div class="av svelte-1rctp38"><!></div> <!></div> <div class="who svelte-1rctp38"><!> <h1 class="svelte-1rctp38"> </h1> <!> <!></div> <div class="acts svelte-1rctp38"><!></div></div></div>');
function _v(a, t) {
  St(t, !0);
  let s = pt(t, "name", 3, ""), r = pt(t, "avatar", 3, ""), l = pt(t, "level", 3, 0), o = pt(t, "tagline", 3, ""), d = pt(t, "eyebrow", 3, ""), f = pt(t, "banner", 19, () => ({ mode: "default" })), h = pt(t, "bannerImage", 3, ""), p = pt(t, "fav", 3, null);
  const g = 62, _ = 2 * Math.PI * g, y = /* @__PURE__ */ x(() => l() % 10 / 10 * _ || (l() > 0 ? _ : 0)), b = /* @__PURE__ */ x(() => l() >= 100 ? "gold" : l() >= 50 ? "purple" : l() >= 20 ? "blue" : "plain"), T = /* @__PURE__ */ x(() => f() && f().mode === "image" && h() ? "image" : f() && f().mode === "gradient" ? "gradient" : "default"), q = /* @__PURE__ */ x(() => Number(f() && f().blur || 0)), I = /* @__PURE__ */ x(() => Number(f() && f().dim || 0));
  var L = Xm(), O = i(L), J = i(O);
  {
    var ne = (B) => {
      var ae = Il();
      z(() => xt(ae, `background-image:url(${h() ?? ""}); filter: blur(${e(q) ?? ""}px); transform: scale(${1 + e(q) / 120})`)), v(B, ae);
    }, R = (B) => {
      var ae = Il();
      z(() => xt(ae, `background: linear-gradient(${f().angle ?? 135 ?? ""}deg, ${f().c1 ?? ""}, ${f().c2 ?? ""}); filter: blur(${e(q) ?? ""}px)`)), v(B, ae);
    }, P = (B) => {
      var ae = Um(), Z = i(ae);
      Ra(Z, {
        get g() {
          return p();
        },
        kind: "hero"
      }), v(B, ae);
    };
    S(J, (B) => {
      e(T) === "image" ? B(ne) : e(T) === "gradient" ? B(R, 1) : p() && B(P, 2);
    });
  }
  var N = n(J, 2);
  let M;
  var Y = n(N), V = n(O, 2), re = i(V), se = i(re), $ = i(se);
  Le($, "r", g);
  var E = n($);
  Le(E, "r", g);
  var D = n(se, 2), X = i(D);
  {
    var H = (B) => {
      var ae = Gm();
      z(() => Le(ae, "src", r())), v(B, ae);
    }, G = (B) => {
      var ae = Ym(), Z = C(ae, !0);
      z((W) => w(Z, W), [() => (s() || "?").trim()[0]?.toUpperCase()]), v(B, ae);
    };
    S(X, (B) => {
      r() ? B(H) : B(G, -1);
    });
  }
  var F = n(D, 2);
  {
    var U = (B) => {
      var ae = Vm(), Z = C(ae);
      z(() => w(Z, `Lv. ${l() ?? ""}`)), v(B, ae);
    };
    S(F, (B) => {
      l() && B(U);
    });
  }
  var de = n(re, 2), ye = i(de);
  {
    var Se = (B) => {
      var ae = $m(), Z = C(ae, !0);
      z(() => w(Z, d())), v(B, ae);
    };
    S(ye, (B) => {
      d() && B(Se);
    });
  }
  var be = n(ye, 2), pe = C(be, !0), Q = n(be, 2);
  {
    var j = (B) => {
      var ae = Km(), Z = C(ae, !0);
      z(() => w(Z, o())), v(B, ae);
    };
    S(Q, (B) => {
      o() && B(j);
    });
  }
  var A = n(Q, 2);
  mn(A, () => t.meta ?? Ka);
  var ie = n(de, 2), we = i(ie);
  mn(we, () => t.acts ?? Ka), z(() => {
    M = Be(N, 1, "shade svelte-1rctp38", null, M, { flat: e(T) !== "default" }), xt(Y, `opacity:${e(I) / 100}`), Be(re, 1, `avwrap ${e(b) ?? ""}`, "svelte-1rctp38"), Le(E, "stroke-dasharray", `${e(y) ?? ""} 389.55748904513433`), w(pe, s());
  }), v(a, L), Mt();
}
var Zm = /* @__PURE__ */ u('<div class="skel" style="height:260px;border-radius:26px"></div>'), Jm = /* @__PURE__ */ u('<h1 class="title">Profile</h1><p class="muted">Could not load your Steam profile. Check your connection.</p><button class="btn">Try again</button>', 1), Ll = /* @__PURE__ */ u('<i class="svelte-q6cak7">·</i><span> </span>', 1), Qm = /* @__PURE__ */ u('<img class="discord-avatar svelte-q6cak7" alt="" draggable="false" referrerpolicy="no-referrer" hidden=""/>'), eg = /* @__PURE__ */ u('<div class="dchip svelte-q6cak7" title="Connected Discord account"><!> <img class="dsym svelte-q6cak7" src="/discord/symbol-white.svg" alt="Discord" draggable="false"/> <b class="svelte-q6cak7"> </b></div>'), tg = /* @__PURE__ */ u('<div class="warn svelte-q6cak7">Has bans on record</div>'), ag = /* @__PURE__ */ u('<div class="meta svelte-q6cak7"><span></span><span> </span><!><!></div> <!> <!>', 1), sg = /* @__PURE__ */ u('<button class="btn primary"><!>Edit profile</button> <button class="btn"><!>Weekly Wrapped</button> <button class="btn"><!>Open on Steam</button>', 1), rg = /* @__PURE__ */ u('<div class="w2 svelte-q6cak7"><div class="tiles svelte-q6cak7"><div class="card tile rise svelte-q6cak7" style="--i:1"><div class="faint svelte-q6cak7">Games</div><b class="svelte-q6cak7"><!></b><div class="muted svelte-q6cak7"> </div></div> <div class="card tile rise svelte-q6cak7" style="--i:2"><div class="faint svelte-q6cak7">Time in games</div><b class="svelte-q6cak7"><!></b><div class="muted svelte-q6cak7">Total playtime</div></div> <div class="card tile rise svelte-q6cak7" style="--i:3"><div class="faint svelte-q6cak7">This week</div><b class="svelte-q6cak7"><!></b><div class="muted svelte-q6cak7"> </div></div> <div class="card tile rise svelte-q6cak7" style="--i:4"><div class="faint svelte-q6cak7">Day streak</div><b class="svelte-q6cak7"><!></b><div class="muted svelte-q6cak7"> </div></div></div></div>'), ng = /* @__PURE__ */ u('<button class="pc svelte-q6cak7"><div class="pa svelte-q6cak7"><!><span class="rk svelte-q6cak7"></span></div> <div class="pm svelte-q6cak7"><b class="ellipsis svelte-q6cak7"> </b><span class="muted"> </span><span class="track svelte-q6cak7"><i class="svelte-q6cak7"></i></span></div></button>'), ig = /* @__PURE__ */ u('<div class="sech svelte-q6cak7"><h2 class="svelte-q6cak7">Your top games</h2></div> <div class="podium svelte-q6cak7"></div>', 1), Yn = /* @__PURE__ */ u('<div class="w2 svelte-q6cak7"><!></div>'), lg = /* @__PURE__ */ u('<div class="w1 svelte-q6cak7"><div class="sech svelte-q6cak7"><h2 class="svelte-q6cak7">Your library</h2></div> <div class="card lib svelte-q6cak7"><svg viewBox="0 0 130 130" class="donut svelte-q6cak7"><circle cx="65" cy="65" r="54" class="dt svelte-q6cak7"></circle><circle cx="65" cy="65" r="54" class="dp svelte-q6cak7" transform="rotate(-90 65 65)"></circle><text x="65" y="63" text-anchor="middle" class="dn svelte-q6cak7"> </text><text x="65" y="82" text-anchor="middle" class="dl svelte-q6cak7">played</text></svg> <div class="legend svelte-q6cak7"><div><i class="k1 svelte-q6cak7"></i><b> </b> played</div> <div><i class="k2 svelte-q6cak7"></i><b> </b> not played yet</div> <div class="muted sm svelte-q6cak7">A game counts as played after ten minutes.</div></div></div></div>'), og = /* @__PURE__ */ u("<i></i>"), vg = /* @__PURE__ */ u('<div class="big svelte-q6cak7"><b class="svelte-q6cak7"><!></b><span class="muted"> </span></div> <div class="trend svelte-q6cak7"></div> <button class="lnk svelte-q6cak7">View Weekly Wrapped</button>', 1), cg = /* @__PURE__ */ u('<div class="muted">No play counted in the last 30 days. Play a game from Haze and it shows up here.</div>'), dg = /* @__PURE__ */ u('<div class="w1 svelte-q6cak7"><div class="sech svelte-q6cak7"><h2 class="svelte-q6cak7">The last 30 days</h2></div> <div class="card act svelte-q6cak7"><!></div></div>'), ug = /* @__PURE__ */ u('<button><span class="th svelte-q6cak7"><!></span> <span class="grow rn svelte-q6cak7"><b class="ellipsis"> </b><span class="muted"> </span></span> <span class="rt2 svelte-q6cak7"> </span></button>'), fg = /* @__PURE__ */ u('<div class="sech svelte-q6cak7"><h2 class="svelte-q6cak7">Recent sessions</h2></div> <div class="card rec svelte-q6cak7"></div>', 1), hg = /* @__PURE__ */ u('<div class="card dk svelte-q6cak7"><div class="row"><b class="grow"> </b><span class="muted"> </span></div><div class="track svelte-q6cak7"><i class="svelte-q6cak7"></i></div></div>'), pg = /* @__PURE__ */ u('<div class="sech svelte-q6cak7"><h2 class="svelte-q6cak7">Disk space</h2></div> <div class="disks svelte-q6cak7"></div>', 1), mg = /* @__PURE__ */ u('<!> <div class="wgrid svelte-q6cak7"></div>', 1), gg = /* @__PURE__ */ u('<div class="page svelte-q6cak7"><!></div>');
function _g(a, t) {
  St(t, !0);
  let s = /* @__PURE__ */ K(void 0), r = /* @__PURE__ */ K(Ut([])), l = /* @__PURE__ */ K(null);
  function o() {
    m(s, void 0), Ee("account:profile").then((D) => m(s, D, !0)).catch(() => m(s, null));
  }
  ga(async () => {
    o(), Ee("stats:get", "month").then((D) => m(l, D, !0)).catch(() => {
    }), m(r, await Ee("library:storage").catch(() => []) || [], !0);
  });
  const d = /* @__PURE__ */ x(() => c.games.filter((D) => !D.nonSteam && !c.hidden.includes(D.id))), f = /* @__PURE__ */ x(() => e(d).reduce((D, X) => D + da(X), 0)), h = /* @__PURE__ */ x(() => e(
    d
    // ten minutes or more counts as played
  ).filter((D) => da(D) >= 600).length), p = /* @__PURE__ */ x(() => e(d).length - e(h)), g = /* @__PURE__ */ x(() => e(d).filter((D) => D.installed).length), _ = /* @__PURE__ */ x(() => e(d).length ? Math.round(e(h) / e(d).length * 100) : 0), y = /* @__PURE__ */ x(() => [...e(d)].sort((D, X) => da(X) - da(D)).filter((D) => da(D) > 0).slice(0, 3)), b = /* @__PURE__ */ x(() => e(y)[0] || null), T = (D) => (D / 1073741824).toFixed(0) + " GB", q = [
    "Offline",
    "Online",
    "Busy",
    "Away",
    "Snooze",
    "Looking to trade",
    "Looking to play"
  ], I = /* @__PURE__ */ x(() => e(s) && e(s).summary ? e(s).summary.gameextrainfo ? "In game: " + e(s).summary.gameextrainfo : q[e(s).summary.personastate] || "Offline" : ""), L = /* @__PURE__ */ x(() => !!(e(s) && e(s).summary && (e(s).summary.personastate > 0 || e(s).summary.gameextrainfo))), O = /* @__PURE__ */ x(() => e(s) && e(s).summary && e(s).summary.timecreated ? new Date(e(s).summary.timecreated * 1e3) : null), J = /* @__PURE__ */ x(() => e(O) ? Math.max(0, Math.floor((Date.now() - e(O).getTime()) / (365.25 * 864e5))) : 0), ne = /* @__PURE__ */ x(() => e(s) && e(s).level || 0), R = /* @__PURE__ */ x(() => c.look || {
    banner: { mode: "default" },
    hidden: [],
    order: ["tiles", "top", "library", "recent30", "recent", "disk"],
    tagline: "",
    accent: ""
  });
  Zr(() => {
    c.editOpen = !1;
  });
  const P = 2 * Math.PI * 54, N = /* @__PURE__ */ x(() => e(l) ? Math.max(1, ...e(l).bars.map((D) => D.seconds)) : 1), M = (D) => c.games.some((X) => X.id === String(D)), Y = (D, X) => c.games.find((H) => H.id === String(D)) || { id: String(D), name: X };
  var V = gg(), re = i(V);
  {
    var se = (D) => {
      var X = Zm();
      v(D, X);
    }, $ = (D) => {
      var X = Jm(), H = n(Te(X), 2);
      k("click", H, o), v(D, X);
    }, E = (D) => {
      var X = mg(), H = Te(X);
      {
        const F = (Se) => {
          var be = ag(), pe = Te(be), Q = i(pe);
          let j;
          var A = n(Q), ie = C(A, !0), we = n(A);
          {
            var B = (le) => {
              var ze = Ll(), Oe = n(Te(ze)), fe = C(Oe);
              z(
                (oe) => w(fe, `On Steam since ${oe ?? ""}${e(J) ? " (" + e(J) + (e(J) === 1 ? " year" : " years") + ")" : ""}`),
                [() => e(O).getFullYear()]
              ), v(le, ze);
            };
            S(we, (le) => {
              e(O) && le(B);
            });
          }
          var ae = n(we);
          {
            var Z = (le) => {
              var ze = Ll(), Oe = n(Te(ze)), fe = C(Oe, !0);
              z(() => w(fe, e(s).summary.loccountrycode)), v(le, ze);
            };
            S(ae, (le) => {
              e(s).summary.loccountrycode && le(Z);
            });
          }
          var W = n(pe, 2);
          {
            var ve = (le) => {
              var ze = eg(), Oe = i(ze);
              {
                var fe = (Ue) => {
                  var De = Kt(), $e = Te(De);
                  Ha($e, () => c.discordLink.avatar, (Ze) => {
                    var Xe = Qm();
                    z(() => Le(Xe, "src", c.discordLink.avatar)), Tt("load", Xe, (dt) => dt.currentTarget.hidden = !1), Tt("error", Xe, (dt) => dt.currentTarget.hidden = !0), v(Ze, Xe);
                  }), v(Ue, De);
                };
                S(Oe, (Ue) => {
                  c.discordLink.avatar && Ue(fe);
                });
              }
              var oe = n(Oe, 4), Ce = C(oe, !0);
              z(() => w(Ce, c.discordLink.name)), v(le, ze);
            };
            S(W, (le) => {
              c.discordLink && le(ve);
            });
          }
          var me = n(W, 2);
          {
            var Me = (le) => {
              var ze = tg();
              v(le, ze);
            };
            S(me, (le) => {
              e(s).bans && (e(s).bans.VACBanned || e(s).bans.NumberOfGameBans) && le(Me);
            });
          }
          z(() => {
            j = Be(Q, 1, "dot svelte-q6cak7", null, j, { on: e(L) }), w(ie, e(I));
          }), v(Se, be);
        }, U = (Se) => {
          var be = sg(), pe = Te(be), Q = i(pe);
          ge(Q, { name: "pencil", size: 16 });
          var j = n(pe, 2), A = i(j);
          ge(A, { name: "chart", size: 16 });
          var ie = n(j, 2), we = i(ie);
          ge(we, { name: "ext", size: 16 }), k("click", pe, () => c.editOpen = !c.editOpen), k("click", j, () => Wr()), k("click", ie, () => Ee("app:openUrl", e(s).summary.profileurl)), v(Se, be);
        };
        let de = /* @__PURE__ */ x(() => e(R).name || e(s).summary.personaname), ye = /* @__PURE__ */ x(() => e(R).avatarImage || e(s).summary.avatarfull);
        _v(H, {
          get name() {
            return e(de);
          },
          get avatar() {
            return e(ye);
          },
          get level() {
            return e(ne);
          },
          get tagline() {
            return e(R).tagline;
          },
          eyebrow: "Your profile",
          get banner() {
            return e(R).banner;
          },
          get bannerImage() {
            return e(R).bannerImage;
          },
          get fav() {
            return e(b);
          },
          meta: F,
          acts: U,
          $$slots: { meta: !0, acts: !0 }
        });
      }
      var G = n(H, 2);
      We(G, 20, () => e(R).order, (F) => F, (F, U) => {
        var de = Kt(), ye = Te(de);
        {
          var Se = (pe) => {
            var Q = Kt(), j = Te(Q);
            {
              var A = (W) => {
                var ve = rg(), me = i(ve), Me = i(me), le = n(i(Me)), ze = i(le);
                Da(ze, {
                  get value() {
                    return e(d).length;
                  }
                });
                var Oe = n(le), fe = C(Oe), oe = n(Me, 2), Ce = n(i(oe)), Ue = i(Ce);
                {
                  let he = /* @__PURE__ */ x(() => e(f) / 3600);
                  Da(Ue, {
                    get value() {
                      return e(he);
                    },
                    format: (Ie) => Math.round(Ie).toLocaleString() + " h"
                  });
                }
                var De = n(oe, 2), $e = n(i(De)), Ze = i($e);
                {
                  let he = /* @__PURE__ */ x(() => e(s).stats.weekSeconds / 3600);
                  Da(Ze, {
                    get value() {
                      return e(he);
                    },
                    format: (Ie) => Ie.toFixed(1) + " h"
                  });
                }
                var Xe = n($e), dt = C(Xe), _e = n(De, 2), ee = n(i(_e)), ke = i(ee);
                {
                  let he = /* @__PURE__ */ x(() => e(l) ? e(l).streak.current : 0);
                  Da(ke, {
                    get value() {
                      return e(he);
                    }
                  });
                }
                var Ge = n(ee), ue = C(Ge, !0);
                z(() => {
                  w(fe, `${e(g) ?? ""} installed`), w(dt, `${e(s).stats.sessions ?? ""} ${e(s).stats.sessions === 1 ? "session" : "sessions"} tracked`), w(ue, e(l) ? "Best: " + e(l).streak.best + (e(l).streak.best === 1 ? " day" : " days") : "");
                }), v(W, ve);
              }, ie = (W) => {
                var ve = Yn(), me = i(ve);
                {
                  var Me = (le) => {
                    var ze = ig(), Oe = Te(ze);
                    At(Oe, (oe) => va?.(oe));
                    var fe = n(Oe, 2);
                    We(fe, 21, () => e(y), yt, (oe, Ce, Ue) => {
                      var De = ng(), $e = i(De), Ze = i($e);
                      Ra(Ze, {
                        get g() {
                          return e(Ce);
                        },
                        kind: "header"
                      });
                      var Xe = n(Ze);
                      Xe.textContent = Ue + 1;
                      var dt = n($e, 2), _e = i(dt), ee = C(_e, !0), ke = n(_e), Ge = C(ke), ue = n(ke), he = C(ue);
                      z(
                        (Ie, Pe, ce) => {
                          Le(De, "title", e(Ce).name), w(ee, e(Ce).name), w(Ge, `${Ie ?? ""}${Pe ?? ""}`), xt(he, `width:${ce ?? ""}%`);
                        },
                        [
                          () => ya(da(e(Ce))),
                          () => e(Ce).lastPlayed ? " · played " + Gr(e(Ce).lastPlayed).toLowerCase() : "",
                          () => da(e(Ce)) / da(e(y)[0]) * 100
                        ]
                      ), k("click", De, () => Aa(e(Ce).id)), v(oe, De);
                    }), At(fe, (oe) => va?.(oe)), v(le, ze);
                  };
                  S(me, (le) => {
                    e(y).length && le(Me);
                  });
                }
                v(W, ve);
              }, we = (W) => {
                var ve = lg(), me = i(ve);
                At(me, (dt) => va?.(dt));
                var Me = n(me, 2), le = i(Me), ze = n(i(le)), Oe = n(ze), fe = C(Oe), oe = n(le, 2), Ce = i(oe), Ue = n(i(Ce)), De = C(Ue, !0), $e = n(Ce, 2), Ze = n(i($e)), Xe = C(Ze, !0);
                At(Me, (dt) => va?.(dt)), z(() => {
                  Le(le, "aria-label", `${e(_) ?? ""} percent of your games have been played`), Le(ze, "stroke-dasharray", `${e(_) / 100 * P} 339.29200658769764`), w(fe, `${e(_) ?? ""}%`), w(De, e(h)), w(Xe, e(p));
                }), v(W, ve);
              }, B = (W) => {
                var ve = dg(), me = i(ve);
                At(me, (fe) => va?.(fe));
                var Me = n(me, 2), le = i(Me);
                {
                  var ze = (fe) => {
                    var oe = vg(), Ce = Te(oe), Ue = i(Ce), De = i(Ue);
                    {
                      let _e = /* @__PURE__ */ x(() => e(l).total / 3600);
                      Da(De, {
                        get value() {
                          return e(_e);
                        },
                        format: (ee) => ee.toFixed(1) + " h"
                      });
                    }
                    var $e = n(Ue), Ze = C($e), Xe = n(Ce, 2);
                    We(Xe, 21, () => e(l).bars, yt, (_e, ee, ke) => {
                      var Ge = og();
                      let ue;
                      z(
                        (he, Ie) => {
                          Le(Ge, "title", `${e(ee).label ?? ""}: ${he ?? ""}`), xt(Ge, `height:${Ie ?? ""}%; --d:${ke * 12}ms`), ue = Be(Ge, 1, "svelte-q6cak7", null, ue, { z: !e(ee).seconds });
                        },
                        [
                          () => ya(e(ee).seconds),
                          () => Math.max(e(ee).seconds ? 6 : 2, e(ee).seconds / e(N) * 100)
                        ]
                      ), v(_e, Ge);
                    });
                    var dt = n(Xe, 2);
                    z(() => w(Ze, `over ${e(l).playedDays ?? ""} ${e(l).playedDays === 1 ? "day" : "days"}`)), k("click", dt, () => Wr()), v(fe, oe);
                  }, Oe = (fe) => {
                    var oe = cg();
                    v(fe, oe);
                  };
                  S(le, (fe) => {
                    e(l) && e(l).total > 0 ? fe(ze) : fe(Oe, -1);
                  });
                }
                At(Me, (fe) => va?.(fe)), v(W, ve);
              }, ae = (W) => {
                var ve = Yn(), me = i(ve);
                {
                  var Me = (le) => {
                    var ze = fg(), Oe = Te(ze);
                    At(Oe, (oe) => va?.(oe));
                    var fe = n(Oe, 2);
                    We(fe, 21, () => e(s).recent.slice(0, 10), yt, (oe, Ce) => {
                      var Ue = ug();
                      let De;
                      var $e = i(Ue), Ze = i($e);
                      {
                        let he = /* @__PURE__ */ x(() => Y(e(Ce).gameId, e(Ce).name));
                        Ra(Ze, {
                          get g() {
                            return e(he);
                          },
                          kind: "capsule"
                        });
                      }
                      var Xe = n($e, 2), dt = i(Xe), _e = C(dt, !0), ee = n(dt), ke = C(ee, !0), Ge = n(Xe, 2), ue = C(Ge, !0);
                      z(
                        (he, Ie, Pe) => {
                          De = Be(Ue, 1, "rrow svelte-q6cak7", null, De, { dead: he }), w(_e, e(Ce).name), w(ke, Ie), w(ue, Pe);
                        },
                        [
                          () => !M(e(Ce).gameId),
                          () => Gr(e(Ce).start),
                          () => ya(e(Ce).seconds)
                        ]
                      ), k("click", Ue, () => M(e(Ce).gameId) && Aa(e(Ce).gameId)), v(oe, Ue);
                    }), At(fe, (oe) => va?.(oe)), v(le, ze);
                  };
                  S(me, (le) => {
                    e(s).recent.length && le(Me);
                  });
                }
                v(W, ve);
              }, Z = (W) => {
                var ve = Yn(), me = i(ve);
                {
                  var Me = (le) => {
                    var ze = pg(), Oe = Te(ze);
                    At(Oe, (oe) => va?.(oe));
                    var fe = n(Oe, 2);
                    We(fe, 21, () => e(r), yt, (oe, Ce) => {
                      var Ue = hg(), De = i(Ue), $e = i(De), Ze = C($e, !0), Xe = n($e), dt = C(Xe), _e = n(De), ee = C(_e);
                      z(
                        (ke, Ge, ue) => {
                          w(Ze, e(Ce).drive), w(dt, `${ke ?? ""} free of ${Ge ?? ""}`), xt(ee, `width:${ue ?? ""}%`);
                        },
                        [
                          () => T(e(Ce).free),
                          () => T(e(Ce).total),
                          () => Math.round((1 - e(Ce).free / e(Ce).total) * 100)
                        ]
                      ), v(oe, Ue);
                    }), At(fe, (oe) => va?.(oe)), v(le, ze);
                  };
                  S(me, (le) => {
                    e(r).length && le(Me);
                  });
                }
                v(W, ve);
              };
              S(j, (W) => {
                U === "tiles" ? W(A) : U === "top" ? W(ie, 1) : U === "library" ? W(we, 2) : U === "recent30" ? W(B, 3) : U === "recent" ? W(ae, 4) : U === "disk" && W(Z, 5);
              });
            }
            v(pe, Q);
          }, be = /* @__PURE__ */ x(() => !e(R).hidden.includes(U));
          S(ye, (pe) => {
            e(be) && pe(Se);
          });
        }
        v(F, de);
      }), v(D, X);
    };
    S(re, (D) => {
      e(s) === void 0 ? D(se) : !e(s) || !e(s).summary ? D($, 1) : D(E, -1);
    });
  }
  z(() => xt(V, e(R).accent ? "--glow:" + e(R).accent + ";" : "")), v(a, V), Mt();
}
Nt(["click"]);
var bg = /* @__PURE__ */ u('<p class="muted svelte-6zdwrw">Could not load your recap.</p>'), yg = /* @__PURE__ */ u('<div class="muted">Loading recap…</div>'), wg = /* @__PURE__ */ u('<p class="muted svelte-6zdwrw">Play a game with Haze open to start your weekly recap.</p>'), kg = /* @__PURE__ */ u('<button class="svelte-6zdwrw"><span> </span><small class="svelte-6zdwrw"> </small></button>'), xg = /* @__PURE__ */ u('<div class="summary svelte-6zdwrw"><b class="svelte-6zdwrw"> </b><span> </span><span> </span></div> <!> <div class="topgames svelte-6zdwrw"></div>', 1), Sg = /* @__PURE__ */ u('<section class="wrapped card svelte-6zdwrw"><header class="svelte-6zdwrw"><div><div class="eyebrow">Weekly Wrapped</div><h2 class="svelte-6zdwrw"> </h2></div> <button class="btn">Save share card</button></header> <!></section>');
function Mg(a, t) {
  St(t, !0);
  let s = pt(t, "owner", 19, () => c.steamId), r = pt(t, "onopen", 3, () => {
  }), l = /* @__PURE__ */ K(null), o = /* @__PURE__ */ K(!1), d = /* @__PURE__ */ K(!1);
  qt(() => {
    c.steamId, c.running;
    let P = !0;
    return Ee("wrapped:week", s()).then((N) => {
      P && (m(l, N, !0), m(o, !N));
    }).catch(() => {
      P && m(o, !0);
    }), () => {
      P = !1;
    };
  });
  const f = (P) => new Date(P).toLocaleDateString(void 0, { weekday: "short" }), h = (P) => new Date(P).toLocaleDateString(void 0, { month: "short", day: "numeric" });
  function p(P) {
    const N = document.createElement("canvas");
    N.width = 1200, N.height = 720;
    const M = N.getContext("2d"), Y = M.createLinearGradient(0, 0, 1200, 720);
    return Y.addColorStop(0, "#182039"), Y.addColorStop(1, "#49316a"), M.fillStyle = Y, M.fillRect(0, 0, 1200, 720), M.fillStyle = "#a7b9ff", M.font = "bold 25px Segoe UI, sans-serif", M.fillText("HAZE  /  WEEKLY WRAPPED", 64, 76), M.fillStyle = "#fff", M.font = "bold 62px Segoe UI, sans-serif", M.fillText(ya(P.total), 64, 164), M.font = "26px Segoe UI, sans-serif", M.fillStyle = "#d5d7eb", M.fillText(h(P.from) + " – " + h(P.to) + "  ·  " + P.sessions + " sessions", 64, 210), P.days.forEach((V, re) => {
      const se = V.seconds / Math.max(1, ...P.days.map(($) => $.seconds)) * 180;
      M.fillStyle = "#a7b9ff", M.fillRect(65 + re * 79, 435 - se, 50, Math.max(3, se)), M.fillStyle = "#d5d7eb", M.font = "17px Segoe UI, sans-serif", M.fillText(f(V.start), 65 + re * 79, 462);
    }), M.fillStyle = "#fff", M.font = "bold 25px Segoe UI, sans-serif", M.fillText("Top games", 690, 285), P.games.slice(0, 5).forEach((V, re) => {
      M.font = "22px Segoe UI, sans-serif", M.fillStyle = "#d5d7eb";
      let se = V.name;
      for (; M.measureText(se).width > 430 && se.length > 1; ) se = se.slice(0, -1);
      M.fillText(se, 690, 330 + re * 55), M.font = "16px Segoe UI, sans-serif", M.fillText(ya(V.seconds), 690, 352 + re * 55);
    }), N.toDataURL("image/png");
  }
  async function g() {
    if (!(!e(l) || e(d))) {
      m(d, !0);
      try {
        const P = await Ee("wrapped:save", p(e(l)));
        P.cancelled || mt(
          P.ok ? "Weekly card saved." : P.error || "Could not save card.",
          P.ok ? "" : "bad"
        );
      } catch {
        mt("Could not save card.", "bad");
      } finally {
        m(d, !1);
      }
    }
  }
  var _ = Sg(), y = i(_), b = i(y), T = n(i(b)), q = C(T, !0), I = n(b, 2), L = n(y, 2);
  {
    var O = (P) => {
      var N = bg();
      v(P, N);
    }, J = (P) => {
      var N = yg();
      v(P, N);
    }, ne = (P) => {
      var N = wg();
      v(P, N);
    }, R = (P) => {
      var N = xg(), M = Te(N), Y = i(M), V = C(Y, !0), re = n(Y), se = C(re), $ = n(re), E = C($), D = n(M, 2);
      hv(D, {
        get days() {
          return e(l).days;
        }
      });
      var X = n(D, 2);
      We(X, 21, () => e(l).games.slice(0, 3), yt, (H, G) => {
        var F = kg(), U = i(F), de = C(U, !0), ye = n(U), Se = C(ye, !0);
        z(
          (be, pe) => {
            F.disabled = be, w(de, e(G).name), w(Se, pe);
          },
          [
            () => s() !== c.steamId || !c.games.some((be) => String(be.id) === e(G).id),
            () => ya(e(G).seconds)
          ]
        ), k("click", F, () => c.games.some((be) => String(be.id) === e(G).id) && (r()(), Aa(e(G).id))), v(H, F);
      }), z(
        (H, G, F) => {
          w(V, H), w(se, `${e(l).sessions ?? ""} sessions`), w(E, `${G ?? ""} – ${F ?? ""}`);
        },
        [
          () => ya(e(l).total),
          () => h(e(l).from),
          () => h(e(l).to)
        ]
      ), v(P, N);
    };
    S(L, (P) => {
      e(o) ? P(O) : e(l) ? e(l).total ? P(R, -1) : P(ne, 2) : P(J, 1);
    });
  }
  z(
    (P) => {
      w(q, P), I.disabled = !e(l)?.total || e(d);
    },
    [
      () => s() === c.steamId ? "Your last 7 days" : (fa.profiles.find((P) => P.steamId === s())?.name || "Saved account") + " · Last 7 days"
    ]
  ), k("click", I, g), v(a, _), Mt();
}
Nt(["click"]);
var zg = /* @__PURE__ */ u('<div class="skel" style="height:160px"></div>'), Cg = /* @__PURE__ */ u('<div class="card empty rise svelte-fupvt" style="--i:1"><b class="svelte-fupvt">Nothing counted yet</b><div class="muted">Play a game from Haze, or start one in Steam while Haze is open, and its time shows up here.</div></div>'), Eg = /* @__PURE__ */ u('<span class="svelte-fupvt"> </span>'), Ag = /* @__PURE__ */ u('<div class="col svelte-fupvt"><i class="svelte-fupvt"></i><!></div>'), Tg = /* @__PURE__ */ u('<small class="svelte-fupvt"> </small>'), Ig = /* @__PURE__ */ u('<button><div class="art svelte-fupvt"><!><span class="rk svelte-fupvt"></span></div> <div class="nm ellipsis svelte-fupvt"> </div> <div class="meter svelte-fupvt"><span class="track svelte-fupvt"><i class="svelte-fupvt"></i></span><span class="hr svelte-fupvt"><b> </b><!></span></div></button>'), Lg = /* @__PURE__ */ u('<div class="sech"><h2> </h2></div> <div class="cards svelte-fupvt"></div>', 1), Pg = /* @__PURE__ */ u('<div class="hc svelte-fupvt"><i class="svelte-fupvt"></i></div>'), Pl = /* @__PURE__ */ u('<div class="muted note svelte-fupvt"> </div>'), qg = /* @__PURE__ */ u('<div class="dc svelte-fupvt"><i class="svelte-fupvt"></i><span class="svelte-fupvt"> </span></div>'), Hg = /* @__PURE__ */ u("<i></i>"), Dg = /* @__PURE__ */ u('<div class="wk svelte-fupvt"></div>'), Ng = /* @__PURE__ */ u('<div class="card long rise svelte-fupvt"><div class="faint svelte-fupvt"> </div><b class="svelte-fupvt"> </b><span class="muted"> </span></div>'), Og = /* @__PURE__ */ u('<div class="stats svelte-fupvt"><div class="card st rise svelte-fupvt" style="--i:1"><div class="faint"> </div><b class="svelte-fupvt"><!></b><div class="muted"> </div></div> <div class="card st rise svelte-fupvt" style="--i:2"><div class="faint">Sessions</div><b class="svelte-fupvt"><!></b><div class="muted"> </div></div> <div class="card st rise svelte-fupvt" style="--i:3"><div class="faint">Day streak</div><b class="svelte-fupvt"><!></b><div class="muted"> </div></div> <div class="card st rise svelte-fupvt" style="--i:4"><div class="faint">This week</div><b class="svelte-fupvt"><!></b><div class="muted"> </div></div></div> <div class="sech"><h2> </h2></div> <div class="card chart svelte-fupvt"><div></div></div> <!> <div class="pair svelte-fupvt"><div><div class="sech"><h2>Time of day</h2></div> <div class="card mini svelte-fupvt"><div class="hours svelte-fupvt"></div> <div class="axis svelte-fupvt"><span>12 am</span><span>6 am</span><span>12 pm</span><span>6 pm</span></div> <!></div></div> <div><div class="sech"><h2>Day of the week</h2></div> <div class="card mini svelte-fupvt"><div class="days svelte-fupvt"></div> <!></div></div></div> <div class="sech"><h2>The last 17 weeks</h2></div> <div class="card cal svelte-fupvt"><div class="grid svelte-fupvt"></div> <div class="key svelte-fupvt"><span class="svelte-fupvt">Less</span><i class="l0 svelte-fupvt"></i><i class="l1 svelte-fupvt"></i><i class="l2 svelte-fupvt"></i><i class="l3 svelte-fupvt"></i><i class="l4 svelte-fupvt"></i><span class="svelte-fupvt">More</span></div></div> <!>', 1), jg = /* @__PURE__ */ u('<div class="page"><div class="phead"><div class="top rise svelte-fupvt" style="--i:0"><div class="grow"><div class="eyebrow">Play stats</div><h1 class="title svelte-fupvt">Your time in games</h1><div class="muted"> </div></div> <!></div></div> <!> <!></div>');
function Rg(a, t) {
  St(t, !0);
  let s = /* @__PURE__ */ K(Ut(c.ui.statsRange === "week" || c.ui.statsRange === "all" ? c.ui.statsRange : "month")), r = /* @__PURE__ */ K(null), l = 0;
  async function o() {
    const U = ++l, de = await Ee("stats:get", e(s));
    U === l && m(r, de, !0);
  }
  ga(o);
  function d(U) {
    m(s, U, !0), Ee("ui:set", { statsRange: U }).catch(() => {
    }), o();
  }
  const f = [["week", "Week"], ["month", "Month"], ["all", "All time"]], h = {
    week: "the last 7 days",
    month: "the last 30 days",
    all: "all time"
  }, p = (U) => U.toFixed(1) + " h", g = /* @__PURE__ */ x(() => e(r) ? Math.max(1, ...e(r).bars.map((U) => U.seconds)) : 1), _ = /* @__PURE__ */ x(() => e(r) ? Math.max(1, ...e(r).perHour) : 1), y = /* @__PURE__ */ x(() => e(r) ? Math.max(1, ...e(r).perWeekday) : 1), b = /* @__PURE__ */ x(() => e(r) ? Math.max(1, ...e(r).calendar.map((U) => U.seconds)) : 1), T = (U) => U < 60 ? 0 : Math.min(4, 1 + Math.floor(U / e(b) * 3.999)), q = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"], I = (U) => {
    if (e(s) === "all") {
      const [be, pe] = U.label.split("-");
      return new Date(+be, +pe - 1, 1).toLocaleDateString(void 0, { month: "short" });
    }
    const [de, ye, Se] = U.label.split("-");
    return new Date(+de, +ye - 1, +Se).toLocaleDateString(void 0, { day: "numeric", month: "short" });
  }, L = (U) => {
    if (e(s) === "all") {
      const [be, pe] = U.label.split("-");
      return new Date(+be, +pe - 1, 1).toLocaleDateString(void 0, { month: "long", year: "numeric" }) + ": " + ya(U.seconds);
    }
    const [de, ye, Se] = U.label.split("-");
    return new Date(+de, +ye - 1, +Se).toLocaleDateString(void 0, { weekday: "short", day: "numeric", month: "short" }) + ": " + ya(U.seconds);
  }, O = (U) => U === 0 ? "12 am" : U < 12 ? U + " am" : U === 12 ? "12 pm" : U - 12 + " pm", J = /* @__PURE__ */ x(() => e(r) && e(r).total > 0 ? e(r).perHour.indexOf(Math.max(...e(r).perHour)) : -1), ne = /* @__PURE__ */ x(() => e(r) && e(r).total > 0 ? e(r).perWeekday.indexOf(Math.max(...e(r).perWeekday)) : -1), R = /* @__PURE__ */ x(() => e(r) && e(r).lastWeek > 0 ? Math.round((e(r).thisWeek - e(r).lastWeek) / e(r).lastWeek * 100) : null), P = /* @__PURE__ */ x(() => e(r) ? Array.from({ length: Math.ceil(e(r).calendar.length / 7) }, (U, de) => e(r).calendar.slice(de * 7, de * 7 + 7)) : []), N = /* @__PURE__ */ x(() => e(r) ? e(s) === "all" ? c.games.filter((U) => da(U) > 0).sort((U, de) => da(de) - da(U)).slice(0, 12).map((U) => ({
    g: U,
    known: !0,
    seconds: da(U),
    sessions: U.launches || 0
  })) : e(r).games.map((U) => {
    const de = c.games.find((ye) => ye.id === U.id);
    return {
      g: de || { id: U.id, name: U.name },
      known: !!de,
      seconds: U.seconds,
      sessions: U.sessions
    };
  }) : []);
  var M = jg(), Y = i(M), V = i(Y), re = i(V), se = n(i(re), 2), $ = C(se), E = n(re, 2);
  Js(E, {
    get options() {
      return f;
    },
    get value() {
      return e(s);
    },
    label: "Time range",
    onchange: d
  });
  var D = n(Y, 2);
  Mg(D, {});
  var X = n(D, 2);
  {
    var H = (U) => {
      var de = zg();
      v(U, de);
    }, G = (U) => {
      var de = Cg();
      v(U, de);
    }, F = (U) => {
      var de = Og(), ye = Te(de), Se = i(ye), be = i(Se), pe = C(be), Q = n(be), j = i(Q);
      {
        let Fe = /* @__PURE__ */ x(() => e(r).total / 3600);
        Da(j, {
          get value() {
            return e(Fe);
          },
          format: p
        });
      }
      var A = n(Q), ie = C(A), we = n(Se, 2), B = n(i(we)), ae = i(B);
      Da(ae, {
        get value() {
          return e(r).sessions;
        }
      });
      var Z = n(B), W = C(Z, !0), ve = n(we, 2), me = n(i(ve)), Me = i(me);
      Da(Me, {
        get value() {
          return e(r).streak.current;
        }
      });
      var le = n(me), ze = C(le), Oe = n(ve, 2), fe = n(i(Oe)), oe = i(fe);
      {
        let Fe = /* @__PURE__ */ x(() => e(r).thisWeek / 3600);
        Da(oe, {
          get value() {
            return e(Fe);
          },
          format: p
        });
      }
      var Ce = n(fe), Ue = C(Ce, !0), De = n(ye, 2), $e = i(De), Ze = C($e, !0);
      At(De, (Fe) => va?.(Fe));
      var Xe = n(De, 2), dt = i(Xe);
      let _e;
      We(dt, 21, () => e(r).bars, yt, (Fe, tt, Qe) => {
        var it = Ag(), gt = i(it), je = n(gt);
        {
          var ct = (Ke) => {
            var vt = Eg(), st = C(vt, !0);
            z((It) => w(st, It), [() => I(e(tt))]), v(Ke, vt);
          };
          S(je, (Ke) => {
            (e(r).bars.length <= 14 || Qe % 5 === 0 || Qe === e(r).bars.length - 1) && Ke(ct);
          });
        }
        z(
          (Ke, vt) => {
            Le(it, "title", Ke), xt(gt, `height:${vt ?? ""}%; --d:${Qe * 14}ms`);
          },
          [
            () => L(e(tt)),
            () => Math.max(e(tt).seconds ? 4 : 0, e(tt).seconds / e(g) * 100)
          ]
        ), v(Fe, it);
      }), At(Xe, (Fe) => va?.(Fe));
      var ee = n(Xe, 2);
      {
        var ke = (Fe) => {
          var tt = Lg(), Qe = Te(tt), it = i(Qe), gt = C(it, !0);
          At(Qe, (ct) => va?.(ct));
          var je = n(Qe, 2);
          We(je, 21, () => e(N), yt, (ct, Ke, vt) => {
            var st = Ig();
            let It;
            var $t = i(st), ta = i($t);
            Ra(ta, {
              get g() {
                return e(Ke).g;
              },
              kind: "capsule"
            });
            var Ct = n(ta);
            Ct.textContent = vt + 1;
            var Lt = n($t, 2), Rt = C(Lt, !0), Qt = n(Lt, 2), Ft = i(Qt), _t = C(Ft), te = n(Ft), He = i(te), Ye = C(He, !0), xe = n(He);
            {
              var lt = (Ve) => {
                var rt = Tg(), bt = C(rt);
                z(() => w(bt, `${e(Ke).sessions ?? ""} ${e(Ke).sessions === 1 ? "session" : "sessions"}`)), v(Ve, rt);
              };
              S(xe, (Ve) => {
                e(Ke).sessions && Ve(lt);
              });
            }
            z(
              (Ve) => {
                It = Be(st, 1, "tc svelte-fupvt", null, It, { dead: !e(Ke).known }), Le(st, "title", e(Ke).g.name), w(Rt, e(Ke).g.name), xt(_t, `width:${e(Ke).seconds / e(N)[0].seconds * 100}%`), w(Ye, Ve);
              },
              [() => ya(e(Ke).seconds)]
            ), k("click", st, () => e(Ke).known && Aa(e(Ke).g.id)), v(ct, st);
          }), At(je, (ct) => va?.(ct)), z(() => w(gt, e(s) === "all" ? "Most played of all time" : "Most played, " + h[e(s)])), v(Fe, tt);
        };
        S(ee, (Fe) => {
          e(N).length && Fe(ke);
        });
      }
      var Ge = n(ee, 2), ue = i(Ge), he = i(ue);
      At(he, (Fe) => va?.(Fe));
      var Ie = n(he, 2), Pe = i(Ie);
      We(Pe, 21, () => e(r).perHour, yt, (Fe, tt, Qe) => {
        var it = Pg(), gt = C(it);
        z(
          (je, ct) => {
            Le(it, "title", je), xt(gt, `height:${ct ?? ""}%`);
          },
          [
            () => O(Qe) + ": " + ya(e(tt)),
            () => Math.max(e(tt) ? 5 : 0, e(tt) / e(_) * 100)
          ]
        ), v(Fe, it);
      });
      var ce = n(Pe, 4);
      {
        var Re = (Fe) => {
          var tt = Pl(), Qe = C(tt);
          z((it) => w(Qe, `You play most around ${it ?? ""}.`), [() => O(e(J))]), v(Fe, tt);
        };
        S(ce, (Fe) => {
          e(J) >= 0 && Fe(Re);
        });
      }
      At(Ie, (Fe) => va?.(Fe));
      var qe = n(ue, 2), Ae = i(qe);
      At(Ae, (Fe) => va?.(Fe));
      var Ne = n(Ae, 2), at = i(Ne);
      We(at, 21, () => e(r).perWeekday, yt, (Fe, tt, Qe) => {
        var it = qg(), gt = i(it), je = n(gt), ct = C(je, !0);
        z(
          (Ke, vt) => {
            Le(it, "title", Ke), xt(gt, `height:${vt ?? ""}%`), w(ct, q[Qe]);
          },
          [
            () => q[Qe] + ": " + ya(e(tt)),
            () => Math.max(e(tt) ? 5 : 0, e(tt) / e(y) * 100)
          ]
        ), v(Fe, it);
      });
      var Je = n(at, 2);
      {
        var nt = (Fe) => {
          var tt = Pl(), Qe = C(tt);
          z(() => w(Qe, `${[
            "Mondays",
            "Tuesdays",
            "Wednesdays",
            "Thursdays",
            "Fridays",
            "Saturdays",
            "Sundays"
          ][e(ne)] ?? ""} are your busiest.`)), v(Fe, tt);
        };
        S(Je, (Fe) => {
          e(ne) >= 0 && Fe(nt);
        });
      }
      At(Ne, (Fe) => va?.(Fe));
      var ot = n(Ge, 2);
      At(ot, (Fe) => va?.(Fe));
      var ft = n(ot, 2), wt = i(ft);
      We(wt, 21, () => e(P), yt, (Fe, tt) => {
        var Qe = Dg();
        We(Qe, 21, () => e(tt), yt, (it, gt) => {
          var je = Hg();
          z(
            (ct, Ke) => {
              Be(je, 1, `l${ct ?? ""}`, "svelte-fupvt"), Le(je, "title", Ke);
            },
            [
              () => T(e(gt).seconds),
              () => new Date(e(gt).day.replace(/-/g, "/")).toLocaleDateString(void 0, { weekday: "short", day: "numeric", month: "short" }) + ": " + (e(gt).seconds ? ya(e(gt).seconds) : "no play")
            ]
          ), v(it, je);
        }), v(Fe, Qe);
      }), At(ft, (Fe) => va?.(Fe));
      var kt = n(ft, 2);
      {
        var ht = (Fe) => {
          var tt = Ng(), Qe = i(tt), it = C(Qe), gt = n(Qe), je = C(gt, !0), ct = n(gt), Ke = C(ct);
          At(tt, (vt) => va?.(vt)), z(
            (vt, st) => {
              w(it, `Longest session, ${h[e(s)] ?? ""}`), w(je, vt), w(Ke, `in ${e(r).longest.name ?? ""}, on ${st ?? ""}`);
            },
            [
              () => ya(e(r).longest.seconds),
              () => new Date(e(r).longest.start).toLocaleDateString(void 0, { weekday: "long", day: "numeric", month: "long" })
            ]
          ), v(Fe, tt);
        };
        S(kt, (Fe) => {
          e(r).longest && Fe(ht);
        });
      }
      z(
        (Fe) => {
          w(pe, `Play time, ${h[e(s)] ?? ""}`), w(ie, `${e(r).playedDays ?? ""} ${e(r).playedDays === 1 ? "day" : "days"} played`), w(W, Fe), w(ze, `Best: ${e(r).streak.best ?? ""} ${e(r).streak.best === 1 ? "day" : "days"}`), w(Ue, e(R) === null ? e(r).thisWeek ? "Nothing the week before" : "Nothing yet" : (e(R) >= 0 ? "+" : "") + e(R) + "% against last week"), w(Ze, e(s) === "all" ? "By month" : "By day"), _e = Be(dt, 1, "bars svelte-fupvt", null, _e, { many: e(r).bars.length > 14 });
        },
        [
          () => e(r).sessions ? "Average " + ya(e(r).average) : "None in this time"
        ]
      ), v(U, de);
    };
    S(X, (U) => {
      e(r) ? e(r).since ? U(F, -1) : U(G, 1) : U(H);
    });
  }
  z((U) => w($, `Counted by Haze while you play, and kept on this PC. ${U ?? ""}`), [
    () => e(r) && e(r).since ? "Counting since " + new Date(e(r).since).toLocaleDateString(void 0, { day: "numeric", month: "long", year: "numeric" }) + "." : ""
  ]), v(a, M), Mt();
}
Nt(["click"]);
var Fg = /* @__PURE__ */ u('<button class="cx svelte-u2vl2v" title="Cancel this download">Cancel</button>'), Bg = /* @__PURE__ */ u('<div class="job svelte-u2vl2v"><button class="art svelte-u2vl2v"><!></button> <div class="mid svelte-u2vl2v"><div class="nm svelte-u2vl2v"><span class="ellipsis"> </span><span class="kd svelte-u2vl2v"> </span></div> <div class="sub svelte-u2vl2v"> </div> <div><i class="svelte-u2vl2v"></i></div></div> <div class="pc svelte-u2vl2v"> </div> <!></div>'), Wg = /* @__PURE__ */ u('<div class="plot svelte-u2vl2v"><span class="yl svelte-u2vl2v" style="top:0"> </span><span class="yl svelte-u2vl2v" style="top:50%"> </span> <svg preserveAspectRatio="none" aria-hidden="true" class="svelte-u2vl2v"><path class="grid svelte-u2vl2v" vector-effect="non-scaling-stroke"></path><path class="area svelte-u2vl2v"></path><path class="ln svelte-u2vl2v" vector-effect="non-scaling-stroke"></path></svg> <div class="xl svelte-u2vl2v"><span> </span><span>now</span></div></div>'), Ug = /* @__PURE__ */ u('<div class="muted small svelte-u2vl2v">Measuring...</div>'), Gg = /* @__PURE__ */ u('<div class="chart svelte-u2vl2v"><div class="ch svelte-u2vl2v"><span>Download speed</span><b class="svelte-u2vl2v"> </b></div> <!></div>'), Yg = /* @__PURE__ */ u('<div class="card block rise svelte-u2vl2v" style="--i:1"><!> <!></div>'), Vg = /* @__PURE__ */ u('<div class="wc svelte-u2vl2v"><i></i></div>'), $g = /* @__PURE__ */ u('<button class="lnk svelte-u2vl2v">Clear history</button>'), Kg = /* @__PURE__ */ u('<div class="muted none svelte-u2vl2v">Finished downloads are listed here.</div>'), Xg = /* @__PURE__ */ u('<div class="fin svelte-u2vl2v"><button class="art s svelte-u2vl2v"><!></button> <div class="fn ellipsis svelte-u2vl2v"> </div> <div class="ft svelte-u2vl2v"> </div> <div class="fs svelte-u2vl2v"> </div> <div class="fw svelte-u2vl2v"> </div> <div class="fh svelte-u2vl2v"> </div> <button class="x svelte-u2vl2v" aria-label="Remove from the list" title="Remove from the list"><!></button></div>'), Zg = /* @__PURE__ */ u('<div class="gh svelte-u2vl2v"><span> </span><span> </span></div> <!>', 1), Jg = /* @__PURE__ */ u('<button class="more svelte-u2vl2v"> </button>'), Qg = /* @__PURE__ */ u('<div class="card block table rise svelte-u2vl2v" style="--i:3"></div> <!>', 1), e_ = /* @__PURE__ */ u('<div class="page"><div class="phead"><div class="top rise svelte-u2vl2v" style="--i:0"><div class="grow"><div class="eyebrow">Steam</div><h1 class="title svelte-u2vl2v">Downloads</h1> <div class="muted"><!></div></div></div></div> <!> <div class="card facts rise svelte-u2vl2v" style="--i:2"><div class="svelte-u2vl2v"><span class="svelte-u2vl2v">Last 7 days</span><b class="svelte-u2vl2v"> </b> <div class="wk svelte-u2vl2v"></div></div> <div class="svelte-u2vl2v"><span class="svelte-u2vl2v">All time</span><b class="svelte-u2vl2v"> </b><em class="svelte-u2vl2v"> </em></div> <div class="svelte-u2vl2v"><span class="svelte-u2vl2v">Typical speed</span><b class="svelte-u2vl2v"> </b><em class="svelte-u2vl2v"> </em></div></div> <div class="sech svelte-u2vl2v"><h2>Finished</h2><!></div> <!></div>');
function t_(a, t) {
  St(t, !0);
  let s = /* @__PURE__ */ K(Ut([])), r = /* @__PURE__ */ K(!1), l = /* @__PURE__ */ K(15);
  async function o() {
    try {
      m(s, (await Ee("downloads:get"))?.history || [], !0);
    } catch {
    }
    m(r, !0);
  }
  qt(() => {
    c.dlTick, o();
  });
  const d = {
    downloading: 0,
    installing: 1,
    verifying: 2,
    updating: 3,
    waiting: 4,
    paused: 5
  }, f = {
    downloading: "Downloading",
    installing: "Installing",
    updating: "Updating",
    verifying: "Verifying files",
    paused: "Paused",
    waiting: "Waiting in the queue"
  }, h = (ee) => ee.a === "downloading" || ee.a === "updating", p = /* @__PURE__ */ x(() => Object.values(c.progress).sort((ee, ke) => (d[ee.a] ?? 9) - (d[ke.a] ?? 9) || (ee.since || 0) - (ke.since || 0))), g = (ee) => ee >= 1048576 ? (ee / 1048576).toFixed(1) + " MB/s" : ee >= 1024 ? Math.round(ee / 1024) + " KB/s" : "", _ = (ee) => {
    if (ee == null) return "";
    if (ee < 60) return "under a minute";
    if (ee < 3600) return Math.round(ee / 60) + " min";
    const ke = Math.floor(ee / 3600), Ge = Math.round(ee % 3600 / 60);
    return ke + " h" + (Ge ? " " + Ge + " min" : "");
  }, y = (ee) => Rs(ee.id) || { id: ee.id, name: ee.name }, b = /* @__PURE__ */ x(() => e(p).filter(h).reduce((ee, ke) => ee + (ke.speed || 0), 0)), T = /* @__PURE__ */ x(() => e(p).reduce((ee, ke) => ee + Math.max(0, (ke.total || 0) - (ke.done || 0)), 0)), q = (ee) => [
    f[ee.a] || "Working",
    ee.total ? ($a(ee.done) || "0 B") + " of " + $a(ee.total) : "",
    h(ee) && ee.speed ? g(ee.speed) : "",
    ee.eta != null && h(ee) ? _(ee.eta) + " left" : ""
  ].filter(Boolean).join("  ·  "), I = /* @__PURE__ */ x(() => c.dlSpeed), L = /* @__PURE__ */ x(() => {
    const ee = Math.max(1048576, ...e(I)), ke = ee > 4e7 ? 2e7 : ee > 16e6 ? 1e7 : ee > 8e6 ? 5e6 : ee > 3e6 ? 2e6 : 1e6;
    return Math.ceil(ee / ke) * ke;
  }), O = 700, J = 120, ne = (ee, ke) => ke <= 1 ? O : ee / (ke - 1) * O, R = (ee) => J - ee / e(L) * J, P = /* @__PURE__ */ x(() => e(I).length > 1 ? e(I).map((ee, ke) => (ke ? "L" : "M") + ne(ke, e(I).length).toFixed(1) + " " + R(ee).toFixed(1)).join(" ") : ""), N = /* @__PURE__ */ x(() => e(P) ? e(P) + ` L${O} ${J} L0 ${J} Z` : ""), M = /* @__PURE__ */ x(() => Math.max(1, Math.round(e(I).length * 1.8 / 60))), Y = (ee) => {
    const ke = new Date(ee);
    return ke.setHours(0, 0, 0, 0), ke.getTime();
  }, V = /* @__PURE__ */ x(() => {
    const ee = Y(Date.now());
    return Array.from({ length: 7 }, (ke, Ge) => {
      const ue = ee - (6 - Ge) * 864e5;
      return {
        label: new Date(ue).toLocaleDateString(void 0, { weekday: "short" }),
        bytes: e(s).filter((he) => Y(he.finishedAt) === ue).reduce((he, Ie) => he + (Ie.bytes || 0), 0)
      };
    });
  }), re = /* @__PURE__ */ x(() => Math.max(1, ...e(V).map((ee) => ee.bytes))), se = /* @__PURE__ */ x(() => e(V).reduce((ee, ke) => ee + ke.bytes, 0)), $ = /* @__PURE__ */ x(() => e(s).reduce((ee, ke) => ee + (ke.bytes || 0), 0)), E = /* @__PURE__ */ x(() => {
    const ee = e(s).filter((Ge) => Ge.bytes && Ge.finishedAt > Ge.startedAt), ke = ee.reduce((Ge, ue) => Ge + (ue.finishedAt - ue.startedAt) / 1e3, 0);
    return ke > 0 ? ee.reduce((Ge, ue) => Ge + ue.bytes, 0) / ke : 0;
  }), D = /* @__PURE__ */ x(() => {
    const ee = [], ke = Y(Date.now());
    for (const Ge of e(s).slice(0, e(l))) {
      const ue = Y(Ge.finishedAt), he = ue === ke ? "Today" : ue === ke - 864e5 ? "Yesterday" : ue > ke - 7 * 864e5 ? new Date(ue).toLocaleDateString(void 0, { weekday: "long" }) : new Date(ue).toLocaleDateString(void 0, { day: "numeric", month: "long" }), Ie = ee[ee.length - 1];
      Ie && Ie.name === he ? Ie.items.push(Ge) : ee.push({ name: he, items: [Ge] });
    }
    return ee.map((Ge) => ({ ...Ge, total: Ge.items.reduce((ue, he) => ue + (he.bytes || 0), 0) }));
  }), X = (ee) => new Date(ee).toLocaleTimeString(void 0, { hour: "numeric", minute: "2-digit" }), H = (ee) => ee.finishedAt > ee.startedAt ? _(Math.round((ee.finishedAt - ee.startedAt) / 1e3)) : "";
  async function G(ee) {
    await Ee("downloads:remove", ee.finishedAt), m(s, e(s).filter((ke) => ke.finishedAt !== ee.finishedAt), !0);
  }
  async function F() {
    await Ee("downloads:clear"), m(s, [], !0), mt("Download history cleared.");
  }
  var U = e_(), de = i(U), ye = i(de), Se = i(ye), be = n(i(Se), 3), pe = i(be);
  {
    var Q = (ee) => {
      var ke = za();
      z((Ge, ue) => w(ke, `${e(p).length === 1 ? "1 game" : e(p).length + " games"} in progress${Ge ?? ""}${ue ?? ""}.`), [
        () => e(T) ? ", " + $a(e(T)) + " to go" : "",
        () => e(T) && e(b) ? ", about " + _(Math.round(e(T) / e(b))) + " left" : ""
      ]), v(ee, ke);
    }, j = (ee) => {
      var ke = za("Nothing is downloading. Steam's installs and updates appear here while they run.");
      v(ee, ke);
    };
    S(pe, (ee) => {
      e(p).length ? ee(Q) : ee(j, -1);
    });
  }
  var A = n(de, 2);
  {
    var ie = (ee) => {
      var ke = Yg(), Ge = i(ke);
      We(Ge, 17, () => e(p), (Ie) => Ie.id, (Ie, Pe) => {
        var ce = Bg(), Re = i(ce), qe = i(Re);
        {
          let je = /* @__PURE__ */ x(() => y(e(Pe)));
          Ra(qe, {
            get g() {
              return e(je);
            },
            kind: "capsule"
          });
        }
        var Ae = n(Re, 2), Ne = i(Ae), at = i(Ne), Je = C(at, !0), nt = n(at), ot = C(nt, !0), ft = n(Ne, 2), wt = C(ft, !0), kt = n(ft, 2);
        let ht;
        var Fe = C(kt), tt = n(Ae, 2), Qe = C(tt), it = n(tt, 2);
        {
          var gt = (je) => {
            var ct = Fg();
            k("click", ct, () => Ee("downloads:cancel", e(Pe).id)), v(je, ct);
          };
          S(it, (je) => {
            e(Pe).ext && je(gt);
          });
        }
        z(
          (je, ct, Ke, vt) => {
            Le(Re, "aria-label", "Open " + e(Pe).name), w(Je, e(Pe).name), w(ot, e(Pe).epic || e(Pe).ext ? "Epic Games" : e(Pe).kind === "update" ? "Update" : "Install"), w(wt, je), ht = Be(kt, 1, "bar svelte-u2vl2v", null, ht, { idle: ct }), xt(Fe, `width:${Ke ?? ""}%`), w(Qe, `${vt ?? ""}%`);
          },
          [
            () => q(e(Pe)),
            () => !h(e(Pe)),
            () => Math.round(e(Pe).p * 1e3) / 10,
            () => Math.round(e(Pe).p * 100)
          ]
        ), k("click", Re, () => Aa(e(Pe).id)), v(Ie, ce);
      });
      var ue = n(Ge, 2);
      {
        var he = (Ie) => {
          var Pe = Gg(), ce = i(Pe), Re = n(i(ce)), qe = C(Re, !0), Ae = n(ce, 2);
          {
            var Ne = (Je) => {
              var nt = Wg(), ot = i(nt), ft = C(ot, !0), wt = n(ot), kt = C(wt, !0), ht = n(wt, 2);
              Le(ht, "viewBox", "0 0 700 120");
              var Fe = i(ht);
              Le(Fe, "d", "M0 0.5H700M0 60H700M0 119.5H700");
              var tt = n(Fe), Qe = n(tt), it = n(ht, 2), gt = i(it), je = C(gt);
              z(
                (ct, Ke) => {
                  w(ft, ct), w(kt, Ke), Le(tt, "d", e(N)), Le(Qe, "d", e(P)), w(je, `${e(M) ?? ""} min ago`);
                },
                [() => g(e(L)), () => g(e(L) / 2)]
              ), v(Je, nt);
            }, at = (Je) => {
              var nt = Ug();
              v(Je, nt);
            };
            S(Ae, (Je) => {
              e(I).length > 1 ? Je(Ne) : Je(at, -1);
            });
          }
          z((Je) => w(qe, Je), [() => g(e(b))]), v(Ie, Pe);
        };
        S(ue, (Ie) => {
          e(b) && Ie(he);
        });
      }
      v(ee, ke);
    };
    S(A, (ee) => {
      e(p).length && ee(ie);
    });
  }
  var we = n(A, 2), B = i(we), ae = n(i(B)), Z = C(ae, !0), W = n(ae, 2);
  We(W, 21, () => e(V), yt, (ee, ke) => {
    var Ge = Vg(), ue = i(Ge);
    let he;
    z(
      (Ie, Pe) => {
        Le(Ge, "title", Ie), xt(ue, `height:${Pe ?? ""}%`), he = Be(ue, 1, "svelte-u2vl2v", null, he, { z: !e(ke).bytes });
      },
      [
        () => e(ke).label + ": " + (e(ke).bytes ? $a(e(ke).bytes) : "nothing"),
        () => Math.max(e(ke).bytes ? 10 : 3, e(ke).bytes / e(re) * 100)
      ]
    ), v(ee, Ge);
  });
  var ve = n(B, 2), me = n(i(ve)), Me = C(me, !0), le = n(me), ze = C(le), Oe = n(ve, 2), fe = n(i(Oe)), oe = C(fe, !0), Ce = n(fe), Ue = C(Ce, !0), De = n(we, 2), $e = n(i(De));
  {
    var Ze = (ee) => {
      var ke = $g();
      k("click", ke, F), v(ee, ke);
    };
    S($e, (ee) => {
      e(s).length && ee(Ze);
    });
  }
  var Xe = n(De, 2);
  {
    var dt = (ee) => {
      var ke = Kg();
      v(ee, ke);
    }, _e = (ee) => {
      var ke = Qg(), Ge = Te(ke);
      We(Ge, 21, () => e(D), yt, (Ie, Pe) => {
        var ce = Zg(), Re = Te(ce), qe = i(Re), Ae = C(qe, !0), Ne = n(qe), at = C(Ne, !0), Je = n(Re, 2);
        We(Je, 17, () => e(Pe).items, (nt) => nt.finishedAt, (nt, ot) => {
          var ft = Xg(), wt = i(ft), kt = i(wt);
          {
            let $t = /* @__PURE__ */ x(() => y(e(ot)));
            Ra(kt, {
              get g() {
                return e($t);
              },
              kind: "capsule"
            });
          }
          var ht = n(wt, 2), Fe = C(ht, !0), tt = n(ht, 2), Qe = C(tt, !0), it = n(tt, 2), gt = C(it, !0), je = n(it, 2), ct = C(je, !0), Ke = n(je, 2), vt = C(Ke, !0), st = n(Ke, 2), It = i(st);
          ge(It, { name: "x", size: 15 }), z(
            ($t, ta, Ct) => {
              Le(wt, "aria-label", "Open " + e(ot).name), w(Fe, e(ot).name), w(Qe, e(ot).kind === "update" ? "Update" : "Install"), w(gt, $t), w(ct, ta), w(vt, Ct);
            },
            [
              () => e(ot).bytes ? $a(e(ot).bytes) : "",
              () => H(e(ot)) ? "took " + H(e(ot)) : "",
              () => X(e(ot).finishedAt)
            ]
          ), k("click", wt, () => Aa(e(ot).id)), k("click", st, () => G(e(ot))), v(nt, ft);
        }), z(
          (nt) => {
            w(Ae, e(Pe).name), w(at, nt);
          },
          [() => e(Pe).total ? $a(e(Pe).total) : ""]
        ), v(Ie, ce);
      });
      var ue = n(Ge, 2);
      {
        var he = (Ie) => {
          var Pe = Jg(), ce = C(Pe);
          z((Re) => w(ce, `Show ${Re ?? ""} more`), [() => Math.min(20, e(s).length - e(l))]), k("click", Pe, () => m(l, e(l) + 20)), v(Ie, Pe);
        };
        S(ue, (Ie) => {
          e(s).length > e(l) && Ie(he);
        });
      }
      v(ee, ke);
    };
    S(Xe, (ee) => {
      e(s).length ? ee(_e, -1) : ee(dt);
    });
  }
  z(
    (ee, ke, Ge) => {
      w(Z, ee), w(Me, ke), w(ze, `${e(s).length ?? ""} ${e(s).length === 1 ? "download" : "downloads"}`), w(oe, Ge), w(Ue, e(E) ? "over finished downloads" : "after your first one");
    },
    [
      () => e(se) ? $a(e(se)) : "0 B",
      () => e($) ? $a(e($)) : "0 B",
      () => e(E) ? g(e(E)) : "-"
    ]
  ), v(a, U), Mt();
}
Nt(["click"]);
var a_ = /* @__PURE__ */ u('<button class="back btn sm svelte-8f9rf5"><!>Back</button>'), s_ = /* @__PURE__ */ u('<div class="skel" style="height:260px;border-radius:26px"></div>'), r_ = /* @__PURE__ */ u('<h1 class="title">Profile</h1><p class="muted">That profile could not be loaded. It may be private, or Haze Online may not be reachable.</p><button class="btn svelte-8f9rf5">Try again</button>', 1), n_ = /* @__PURE__ */ u("<span></span><span> </span>", 1), i_ = /* @__PURE__ */ u('<button class="dchip svelte-8f9rf5" title="Copy their Discord name"><img src="/discord/symbol-white.svg" alt="" draggable="false" class="svelte-8f9rf5"/> </button>'), l_ = /* @__PURE__ */ u('<div class="meta svelte-8f9rf5"><!></div> <!>', 1), o_ = /* @__PURE__ */ u('<button class="btn primary svelte-8f9rf5"><!>View game</button>'), v_ = /* @__PURE__ */ u('<button class="btn svelte-8f9rf5"><!>Open on Steam</button>'), c_ = /* @__PURE__ */ u("<!> <!>", 1), d_ = /* @__PURE__ */ u('<div class="card note rise svelte-8f9rf5" style="--i:1"><b> </b><div class="muted">When they do, their banner, picture and top games show up here.</div></div>'), u_ = /* @__PURE__ */ u("<button><!> </button>"), f_ = /* @__PURE__ */ u('<div class="nm ellipsis svelte-8f9rf5"> </div>'), h_ = /* @__PURE__ */ u('<small class="svelte-8f9rf5">In your library</small>'), p_ = /* @__PURE__ */ u('<button><div class="pa svelte-8f9rf5"><!><span class="rk svelte-8f9rf5"></span></div> <!> <!></button>'), m_ = /* @__PURE__ */ u('<div class="sech svelte-8f9rf5"><h2>Top games</h2><!></div> <div class="cards svelte-8f9rf5"></div>', 1), g_ = /* @__PURE__ */ u("<!> <!> <!>", 1), __ = /* @__PURE__ */ u('<div class="page svelte-8f9rf5"><!> <!></div>');
function b_(a, t) {
  St(t, !0);
  let s = /* @__PURE__ */ K(void 0);
  async function r() {
    m(s, void 0), m(s, await Ee("friends:player", c.player || {}).catch(() => null), !0);
  }
  ga(() => {
    r();
  });
  let l = /* @__PURE__ */ K(!1);
  const o = /* @__PURE__ */ x(() => e(s) && e(s).look ? e(s).look : { has: !1 }), d = /* @__PURE__ */ x(() => e(s) && e(s).summary), f = /* @__PURE__ */ x(() => e(o).name || e(d) && e(d).personaname || c.player && c.player.name || "Player"), h = /* @__PURE__ */ x(() => e(o).avatar || e(d) && e(d).avatarfull || ""), p = [
    "Offline",
    "Online",
    "Busy",
    "Away",
    "Snoozing",
    "Online",
    "Online"
  ], g = /* @__PURE__ */ x(() => e(d) ? e(d).gameextrainfo ? "Playing " + e(d).gameextrainfo : e(d).personastate > 0 ? p[e(d).personastate] : e(d).lastlogoff ? "Last online " + Gr(e(d).lastlogoff * 1e3).toLowerCase() : "Offline" : ""), _ = /* @__PURE__ */ x(() => !!(e(d) && (e(d).personastate > 0 || e(d).gameextrainfo))), y = /* @__PURE__ */ x(() => e(o).has && !(e(o).hidden || []).includes("top") && (e(o).showcase || []).length), b = (Y) => c.games.find((V) => V.id === String(Y)) || { id: String(Y), name: "" }, T = (Y) => c.games.some((V) => V.id === String(Y)), q = /* @__PURE__ */ x(() => (e(o).showcase || []).filter(T)), I = /* @__PURE__ */ x(() => e(d)?.gameextrainfo && c.games.find((Y) => Y.name.toLowerCase() === e(d).gameextrainfo.toLowerCase())), L = /* @__PURE__ */ x(() => e(o).banner || { mode: "default" });
  var O = __(), J = i(O);
  {
    var ne = (Y) => {
      var V = a_(), re = i(V);
      ge(re, { name: "back", size: 15 }), k("click", V, function(...se) {
        yr?.apply(this, se);
      }), v(Y, V);
    };
    S(J, (Y) => {
      c.settings.navigationLayout !== "left" && Y(ne);
    });
  }
  var R = n(J, 2);
  {
    var P = (Y) => {
      var V = s_();
      v(Y, V);
    }, N = (Y) => {
      var V = r_(), re = n(Te(V), 2);
      k("click", re, r), v(Y, V);
    }, M = (Y) => {
      var V = g_(), re = Te(V);
      {
        const X = (Se) => {
          var be = l_(), pe = Te(be), Q = i(pe);
          {
            var j = (we) => {
              var B = n_(), ae = Te(B);
              let Z;
              var W = n(ae), ve = C(W, !0);
              z(() => {
                Z = Be(ae, 1, "dot svelte-8f9rf5", null, Z, { on: e(_) }), w(ve, e(g));
              }), v(we, B);
            };
            S(Q, (we) => {
              e(d) && we(j);
            });
          }
          var A = n(pe, 2);
          {
            var ie = (we) => {
              var B = i_(), ae = n(i(B), 1, !0);
              z(() => w(ae, e(o).discord)), k("click", B, () => Ee("app:copyText", e(o).discord).then(() => mt("Discord name copied."))), v(we, B);
            };
            S(A, (we) => {
              e(o).discord && we(ie);
            });
          }
          v(Se, be);
        }, H = (Se) => {
          var be = c_(), pe = Te(be);
          {
            var Q = (ie) => {
              var we = o_(), B = i(we);
              ge(B, { name: "library", size: 16 }), k("click", we, () => Aa(e(I).id)), v(ie, we);
            };
            S(pe, (ie) => {
              e(I) && ie(Q);
            });
          }
          var j = n(pe, 2);
          {
            var A = (ie) => {
              var we = v_(), B = i(we);
              ge(B, { name: "ext", size: 16 }), k("click", we, () => Ee("app:openUrl", e(d).profileurl)), v(ie, we);
            };
            S(j, (ie) => {
              e(d) && e(d).profileurl && ie(A);
            });
          }
          v(Se, be);
        };
        let G = /* @__PURE__ */ x(() => e(s).level || e(o).level || 0), F = /* @__PURE__ */ x(() => e(o).tagline || ""), U = /* @__PURE__ */ x(() => e(o).has ? "Haze profile" : "Steam profile"), de = /* @__PURE__ */ x(() => e(o).bannerUrl || ""), ye = /* @__PURE__ */ x(() => e(y) ? b(e(o).showcase[0]) : null);
        _v(re, {
          get name() {
            return e(f);
          },
          get avatar() {
            return e(h);
          },
          get level() {
            return e(G);
          },
          get tagline() {
            return e(F);
          },
          get eyebrow() {
            return e(U);
          },
          get banner() {
            return e(L);
          },
          get bannerImage() {
            return e(de);
          },
          get fav() {
            return e(ye);
          },
          meta: X,
          acts: H,
          $$slots: { meta: !0, acts: !0 }
        });
      }
      var se = n(re, 2);
      {
        var $ = (X) => {
          var H = d_(), G = i(H), F = C(G);
          z(() => w(F, `${e(f) ?? ""} has not set up a Haze profile yet.`)), v(X, H);
        };
        S(se, (X) => {
          e(o).has || X($);
        });
      }
      var E = n(se, 2);
      {
        var D = (X) => {
          var H = m_(), G = Te(H), F = n(i(G));
          {
            var U = (ye) => {
              var Se = u_();
              let be;
              var pe = i(Se);
              ge(pe, { name: "library", size: 14 });
              var Q = n(pe);
              z(() => {
                be = Be(Se, 1, "btn sm svelte-8f9rf5", null, be, { primary: e(l) }), Le(Se, "aria-pressed", e(l)), w(Q, `In your library · ${e(q).length ?? ""}`);
              }), k("click", Se, () => m(l, !e(l))), v(ye, Se);
            };
            S(F, (ye) => {
              e(q).length && ye(U);
            });
          }
          At(G, (ye) => va?.(ye));
          var de = n(G, 2);
          We(de, 21, () => e(o).showcase, yt, (ye, Se, be) => {
            var pe = Kt(), Q = Te(pe);
            {
              var j = (ie) => {
                var we = p_();
                let B;
                var ae = i(we), Z = i(ae);
                {
                  let fe = /* @__PURE__ */ x(() => b(e(Se)));
                  Ra(Z, {
                    get g() {
                      return e(fe);
                    },
                    kind: "capsule"
                  });
                }
                var W = n(Z);
                W.textContent = be + 1;
                var ve = n(ae, 2);
                {
                  var me = (fe) => {
                    var oe = f_(), Ce = C(oe, !0);
                    z((Ue) => w(Ce, Ue), [() => b(e(Se)).name]), v(fe, oe);
                  }, Me = /* @__PURE__ */ x(() => b(e(Se)).name);
                  S(ve, (fe) => {
                    e(Me) && fe(me);
                  });
                }
                var le = n(ve, 2);
                {
                  var ze = (fe) => {
                    var oe = h_();
                    v(fe, oe);
                  }, Oe = /* @__PURE__ */ x(() => T(e(Se)));
                  S(le, (fe) => {
                    e(Oe) && fe(ze);
                  });
                }
                z(
                  (fe, oe, Ce, Ue) => {
                    B = Be(we, 1, "pc svelte-8f9rf5", null, B, { dead: fe }), we.disabled = oe, Le(we, "aria-label", Ce), Le(we, "title", Ue);
                  },
                  [
                    () => !T(e(Se)),
                    () => !T(e(Se)),
                    () => b(e(Se)).name || "Top game " + (be + 1),
                    () => b(e(Se)).name
                  ]
                ), k("click", we, () => T(e(Se)) && Aa(e(Se))), v(ie, we);
              }, A = /* @__PURE__ */ x(() => !e(l) || T(e(Se)));
              S(Q, (ie) => {
                e(A) && ie(j);
              });
            }
            v(ye, pe);
          }), At(de, (ye) => va?.(ye)), v(X, H);
        };
        S(E, (X) => {
          e(y) && X(D);
        });
      }
      v(Y, V);
    };
    S(R, (Y) => {
      e(s) === void 0 ? Y(P) : !e(s) || !e(s).ok ? Y(N, 1) : Y(M, -1);
    });
  }
  z(() => xt(O, e(o).accent ? "--glow:" + e(o).accent + ";" : "")), v(a, O), Mt();
}
Nt(["click"]);
const Bi = [
  {
    id: "default",
    name: "Default look",
    group: "main",
    text: "Neutral dark surfaces with white controls.",
    prev: { bg: "#101114", rail: "#151619", card: "#222328", accent: "#f1f1f3", play: "#f1f1f3" }
  },
  {
    id: "purple",
    name: "Original purple and blue",
    group: "main",
    text: "The first look of the new Haze, with a purple and blue glow.",
    prev: { bg: "linear-gradient(160deg, #07080c, #1b1f3d)", rail: "#0c0e14", card: "#1f2347", accent: "#7c8cff", play: "#7c8cff" }
  },
  {
    id: "discord",
    name: "Discord",
    group: "main",
    text: "Blurple and charcoal, like the Discord app, with Discord green for Play.",
    prev: { bg: "#313338", rail: "#1e1f22", card: "#2b2d31", accent: "#5865f2", play: "#23a55a" }
  },
  {
    id: "xmas",
    name: "Christmas",
    group: "limited",
    menu: !0,
    text: "Red and white, with a red and white logo and snow drifting down.",
    prev: { bg: "linear-gradient(170deg, #4a0d1c, #c1121f 62%, #f3c9ce)", rail: "#36081a", card: "#a31a30", accent: "#ffffff", play: "#ffffff" }
  },
  {
    id: "gta6",
    name: "GTA 6",
    group: "limited",
    text: "A sunset mix of pink, purple and plum. Ending early: it is available until 27 November 2026.",
    prev: { bg: "linear-gradient(170deg, #2b2252, #5D549C 55%, #7E3A63)", rail: "#20183e", card: "#6F70A2", accent: "#EB9998", play: "#EB9998" }
  }
], y_ = [["main", "Always available"], ["limited", "Limited time"]];
var w_ = /* @__PURE__ */ u('<span class="tick svelte-cup5bp" aria-hidden="true"><!></span>'), k_ = /* @__PURE__ */ u("<span> </span>"), x_ = /* @__PURE__ */ u('<div class="tmenu glass svelte-cup5bp" role="menu"><button role="menuitemcheckbox" class="svelte-cup5bp"><span><!></span>Snow</button></div>'), S_ = /* @__PURE__ */ u('<button aria-haspopup="menu"><svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor"><circle cx="3" cy="8" r="1.5"></circle><circle cx="8" cy="8" r="1.5"></circle><circle cx="13" cy="8" r="1.5"></circle></svg></button> <!>', 1), M_ = /* @__PURE__ */ u('<div class="tw svelte-cup5bp"><button role="radio"><span class="mini svelte-cup5bp"><i class="rail svelte-cup5bp"><u class="svelte-cup5bp"></u><u class="svelte-cup5bp"></u><u class="svelte-cup5bp"></u></i> <i class="main svelte-cup5bp"><em class="top svelte-cup5bp"></em><em class="c1 svelte-cup5bp"></em><em class="c2 svelte-cup5bp"></em><em class="play svelte-cup5bp"></em></i> <!></span> <span class="meta svelte-cup5bp"><b class="svelte-cup5bp"> </b><!></span> <small class="svelte-cup5bp"> </small></button> <!></div>'), z_ = /* @__PURE__ */ u('<div class="gl svelte-cup5bp"> </div> <div class="grid svelte-cup5bp"></div>', 1), C_ = /* @__PURE__ */ u('<div role="radiogroup" aria-label="Theme"></div>');
function E_(a, t) {
  St(t, !0);
  let s = pt(t, "cur", 3, "default"), r = pt(t, "snow", 3, !0), l = pt(t, "locked", 3, !1), o = /* @__PURE__ */ K("");
  const d = (_) => {
    e(o) && !_.target.closest(".tw") && m(o, "");
  }, f = /* @__PURE__ */ x(() => y_.map(([_, y]) => ({
    id: _,
    label: y,
    items: Bi.filter((b) => b.group === _ && nu(b.id))
  })).filter((_) => _.items.length)), h = (_) => s() === _.id ? "In use" : vr(_.id) ? "" : ci(_.id).note;
  var p = C_();
  Tt("pointerdown", Za, d), Tt("keydown", Za, (_) => _.key === "Escape" && m(o, ""));
  let g;
  We(p, 21, () => e(f), yt, (_, y) => {
    var b = z_(), T = Te(b), q = C(T, !0), I = n(T, 2);
    We(I, 21, () => e(y).items, (L) => L.id, (L, O) => {
      var J = M_(), ne = i(J);
      let R;
      var P = i(ne), N = i(P), M = i(N), Y = n(N, 2), V = i(Y), re = n(V), se = n(re), $ = n(se), E = n(Y, 2);
      {
        var D = (j) => {
          var A = w_(), ie = i(A);
          ge(ie, { name: "check", size: 13, stroke: 3 }), v(j, A);
        };
        S(E, (j) => {
          s() === e(O).id && j(D);
        });
      }
      var X = n(P, 2), H = i(X), G = C(H, !0), F = n(H);
      {
        var U = (j) => {
          var A = k_();
          let ie;
          var we = C(A, !0);
          z(
            (B) => {
              ie = Be(A, 1, "pill svelte-cup5bp", null, ie, { use: s() === e(O).id }), w(we, B);
            },
            [() => h(e(O))]
          ), v(j, A);
        }, de = /* @__PURE__ */ x(() => h(e(O)));
        S(F, (j) => {
          e(de) && j(U);
        });
      }
      var ye = n(X, 2), Se = C(ye, !0), be = n(ne, 2);
      {
        var pe = (j) => {
          var A = S_(), ie = Te(A);
          let we;
          var B = n(ie, 2);
          {
            var ae = (Z) => {
              var W = x_(), ve = i(W), me = i(ve);
              let Me;
              var le = i(me);
              {
                var ze = (Oe) => {
                  ge(Oe, { name: "check", size: 13, stroke: 3 });
                };
                S(le, (Oe) => {
                  r() && Oe(ze);
                });
              }
              z(() => {
                Le(ve, "aria-checked", r()), Me = Be(me, 1, "cb svelte-cup5bp", null, Me, { on: r() });
              }), k("click", ve, () => t.onsnow && t.onsnow(!r())), v(Z, W);
            };
            S(B, (Z) => {
              e(o) === e(O).id && Z(ae);
            });
          }
          z(() => {
            we = Be(ie, 1, "dots svelte-cup5bp", null, we, { shift: s() === e(O).id }), Le(ie, "aria-label", `${e(O).name ?? ""} options`), Le(ie, "aria-expanded", e(o) === e(O).id);
          }), k("click", ie, (Z) => {
            Z.stopPropagation(), m(o, e(o) === e(O).id ? "" : e(O).id, !0);
          }), v(j, A);
        }, Q = /* @__PURE__ */ x(() => e(O).menu && vr(e(O).id) && !l());
        S(be, (j) => {
          e(Q) && j(pe);
        });
      }
      z(
        (j, A, ie) => {
          R = Be(ne, 1, "tc svelte-cup5bp", null, R, { on: s() === e(O).id, locked: j }), Le(ne, "aria-checked", s() === e(O).id), ne.disabled = A, xt(P, `background:${e(O).prev.bg ?? ""}`), xt(N, `background:${e(O).prev.rail ?? ""}`), xt(M, `background:${e(O).prev.accent ?? ""}`), xt(V, `background:${e(O).prev.card ?? ""}`), xt(re, `background:${e(O).prev.card ?? ""}`), xt(se, `background:${e(O).prev.card ?? ""}`), xt($, `background:${e(O).prev.play ?? ""}`), w(G, e(O).name), w(Se, ie);
        },
        [
          () => !vr(e(O).id),
          () => !vr(e(O).id) || l(),
          () => ci(e(O).id).text || e(O).text
        ]
      ), k("click", ne, () => t.onpick && t.onpick(e(O).id)), v(L, J);
    }), z(() => w(q, e(y).label)), v(_, b);
  }), z(() => g = Be(p, 1, "tp svelte-cup5bp", null, g, { locked: l() })), v(a, p), Mt();
}
Nt(["click"]);
var A_ = /* @__PURE__ */ u("<button> </button>"), T_ = /* @__PURE__ */ u('<div class="wall svelte-wlt8gr"></div>'), I_ = /* @__PURE__ */ u('<img alt="" class="svelte-wlt8gr"/>'), L_ = /* @__PURE__ */ u('<img src="/icon.png" alt="" class="svelte-wlt8gr"/>'), P_ = /* @__PURE__ */ u('<div><!><span class="svelte-wlt8gr"> </span></div>'), q_ = /* @__PURE__ */ u('<h1 class="svelte-wlt8gr"> </h1>'), H_ = /* @__PURE__ */ u('<div class="heroart svelte-wlt8gr"><!></div>'), D_ = /* @__PURE__ */ u('<div class="hero svelte-wlt8gr"><!> <div class="veil svelte-wlt8gr"></div><div class="herotext svelte-wlt8gr"><small class="svelte-wlt8gr"> </small><strong class="svelte-wlt8gr"> </strong><div class="heroactions svelte-wlt8gr"><span class="play svelte-wlt8gr"><!> Play</span><span class="details svelte-wlt8gr">Details</span></div></div></div>'), N_ = /* @__PURE__ */ u('<div class="tile svelte-wlt8gr"><small class="svelte-wlt8gr"> </small><b class="svelte-wlt8gr"> </b></div>'), O_ = /* @__PURE__ */ u('<div class="tiles svelte-wlt8gr"></div>'), j_ = /* @__PURE__ */ u('<h2 class="svelte-wlt8gr">Recently played</h2>'), R_ = /* @__PURE__ */ u("<!> <!> <!>", 1), F_ = /* @__PURE__ */ u('<div class="libtools svelte-wlt8gr"><span class="svelte-wlt8gr">Search your library</span><span class="svelte-wlt8gr">All games</span></div>'), B_ = /* @__PURE__ */ u('<div class="svelte-wlt8gr"> <i class="svelte-wlt8gr"></i></div>'), W_ = /* @__PURE__ */ u('<h2 class="svelte-wlt8gr"> </h2><div class="settings svelte-wlt8gr"></div>', 1), U_ = /* @__PURE__ */ u('<div class="svelte-wlt8gr"><div class="cover svelte-wlt8gr"><!></div><b class="svelte-wlt8gr"> </b><small class="svelte-wlt8gr"> </small></div>'), G_ = /* @__PURE__ */ u('<div class="covers svelte-wlt8gr"></div>'), Y_ = /* @__PURE__ */ u('<div class="preview svelte-wlt8gr"><div class="tools svelte-wlt8gr"><div class="svelte-wlt8gr"><b>Live preview</b><small class="svelte-wlt8gr">Changes update as you edit</small></div> <nav aria-label="Preview page" class="svelte-wlt8gr"></nav></div> <div class="viewport svelte-wlt8gr"><div><!> <aside class="svelte-wlt8gr"><div class="logo svelte-wlt8gr"><!></div> <!></aside> <div class="chrome svelte-wlt8gr"><!><!><span class="avatar svelte-wlt8gr"></span><span class="window svelte-wlt8gr">− &nbsp; ×</span></div> <div class="content svelte-wlt8gr"><!> <!> <!></div></div></div></div>');
function V_(a, t) {
  St(t, !0);
  let s = pt(t, "tokens", 19, () => ({})), r = pt(t, "base", 3, ""), l = pt(t, "logo", 3, ""), o = pt(t, "background", 3, ""), d = pt(t, "dim", 3, 30), f = pt(t, "blur", 3, 0), h = pt(t, "hiddenSidebar", 19, () => []), p = pt(t, "hiddenHome", 19, () => []), g = /* @__PURE__ */ K(0), _ = /* @__PURE__ */ K("home");
  const y = /* @__PURE__ */ x(() => e(g) / 960), b = /* @__PURE__ */ x(() => Object.entries(s()).map(([j, A]) => j + ":" + A).join(";")), T = /* @__PURE__ */ x(() => c.games.filter((j) => !c.hidden.includes(j.id)).slice(0, 8)), q = /* @__PURE__ */ x(() => e(T)[0]), I = [
    ["home", "Home", "home"],
    ["library", "Library", "library"],
    ["news", "News", "news"],
    ["downloads", "Downloads", "download"],
    ["customise", "Customise", "sliders"],
    ["settings", "Settings", "cog"]
  ];
  var L = Y_(), O = i(L), J = n(i(O), 2);
  We(
    J,
    20,
    () => [
      ["home", "Home"],
      ["library", "Library"],
      ["settings", "Settings"]
    ],
    yt,
    (j, A) => {
      var ie = /* @__PURE__ */ x(() => Ca(A, 2));
      let we = () => e(ie)[0], B = () => e(ie)[1];
      var ae = A_();
      let Z;
      var W = C(ae, !0);
      z(() => {
        Le(ae, "aria-pressed", e(_) === we()), Z = Be(ae, 1, "svelte-wlt8gr", null, Z, { active: e(_) === we() }), w(W, B());
      }), k("click", ae, () => m(_, we(), !0)), v(j, ae);
    }
  );
  var ne = n(O, 2), R = i(ne), P = i(R);
  {
    var N = (j) => {
      var A = T_();
      z(() => xt(A, "background-image:linear-gradient(rgba(0,0,0," + d() / 100 + "),rgba(0,0,0," + d() / 100 + ')),url("' + o() + '");filter:blur(' + f() + "px)")), v(j, A);
    };
    S(P, (j) => {
      o() && j(N);
    });
  }
  var M = n(P, 2), Y = i(M), V = i(Y);
  {
    var re = (j) => {
      var A = I_();
      z(() => Le(A, "src", l())), v(j, A);
    }, se = (j) => {
      var A = L_();
      v(j, A);
    };
    S(V, (j) => {
      l() ? j(re) : j(se, -1);
    });
  }
  var $ = n(Y, 2);
  We($, 17, () => I.filter(([j]) => !h().includes(j)), yt, (j, A) => {
    var ie = /* @__PURE__ */ x(() => Ca(e(A), 3));
    let we = () => e(ie)[0], B = () => e(ie)[1], ae = () => e(ie)[2];
    var Z = P_();
    let W;
    var ve = i(Z);
    ge(ve, {
      get name() {
        return ae();
      },
      size: 17
    });
    var me = n(ve), Me = C(me, !0);
    z(() => {
      W = Be(Z, 1, "railitem svelte-wlt8gr", null, W, { selected: e(_) === we() }), Le(Z, "title", B()), w(Me, B());
    }), v(j, Z);
  });
  var E = n(M, 2), D = i(E);
  ge(D, { name: "search", size: 18 });
  var X = n(D);
  ge(X, { name: "bell", size: 18 });
  var H = n(E, 2), G = i(H);
  {
    var F = (j) => {
      var A = q_(), ie = C(A, !0);
      z(() => w(ie, e(_) === "library" ? "Library" : "Settings")), v(j, A);
    };
    S(G, (j) => {
      e(_) !== "home" && j(F);
    });
  }
  var U = n(G, 2);
  {
    var de = (j) => {
      var A = R_(), ie = Te(A);
      {
        var we = (le) => {
          var ze = D_(), Oe = i(ze);
          {
            var fe = (_e) => {
              var ee = H_(), ke = i(ee);
              Ra(ke, {
                get g() {
                  return e(q);
                },
                kind: "hero"
              }), v(_e, ee);
            };
            S(Oe, (_e) => {
              e(q) && _e(fe);
            });
          }
          var oe = n(Oe, 3), Ce = i(oe), Ue = C(Ce, !0), De = n(Ce), $e = C(De, !0), Ze = n(De), Xe = i(Ze), dt = i(Xe);
          ge(dt, { name: "play", size: 17 }), z(() => {
            w(Ue, e(q)?.lastPlayed ? "CONTINUE PLAYING" : "IN YOUR LIBRARY"), w($e, e(q)?.name || "Your library");
          }), v(le, ze);
        }, B = /* @__PURE__ */ x(() => !p().includes("hero"));
        S(ie, (le) => {
          e(B) && le(we);
        });
      }
      var ae = n(ie, 2);
      {
        var Z = (le) => {
          var ze = O_();
          We(
            ze,
            21,
            () => [
              ["Games in library", c.games.length],
              ["Installed", c.games.filter((Oe) => Oe.installed).length],
              ["Hours played", "—"],
              ["Favorites", c.favorites.length]
            ],
            yt,
            (Oe, fe) => {
              var oe = /* @__PURE__ */ x(() => Ca(e(fe), 2));
              let Ce = () => e(oe)[0], Ue = () => e(oe)[1];
              var De = N_(), $e = i(De), Ze = C($e, !0), Xe = n($e), dt = C(Xe, !0);
              z(() => {
                w(Ze, Ce()), w(dt, Ue());
              }), v(Oe, De);
            }
          ), v(le, ze);
        }, W = /* @__PURE__ */ x(() => !p().includes("stats"));
        S(ae, (le) => {
          e(W) && le(Z);
        });
      }
      var ve = n(ae, 2);
      {
        var me = (le) => {
          var ze = j_();
          v(le, ze);
        }, Me = /* @__PURE__ */ x(() => !p().includes("recent"));
        S(ve, (le) => {
          e(Me) && le(me);
        });
      }
      v(j, A);
    }, ye = (j) => {
      var A = F_();
      v(j, A);
    }, Se = (j) => {
      var A = Kt(), ie = Te(A);
      We(
        ie,
        16,
        () => [
          ["Appearance", "Theme", "Interface size", "Reduce motion"],
          ["General", "Notifications", "Startup"]
        ],
        yt,
        (we, B) => {
          var ae = W_(), Z = Te(ae), W = C(Z, !0), ve = n(Z);
          We(ve, 21, () => B.slice(1), yt, (me, Me) => {
            var le = B_(), ze = i(le);
            z(() => w(ze, e(Me))), v(me, le);
          }), z(() => w(W, B[0])), v(we, ae);
        }
      ), v(j, A);
    };
    S(U, (j) => {
      e(_) === "home" ? j(de) : e(_) === "library" ? j(ye, 1) : j(Se, -1);
    });
  }
  var be = n(U, 2);
  {
    var pe = (j) => {
      var A = G_();
      We(A, 21, () => e(T).slice(0, e(_) === "library" ? 8 : 5), (ie) => ie.id, (ie, we) => {
        var B = U_(), ae = i(B), Z = i(ae);
        Ra(Z, {
          get g() {
            return e(we);
          }
        });
        var W = n(ae), ve = C(W, !0), me = n(W), Me = C(me, !0);
        z(() => {
          w(ve, e(we).name), w(Me, e(we).installed ? "Installed" : "Not installed");
        }), v(ie, B);
      }), v(j, A);
    }, Q = /* @__PURE__ */ x(() => e(_) === "library" || e(_) === "home" && !p().includes("recent"));
    S(be, (j) => {
      e(Q) && j(pe);
    });
  }
  z(() => {
    Be(R, 1, "screen preview-theme-" + (r() || "default"), "svelte-wlt8gr"), xt(R, e(b) + ";transform:scale(" + e(y) + ")"), Le(R, "aria-label", "Preview of " + e(_));
  }), vd(ne, "clientWidth", (j) => m(g, j)), v(a, L), Mt();
}
Nt(["click"]);
var $_ = /* @__PURE__ */ u('<button class="drop svelte-1owyl5x"><!><b>Choose a picture</b><span class="muted">JPEG or PNG</span></button>'), K_ = /* @__PURE__ */ u('<div class="ctl svelte-1owyl5x"><span class="muted">Zoom</span><input type="range" min="1" max="3" step="0.01" class="svelte-1owyl5x"/><button class="btn sm">Different picture</button></div> <div class="muted hint svelte-1owyl5x">Drag the picture to move it.</div>', 1), X_ = /* @__PURE__ */ u('<div class="err svelte-1owyl5x"> </div>'), Z_ = /* @__PURE__ */ u('<div class="back svelte-1owyl5x" role="presentation"><div class="dlg glass svelte-1owyl5x" role="dialog" tabindex="-1"><h2 class="svelte-1owyl5x"> </h2> <div role="presentation"><canvas style="width:100%;height:100%"></canvas> <!></div> <!> <!> <input type="file" accept="image/png,image/jpeg,image/webp,image/gif" hidden=""/> <div class="row svelte-1owyl5x"><button class="btn">Cancel</button><button class="btn primary">Use this picture</button></div></div></div>');
function ql(a, t) {
  St(t, !0);
  let s = pt(t, "title", 3, "Choose a picture"), r = pt(t, "ratio", 3, 1), l = pt(t, "outW", 3, 256), o = pt(t, "outH", 3, 256), d = pt(t, "round", 3, !1), f = pt(t, "format", 3, "image/jpeg");
  const h = /* @__PURE__ */ x(() => r() >= 2 ? 560 : 380), p = /* @__PURE__ */ x(() => e(h) / r());
  let g = /* @__PURE__ */ K(null), _ = /* @__PURE__ */ K(1), y = /* @__PURE__ */ K(0), b = /* @__PURE__ */ K(0), T = /* @__PURE__ */ K(void 0), q = /* @__PURE__ */ K(""), I = /* @__PURE__ */ K(void 0), L = null;
  const O = /* @__PURE__ */ x(() => e(g) ? Math.max(e(h) / e(g).naturalWidth, e(p) / e(g).naturalHeight) : 1);
  function J(j) {
    if (m(q, ""), !j) return;
    if (!/^image\//.test(j.type)) {
      m(q, "That is not a picture.");
      return;
    }
    if (j.size > 12 * 1024 * 1024) {
      m(q, "That picture is too large (12 MB at most).");
      return;
    }
    const A = new FileReader();
    A.onload = () => {
      const ie = new Image();
      ie.onload = () => {
        m(g, ie, !0), m(_, 1), m(y, 0), m(b, 0);
      }, ie.onerror = () => {
        m(q, "That picture could not be opened.");
      }, ie.src = A.result;
    }, A.readAsDataURL(j);
  }
  const ne = () => {
    if (!e(g)) return;
    const j = Math.max(0, (e(g).naturalWidth * e(O) * e(_) - e(h)) / 2), A = Math.max(0, (e(g).naturalHeight * e(O) * e(_) - e(p)) / 2);
    m(y, Math.max(-j, Math.min(j, e(y))), !0), m(b, Math.max(-A, Math.min(A, e(b))), !0);
  };
  function R(j, A, ie, we) {
    const B = j.getContext("2d");
    if (B.fillStyle = "#10121a", B.fillRect(0, 0, A, ie), !e(g)) return;
    const ae = e(O) * e(_) * we, Z = e(g).naturalWidth * ae, W = e(g).naturalHeight * ae;
    B.imageSmoothingQuality = "high", B.drawImage(e(g), (A - Z) / 2 + e(y) * we, (ie - W) / 2 + e(b) * we, Z, W);
  }
  qt(() => {
    e(_), ne(), e(T) && (e(T).width = e(h) * 2, e(T).height = e(p) * 2, R(e(T), e(h) * 2, e(p) * 2, 2));
  });
  const P = (j) => {
    e(g) && (L = { x: j.clientX, y: j.clientY, ox: e(y), oy: e(b) }, j.currentTarget.setPointerCapture(j.pointerId));
  }, N = (j) => {
    L && (m(y, L.ox + j.clientX - L.x), m(b, L.oy + j.clientY - L.y), ne(), e(T) && R(e(T), e(h) * 2, e(p) * 2, 2));
  }, M = () => {
    L = null;
  };
  function Y() {
    const j = document.createElement("canvas");
    j.width = l(), j.height = o(), R(j, l(), o(), l() / e(h)), t.onsave && t.onsave(j.toDataURL(f(), 0.88));
  }
  var V = Z_(), re = i(V), se = i(re), $ = C(se, !0), E = n(se, 2);
  let D;
  var X = i(E);
  Xt(X, (j) => m(T, j), () => e(T));
  var H = n(X, 2);
  {
    var G = (j) => {
      var A = $_(), ie = i(A);
      ge(ie, { name: "plus", size: 26 }), k("click", A, () => e(I).click()), v(j, A);
    };
    S(H, (j) => {
      e(g) || j(G);
    });
  }
  var F = n(E, 2);
  {
    var U = (j) => {
      var A = K_(), ie = Te(A), we = n(i(ie)), B = n(we);
      ca(we, () => e(_), (ae) => m(_, ae)), k("click", B, () => e(I).click()), v(j, A);
    };
    S(F, (j) => {
      e(g) && j(U);
    });
  }
  var de = n(F, 2);
  {
    var ye = (j) => {
      var A = X_(), ie = C(A, !0);
      z(() => w(ie, e(q))), v(j, A);
    };
    S(de, (j) => {
      e(q) && j(ye);
    });
  }
  var Se = n(de, 2);
  Xt(Se, (j) => m(I, j), () => e(I));
  var be = n(Se, 2), pe = i(be), Q = n(pe);
  At(V, (j, A) => Vs?.(j, A), () => t.onclose), z(() => {
    Le(re, "aria-label", s()), w($, s()), D = Be(E, 1, "frame svelte-1owyl5x", null, D, { round: d() }), xt(E, `width:${e(h) ?? ""}px;height:${e(p) ?? ""}px;max-width:100%`), Q.disabled = !e(g);
  }), k("click", V, function(...j) {
    t.onclose?.apply(this, j);
  }), k("click", re, (j) => j.stopPropagation()), k("keydown", re, () => {
  }), k("pointerdown", E, P), k("pointermove", E, N), k("pointerup", E, M), Tt("pointercancel", E, M), k("change", Se, (j) => J(j.currentTarget.files[0])), k("click", pe, function(...j) {
    t.onclose?.apply(this, j);
  }), k("click", Q, Y), jt(1, re, () => Ys, () => ({ start: 0.94, duration: 380, easing: ja })), jt(3, V, () => Oa, () => ({ duration: 200 })), v(a, V), Mt();
}
Nt([
  "click",
  "keydown",
  "pointerdown",
  "pointermove",
  "pointerup",
  "change"
]);
var Hl = /* @__PURE__ */ u("<option> </option>"), J_ = /* @__PURE__ */ u(`<div class="muted sm svelte-1yg81ol">The colours are the theme's own, so the Colours below are locked. Corners, font, pictures, layout and CSS (without colours) still apply. Choose None to pick your own colours.</div>`), Q_ = /* @__PURE__ */ u('<span class="lk svelte-1yg81ol">Locked by the theme</span>'), eb = /* @__PURE__ */ u('<button class="btn sm svelte-1yg81ol"> </button>'), tb = /* @__PURE__ */ u('<div class="row svelte-1yg81ol"></div>'), ab = /* @__PURE__ */ u('<label class="cp svelte-1yg81ol"><input type="color" class="svelte-1yg81ol"/> </label>'), sb = /* @__PURE__ */ u('<div class="cg svelte-1yg81ol"><label class="cp svelte-1yg81ol"><input type="color" class="svelte-1yg81ol"/>Fade to</label><label class="sl svelte-1yg81ol">Angle<input type="range" min="0" max="360" class="svelte-1yg81ol"/></label></div>'), Dl = /* @__PURE__ */ u('<img alt="" class="svelte-1yg81ol"/>'), rb = /* @__PURE__ */ u('<span class="muted">Haze logo</span>'), Nl = /* @__PURE__ */ u('<button class="lnk svelte-1yg81ol">Remove</button>'), nb = /* @__PURE__ */ u('<span class="muted">Background</span>'), ib = /* @__PURE__ */ u('<label class="sl svelte-1yg81ol">Darken<input type="range" min="0" max="80" class="svelte-1yg81ol"/><span class="svelte-1yg81ol"> </span></label><label class="sl svelte-1yg81ol">Blur<input type="range" min="0" max="24" class="svelte-1yg81ol"/><span class="svelte-1yg81ol"> </span></label>', 1), Ol = /* @__PURE__ */ u('<label class="row2 svelte-1yg81ol"><!> </label>'), lb = /* @__PURE__ */ u('<button class="lnk svelte-1yg81ol">Use my own cover size</button>'), ob = /* @__PURE__ */ u('<div class="bad svelte-1yg81ol"> </div>'), vb = /* @__PURE__ */ u('<div class="muted sm svelte-1yg81ol"> </div>'), cb = /* @__PURE__ */ u('<section class="card svelte-1yg81ol"><!><!></section>'), db = /* @__PURE__ */ u('<div class="cols svelte-1yg81ol"><div class="col svelte-1yg81ol"><section class="card svelte-1yg81ol"><h3 class="svelte-1yg81ol">About</h3> <label class="svelte-1yg81ol">Name<input class="txt svelte-1yg81ol" maxlength="40" placeholder="My look"/></label> <label class="svelte-1yg81ol">Your name<input class="txt svelte-1yg81ol" maxlength="40" placeholder="Shown with the module"/></label> <label class="svelte-1yg81ol">What it does<input class="txt svelte-1yg81ol" maxlength="200" placeholder="A short line"/></label></section> <section class="card svelte-1yg81ol"><h3 class="svelte-1yg81ol">Theme</h3> <div class="muted sm svelte-1yg81ol">A module replaces the theme you picked. You can include one of the ready-made themes in it, and people who use your module get that theme.</div> <label class="svelte-1yg81ol">Include a theme<select class="txt svelte-1yg81ol"><option>None (the plain look)</option><!></select></label> <!></section> <section><h3 class="svelte-1yg81ol">Colours<!></h3> <!> <div class="cg svelte-1yg81ol"></div> <div class="muted sm svelte-1yg81ol">Everything else (panels, lines, the sidebar, hover colours) is worked out from these five. A light background gives a light theme.</div> <label class="row2 svelte-1yg81ol"><!> Fade the background into a second colour</label> <!></section> <section class="card svelte-1yg81ol"><h3 class="svelte-1yg81ol">Shape and text</h3> <label class="sl svelte-1yg81ol">Corners<input type="range" min="0" max="26" class="svelte-1yg81ol"/><span class="svelte-1yg81ol"> </span></label> <label class="svelte-1yg81ol">Font<select class="txt svelte-1yg81ol"></select></label></section> <section class="card svelte-1yg81ol"><h3 class="svelte-1yg81ol">Pictures</h3> <div class="pics svelte-1yg81ol"><div class="pic svelte-1yg81ol"><div class="pv logo svelte-1yg81ol"><!></div><div class="pb svelte-1yg81ol"><button class="btn sm svelte-1yg81ol"><!> </button><!></div></div> <div class="pic svelte-1yg81ol"><div class="pv bgp svelte-1yg81ol"><!></div><div class="pb svelte-1yg81ol"><button class="btn sm svelte-1yg81ol"><!> </button><!></div></div></div> <!> <div class="muted sm svelte-1yg81ol">PNG, JPEG or WebP. Pictures are kept inside the module.</div></section></div> <div class="col svelte-1yg81ol"><section class="card svelte-1yg81ol"><!></section> <section class="card svelte-1yg81ol"><h3 class="svelte-1yg81ol">What shows</h3> <div class="muted sm svelte-1yg81ol">Turn off the parts of the app you do not use. Settings is always there.</div> <div class="lt svelte-1yg81ol"><b class="svelte-1yg81ol">Sidebar</b><!></div> <div class="lt svelte-1yg81ol"><b class="svelte-1yg81ol">Home page</b><!></div> <label class="sl svelte-1yg81ol">Library cover size<input type="range" min="0" max="260" step="2" class="svelte-1yg81ol"/><span class="svelte-1yg81ol"> </span></label> <!></section> <section class="card svelte-1yg81ol"><h3 class="svelte-1yg81ol">Advanced: your own CSS</h3> <div class="muted sm svelte-1yg81ol">For people who know CSS. It can restyle anything in the app. It cannot run code, load anything from the internet or use fixed or sticky positions, and anything unsafe is removed. Use <code class="svelte-1yg81ol">asset(logo.png)</code> to use a picture from this module.</div> <textarea class="txt code svelte-1yg81ol" rows="7" spellcheck="false"></textarea></section> <!></div></div>'), ub = /* @__PURE__ */ u('<div class="skel" style="height:200px"></div>'), fb = /* @__PURE__ */ u('<div class="ed svelte-1yg81ol"><header class="eh svelte-1yg81ol"><button class="btn sm svelte-1yg81ol"><!>Back</button><div class="grow"><h2 class="svelte-1yg81ol"> </h2><div class="muted">Changes appear in the live preview. Save to apply them.</div></div><button class="btn primary"><!>Save</button></header> <!></div> <!> <!>', 1);
function hb(a, t) {
  St(t, !0);
  let s = pt(t, "id", 3, ""), r = /* @__PURE__ */ K(""), l = /* @__PURE__ */ K(""), o = /* @__PURE__ */ K(""), d = Ut(s()), f = /* @__PURE__ */ K(Ut({
    bg: "#1A1D2A",
    text: "#E9EBF2",
    accent: "#8D99AE",
    accent2: "#A0AABB",
    play: "#3ddc97"
  })), h = /* @__PURE__ */ K(!1), p = /* @__PURE__ */ K("#2b2252"), g = /* @__PURE__ */ K(160), _ = /* @__PURE__ */ K(12), y = /* @__PURE__ */ K(""), b = /* @__PURE__ */ K(""), T = /* @__PURE__ */ K(""), q = /* @__PURE__ */ K(30), I = /* @__PURE__ */ K(0), L = /* @__PURE__ */ K(null), O = /* @__PURE__ */ K(""), J = /* @__PURE__ */ K(Ut([])), ne = /* @__PURE__ */ K(Ut([])), R = /* @__PURE__ */ K(0), P = /* @__PURE__ */ K(""), N = /* @__PURE__ */ K(Ut([])), M = /* @__PURE__ */ K(Ut([])), Y = /* @__PURE__ */ K(!s()), V = /* @__PURE__ */ K(!1), re = 0;
  const se = [["home", "Home"], ["library", "Library"], ["news", "News"]], $ = [
    ["hero", "The big game at the top"],
    ["stats", "The number tiles"],
    ["recent", "Recently played"],
    ["most", "Most played"],
    ["favorites", "Favorites"],
    ["news", "News from your games"]
  ], E = [
    [
      "Midnight",
      {
        bg: "#161b2b",
        text: "#edf1ff",
        accent: "#8aa4ff",
        accent2: "#b1bdff",
        play: "#55d6a0"
      }
    ],
    [
      "Ember",
      {
        bg: "#281319",
        text: "#fff0ec",
        accent: "#ff7463",
        accent2: "#ffad76",
        play: "#f49a52"
      }
    ],
    [
      "Forest",
      {
        bg: "#15241f",
        text: "#e9f6ee",
        accent: "#77d6a5",
        accent2: "#a8e6b2",
        play: "#68c98d"
      }
    ],
    [
      "Paper",
      {
        bg: "#f1eee7",
        text: "#20242b",
        accent: "#586cc7",
        accent2: "#827ad1",
        play: "#4caa86"
      }
    ]
  ], D = /* @__PURE__ */ x(() => Ru(e(f), {
    page: e(h) ? e(p) : "",
    angle: e(g),
    radius: e(_),
    font: e(y)
  })), X = ["--r-xl", "--r-lg", "--r", "--r-sm", "--font"], H = /* @__PURE__ */ x(() => e(
    O
    // with a theme included the colours are the theme's own
  ) ? Object.fromEntries(Object.entries(e(D)).filter(([fe]) => X.includes(fe))) : e(D)), G = (fe) => String(fe || "").replace(/^data:[^,]+,/, ""), F = () => ({
    ...e(b) ? { "assets/logo.png": G(e(b)) } : {},
    ...e(T) ? { "assets/bg.jpg": G(e(T)) } : {}
  }), U = /* @__PURE__ */ x(() => ({
    schema: 1,
    base: e(O),
    id: d || Fu(e(r)) || "my-module",
    name: e(r) || "My module",
    version: "1.0.0",
    author: e(l),
    description: e(o),
    tokens: e(H),
    editor: { ...e(f), radius: e(_), font: e(y) },
    ...e(b) ? { logo: "assets/logo.png" } : {},
    ...e(T) ? {
      background: { image: "assets/bg.jpg", dim: e(q), blur: e(I) }
    } : {},
    layout: {
      sidebar: { hide: e(J) },
      home: { hide: e(ne) },
      ...e(R) ? { library: { coverSize: e(R) } } : {}
    },
    ...e(P).trim() ? { css: e(P) } : {}
  }));
  ga(async () => {
    if (!s()) return;
    const fe = await Ee("modules:get", s()).catch(() => null);
    if (!fe) {
      t.onclose && t.onclose();
      return;
    }
    const oe = fe.manifest, Ce = oe.tokens || {}, Ue = oe.editor || {};
    m(r, oe.name || "", !0), m(l, oe.author || "", !0), m(o, oe.description || "", !0), m(
      f,
      {
        bg: Ue.bg || Ce["--bg"] || e(f).bg,
        text: Ue.text || Ce["--text"] || e(f).text,
        accent: Ue.accent || Ce["--accent"] || e(f).accent,
        accent2: Ue.accent2 || Ce["--accent2"] || e(f).accent2,
        play: Ue.play || Ce["--play"] || e(f).play
      },
      !0
    ), m(_, Ue.radius != null ? Ue.radius : parseInt(Ce["--r"]) || 12, !0), m(y, Ue.font || "", !0);
    const De = String(Ce["--page"] || "").match(/^linear-gradient\(\s*(\d+)deg,\s*#[0-9a-f]{6},\s*(#[0-9a-f]{6})\s*\)$/i);
    De && (m(h, !0), m(g, +De[1]), m(p, De[2], !0)), oe.logo && fe.assets[oe.logo.slice(7)] && m(b, fe.assets[oe.logo.slice(7)], !0), oe.background && fe.assets[oe.background.image.slice(7)] && (m(T, fe.assets[oe.background.image.slice(7)], !0), m(q, oe.background.dim, !0), m(I, oe.background.blur, !0)), m(J, oe.layout && oe.layout.sidebar && oe.layout.sidebar.hide || [], !0), m(ne, oe.layout && oe.layout.home && oe.layout.home.hide || [], !0), m(R, oe.layout && oe.layout.library && oe.layout.library.coverSize || 0, !0), m(P, oe.css || "", !0), m(O, oe.base || "", !0), m(Y, !0);
  }), qt(() => {
    if (!e(Y)) return;
    const fe = JSON.parse(JSON.stringify(e(U))), oe = F();
    clearTimeout(re), re = setTimeout(
      async () => {
        const Ce = await Ee("modules:preview", { manifest: fe, files: oe }).catch(() => null);
        Ce && (m(M, Ce.errors || [], !0), m(N, Ce.warnings || [], !0));
      },
      220
    );
  }), Zr(() => {
    clearTimeout(re);
  });
  const de = (fe, oe) => fe.includes(oe) ? fe.filter((Ce) => Ce !== oe) : [...fe, oe];
  async function ye() {
    m(V, !0);
    const fe = await Ee("modules:save", {
      manifest: JSON.parse(JSON.stringify(e(U))),
      files: F()
    }).catch(() => null);
    if (m(V, !1), !fe || !fe.ok) {
      m(M, fe && fe.errors || ["It could not be saved."], !0);
      return;
    }
    mt("Theme saved."), t.onclose && t.onclose(fe.id);
  }
  const Se = (fe, oe) => {
    m(L, null), m(fe === "logo" ? b : T, oe, !0);
  };
  var be = fb(), pe = Te(be), Q = i(pe), j = i(Q), A = i(j);
  ge(A, { name: "back", size: 15 });
  var ie = n(j), we = i(ie), B = C(we, !0), ae = n(ie), Z = i(ae);
  ge(Z, { name: "check", size: 16, stroke: 3 });
  var W = n(Q, 2);
  {
    var ve = (fe) => {
      var oe = db(), Ce = i(oe), Ue = i(Ce), De = n(i(Ue), 2), $e = n(i(De)), Ze = n(De, 2), Xe = n(i(Ze)), dt = n(Ze, 2), _e = n(i(dt)), ee = n(Ue, 2), ke = n(i(ee), 4), Ge = n(i(ke)), ue = i(Ge);
      ue.value = ue.__value = "";
      var he = n(ue);
      We(he, 17, () => Bi.filter((et) => vr(et.id) && et.id !== "default"), yt, (et, Pt) => {
        var ra = Hl(), ua = C(ra, !0), zt = {};
        z(() => {
          w(ua, e(Pt).name), zt !== (zt = e(Pt).id) && (ra.value = (ra.__value = zt) ?? "");
        }), v(et, ra);
      }), tl(Ge);
      var Ie = n(ke, 2);
      {
        var Pe = (et) => {
          var Pt = J_();
          v(et, Pt);
        };
        S(Ie, (et) => {
          e(O) && et(Pe);
        });
      }
      var ce = n(ee, 2);
      let Re;
      var qe = i(ce), Ae = n(i(qe));
      {
        var Ne = (et) => {
          var Pt = Q_();
          v(et, Pt);
        };
        S(Ae, (et) => {
          e(O) && et(Ne);
        });
      }
      var at = n(qe, 2);
      {
        var Je = (et) => {
          var Pt = tb();
          We(Pt, 21, () => E, yt, (ra, ua) => {
            var zt = /* @__PURE__ */ x(() => Ca(e(ua), 2));
            let ut = () => e(zt)[0], Ht = () => e(zt)[1];
            var na = eb(), Ba = C(na, !0);
            z(() => w(Ba, ut())), k("click", na, () => m(f, { ...Ht() }, !0)), v(ra, na);
          }), v(et, Pt);
        };
        S(at, (et) => {
          e(O) || et(Je);
        });
      }
      var nt = n(at, 2);
      We(
        nt,
        20,
        () => [
          ["bg", "Background"],
          ["text", "Text"],
          ["accent", "Accent"],
          ["accent2", "Second accent"],
          ["play", "Play button"]
        ],
        yt,
        (et, Pt) => {
          var ra = /* @__PURE__ */ x(() => Ca(Pt, 2));
          let ua = () => e(ra)[0], zt = () => e(ra)[1];
          var ut = ab(), Ht = i(ut), na = n(Ht, 1, !0);
          z(() => w(na, zt())), ca(Ht, () => e(f)[ua()], (Ba) => e(f)[ua()] = Ba), v(et, ut);
        }
      );
      var ot = n(nt, 4), ft = i(ot);
      ia(ft, {
        get checked() {
          return e(h);
        },
        onchange: (et) => m(h, et, !0)
      });
      var wt = n(ot, 2);
      {
        var kt = (et) => {
          var Pt = sb(), ra = i(Pt), ua = i(ra), zt = n(ra), ut = n(i(zt));
          ca(ua, () => e(p), (Ht) => m(p, Ht)), ca(ut, () => e(g), (Ht) => m(g, Ht)), v(et, Pt);
        };
        S(wt, (et) => {
          e(h) && et(kt);
        });
      }
      var ht = n(ce, 2), Fe = n(i(ht), 2), tt = n(i(Fe)), Qe = n(tt), it = C(Qe), gt = n(Fe, 2), je = n(i(gt));
      We(je, 21, () => ju, yt, (et, Pt) => {
        var ra = /* @__PURE__ */ x(() => Ca(e(Pt), 2));
        let ua = () => e(ra)[0], zt = () => e(ra)[1];
        var ut = Hl(), Ht = C(ut, !0), na = {};
        z(() => {
          w(Ht, zt()), na !== (na = ua()) && (ut.value = (ut.__value = na) ?? "");
        }), v(et, ut);
      }), tl(je);
      var ct = n(ht, 2), Ke = n(i(ct), 2), vt = i(Ke), st = i(vt), It = i(st);
      {
        var $t = (et) => {
          var Pt = Dl();
          z(() => Le(Pt, "src", e(b))), v(et, Pt);
        }, ta = (et) => {
          var Pt = rb();
          v(et, Pt);
        };
        S(It, (et) => {
          e(b) ? et($t) : et(ta, -1);
        });
      }
      var Ct = n(st), Lt = i(Ct), Rt = i(Lt);
      ge(Rt, { name: "image", size: 15 });
      var Qt = n(Rt, 1, !0), Ft = n(Lt);
      {
        var _t = (et) => {
          var Pt = Nl();
          k("click", Pt, () => m(b, "")), v(et, Pt);
        };
        S(Ft, (et) => {
          e(b) && et(_t);
        });
      }
      var te = n(vt, 2), He = i(te), Ye = i(He);
      {
        var xe = (et) => {
          var Pt = Dl();
          z(() => Le(Pt, "src", e(T))), v(et, Pt);
        }, lt = (et) => {
          var Pt = nb();
          v(et, Pt);
        };
        S(Ye, (et) => {
          e(T) ? et(xe) : et(lt, -1);
        });
      }
      var Ve = n(He), rt = i(Ve), bt = i(rt);
      ge(bt, { name: "image", size: 15 });
      var Et = n(bt, 1, !0), Yt = n(rt);
      {
        var Ot = (et) => {
          var Pt = Nl();
          k("click", Pt, () => m(T, "")), v(et, Pt);
        };
        S(Yt, (et) => {
          e(T) && et(Ot);
        });
      }
      var aa = n(Ke, 2);
      {
        var Zt = (et) => {
          var Pt = ib(), ra = Te(Pt), ua = n(i(ra)), zt = n(ua), ut = C(zt), Ht = n(ra), na = n(i(Ht)), Ba = n(na), Mr = C(Ba);
          z(() => {
            w(ut, `${e(q) ?? ""}%`), w(Mr, `${e(I) ?? ""}px`);
          }), ca(ua, () => e(q), (ys) => m(q, ys)), ca(na, () => e(I), (ys) => m(I, ys)), v(et, Pt);
        };
        S(aa, (et) => {
          e(T) && et(Zt);
        });
      }
      var Gt = n(Ce, 2), sa = i(Gt), la = i(sa);
      V_(la, {
        get tokens() {
          return e(H);
        },
        get base() {
          return e(O);
        },
        get logo() {
          return e(b);
        },
        get background() {
          return e(T);
        },
        get dim() {
          return e(q);
        },
        get blur() {
          return e(I);
        },
        get hiddenSidebar() {
          return e(J);
        },
        get hiddenHome() {
          return e(ne);
        }
      });
      var oa = n(sa, 2), Bt = n(i(oa), 4), Dt = n(i(Bt));
      We(Dt, 17, () => se, yt, (et, Pt) => {
        var ra = /* @__PURE__ */ x(() => Ca(e(Pt), 2));
        let ua = () => e(ra)[0], zt = () => e(ra)[1];
        var ut = Ol(), Ht = i(ut);
        {
          let Ba = /* @__PURE__ */ x(() => !e(J).includes(ua()));
          ia(Ht, {
            get checked() {
              return e(Ba);
            },
            onchange: () => m(J, de(e(J), ua()), !0)
          });
        }
        var na = n(Ht);
        z(() => w(na, ` ${zt() ?? ""}`)), v(et, ut);
      });
      var Vt = n(Bt, 2), Ta = n(i(Vt));
      We(Ta, 17, () => $, yt, (et, Pt) => {
        var ra = /* @__PURE__ */ x(() => Ca(e(Pt), 2));
        let ua = () => e(ra)[0], zt = () => e(ra)[1];
        var ut = Ol(), Ht = i(ut);
        {
          let Ba = /* @__PURE__ */ x(() => !e(ne).includes(ua()));
          ia(Ht, {
            get checked() {
              return e(Ba);
            },
            onchange: () => m(ne, de(e(ne), ua()), !0)
          });
        }
        var na = n(Ht);
        z(() => w(na, ` ${zt() ?? ""}`)), v(et, ut);
      });
      var _a = n(Vt, 2), Fa = n(i(_a)), Ya = n(Fa), Sa = C(Ya, !0), Qa = n(_a, 2);
      {
        var ds = (et) => {
          var Pt = lb();
          k("click", Pt, () => m(R, 0)), v(et, Pt);
        };
        S(Qa, (et) => {
          e(R) && et(ds);
        });
      }
      var Ia = n(oa, 2), pa = n(i(Ia), 4);
      Le(pa, "placeholder", ".btn { letter-spacing: .03em; }");
      var Cs = n(Ia, 2);
      {
        var rs = (et) => {
          var Pt = cb(), ra = i(Pt);
          We(ra, 17, () => e(M), yt, (zt, ut) => {
            var Ht = ob(), na = C(Ht, !0);
            z(() => w(na, e(ut))), v(zt, Ht);
          });
          var ua = n(ra);
          We(ua, 17, () => e(N), yt, (zt, ut) => {
            var Ht = vb(), na = C(Ht, !0);
            z(() => w(na, e(ut))), v(zt, Ht);
          }), v(et, Pt);
        };
        S(Cs, (et) => {
          (e(M).length || e(N).length) && et(rs);
        });
      }
      z(() => {
        Re = Be(ce, 1, "card svelte-1yg81ol", null, Re, { locked: !!e(O) }), nt.inert = !!e(O), ot.inert = !!e(O), w(it, `${e(_) ?? ""}px`), w(Qt, e(b) ? "Change" : "Use your own logo"), w(Et, e(T) ? "Change" : "Add a background"), Ei(Fa, e(R) || 176), w(Sa, e(R) ? e(R) + "px" : "yours");
      }), ca($e, () => e(r), (et) => m(r, et)), ca(Xe, () => e(l), (et) => m(l, et)), ca(_e, () => e(o), (et) => m(o, et)), al(Ge, () => e(O), (et) => m(O, et)), ca(tt, () => e(_), (et) => m(_, et)), al(je, () => e(y), (et) => m(y, et)), k("click", Lt, () => m(L, "logo")), k("click", rt, () => m(L, "bg")), k("input", Fa, (et) => m(R, +et.currentTarget.value)), ca(pa, () => e(P), (et) => m(P, et)), v(fe, oe);
    }, me = (fe) => {
      var oe = ub();
      v(fe, oe);
    };
    S(W, (fe) => {
      e(Y) ? fe(ve) : fe(me, -1);
    });
  }
  var Me = n(pe, 2);
  {
    var le = (fe) => {
      ql(fe, {
        title: "Your logo",
        ratio: 1,
        outW: 256,
        outH: 256,
        format: "image/png",
        onsave: (oe) => Se("logo", oe),
        onclose: () => m(L, null)
      });
    };
    S(Me, (fe) => {
      e(L) === "logo" && fe(le);
    });
  }
  var ze = n(Me, 2);
  {
    var Oe = (fe) => {
      ql(fe, {
        title: "Your background",
        ratio: 1.78,
        outW: 1600,
        outH: 900,
        onsave: (oe) => Se("bg", oe),
        onclose: () => m(L, null)
      });
    };
    S(ze, (fe) => {
      e(L) === "bg" && fe(Oe);
    });
  }
  z(() => {
    w(B, s() ? "Edit " + (e(r) || "module") : "Theme Studio"), ae.disabled = e(V) || !e(Y) || !!e(M).length;
  }), k("click", j, () => t.onclose && t.onclose()), k("click", ae, ye), v(a, be), Mt();
}
Nt(["click", "input"]);
var pb = /* @__PURE__ */ u('<div class="page"><!></div>'), mb = /* @__PURE__ */ u('<div class="lock card svelte-1eka9zm"><div class="grow"><b> </b><p class="muted svelte-1eka9zm">Restore your selected theme to choose a preset.</p></div><button class="btn primary">Restore preset</button></div>'), gb = /* @__PURE__ */ u("<!> <!>", 1), _b = /* @__PURE__ */ u('<button class="btn">Edit active theme</button>'), bb = /* @__PURE__ */ u('<section class="card studio rise svelte-1eka9zm"><div class="eyebrow">Theme Studio</div><h2>Create your own look</h2> <p class="muted">Choose colours, corners, fonts and backgrounds. See your changes in a live app preview.</p> <div class="actions svelte-1eka9zm"><button class="btn primary"><!>Open Studio</button> <!></div></section>'), yb = /* @__PURE__ */ u('<div class="page"><div class="phead"><div class="top rise svelte-1eka9zm"><div class="eyebrow">Customise</div><h1 class="title">Make Haze yours</h1><div class="muted">Choose a theme or create your own look.</div></div> <div class="bar rise svelte-1eka9zm" style="--i:1"><!></div></div> <!></div>');
function wb(a, t) {
  St(t, !0);
  let s = /* @__PURE__ */ K(Ut(c.ui.modTab === "studio" ? "studio" : "themes")), r = /* @__PURE__ */ K(null);
  const l = [["themes", "Themes"], ["studio", "Theme Studio"]], o = /* @__PURE__ */ x(() => !!c.mod), d = /* @__PURE__ */ x(() => vr(c.settings.theme) && c.settings.theme || "default");
  async function f(q, I) {
    if (e(o)) return;
    const L = (Bi.find((O) => O.id === I) || {}).name || "your theme";
    await Wn(q === "theme" ? "Applying " + L : "Updating your theme", async () => {
      await Ee("settings:set", { [q]: I }), c.settings = { ...c.settings, [q]: I };
      const { applySettings: O } = await Promise.resolve().then(() => zd);
      O();
    });
  }
  async function h() {
    await Wn("Switching back to your theme", () => gl(null));
  }
  async function p(q) {
    m(r, null), q && await Wn("Applying your theme", async () => {
      await gl(q) && mt("Theme applied.");
    });
  }
  function g(q) {
    m(s, q, !0);
  }
  var _ = Kt(), y = Te(_);
  {
    var b = (q) => {
      var I = pb(), L = i(I);
      hb(L, {
        get id() {
          return e(r);
        },
        onclose: p
      }), v(q, I);
    }, T = (q) => {
      var I = yb(), L = i(I), O = n(i(L), 2), J = i(O);
      Js(J, {
        get options() {
          return l;
        },
        get value() {
          return e(s);
        },
        label: "Customise",
        onchange: g
      });
      var ne = n(L, 2);
      {
        var R = (N) => {
          var M = gb(), Y = Te(M);
          {
            var V = (se) => {
              var $ = mb(), E = i($), D = i(E), X = C(D), H = n(E);
              z(() => w(X, `${(c.mod.name || "Custom theme") ?? ""} is active`)), k("click", H, h), v(se, $);
            };
            S(Y, (se) => {
              e(o) && se(V);
            });
          }
          var re = n(Y, 2);
          {
            let se = /* @__PURE__ */ x(() => c.settings.snow !== !1);
            E_(re, {
              get cur() {
                return e(d);
              },
              get snow() {
                return e(se);
              },
              get locked() {
                return e(o);
              },
              onpick: ($) => f("theme", $),
              onsnow: ($) => f("snow", $)
            });
          }
          v(N, M);
        }, P = (N) => {
          var M = bb(), Y = n(i(M), 5), V = i(Y), re = i(V);
          ge(re, { name: "pencil", size: 16 });
          var se = n(V, 2);
          {
            var $ = (E) => {
              var D = _b();
              k("click", D, () => m(r, c.mod.id, !0)), v(E, D);
            };
            S(se, (E) => {
              c.mod?.id && E($);
            });
          }
          k("click", V, () => m(r, "")), v(N, M);
        };
        S(ne, (N) => {
          e(s) === "themes" ? N(R) : N(P, -1);
        });
      }
      v(q, I);
    };
    S(y, (q) => {
      e(r) !== null ? q(b) : q(T, -1);
    });
  }
  v(a, _), Mt();
}
Nt(["click"]);
var kb = /* @__PURE__ */ u('<button class="mine svelte-j642v9" title="Copy your friend code"> <!></button>'), xb = /* @__PURE__ */ u('<img alt="" class="svelte-j642v9"/>'), nn = /* @__PURE__ */ u('<b class="svelte-j642v9"> </b>'), Sb = /* @__PURE__ */ u('<button class="row res svelte-j642v9"><span class="av svelte-j642v9"><!></span><span class="nm svelte-j642v9"><span class="ellipsis svelte-j642v9"> </span><small class="svelte-j642v9">View profile</small></span></button>'), Mb = /* @__PURE__ */ u('<div class="add svelte-j642v9"><div class="at svelte-j642v9"><b class="svelte-j642v9">Find a Haze player</b><!></div> <div class="finder svelte-j642v9"><input placeholder="Their friend code" aria-label="Friend code" spellcheck="false" class="svelte-j642v9"/><button class="btn sm primary svelte-j642v9"> </button></div> <!></div>'), zb = /* @__PURE__ */ u('<button class="clr svelte-j642v9" aria-label="Clear search"><!></button>'), Cb = /* @__PURE__ */ u('<button> <i class="svelte-j642v9"> </i></button>'), Eb = /* @__PURE__ */ u('<div class="notice svelte-j642v9" role="status">Could not refresh friends. <button class="svelte-j642v9">Retry</button></div>'), Ab = /* @__PURE__ */ u('<button class="row svelte-j642v9"><span class="av svelte-j642v9"><b class="svelte-j642v9"> </b></span> <span class="nm svelte-j642v9"><span class="ellipsis svelte-j642v9"> </span><small class="ellipsis svelte-j642v9"> </small></span></button>'), Tb = /* @__PURE__ */ u(`<div class="empty svelte-j642v9"><b class="svelte-j642v9">No activity recorded yet</b><span class="svelte-j642v9">Changes in friends' games appear here when the friends list refreshes.</span></div>`), Ib = /* @__PURE__ */ u('<div class="gh svelte-j642v9">Recently observed</div> <!>', 1), Lb = /* @__PURE__ */ u('<div class="empty svelte-j642v9"><b class="svelte-j642v9">Friends unavailable</b><span class="svelte-j642v9">Check your connection and retry.</span></div>'), Pb = /* @__PURE__ */ u('<div class="sk svelte-j642v9"></div>'), qb = /* @__PURE__ */ u('<div class="empty svelte-j642v9"><!><b class="svelte-j642v9">Your friends list is private</b><span class="svelte-j642v9">Set "Friends list" to Public in your Steam privacy settings, then press refresh.</span></div>'), Hb = /* @__PURE__ */ u('<div class="empty svelte-j642v9"><!><b class="svelte-j642v9">No friends to show yet</b><span class="svelte-j642v9">Add friends on Steam and they appear here. You can also find a Haze player by their code with the button above.</span></div>'), Db = /* @__PURE__ */ u('<div class="empty svelte-j642v9"><!><b class="svelte-j642v9"> </b><span class="svelte-j642v9"> </span></div>'), jl = /* @__PURE__ */ u('<img alt="" draggable="false" class="svelte-j642v9"/>'), Nb = /* @__PURE__ */ u('<span class="sl svelte-j642v9" title="Has a Haze profile">SL</span>'), Ob = /* @__PURE__ */ u('<span class="dd svelte-j642v9" title="Shows a Discord name on their profile"><img src="/discord/symbol-white.svg" alt="" draggable="false" class="svelte-j642v9"/></span>'), jb = /* @__PURE__ */ u('<button class="row svelte-j642v9"><span><!><i></i></span> <span class="nm svelte-j642v9"><span class="ellipsis svelte-j642v9"> </span><small class="ellipsis svelte-j642v9"> </small></span> <!><!></button>'), Rb = /* @__PURE__ */ u('<button class="game-link svelte-j642v9">View game ›</button>'), Fb = /* @__PURE__ */ u('<div class="playcard svelte-j642v9"><button class="play svelte-j642v9"><span class="art svelte-j642v9"><!></span> <span class="pi svelte-j642v9"><span class="who svelte-j642v9"><span class="av sm svelte-j642v9"><!></span><span class="ellipsis svelte-j642v9"> </span></span> <span class="game ellipsis svelte-j642v9"> </span> <small class="svelte-j642v9"> </small></span></button> <!></div>'), Bb = /* @__PURE__ */ u('<div class="gh svelte-j642v9">Playing now</div> <!>', 1), Wb = /* @__PURE__ */ u('<div class="gh svelte-j642v9">Online <span class="svelte-j642v9"> </span></div><!>', 1), Ub = /* @__PURE__ */ u('<div class="gh svelte-j642v9">Offline <span class="svelte-j642v9"> </span></div><!>', 1), Gb = /* @__PURE__ */ u("<!> <!> <!>", 1), Yb = /* @__PURE__ */ u('<div class="body svelte-j642v9"><!></div>'), Vb = /* @__PURE__ */ u('<div class="scrim curtain svelte-j642v9" role="presentation"></div> <aside class="panel drawer contacts svelte-j642v9" aria-label="Friends"><header class="svelte-j642v9"><div class="heading svelte-j642v9"><h2 class="svelte-j642v9">Friends</h2><p class="svelte-j642v9"> </p></div> <div class="hb svelte-j642v9"><button aria-label="Find a Haze player" title="Find a Haze player by code"><!></button> <button aria-label="Refresh" title="Refresh"><!></button> <button class="ib svelte-j642v9" aria-label="Close friends" title="Close"><!></button></div></header> <!> <div class="search svelte-j642v9"><!><input placeholder="Search friends or games" aria-label="Search friends" class="svelte-j642v9"/><!></div> <nav class="tabs svelte-j642v9" aria-label="Friend lists"></nav> <!> <!></aside>', 1);
function $b(a, t) {
  St(t, !0);
  let s = /* @__PURE__ */ K(Ut([])), r = /* @__PURE__ */ K(null), l = /* @__PURE__ */ K(!1), o = /* @__PURE__ */ K(""), d = /* @__PURE__ */ K(Ut({})), f = /* @__PURE__ */ K(!1), h = /* @__PURE__ */ K("online"), p = /* @__PURE__ */ K(!1), g = /* @__PURE__ */ K(0), _ = /* @__PURE__ */ K(""), y = /* @__PURE__ */ K(null), b = /* @__PURE__ */ K(!1), T = /* @__PURE__ */ K(!1), q = /* @__PURE__ */ K(!1);
  const I = () => {
    c.friendsOpen = !1;
  };
  async function L(_e = !1) {
    if (e(f)) return;
    m(f, !0), m(p, !1);
    const ee = await Ee("friends:list", { force: _e }).catch(() => null);
    if (!ee) {
      m(p, !0), m(f, !1);
      return;
    }
    m(l, !!ee.private), m(r, ee.friends || [], !0), m(g, Date.now(), !0), m(f, !1), Ee("friends:activity").then((ke) => m(s, ke || [], !0)).catch(() => {
    }), e(r).length && Ee("friends:badges", e(r).slice(0, 80).map((ke) => ke.steamid)).then((ke) => {
      m(d, ke || {}, !0);
    }).catch(() => {
    });
  }
  ga(() => li(L, 6e4, !0));
  const O = (_e) => _e.state > 0 || !!_e.game, J = /* @__PURE__ */ x(() => e(r) || []), ne = /* @__PURE__ */ x(() => e(h) === "online" ? e(J).filter(O) : e(h) === "sl" ? e(J).filter((_e) => e(d)[_e.steamid]) : e(h) === "shared" ? e(J).filter((_e) => _e.game && H(_e)) : e(J)), R = /* @__PURE__ */ x(() => e(ne).filter((_e) => !e(o).trim() || (_e.name + " " + (_e.game || "")).toLowerCase().includes(e(o).trim().toLowerCase()))), P = /* @__PURE__ */ x(() => e(R).filter((_e) => _e.game)), N = /* @__PURE__ */ x(() => e(R).filter((_e) => !_e.game && _e.state > 0)), M = /* @__PURE__ */ x(() => e(R).filter((_e) => !_e.game && _e.state === 0).sort((_e, ee) => (ee.lastOff || 0) - (_e.lastOff || 0))), Y = /* @__PURE__ */ x(() => e(J).filter(O).length), V = /* @__PURE__ */ x(() => e(J).filter((_e) => e(d)[_e.steamid]).length), re = /* @__PURE__ */ x(() => [
    ["online", "Online", e(Y)],
    ["all", "All", e(J).length],
    ["sl", "Haze", e(V)],
    [
      "shared",
      "Shared",
      e(J).filter((_e) => _e.game && H(_e)).length
    ],
    ["activity", "Activity", e(s).length]
  ]), se = [
    "Offline",
    "Online",
    "Busy",
    "Away",
    "Snoozing",
    "Online",
    "Online"
  ], $ = (_e) => se[_e.state] || "Online", E = (_e) => {
    if (!_e) return "";
    const ee = Math.max(1, Math.round((Date.now() / 1e3 - _e) / 60));
    if (ee < 60) return ee + "m";
    const ke = Math.round(ee / 60);
    if (ke < 24) return ke + "h";
    const Ge = Math.round(ke / 24);
    return Ge < 60 ? Ge + "d" : Math.round(Ge / 30) + "mo";
  }, D = (_e) => ((_e || "?").trim()[0] || "?").toUpperCase(), X = /* @__PURE__ */ x(() => new Map(c.games.map((_e) => [_e.name.toLowerCase(), _e]))), H = (_e) => _e.game ? e(X).get(_e.game.toLowerCase()) : null, G = (_e) => {
    I(), Aa(_e);
  };
  async function F() {
    const _e = e(_).trim();
    if (!_e) return;
    m(b, !0), m(y, null);
    const ee = await Ee("friends:find", _e).catch(() => null);
    if (m(b, !1), !ee || !ee.ok) return mt(ee && ee.error || "Could not search right now.", "bad");
    m(y, ee.found || [], !0), e(y).length || mt("No Haze player has that code.", "bad");
  }
  async function U() {
    !c.me || !c.me.code || (await Ee("app:copyText", c.me.code).catch(() => {
    }), m(q, !0), setTimeout(() => m(q, !1), 1400));
  }
  const de = (_e) => Ko(_e.uid ? { uid: _e.uid, name: _e.name } : { steamid: _e.steamid, name: _e.name }), ye = (_e) => _e.focus();
  var Se = Vb(), be = Te(Se);
  At(be, (_e, ee) => Vs?.(_e, ee), () => I);
  var pe = n(be, 2), Q = i(pe), j = i(Q), A = n(i(j)), ie = C(A, !0), we = n(j, 2), B = i(we);
  let ae;
  var Z = i(B);
  ge(Z, { name: "userplus", size: 18 });
  var W = n(B, 2);
  let ve;
  var me = i(W);
  ge(me, { name: "refresh", size: 18 });
  var Me = n(W, 2), le = i(Me);
  ge(le, { name: "x", size: 17 });
  var ze = n(Q, 2);
  {
    var Oe = (_e) => {
      var ee = Mb(), ke = i(ee), Ge = n(i(ke));
      {
        var ue = (Ae) => {
          var Ne = kb(), at = i(Ne), Je = n(at);
          {
            let nt = /* @__PURE__ */ x(() => e(q) ? "check" : "layers");
            ge(Je, {
              get name() {
                return e(nt);
              },
              size: 13
            });
          }
          z(() => w(at, e(q) ? "Copied" : "Your code: " + c.me.code)), k("click", Ne, U), v(Ae, Ne);
        };
        S(Ge, (Ae) => {
          c.me && c.me.code && Ae(ue);
        });
      }
      var he = n(ke, 2), Ie = i(he);
      Gs(() => ca(Ie, () => e(_), (Ae) => m(_, Ae))), At(Ie, (Ae) => ye?.(Ae));
      var Pe = n(Ie), ce = C(Pe, !0), Re = n(he, 2);
      {
        var qe = (Ae) => {
          var Ne = Kt(), at = Te(Ne);
          We(at, 17, () => e(y), yt, (Je, nt) => {
            var ot = Sb(), ft = i(ot), wt = i(ft);
            {
              var kt = (it) => {
                var gt = xb();
                z(() => Le(gt, "src", e(nt).avatar)), v(it, gt);
              }, ht = (it) => {
                var gt = nn(), je = C(gt, !0);
                z((ct) => w(je, ct), [() => D(e(nt).name)]), v(it, gt);
              };
              S(wt, (it) => {
                e(nt).avatar ? it(kt) : it(ht, -1);
              });
            }
            var Fe = n(ft), tt = i(Fe), Qe = C(tt, !0);
            z(() => w(Qe, e(nt).name)), k("click", ot, () => de(e(nt))), v(Je, ot);
          }), v(Ae, Ne);
        };
        S(Re, (Ae) => {
          e(y) && e(y).length && Ae(qe);
        });
      }
      z(
        (Ae) => {
          Pe.disabled = Ae, w(ce, e(b) ? "Looking" : "Find");
        },
        [() => e(b) || !e(_).trim()]
      ), k("keydown", Ie, (Ae) => Ae.key === "Enter" && F()), k("click", Pe, F), jt(3, ee, () => Yo, () => ({ duration: 300, easing: ja })), v(_e, ee);
    };
    S(ze, (_e) => {
      e(T) && _e(Oe);
    });
  }
  var fe = n(ze, 2), oe = i(fe);
  ge(oe, { name: "search", size: 16 });
  var Ce = n(oe), Ue = n(Ce);
  {
    var De = (_e) => {
      var ee = zb(), ke = i(ee);
      ge(ke, { name: "x", size: 14 }), k("click", ee, () => m(o, "")), v(_e, ee);
    };
    S(Ue, (_e) => {
      e(o) && _e(De);
    });
  }
  var $e = n(fe, 2);
  We($e, 21, () => e(re), ([_e, ee, ke]) => _e, (_e, ee) => {
    var ke = /* @__PURE__ */ x(() => Ca(e(ee), 3));
    let Ge = () => e(ke)[0], ue = () => e(ke)[1], he = () => e(ke)[2];
    var Ie = Cb();
    let Pe;
    var ce = i(Ie), Re = n(ce), qe = C(Re, !0);
    z(() => {
      Le(Ie, "aria-pressed", e(h) === Ge()), Pe = Be(Ie, 1, "svelte-j642v9", null, Pe, { on: e(h) === Ge() }), w(ce, ue()), w(qe, he());
    }), k("click", Ie, () => m(h, Ge(), !0)), v(_e, Ie);
  });
  var Ze = n($e, 2);
  {
    var Xe = (_e) => {
      var ee = Eb(), ke = n(i(ee));
      k("click", ke, () => L(!0)), v(_e, ee);
    };
    S(Ze, (_e) => {
      e(p) && _e(Xe);
    });
  }
  var dt = n(Ze, 2);
  Ha(dt, () => e(h), (_e) => {
    var ee = Yb(), ke = i(ee);
    {
      var Ge = (qe) => {
        var Ae = Ib(), Ne = n(Te(Ae), 2);
        We(
          Ne,
          17,
          () => e(s).filter((at) => !e(o).trim() || (at.name + " " + at.game).toLowerCase().includes(e(o).trim().toLowerCase())),
          (at) => at.id,
          (at, Je) => {
            var nt = Ab(), ot = i(nt), ft = i(ot), wt = C(ft, !0), kt = n(ot, 2), ht = i(kt), Fe = C(ht, !0), tt = n(ht), Qe = C(tt);
            z(
              (it, gt) => {
                w(wt, it), w(Fe, e(Je).name), w(Qe, `Started ${e(Je).game ?? ""} · ${gt ?? ""} ago`);
              },
              [
                () => D(e(Je).name),
                () => E(e(Je).at / 1e3)
              ]
            ), k("click", nt, () => de({ steamid: e(Je).steamid, name: e(Je).name })), v(at, nt);
          },
          (at) => {
            var Je = Tb();
            v(at, Je);
          }
        ), v(qe, Ae);
      }, ue = (qe) => {
        var Ae = Lb();
        v(qe, Ae);
      }, he = (qe) => {
        var Ae = Kt(), Ne = Te(Ae);
        We(Ne, 16, () => Array(6), yt, (at, Je) => {
          var nt = Pb();
          v(at, nt);
        }), v(qe, Ae);
      }, Ie = (qe) => {
        var Ae = qb(), Ne = i(Ae);
        ge(Ne, { name: "eye", size: 26 }), v(qe, Ae);
      }, Pe = (qe) => {
        var Ae = Hb(), Ne = i(Ae);
        ge(Ne, { name: "user", size: 26 }), v(qe, Ae);
      }, ce = (qe) => {
        var Ae = Db(), Ne = i(Ae);
        ge(Ne, { name: "users", size: 26 });
        var at = n(Ne), Je = C(at, !0), nt = n(at), ot = C(nt, !0);
        z(() => {
          w(Je, e(o) ? 'No friend called "' + e(o) + '"' : e(h) === "online" ? "Nobody is online" : e(h) === "sl" ? "No Haze players yet" : "No friends"), w(ot, e(h) === "online" && !e(o) ? "Open the All tab to see everyone." : e(h) === "sl" && !e(o) ? "Friends who use Haze show here." : "");
        }), v(qe, Ae);
      }, Re = (qe) => {
        const Ae = (kt, ht = Ka) => {
          var Fe = jb(), tt = i(Fe);
          let Qe;
          var it = i(tt);
          {
            var gt = (Ft) => {
              var _t = jl();
              z(() => Le(_t, "src", ht().avatar)), v(Ft, _t);
            }, je = (Ft) => {
              var _t = nn(), te = C(_t, !0);
              z((He) => w(te, He), [() => D(ht().name)]), v(Ft, _t);
            };
            S(it, (Ft) => {
              ht().avatar ? Ft(gt) : Ft(je, -1);
            });
          }
          var ct = n(it);
          let Ke;
          var vt = n(tt, 2), st = i(vt), It = C(st, !0), $t = n(st), ta = C($t, !0), Ct = n(vt, 2);
          {
            var Lt = (Ft) => {
              var _t = Nb();
              v(Ft, _t);
            };
            S(Ct, (Ft) => {
              e(d)[ht().steamid] && Ft(Lt);
            });
          }
          var Rt = n(Ct);
          {
            var Qt = (Ft) => {
              var _t = Ob();
              v(Ft, _t);
            };
            S(Rt, (Ft) => {
              e(d)[ht().steamid] === 2 && Ft(Qt);
            });
          }
          z(
            (Ft, _t, te) => {
              Qe = Be(tt, 1, "av svelte-j642v9", null, Qe, { off: Ft }), Ke = Be(ct, 1, "st svelte-j642v9", null, Ke, { on: _t }), w(It, ht().name), w(ta, te);
            },
            [
              () => !O(ht()),
              () => O(ht()),
              () => O(ht()) ? $(ht()) : ht().lastOff ? "Last online " + E(ht().lastOff) + " ago" : "Offline"
            ]
          ), k("click", Fe, () => de(ht())), v(kt, Fe);
        };
        var Ne = Gb(), at = Te(Ne);
        {
          var Je = (kt) => {
            var ht = Bb(), Fe = n(Te(ht), 2);
            We(Fe, 17, () => e(P), (tt) => tt.steamid, (tt, Qe) => {
              const it = /* @__PURE__ */ x(() => H(e(Qe)));
              var gt = Fb(), je = i(gt), ct = i(je), Ke = i(ct);
              {
                var vt = (Ve) => {
                  Ra(Ve, {
                    get g() {
                      return e(it);
                    }
                  });
                }, st = (Ve) => {
                  var rt = nn(), bt = C(rt, !0);
                  z((Et) => w(bt, Et), [() => D(e(Qe).game)]), v(Ve, rt);
                };
                S(Ke, (Ve) => {
                  e(it) ? Ve(vt) : Ve(st, -1);
                });
              }
              var It = n(ct, 2), $t = i(It), ta = i($t), Ct = i(ta);
              {
                var Lt = (Ve) => {
                  var rt = jl();
                  z(() => Le(rt, "src", e(Qe).avatar)), v(Ve, rt);
                }, Rt = (Ve) => {
                  var rt = nn(), bt = C(rt, !0);
                  z((Et) => w(bt, Et), [() => D(e(Qe).name)]), v(Ve, rt);
                };
                S(Ct, (Ve) => {
                  e(Qe).avatar ? Ve(Lt) : Ve(Rt, -1);
                });
              }
              var Qt = n(ta), Ft = C(Qt, !0), _t = n($t, 2), te = C(_t, !0), He = n(_t, 2), Ye = C(He, !0), xe = n(je, 2);
              {
                var lt = (Ve) => {
                  var rt = Rb();
                  k("click", rt, () => G(e(it).id)), v(Ve, rt);
                };
                S(xe, (Ve) => {
                  e(it) && Ve(lt);
                });
              }
              z(() => {
                w(Ft, e(Qe).name), w(te, e(Qe).game), w(Ye, e(it) ? "You own this game" : "Not in your library");
              }), k("click", je, () => de(e(Qe))), v(tt, gt);
            }), v(kt, ht);
          };
          S(at, (kt) => {
            e(P).length && kt(Je);
          });
        }
        var nt = n(at, 2);
        {
          var ot = (kt) => {
            var ht = Wb(), Fe = Te(ht), tt = n(i(Fe)), Qe = C(tt, !0), it = n(Fe);
            We(it, 17, () => e(N), (gt) => gt.steamid, (gt, je) => {
              Ae(gt, () => e(je));
            }), z(() => w(Qe, e(N).length)), v(kt, ht);
          };
          S(nt, (kt) => {
            e(N).length && kt(ot);
          });
        }
        var ft = n(nt, 2);
        {
          var wt = (kt) => {
            var ht = Ub(), Fe = Te(ht), tt = n(i(Fe)), Qe = C(tt, !0), it = n(Fe);
            We(it, 17, () => e(M), (gt) => gt.steamid, (gt, je) => {
              Ae(gt, () => e(je));
            }), z(() => w(Qe, e(M).length)), v(kt, ht);
          };
          S(ft, (kt) => {
            e(M).length && kt(wt);
          });
        }
        v(qe, Ne);
      };
      S(ke, (qe) => {
        e(h) === "activity" ? qe(Ge) : e(r) === null && e(p) ? qe(ue, 1) : e(r) === null ? qe(he, 2) : e(l) ? qe(Ie, 3) : e(J).length ? e(R).length ? qe(Re, -1) : qe(ce, 5) : qe(Pe, 4);
      });
    }
    v(_e, ee);
  }), z(
    (_e) => {
      w(ie, _e), ae = Be(B, 1, "ib svelte-j642v9", null, ae, { on: e(T) }), ve = Be(W, 1, "ib svelte-j642v9", null, ve, { spin: e(f) });
    },
    [
      () => e(r) === null ? "Steam friends" : e(Y) + " online · " + e(J).filter((_e) => _e.game).length + " playing"
    ]
  ), k("click", be, I), jt(3, be, () => Oa, () => ({ duration: 380 })), k("click", B, () => m(T, !e(T))), k("click", W, () => L(!0)), k("click", Me, I), ca(Ce, () => e(o), (_e) => m(o, _e)), jt(3, pe, () => yd), v(a, Se), Mt();
}
Nt(["click", "keydown"]);
var Kb = /* @__PURE__ */ u('<img alt="" class="svelte-10k5u26"/>'), Xb = /* @__PURE__ */ u("<b> </b>"), Zb = /* @__PURE__ */ u('<div class="back svelte-10k5u26" role="presentation"><div class="dlg glass svelte-10k5u26" role="dialog" tabindex="-1" aria-label="Set up your Haze profile"><div class="top svelte-10k5u26"><span class="av svelte-10k5u26"><!></span> <span class="link svelte-10k5u26"><!></span> <span class="steam svelte-10k5u26"><!></span></div> <h2 class="svelte-10k5u26">Your Haze account is ready</h2> <p class="muted svelte-10k5u26">You signed in with Steam, so your Haze account is linked to <b> </b>. Haze never sees your Steam password.</p> <p class="muted svelte-10k5u26">Your Haze profile is what other Haze players see: your picture, banner, tagline and top games. You can change any of it, and hide the parts you would rather keep to yourself.</p> <div class="opts svelte-10k5u26" role="radiogroup" aria-label="Who can see your profile"><button role="radio"><span class="rd svelte-10k5u26"></span><span><b class="svelte-10k5u26">Share my profile</b><small class="svelte-10k5u26">Other Haze players can see it, and you can see theirs.</small></span></button> <button role="radio"><span class="rd svelte-10k5u26"></span><span><b class="svelte-10k5u26">Keep it private for now</b><small class="svelte-10k5u26">Nothing is sent anywhere. You can change this later in Settings.</small></span></button></div> <div class="row svelte-10k5u26"><button class="btn">Continue</button><button class="btn primary"><!>Customise my profile</button></div></div></div>');
function Jb(a, t) {
  St(t, !0);
  let s = /* @__PURE__ */ K(!0), r = /* @__PURE__ */ K(!1);
  const l = /* @__PURE__ */ x(() => fa.profiles.find((E) => E.steamId === fa.activeId) || fa.profiles[0]), o = /* @__PURE__ */ x(() => c.me && c.me.name || e(l) && e(l).name || "your Steam account");
  async function d(E) {
    m(r, !0), await Ee("online:share", { on: e(s) }).catch(() => {
    }), await Jr(), m(r, !1), c.onboard = !1, E && (xa("profile"), c.editOpen = !0);
  }
  var f = Zb(), h = i(f), p = i(h), g = i(p), _ = i(g);
  {
    var y = (E) => {
      var D = Kb();
      z(() => Le(D, "src", c.look && c.look.avatarImage || e(l).avatar)), v(E, D);
    }, b = (E) => {
      var D = Xb(), X = C(D, !0);
      z((H) => w(X, H), [() => (e(o) || "?")[0].toUpperCase()]), v(E, D);
    };
    S(_, (E) => {
      c.look && c.look.avatarImage || e(l) && e(l).avatar ? E(y) : E(b, -1);
    });
  }
  var T = n(g, 2), q = i(T);
  ge(q, { name: "check", size: 15, stroke: 3 });
  var I = n(T, 2), L = i(I);
  ge(L, { name: "user", size: 22 });
  var O = n(p, 4), J = n(i(O)), ne = C(J, !0), R = n(O, 4), P = i(R);
  let N;
  var M = n(P, 2);
  let Y;
  var V = n(R, 2), re = i(V), se = n(re), $ = i(se);
  ge($, { name: "pencil", size: 16 }), z(() => {
    w(ne, e(o)), N = Be(P, 1, "opt svelte-10k5u26", null, N, { on: e(s) }), Le(P, "aria-checked", e(s)), Y = Be(M, 1, "opt svelte-10k5u26", null, Y, { on: !e(s) }), Le(M, "aria-checked", !e(s)), re.disabled = e(r), se.disabled = e(r);
  }), k("click", P, () => m(s, !0)), k("click", M, () => m(s, !1)), k("click", re, () => d(!1)), k("click", se, () => d(!0)), jt(1, h, () => Ys, () => ({ start: 0.92, duration: 420, easing: ja })), jt(3, f, () => Oa, () => ({ duration: 220 })), v(a, f), Mt();
}
Nt(["click"]);
var Qb = /* @__PURE__ */ u("It will not be available after <b> </b>.<!>", 1), e2 = /* @__PURE__ */ u("You are using it now. After <b> </b> it is locked, and Haze goes back to the default look.", 1), t2 = /* @__PURE__ */ u("It is only available for a short time, until <b> </b>. After that it is locked. You can still pick it until then.", 1), a2 = /* @__PURE__ */ u('<div class="back svelte-nn16jf" role="presentation"><div class="dlg glass svelte-nn16jf" role="alertdialog" tabindex="-1" aria-label="A theme is ending soon"><span class="ic svelte-nn16jf"><!></span> <h2 class="svelte-nn16jf"><!></h2> <p class="muted svelte-nn16jf"><!></p> <div class="row svelte-nn16jf"><button class="btn">Got it</button><button class="btn primary">Open themes</button></div></div></div>');
function s2(a, t) {
  St(t, !0);
  const s = /* @__PURE__ */ x(() => c.settings.theme === t.t.id), r = /* @__PURE__ */ x(() => t.t.daysLeft <= 0 ? "today" : t.t.daysLeft === 1 ? "tomorrow" : "in " + t.t.daysLeft + " days"), l = /* @__PURE__ */ x(() => !!t.t.everyLaunch);
  function o(P) {
    if (t.t.everyLaunch) {
      c.themeNotice = null, P === !0 && xa("settings");
      return;
    }
    const N = String(c.ui.themeNotice || "").split(",").filter(Boolean);
    N.includes(t.t.id) || N.push(t.t.id), br({ themeNotice: N.join(",") }), c.themeNotice = null, P === !0 && xa("settings");
  }
  var d = a2(), f = i(d), h = i(f), p = i(h);
  ge(p, { name: "clock", size: 22 });
  var g = n(h, 2), _ = i(g);
  {
    var y = (P) => {
      var N = za();
      z(() => w(N, `The ${t.t.name ?? ""} theme is ending early`)), v(P, N);
    }, b = (P) => {
      var N = za();
      z(() => w(N, `The ${t.t.name ?? ""} theme ends ${e(r) ?? ""}`)), v(P, N);
    };
    S(_, (P) => {
      e(l) ? P(y) : P(b, -1);
    });
  }
  var T = n(g, 2), q = i(T);
  {
    var I = (P) => {
      var N = Qb(), M = n(Te(N)), Y = C(M, !0), V = n(M, 2);
      {
        var re = ($) => {
          var E = za();
          E.nodeValue = " You are using it now, and after that Haze goes back to the default look.", v($, E);
        }, se = ($) => {
          var E = za();
          E.nodeValue = " You can still pick it until then.", v($, E);
        };
        S(V, ($) => {
          e(s) ? $(re) : $(se, -1);
        });
      }
      z(() => w(Y, t.t.endText)), v(P, N);
    }, L = (P) => {
      var N = e2(), M = n(Te(N)), Y = C(M, !0);
      z(() => w(Y, t.t.endText)), v(P, N);
    }, O = (P) => {
      var N = t2(), M = n(Te(N)), Y = C(M, !0);
      z(() => w(Y, t.t.endText)), v(P, N);
    };
    S(q, (P) => {
      e(l) ? P(I) : e(s) ? P(L, 1) : P(O, -1);
    });
  }
  var J = n(T, 2), ne = i(J), R = n(ne);
  At(d, (P, N) => Vs?.(P, N), () => () => o()), k("click", d, () => o()), k("click", f, (P) => P.stopPropagation()), k("keydown", f, () => {
  }), k("click", ne, () => o()), k("click", R, () => o(!0)), jt(1, f, () => Ys, () => ({ start: 0.92, duration: 420, easing: ja })), jt(3, d, () => Oa, () => ({ duration: 220 })), v(a, d), Mt();
}
Nt(["click", "keydown"]);
var r2 = /* @__PURE__ */ u('<canvas aria-hidden="true" class="svelte-1m6ne07"></canvas>');
function n2(a, t) {
  St(t, !0);
  let s = /* @__PURE__ */ K(void 0), r = 0, l = [], o = 0, d = 0, f = 0;
  const h = () => matchMedia("(prefers-reduced-motion: reduce)").matches || document.documentElement.dataset.motion === "reduced", p = () => document.hidden || document.documentElement.dataset.gaming === "1";
  function g() {
    const T = window.devicePixelRatio > 1.5 ? 1.5 : 1;
    o = innerWidth, d = innerHeight, e(s).width = o * T, e(s).height = d * T, e(s).getContext("2d").setTransform(T, 0, 0, T, 0, 0);
    const q = Math.round(Math.min(150, Math.max(50, o * d / 11e3)) * (document.documentElement.dataset.lite === "1" ? 0.5 : 1));
    for (; l.length < q; ) l.push(_(!0));
    l.length = q;
  }
  const _ = (T) => ({
    x: Math.random() * o,
    y: T ? Math.random() * d : -10,
    r: 1 + Math.random() * 2.6,
    v: 22 + Math.random() * 38,
    sw: Math.random() * 6.28,
    sp: 0.4 + Math.random() * 0.9,
    a: 0.45 + Math.random() * 0.5
  });
  function y(T) {
    r = requestAnimationFrame(y);
    const q = Math.min(0.05, (T - f) / 1e3);
    f = T;
    const I = e(s).getContext("2d");
    if (I.clearRect(0, 0, o, d), !p())
      for (const L of l) {
        L.y += L.v * q, L.sw += L.sp * q;
        const O = L.x + Math.sin(L.sw) * 14 * L.r * 0.5;
        L.y > d + 6 && Object.assign(L, _(!1), { x: Math.random() * o }), I.globalAlpha = L.a, I.fillStyle = "#fff", I.beginPath(), I.arc(O, L.y, L.r, 0, 6.2832), I.fill();
      }
  }
  ga(() => {
    if (g(), window.addEventListener("resize", g), h()) {
      const q = e(
        s
        // motion reduced: a still scatter of snow
      ).getContext("2d");
      for (const I of l)
        q.globalAlpha = I.a, q.fillStyle = "#fff", q.beginPath(), q.arc(I.x, I.y, I.r, 0, 6.2832), q.fill();
    }
    const T = h() ? null : Ii(() => (f = performance.now(), r = requestAnimationFrame(y), () => cancelAnimationFrame(r)));
    return () => {
      T?.(), window.removeEventListener("resize", g);
    };
  });
  var b = r2();
  Xt(b, (T) => m(s, T), () => e(s)), v(a, b), Mt();
}
var i2 = /* @__PURE__ */ u('<div class="prg svelte-1gnk2vw"><div class="top svelte-1gnk2vw"><b class="svelte-1gnk2vw">Downloading</b><span> </span></div><div class="track svelte-1gnk2vw"><i class="svelte-1gnk2vw"></i></div></div>'), l2 = /* @__PURE__ */ u(`<div class="line svelte-1gnk2vw"><span class="n svelte-1gnk2vw">1</span><div class="grow svelte-1gnk2vw"><b class="svelte-1gnk2vw">Download the Epic add-on</b><span class="svelte-1gnk2vw">About 17 MB, from Legendary's own GitHub page. It only runs when Haze asks it to.</span></div><button class="btn primary"><!>Download</button></div>`), o2 = /* @__PURE__ */ u(`<div class="line svelte-1gnk2vw"><span class="n ok svelte-1gnk2vw"><!></span><div class="grow svelte-1gnk2vw"><b class="svelte-1gnk2vw">Epic add-on is ready</b></div></div> <div class="line svelte-1gnk2vw"><span class="n svelte-1gnk2vw">2</span><div class="grow svelte-1gnk2vw"><b class="svelte-1gnk2vw">Sign in on Epic's own page</b><span class="svelte-1gnk2vw">The page opens in your browser. After you sign in it shows a code. Haze never sees your password.</span></div><button class="btn"><!>Open the page</button></div> <div class="line svelte-1gnk2vw"><span class="n svelte-1gnk2vw">3</span><div class="grow svelte-1gnk2vw"><b class="svelte-1gnk2vw">Paste the code here</b><span class="svelte-1gnk2vw">Copy the whole page or just the long code.</span> <div class="cd svelte-1gnk2vw"><input placeholder="Paste the code" aria-label="Epic sign-in code" spellcheck="false" class="svelte-1gnk2vw"/><button class="btn primary"> </button></div></div></div>`, 1), v2 = /* @__PURE__ */ u('<div class="line svelte-1gnk2vw"><span class="n ok svelte-1gnk2vw"><!></span><div class="grow svelte-1gnk2vw"><b class="svelte-1gnk2vw"> </b><span class="svelte-1gnk2vw"> </span></div> <button class="btn sm"> </button><button class="btn sm">Sign out</button></div>'), c2 = /* @__PURE__ */ u('<div class="err svelte-1gnk2vw"> </div>'), d2 = /* @__PURE__ */ u('<button class="rm svelte-1gnk2vw">Remove the Epic add-on</button>'), u2 = /* @__PURE__ */ u('<div class="steps svelte-1gnk2vw"><!> <!> <!></div>');
function f2(a, t) {
  St(t, !0);
  let s = /* @__PURE__ */ K(""), r = /* @__PURE__ */ K(""), l = /* @__PURE__ */ K(!1);
  const o = /* @__PURE__ */ x(() => c.epic || {}), d = /* @__PURE__ */ x(() => e(o).progress && e(o).progress.total ? Math.round(e(o).progress.done / e(o).progress.total * 100) : 0), f = async () => {
    m(r, "");
    const P = await Ee("epic:download");
    P && (c.epic = P);
  }, h = () => Ee("epic:loginUrl");
  async function p() {
    m(r, ""), m(l, !0);
    const P = await Ee("epic:login", e(s)).catch(() => null);
    if (m(l, !1), !P || !P.ok) {
      m(r, P && P.error || "Could not sign in right now.", !0);
      return;
    }
    m(s, ""), mt("Signed in to Epic Games.");
  }
  async function g() {
    const P = await Ee("epic:refresh");
    P && P.ok && mt("Epic library updated.");
  }
  async function _() {
    await Ee("epic:logout"), mt("Signed out of Epic Games.");
  }
  async function y() {
    await Ee("epic:remove"), mt("Removed the Epic download.");
  }
  var b = u2(), T = i(b);
  {
    var q = (P) => {
      var N = Kt(), M = Te(N);
      {
        var Y = (re) => {
          var se = i2(), $ = i(se), E = n(i($)), D = C(E, !0), X = n($), H = C(X);
          z(
            (G) => {
              w(D, G), xt(H, `width:${e(d) ?? ""}%`);
            },
            [
              () => e(o).progress && e(o).progress.total ? $a(e(o).progress.done) + " of " + $a(e(o).progress.total) : "Starting"
            ]
          ), v(re, se);
        }, V = (re) => {
          var se = l2(), $ = n(i(se), 2), E = i($);
          ge(E, { name: "download", size: 17 }), k("click", $, f), v(re, se);
        };
        S(M, (re) => {
          e(o).busy === "download" ? re(Y) : re(V, -1);
        });
      }
      v(P, N);
    }, I = (P) => {
      var N = o2(), M = Te(N), Y = i(M), V = i(Y);
      ge(V, { name: "check", size: 13, stroke: 3 });
      var re = n(M, 2), se = n(i(re), 2), $ = i(se);
      ge($, { name: "ext", size: 16 });
      var E = n(re, 2), D = n(i(E)), X = n(i(D), 3), H = i(X), G = n(H), F = C(G, !0);
      z(
        (U) => {
          G.disabled = U, w(F, e(l) || e(o).busy === "login" ? "Signing in" : "Connect");
        },
        [
          () => !e(s).trim() || e(l) || e(o).busy === "login"
        ]
      ), k("click", se, h), k("keydown", H, (U) => U.key === "Enter" && e(s).trim() && !e(l) && p()), ca(H, () => e(s), (U) => m(s, U)), k("click", G, p), v(P, N);
    }, L = (P) => {
      var N = v2(), M = i(N), Y = i(M);
      ge(Y, { name: "check", size: 13, stroke: 3 });
      var V = n(M), re = i(V), se = C(re), $ = n(re), E = C($), D = n(V, 2), X = C(D, !0), H = n(D);
      z(
        (G) => {
          w(se, `Signed in as ${e(o).account ?? ""}`), w(E, `${e(o).owned ?? ""} ${e(o).owned === 1 ? "game" : "games"} in your Epic library${G ?? ""}.`), D.disabled = !!e(o).busy, w(X, e(o).busy === "library" ? "Updating" : "Refresh"), H.disabled = !!e(o).busy;
        },
        [
          () => e(o).libAt ? ", updated " + Gr(e(o).libAt).toLowerCase() : ""
        ]
      ), k("click", D, g), k("click", H, _), v(P, N);
    };
    S(T, (P) => {
      e(o).toolReady ? e(o).signedIn ? P(L, -1) : P(I, 1) : P(q);
    });
  }
  var O = n(T, 2);
  {
    var J = (P) => {
      var N = c2(), M = C(N, !0);
      z(() => w(M, e(r) || e(o).error)), v(P, N);
    };
    S(O, (P) => {
      (e(r) || e(o).error && !e(o).busy) && P(J);
    });
  }
  var ne = n(O, 2);
  {
    var R = (P) => {
      var N = d2();
      z(() => N.disabled = !!e(o).busy), k("click", N, y), v(P, N);
    };
    S(ne, (P) => {
      e(o).toolReady && !e(o).custom && P(R);
    });
  }
  v(a, b), Mt();
}
Nt(["click", "keydown"]);
var h2 = /* @__PURE__ */ u('<span class="ln svelte-1l04y"> </span>'), p2 = /* @__PURE__ */ u('<span class="tm svelte-1l04y"><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M7.5 7h9A5.5 5.5 0 0122 12.5v1a4.5 4.5 0 01-7.9 3l-.9-1h-2.4l-.9 1a4.5 4.5 0 01-7.9-3v-1A5.5 5.5 0 017.5 7zm.5 2.5H7v1.5H5.5V12H7v1.5h1V12h1.5v-1H8zm8.5.5a1 1 0 100 2 1 1 0 000-2zm2 2a1 1 0 100 2 1 1 0 000-2z"></path></svg> </span>'), m2 = /* @__PURE__ */ u('<span class="b svelte-1l04y"> </span>'), g2 = /* @__PURE__ */ u('<div class="bt svelte-1l04y"></div>'), _2 = /* @__PURE__ */ u('<div class="dc svelte-1l04y" role="img" aria-label="A preview of your Discord profile"><div class="hd svelte-1l04y">Playing</div> <div class="row svelte-1l04y"><div class="big svelte-1l04y"><img alt="" class="svelte-1l04y"/><img class="small svelte-1l04y" alt=""/><!></div> <div class="tx svelte-1l04y"><b class="nm svelte-1l04y"> </b> <span class="ln svelte-1l04y"> </span> <!> <!></div></div> <!></div>'), b2 = /* @__PURE__ */ u('<div class="none svelte-1l04y">Nothing shows on Discord here. This part is switched off.</div>');
function y2(a, t) {
  St(t, !0);
  let s = /* @__PURE__ */ K(Ut(Date.now())), r = /* @__PURE__ */ K(0);
  ga(() => {
    const T = li(() => m(s, Date.now(), !0), 1e3, !0), q = li(() => Dr(r), 4e3);
    return () => {
      T(), q();
    };
  });
  const l = /* @__PURE__ */ x(() => t.p && t.p.card), o = /* @__PURE__ */ x(() => t.p && t.p.states || []), d = /* @__PURE__ */ x(() => e(o).length ? e(o)[e(r) % e(o).length] : e(l) && e(l).state || ""), f = (T) => {
    const q = Math.max(0, Math.floor(T / 1e3)), I = Math.floor(q / 3600), L = Math.floor(q % 3600 / 60);
    return (I ? I + ":" + String(L).padStart(2, "0") : String(L).padStart(2, "0")) + ":" + String(q % 60).padStart(2, "0");
  }, h = (T) => /raw\.githubusercontent\.com\/.*icon\.png$/.test(T || "") ? "/icon.png" : T, p = /* @__PURE__ */ x(() => e(l) && e(l).timestamps ? f(e(s) - e(l).timestamps.start) : "");
  var g = Kt(), _ = Te(g);
  {
    var y = (T) => {
      var q = _2(), I = n(i(q), 2), L = i(I), O = i(L), J = n(O), ne = n(J);
      {
        var R = (H) => {
        };
        S(ne, (H) => {
          e(l).assets.small_image || H(R);
        });
      }
      var P = n(L, 2), N = i(P), M = C(N, !0), Y = n(N, 2), V = C(Y, !0), re = n(Y, 2);
      {
        var se = (H) => {
          var G = h2(), F = C(G, !0);
          z(() => w(F, e(d))), v(H, G);
        };
        S(re, (H) => {
          e(d) && H(se);
        });
      }
      var $ = n(re, 2);
      {
        var E = (H) => {
          var G = p2(), F = n(i(G), 1, !0);
          z(() => w(F, e(p))), v(H, G);
        };
        S($, (H) => {
          e(p) && H(E);
        });
      }
      var D = n(I, 2);
      {
        var X = (H) => {
          var G = g2();
          We(G, 21, () => e(l).buttons, yt, (F, U) => {
            var de = m2(), ye = C(de, !0);
            z(() => w(ye, e(U).label)), v(F, de);
          }), v(H, G);
        };
        S(D, (H) => {
          e(l).buttons && e(l).buttons.length && H(X);
        });
      }
      z(
        (H, G) => {
          Le(O, "src", H), Le(J, "src", G), w(M, t.p.appName), w(V, e(l).details);
        },
        [
          () => h(e(l).assets.large_image),
          () => h(e(l).assets.small_image) || "/icon.png"
        ]
      ), Tt("error", J, (H) => H.currentTarget.style.display = "none"), v(T, q);
    }, b = (T) => {
      var q = b2();
      v(T, q);
    };
    S(_, (T) => {
      e(l) ? T(y) : T(b, -1);
    });
  }
  v(a, g), Mt();
}
var w2 = /* @__PURE__ */ u('<button class="clr svelte-1xc311x" aria-label="Clear the search"><!></button>'), k2 = /* @__PURE__ */ u("<button><!> </button>"), x2 = /* @__PURE__ */ u('<section class="grp svelte-1xc311x"><h2 class="svelte-1xc311x">Account</h2> <div class="card list svelte-1xc311x"><div class="row opt svelte-1xc311x"><div class="grow"><b>Your accounts, profile and linked services</b><div class="muted">Steam accounts, who can see your profile, Discord and GitHub are all on the Account page now.</div></div><button class="btn"><!>Open Account</button></div></div></section>'), S2 = /* @__PURE__ */ u('<section class="grp svelte-1xc311x"><h2 class="svelte-1xc311x">Startup and behaviour</h2> <div class="card list svelte-1xc311x"><div class="row opt svelte-1xc311x"><div class="grow"><b>Start with Windows</b><div class="muted">Open Haze when you sign in to your PC.</div></div><!></div> <div class="row opt svelte-1xc311x"><div class="grow"><b>Start minimised</b><div class="muted">When Windows starts Haze for you, it waits in the tray instead of opening a window. Needs Start with Windows.</div></div><!></div> <div class="row opt svelte-1xc311x"><div class="grow"><b>Close to the tray</b><div class="muted">The close button hides Haze to the tray instead of quitting, so play time keeps counting. Right-click the tray icon for your recent games.</div></div><!></div> <div class="row opt svelte-1xc311x"><div class="grow"><b>Show in Island</b><div class="muted">If the separate Island app is running, Haze shows the game you are playing (with a Stop button), how long your session was, and update progress in its pill at the top of your screen.</div></div><!></div> <div class="row opt svelte-1xc311x"><div class="grow"><b>Open on</b><div class="muted">The page Haze shows when it starts.</div></div><!></div> <div class="row opt svelte-1xc311x"><div class="grow"><b>Show the opening screen</b><div class="muted">The short logo screen when Haze starts.</div></div><!></div> <div class="row opt svelte-1xc311x"><div class="grow"><b>Show what changed after an update</b><div class="muted">The first time Haze opens after an update, it shows the release notes.</div></div><!></div> <div class="row opt svelte-1xc311x"><div class="grow"><b>Ask before closing during a game</b><div class="muted">Closing Haze stops counting your play time, so it checks first.</div></div><!></div></div></section>'), M2 = /* @__PURE__ */ u('<button class="btn"><!> </button>'), z2 = /* @__PURE__ */ u('<button class="btn sm">Take the tour</button>'), C2 = /* @__PURE__ */ u('<!><!><button class="btn sm">Remove</button>', 1), E2 = /* @__PURE__ */ u(`<section class="grp svelte-1xc311x"><h2 class="svelte-1xc311x">Appearance and performance</h2> <div class="card list svelte-1xc311x"><div class="row opt svelte-1xc311x"><div class="grow"><b>Haze 27.1 tour</b><div class="muted"> </div></div><button class="btn">Replay tour</button></div> <div class="row opt svelte-1xc311x"><div class="grow"><b>Navigation layout</b><div class="muted">Place navigation at the top or on the left. Left navigation reveals labels on hover and keyboard focus.</div></div><!></div> <div class="row opt svelte-1xc311x"><div class="grow"><b>Performance mode</b><div class="muted">Disable visual effects, motion and background decoration. Core library and launch controls remain available.</div></div><!></div> <div class="row opt svelte-1xc311x"><div class="grow"><b>App size</b><div class="muted">Makes everything in Haze bigger: text, buttons, covers and spacing. Small is 90%, Standard is 100%, Large is 115% and Larger is 130%. Small fits more on a small screen, and the bigger sizes suit high resolution screens or sitting further back.</div></div><!></div> <div class="row opt svelte-1xc311x"><div class="grow"><b>Colours from the game's art</b><div class="muted">The accent colour follows the game you are looking at. Off keeps the standard steel grey.</div></div><!></div> <div class="row opt svelte-1xc311x"><div class="grow"><b>Animated background</b><div class="muted">The slowly moving glow behind the app.</div></div><!></div> <div class="row opt svelte-1xc311x"><div class="grow"><b>Lighter animations during a game</b><div class="muted">While a game is running, looping animations stop and the blur behind panels is switched off, so Haze uses less of your GPU.</div></div><!></div> <div class="row opt svelte-1xc311x"><div class="grow"><b>Pause Haze while you play</b><div class="muted">While a game is running and Haze is in the background, its window is paused completely: it draws nothing and uses almost no CPU, GPU or memory. It wakes up the moment you open it.</div></div><!></div> <div class="row opt svelte-1xc311x"><div class="grow"><b>Simpler graphics</b><div class="muted">Turns off blur and large soft shadows. This makes Haze smoother on older PCs, virtual machines and Linux. It is on by default on Linux.</div></div><!></div> <div class="row opt svelte-1xc311x"><div class="grow"><b>Reduce motion</b><div class="muted">Turns off most animations. Haze also follows the Windows setting.</div></div><!></div> <div class="row opt svelte-1xc311x"><div class="grow"><b>Preview the 27.1 UI</b><div class="muted">A first look at the next interface: a floating dock, fluid springy animations and stretchy scrolling. It downloads from GitHub<!>, and the normal interface is untouched. If it ever misbehaves, press <b>Ctrl + Alt + Shift + U</b> to go back. <!></div></div> <!></div></div></section>`), A2 = /* @__PURE__ */ u(`<section class="grp svelte-1xc311x"><h2 class="svelte-1xc311x">Library</h2> <div class="card list svelte-1xc311x"><div class="row opt svelte-1xc311x"><div class="grow"><b>Sort the library by</b><div class="muted">How games are ordered when you open the library.</div></div><!></div> <div class="row opt svelte-1xc311x"><div class="grow"><b>Smart library</b><div class="muted">Keeps only games in your library. Apps from Steam that are not games, like Wallpaper Engine and other software, are left out. Haze asks Steam's store what each app is the first time, so it can take a moment, and it needs a connection for that.</div></div><!></div> <div class="row opt svelte-1xc311x"><div class="grow"><b>Show everything in the library</b><div class="muted">Haze hides soundtracks, demos, playtests, benchmarks, servers and tools by default. Turn this on to see them too.</div></div><!></div></div></section>`), T2 = /* @__PURE__ */ u('<section class="grp svelte-1xc311x"><h2 class="svelte-1xc311x">Sounds and notifications</h2> <div class="card list svelte-1xc311x"><div class="row opt svelte-1xc311x"><div class="grow"><b>Tell me when a download finishes</b><div class="muted">A Windows notification when a game finishes installing or updating.</div></div><!></div> <div class="row opt svelte-1xc311x"><div class="grow"><b>Tell me when I stop playing</b><div class="muted">A Windows notification with how long you played.</div></div><!></div></div></section>'), I2 = /* @__PURE__ */ u('<div class="row opt svelte-1xc311x"><div class="grow"><b>Install Epic games to</b><div class="muted"> </div></div><button class="btn"><!>Change</button></div>'), L2 = /* @__PURE__ */ u('<div class="row opt epicrow svelte-1xc311x"><div class="grow"><b>Your Epic library</b><div class="muted"> </div> <div class="epicsteps svelte-1xc311x"><!></div></div></div> <!>', 1), P2 = /* @__PURE__ */ u('<section class="grp svelte-1xc311x"><h2 class="svelte-1xc311x">Connections</h2> <div class="card list svelte-1xc311x"><div class="row opt svelte-1xc311x"><div class="grow"><b>Epic Games</b><div class="muted">Show your Epic Games next to your Steam games and start them from Haze. Installed games come from the Epic launcher; signing in adds everything you own.</div></div><!></div> <!></div></section>'), q2 = /* @__PURE__ */ u('<div class="row opt svelte-1xc311x"><div class="grow"><b>Show game names</b><div class="muted">Off shows only "Playing a game", with no name, art or Steam link.</div></div><!></div> <div class="row opt svelte-1xc311x"><div class="grow"><b>Show my stats</b><div class="muted">Achievements, play time, streak and ranking in the second line.</div></div><!></div> <div class="row opt svelte-1xc311x"><div class="grow"><b>Show it while I browse</b><div class="muted">Shows the page you are on and your library numbers when no game is running.</div></div><!></div> <div class="row opt svelte-1xc311x"><div class="grow"><b>Buttons</b><div class="muted">"View on Steam" and "Get Haze" under your status.</div></div><!></div>', 1), H2 = /* @__PURE__ */ u("<div><!></div>"), D2 = /* @__PURE__ */ u('<section class="grp svelte-1xc311x"><h2 class="dh svelte-1xc311x"><img class="dlogo svelte-1xc311x" src="/discord/logo-white.svg" alt="Discord" draggable="false"/></h2> <div class="card list svelte-1xc311x"><div class="row opt svelte-1xc311x"><div class="grow"><b>Show what I am doing on Discord</b><div class="muted">Your Discord profile shows the game you are playing, with its art and a live timer, and rotates through real numbers from your library: achievements (and what you unlocked this session), total and weekly play time, your day streak and where the game ranks. It needs the Discord app open on this PC.</div></div><!></div> <!> <div class="dprev svelte-1xc311x"><div class="dph svelte-1xc311x"><div class="grow"><b>Preview</b><div class="muted">This is how it looks on your Discord profile. It follows the switches above.<!></div></div><!></div><!></div> <div class="row opt svelte-1xc311x"><div class="grow"><b>Join the Haze Discord</b><div class="muted">Ask for help, share an idea or just say hello in the Haze community server.</div></div><button class="btn discord svelte-1xc311x"><img src="/discord/symbol-white.svg" alt="" draggable="false" class="svelte-1xc311x"/>Join</button></div></div></section>'), N2 = /* @__PURE__ */ u('<button class="btn" disabled="">Please wait</button>'), O2 = /* @__PURE__ */ u('<div class="two svelte-1xc311x"><button class="btn">Cancel</button><button class="btn primary">Go back</button></div>'), j2 = /* @__PURE__ */ u('<button class="btn"><!>Go back to stable</button>'), R2 = /* @__PURE__ */ u('<div class="row opt svelte-1xc311x"><div class="grow"><b>Go back to stable</b><div class="muted"><!></div></div> <!></div>'), F2 = /* @__PURE__ */ u('<section class="grp svelte-1xc311x"><h2 class="svelte-1xc311x">Updates</h2> <div class="card list svelte-1xc311x"><div class="row opt svelte-1xc311x"><div class="grow"><b>Check for updates automatically</b><div class="muted">Haze looks for a new version when it starts.</div></div><!></div> <div class="row opt chan svelte-1xc311x"><div class="grow"><b>Update channel</b><div class="muted">Choose which updates Haze offers you.</div></div> <div class="seg2 svelte-1xc311x" role="radiogroup" aria-label="Update channel"><div class="ind svelte-1xc311x"></div> <button role="radio">Beta</button> <button role="radio">Stable</button></div></div> <!> <div class="notice svelte-1xc311x"><!><div><b>Haze 26.11 is out as the stable version.</b><div class="muted svelte-1xc311x">If you are on the Beta channel you can stay there. Beta gets new features first, so you can test them before the stable release gets them. Switch to Stable any time if you would rather have only finished updates.</div></div></div> <div class="row opt svelte-1xc311x"><div class="grow"><b>Version <!></b><div class="muted"> </div></div><button class="btn"><!> </button></div></div></section>'), B2 = /* @__PURE__ */ u('<div class="row opt"><div class="grow"><b>Replace your saved library data?</b><div class="muted"> </div></div> <button class="btn">Cancel</button> <button class="btn">Confirm restore</button></div>'), W2 = /* @__PURE__ */ u('<section class="grp svelte-1xc311x"><h2 class="svelte-1xc311x">Data and help</h2> <div class="row opt"><div class="grow"><b>Library backup</b><div class="muted">Export preferences, favorites, collections, hidden games and notes. Account credentials are excluded.</div></div> <button class="btn">Export</button> <button class="btn">Restore</button></div> <!> <div class="card list svelte-1xc311x"><div class="row opt svelte-1xc311x"><div class="grow"><b>Open the data folder</b><div class="muted">Where Haze keeps your settings and play time.</div></div><button class="btn"><!>Open</button></div> <div class="row opt svelte-1xc311x"><div class="grow"><b>Clear saved Steam data</b><div class="muted">Removes the saved copies Haze keeps for offline use. Your settings and play time stay.</div></div><button class="btn"><!>Clear</button></div> <div class="row opt svelte-1xc311x"><div class="grow"><b>Copy diagnostics</b><div class="muted">Copies your Haze and Windows versions to paste into a bug report. It has nothing personal in it.</div></div><button class="btn"><!>Copy</button></div> <div class="row opt svelte-1xc311x"><div class="grow"><b>Report a bug or ask for something</b><div class="muted">Open the Haze page on GitHub.</div></div><button class="btn"><!>Open</button></div></div></section>'), U2 = /* @__PURE__ */ u('<div class="nohit svelte-1xc311x"><b class="svelte-1xc311x"> </b><div class="muted">Try a shorter word, like "sound" or "update".</div></div>'), G2 = /* @__PURE__ */ u('<div class="pg svelte-1xc311x"><!> <!> <!> <!> <!> <!> <!> <!> <!> <!></div>'), Y2 = /* @__PURE__ */ u('<div class="savebar svelte-1xc311x" role="status"><span class="msg svelte-1xc311x">Careful, you have unsaved changes!</span> <button class="save svelte-1xc311x"> </button></div>'), V2 = /* @__PURE__ */ u('<div class="page set svelte-1xc311x"><div class="phead svelte-1xc311x"><div class="shead rise svelte-1xc311x" style="--i:0"><div><h1 class="title">Settings</h1><p class="sub svelte-1xc311x">Haze <!> </p></div> <label class="find svelte-1xc311x"><!><input type="search" placeholder="Search settings" aria-label="Search settings" class="svelte-1xc311x"/><!></label></div></div> <div class="cols svelte-1xc311x"><nav class="cats rise svelte-1xc311x" style="--i:1" aria-label="Settings sections"></nav> <div class="panes svelte-1xc311x"><div class="stack svelte-1xc311x"><!></div></div></div></div> <!>', 1);
function $2(a, t) {
  St(t, !0);
  let s = /* @__PURE__ */ K(null), r = /* @__PURE__ */ K(!1);
  async function l() {
    m(r, !0);
    try {
      const ce = await Ee("backup:export");
      ce.cancelled || mt(ce.ok ? "Backup exported." : ce.error || "Export failed.", ce.ok ? void 0 : "bad");
    } catch {
      mt("Export failed.", "bad");
    } finally {
      m(r, !1);
    }
  }
  async function o() {
    m(r, !0);
    try {
      const ce = await Ee("backup:inspect");
      ce.ok ? m(s, ce, !0) : ce.cancelled || mt(ce.error || "Could not read backup.", "bad");
    } catch {
      mt("Could not read backup.", "bad");
    } finally {
      m(r, !1);
    }
  }
  async function d() {
    if (e(s)) {
      m(r, !0);
      try {
        const ce = await Ee("backup:restore", so(e(s).data));
        if (!ce.ok) {
          mt(ce.error || "Restore failed.", "bad");
          return;
        }
        m(s, null), location.reload();
      } catch {
        mt("Restore failed.", "bad");
      } finally {
        m(r, !1);
      }
    }
  }
  const f = /* @__PURE__ */ x(() => c.version.endsWith(".beta"));
  let h = /* @__PURE__ */ K(null), p = /* @__PURE__ */ K("game");
  qt(() => {
    if (!G("discord")) return;
    const ce = {
      discordNames: e(M).discordNames !== !1,
      discordStats: e(M).discordStats !== !1,
      discordBrowse: e(M).discordBrowse !== !1,
      discordButtons: e(M).discordButtons !== !1
    }, Re = e(p);
    let qe = !0;
    const Ae = setTimeout(
      async () => {
        const Ne = await Ee("presence:preview", { mode: Re, options: ce }).catch(() => null);
        qe && m(h, Ne, !0);
      },
      160
    );
    return () => {
      qe = !1, clearTimeout(Ae);
    };
  });
  let g = /* @__PURE__ */ K(null);
  ga(() => {
    Ee("discord:link").then((ce) => m(g, ce, !0)).catch(() => {
    });
  });
  let _ = /* @__PURE__ */ K(Ut({ installed: null, enabled: !1 })), y = /* @__PURE__ */ K(""), b = /* @__PURE__ */ K(null);
  const T = (ce) => (ce / 1048576).toFixed(1) + " MB";
  async function q() {
    m(_, await Ee("uipreview:status").catch(() => null) || e(_), !0), e(_).installed || m(b, await Ee("uipreview:available").catch(() => null), !0);
  }
  ga(q);
  async function I() {
    m(y, "get");
    const ce = await Ee("uipreview:download").catch(() => ({ ok: !1, error: "The download did not work." }));
    if (m(y, ""), !ce.ok) return mt(ce.error, "bad");
    mt("The 27.1 preview is downloaded."), await q();
  }
  async function L(ce) {
    const Re = await Ee("uipreview:set", ce);
    if (!Re.ok) return mt(Re.error, "bad");
    m(y, "reload"), setTimeout(() => location.reload(), 350);
  }
  async function O() {
    await Ee("uipreview:remove"), mt("The preview is removed.");
    const ce = e(_).enabled;
    await q(), ce && location.reload();
  }
  let J = /* @__PURE__ */ K(Ut({})), ne = /* @__PURE__ */ K(!1), R = /* @__PURE__ */ K(!1), P = /* @__PURE__ */ K(0);
  async function N() {
    m(R, !0), m(P, 0), m(ne, !1);
    const ce = window.sl.on("stable:progress", (qe) => {
      m(P, qe.percent, !0);
    }), Re = await Ee("update:goStable").catch((qe) => ({ ok: !1, error: String(qe && qe.message || qe) }));
    typeof ce == "function" && ce(), (!Re || !Re.ok) && (m(R, !1), mt(Re && Re.error || "Could not go back to stable.", "bad"));
  }
  const M = /* @__PURE__ */ x(() => ({ ...c.settings, ...e(J) })), Y = /* @__PURE__ */ x(() => Object.keys(e(J)).length > 0), V = /* @__PURE__ */ x(() => e(M).channel || "beta");
  function re(ce, Re) {
    const qe = c.settings[ce];
    if (Re === qe) {
      const { [ce]: Ae, ...Ne } = e(J);
      m(J, Ne, !0);
    } else m(J, { ...e(J), [ce]: Re }, !0);
  }
  const se = [
    ["general", "General", "cog"],
    ["appearance", "Appearance", "sliders"],
    ["library", "Library", "library"],
    ["notify", "Notifications", "news"],
    ["connections", "Connections", "ext"],
    ["discord", "Discord", "discord"],
    ["updates", "Updates", "refresh"],
    ["data", "Data and help", "folder"]
  ];
  let $ = /* @__PURE__ */ K(""), E = /* @__PURE__ */ K(Ut(se.some((ce) => ce[0] === c.ui.setcat) ? c.ui.setcat : "general")), D = /* @__PURE__ */ K(null), X = /* @__PURE__ */ K(null), H = /* @__PURE__ */ K(!1);
  const G = (ce) => !!e(
    $
    // searching looks through every section
  ).trim() || e(E) === ce;
  let F = /* @__PURE__ */ K(1);
  const U = /* @__PURE__ */ x(() => e($).trim() ? "all" : e(E)), de = () => matchMedia("(prefers-reduced-motion: reduce)").matches || c.settings.reduceMotion || c.settings.performanceMode, ye = () => de() ? { duration: 0 } : {
    y: 12 * e(F),
    duration: 380,
    delay: 15,
    easing: ja
  }, Se = () => de() ? { duration: 0 } : { y: -8 * e(F), duration: 210 };
  function be() {
    const ce = e(D)?.closest("main");
    ce && ce.scrollTop && ce.dispatchEvent(new Event("sl-reset"));
  }
  function pe(ce) {
    if (ce === e(E)) {
      m($, "");
      return;
    }
    m(F, se.findIndex((Re) => Re[0] === ce) > se.findIndex((Re) => Re[0] === e(E)) ? 1 : -1, !0), m(E, ce, !0), m($, ""), br({ setcat: ce }), be();
  }
  qt(() => {
    e($), e(E), e(M), e(_).installed, e(_).enabled, e(ne), e(R), e(g), c.settings.betaBuild, cs().then(() => {
      if (!e(D)) return;
      const ce = e($).trim().toLowerCase();
      let Re = 0;
      e(D).querySelectorAll(".row.opt, .notice, .dprev").forEach((Ae) => {
        const Ne = !ce || Ae.textContent.toLowerCase().includes(ce);
        Ae.hidden = !Ne;
        const at = Ae.querySelector('[role="switch"]'), Je = Ae.querySelector("b");
        at && Je && at.setAttribute("aria-label", Je.textContent), Ne && Re++;
      }), e(D).querySelectorAll("section.grp").forEach((Ae) => {
        Ae.hidden = !!ce && !Ae.querySelector(".row.opt:not([hidden]), .notice:not([hidden]), .dprev:not([hidden])");
      }), m(H, !!ce && !Re, !0);
    });
  });
  const Q = (ce) => re("channel", ce);
  let j = /* @__PURE__ */ K(!1), A = /* @__PURE__ */ K(!1);
  async function ie() {
    if (e(j) || !e(Y)) return;
    const ce = { ...e(J) };
    m(j, !0);
    try {
      await Ee("settings:set", ce);
      const Re = { ...e(M) };
      Object.assign(c.settings, ce), m(J, Object.fromEntries(Object.entries(Re).filter(([qe, Ae]) => Ae !== c.settings[qe])), !0), Qr(), mt("Settings saved."), ("showAllApps" in ce || "smartLibrary" in ce) && we(), "channel" in ce && B();
    } catch {
      mt("Could not save settings. Please try again.", "bad");
    } finally {
      m(j, !1);
    }
  }
  async function we() {
    c.games = [], await qa();
  }
  async function B() {
    m(A, !0);
    const ce = await Ee("update:check");
    m(A, !1), ce.ok ? ce.available ? (c.update = { version: ce.version, notes: ce.notes }, c.updateHidden = !1) : mt("You are on the latest version.") : mt(ce.error, "bad");
  }
  async function ae() {
    const ce = await Ee("app:copyDiagnostics");
    mt(
      ce ? "Copied. Paste it into your bug report." : "Could not copy. Try again.",
      ce ? void 0 : "bad"
    );
  }
  async function Z() {
    const ce = await Ee("app:clearCache");
    mt(ce.files ? "Cleared " + ce.files + " saved Steam files. They load again when needed." : "Nothing saved to clear.");
  }
  const W = (ce) => Ee("app:openUrl", ce), ve = [
    ["small", "Small"],
    ["normal", "Standard"],
    ["large", "Large"],
    ["larger", "Larger"]
  ], me = [
    ["home", "Home"],
    ["library", "Library"],
    ["last", "Last page"]
  ], Me = [
    ["name", "A to Z"],
    ["played", "Most played"],
    ["recent", "Recent"],
    ["installed", "Installed first"],
    ["size", "Largest"]
  ];
  var le = V2(), ze = Te(le), Oe = i(ze), fe = i(Oe), oe = i(fe), Ce = n(i(oe)), Ue = n(i(Ce));
  Or(Ue, {
    get v() {
      return c.version;
    }
  });
  var De = n(Ue, 1, !0), $e = n(oe, 2), Ze = i($e);
  ge(Ze, { name: "search", size: 16 });
  var Xe = n(Ze), dt = n(Xe);
  {
    var _e = (ce) => {
      var Re = w2(), qe = i(Re);
      ge(qe, { name: "x", size: 14 }), k("click", Re, (Ae) => {
        Ae.preventDefault(), m($, "");
      }), v(ce, Re);
    };
    S(dt, (ce) => {
      e($) && ce(_e);
    });
  }
  var ee = n(Oe, 2), ke = i(ee);
  We(ke, 21, () => se, ([ce, Re, qe]) => ce, (ce, Re) => {
    var qe = /* @__PURE__ */ x(() => Ca(e(Re), 3));
    let Ae = () => e(qe)[0], Ne = () => e(qe)[1], at = () => e(qe)[2];
    var Je = k2();
    let nt;
    var ot = i(Je);
    ge(ot, {
      get name() {
        return at();
      },
      size: 18
    });
    var ft = n(ot, 1, !0);
    z(
      (wt) => {
        nt = Be(Je, 1, "svelte-1xc311x", null, nt, { on: wt }), w(ft, Ne());
      },
      [() => !e($).trim() && e(E) === Ae()]
    ), k("click", Je, () => pe(Ae())), v(ce, Je);
  });
  var Ge = n(ke, 2), ue = i(Ge), he = i(ue);
  Ha(he, () => e(U), (ce) => {
    var Re = G2(), qe = i(Re);
    {
      var Ae = (_t) => {
        var te = x2(), He = n(i(te), 2), Ye = i(He), xe = n(i(Ye)), lt = i(xe);
        ge(lt, { name: "user", size: 17 }), k("click", xe, () => xa("account")), v(_t, te);
      }, Ne = /* @__PURE__ */ x(() => G("general"));
      S(qe, (_t) => {
        e(Ne) && _t(Ae);
      });
    }
    var at = n(qe, 2);
    {
      var Je = (_t) => {
        var te = S2(), He = n(i(te), 2), Ye = i(He), xe = n(i(Ye));
        ia(xe, {
          get checked() {
            return e(M).startWithWindows;
          },
          onchange: (Dt) => re("startWithWindows", Dt)
        });
        var lt = n(Ye, 2), Ve = n(i(lt));
        {
          let Dt = /* @__PURE__ */ x(() => !!e(M).startMinimised);
          ia(Ve, {
            get checked() {
              return e(Dt);
            },
            onchange: (Vt) => re("startMinimised", Vt)
          });
        }
        var rt = n(lt, 2), bt = n(i(rt));
        {
          let Dt = /* @__PURE__ */ x(() => !!e(M).closeToTray);
          ia(bt, {
            get checked() {
              return e(Dt);
            },
            onchange: (Vt) => re("closeToTray", Vt)
          });
        }
        var Et = n(rt, 2), Yt = n(i(Et));
        {
          let Dt = /* @__PURE__ */ x(() => e(M).island !== !1);
          ia(Yt, {
            get checked() {
              return e(Dt);
            },
            onchange: (Vt) => re("island", Vt)
          });
        }
        var Ot = n(Et, 2), aa = n(i(Ot));
        Js(aa, {
          get options() {
            return me;
          },
          get value() {
            return e(M).startPage;
          },
          label: "Start page",
          onchange: (Dt) => re("startPage", Dt)
        });
        var Zt = n(Ot, 2), Gt = n(i(Zt));
        {
          let Dt = /* @__PURE__ */ x(() => e(M).splash !== !1);
          ia(Gt, {
            get checked() {
              return e(Dt);
            },
            onchange: (Vt) => re("splash", Vt)
          });
        }
        var sa = n(Zt, 2), la = n(i(sa));
        {
          let Dt = /* @__PURE__ */ x(() => e(M).whatsNew !== !1);
          ia(la, {
            get checked() {
              return e(Dt);
            },
            onchange: (Vt) => re("whatsNew", Vt)
          });
        }
        var oa = n(sa, 2), Bt = n(i(oa));
        {
          let Dt = /* @__PURE__ */ x(() => e(M).confirmClose !== !1);
          ia(Bt, {
            get checked() {
              return e(Dt);
            },
            onchange: (Vt) => re("confirmClose", Vt)
          });
        }
        v(_t, te);
      }, nt = /* @__PURE__ */ x(() => G("general"));
      S(at, (_t) => {
        e(nt) && _t(Je);
      });
    }
    var ot = n(at, 2);
    {
      var ft = (_t) => {
        var te = E2(), He = n(i(te), 2), Ye = i(He), xe = i(Ye), lt = n(i(xe)), Ve = C(lt, !0), rt = n(xe), bt = n(Ye, 2), Et = n(i(bt));
        {
          let zt = /* @__PURE__ */ x(() => e(M).navigationLayout || "top");
          Js(Et, {
            options: [["top", "Top"], ["left", "Left"]],
            get value() {
              return e(zt);
            },
            label: "Navigation layout",
            onchange: (ut) => re("navigationLayout", ut)
          });
        }
        var Yt = n(bt, 2), Ot = n(i(Yt));
        {
          let zt = /* @__PURE__ */ x(() => !!e(M).performanceMode);
          ia(Ot, {
            get checked() {
              return e(zt);
            },
            onchange: (ut) => re("performanceMode", ut)
          });
        }
        var aa = n(Yt, 2), Zt = n(i(aa));
        {
          let zt = /* @__PURE__ */ x(() => e(M).uiScale || "normal");
          Js(Zt, {
            get options() {
              return ve;
            },
            get value() {
              return e(zt);
            },
            label: "App size",
            onchange: (ut) => re("uiScale", ut)
          });
        }
        var Gt = n(aa, 2), sa = n(i(Gt));
        {
          let zt = /* @__PURE__ */ x(() => !!e(M).artColour);
          ia(sa, {
            get checked() {
              return e(zt);
            },
            onchange: (ut) => re("artColour", ut)
          });
        }
        var la = n(Gt, 2), oa = n(i(la));
        {
          let zt = /* @__PURE__ */ x(() => e(M).animBg !== !1);
          ia(oa, {
            get checked() {
              return e(zt);
            },
            onchange: (ut) => re("animBg", ut)
          });
        }
        var Bt = n(la, 2), Dt = n(i(Bt));
        {
          let zt = /* @__PURE__ */ x(() => e(M).gameLite !== !1);
          ia(Dt, {
            get checked() {
              return e(zt);
            },
            onchange: (ut) => re("gameLite", ut)
          });
        }
        var Vt = n(Bt, 2), Ta = n(i(Vt));
        {
          let zt = /* @__PURE__ */ x(() => !!e(M).pauseInGame);
          ia(Ta, {
            get checked() {
              return e(zt);
            },
            onchange: (ut) => re("pauseInGame", ut)
          });
        }
        var _a = n(Vt, 2), Fa = n(i(_a));
        {
          let zt = /* @__PURE__ */ x(() => !!e(M).lightGfx);
          ia(Fa, {
            get checked() {
              return e(zt);
            },
            onchange: (ut) => re("lightGfx", ut)
          });
        }
        var Ya = n(_a, 2), Sa = n(i(Ya));
        {
          let zt = /* @__PURE__ */ x(() => !!e(M).reduceMotion);
          ia(Sa, {
            get checked() {
              return e(zt);
            },
            onchange: (ut) => re("reduceMotion", ut)
          });
        }
        var Qa = n(Ya, 2), ds = i(Qa), Ia = n(i(ds)), pa = n(i(Ia));
        {
          var Cs = (zt) => {
            var ut = za();
            z((Ht) => w(ut, `(${Ht ?? ""})`), [() => T(e(b).size)]), v(zt, ut);
          };
          S(pa, (zt) => {
            !e(_).installed && e(b) && e(b).ok && zt(Cs);
          });
        }
        var rs = n(pa, 4);
        {
          var et = (zt) => {
            var ut = za();
            z(() => w(ut, `Downloaded: version ${e(_).installed.version ?? ""}.`)), v(zt, ut);
          };
          S(rs, (zt) => {
            e(_).installed && zt(et);
          });
        }
        var Pt = n(ds, 2);
        {
          var ra = (zt) => {
            var ut = M2(), Ht = i(ut);
            ge(Ht, { name: "download", size: 17 });
            var na = n(Ht, 1, !0);
            z(() => {
              ut.disabled = e(y) === "get", w(na, e(y) === "get" ? "Downloading..." : "Download");
            }), k("click", ut, I), v(zt, ut);
          }, ua = (zt) => {
            var ut = C2(), Ht = Te(ut);
            {
              var na = (ys) => {
                var en = z2();
                k("click", en, () => window.dispatchEvent(new Event("sl-showcase"))), v(ys, en);
              };
              S(Ht, (ys) => {
                e(_).enabled && ys(na);
              });
            }
            var Ba = n(Ht);
            ia(Ba, {
              get checked() {
                return e(_).enabled;
              },
              onchange: L
            });
            var Mr = n(Ba);
            k("click", Mr, O), v(zt, ut);
          };
          S(Pt, (zt) => {
            e(_).installed ? zt(ua, -1) : zt(ra);
          });
        }
        z(() => {
          w(Ve, e(Y) ? "Save or discard changes before starting the tour." : c.running ? "Available after your game closes." : "Explore the new layout and try both navigation styles."), rt.disabled = e(Y) || !!c.running;
        }), k("click", rt, () => c.tour = !0), v(_t, te);
      }, wt = /* @__PURE__ */ x(() => G("appearance"));
      S(ot, (_t) => {
        e(wt) && _t(ft);
      });
    }
    var kt = n(ot, 2);
    {
      var ht = (_t) => {
        var te = A2(), He = n(i(te), 2), Ye = i(He), xe = n(i(Ye));
        Js(xe, {
          get options() {
            return Me;
          },
          get value() {
            return e(M).defaultSort;
          },
          label: "Default sort",
          onchange: (Et) => re("defaultSort", Et)
        });
        var lt = n(Ye, 2), Ve = n(i(lt));
        {
          let Et = /* @__PURE__ */ x(() => !!e(M).smartLibrary);
          ia(Ve, {
            get checked() {
              return e(Et);
            },
            onchange: (Yt) => re("smartLibrary", Yt)
          });
        }
        var rt = n(lt, 2), bt = n(i(rt));
        {
          let Et = /* @__PURE__ */ x(() => !!e(M).showAllApps);
          ia(bt, {
            get checked() {
              return e(Et);
            },
            onchange: (Yt) => re("showAllApps", Yt)
          });
        }
        v(_t, te);
      }, Fe = /* @__PURE__ */ x(() => G("library"));
      S(kt, (_t) => {
        e(Fe) && _t(ht);
      });
    }
    var tt = n(kt, 2);
    {
      var Qe = (_t) => {
        var te = T2(), He = n(i(te), 2), Ye = i(He), xe = n(i(Ye));
        {
          let rt = /* @__PURE__ */ x(() => e(M).notifyDone !== !1);
          ia(xe, {
            get checked() {
              return e(rt);
            },
            onchange: (bt) => re("notifyDone", bt)
          });
        }
        var lt = n(Ye, 2), Ve = n(i(lt));
        {
          let rt = /* @__PURE__ */ x(() => !!e(M).notifyStop);
          ia(Ve, {
            get checked() {
              return e(rt);
            },
            onchange: (bt) => re("notifyStop", bt)
          });
        }
        v(_t, te);
      }, it = /* @__PURE__ */ x(() => G("notify"));
      S(tt, (_t) => {
        e(it) && _t(Qe);
      });
    }
    var gt = n(tt, 2);
    {
      var je = (_t) => {
        var te = P2(), He = n(i(te), 2), Ye = i(He), xe = n(i(Ye));
        {
          let rt = /* @__PURE__ */ x(() => !!(c.epic && c.epic.enabled));
          ia(xe, {
            get checked() {
              return e(rt);
            },
            onchange: (bt) => Ee("epic:enable", bt).then((Et) => {
              Et && (c.epic = Et);
            })
          });
        }
        var lt = n(Ye, 2);
        {
          var Ve = (rt) => {
            var bt = L2(), Et = Te(bt), Yt = i(Et), Ot = n(i(Yt)), aa = C(Ot), Zt = n(Ot, 2), Gt = i(Zt);
            f2(Gt, {});
            var sa = n(Et, 2);
            {
              var la = (oa) => {
                var Bt = I2(), Dt = i(Bt), Vt = n(i(Dt)), Ta = C(Vt), _a = n(Dt), Fa = i(_a);
                ge(Fa, { name: "folder", size: 16 }), z(() => w(Ta, `The folder new Epic games are installed in: ${c.epic.base ?? ""}`)), k("click", _a, () => Ee("epic:chooseBase")), v(oa, Bt);
              };
              S(sa, (oa) => {
                c.epic.toolReady && oa(la);
              });
            }
            z(() => w(aa, `${c.epic.installed ?? ""} installed ${c.epic.installed === 1 ? "game" : "games"} found${c.epic.launcher ? "" : ". The Epic Games launcher is not installed, so games start from their own file"}.`)), v(rt, bt);
          };
          S(lt, (rt) => {
            c.epic && c.epic.enabled && rt(Ve);
          });
        }
        v(_t, te);
      }, ct = /* @__PURE__ */ x(() => G("connections"));
      S(gt, (_t) => {
        e(ct) && _t(je);
      });
    }
    var Ke = n(gt, 2);
    {
      var vt = (_t) => {
        var te = D2(), He = n(i(te), 2), Ye = i(He), xe = n(i(Ye));
        {
          let Bt = /* @__PURE__ */ x(() => !!e(M).discord);
          ia(xe, {
            get checked() {
              return e(Bt);
            },
            onchange: (Dt) => re("discord", Dt)
          });
        }
        var lt = n(Ye, 2);
        {
          var Ve = (Bt) => {
            var Dt = q2(), Vt = Te(Dt), Ta = n(i(Vt));
            {
              let Ia = /* @__PURE__ */ x(() => e(M).discordNames !== !1);
              ia(Ta, {
                get checked() {
                  return e(Ia);
                },
                onchange: (pa) => re("discordNames", pa)
              });
            }
            var _a = n(Vt, 2), Fa = n(i(_a));
            {
              let Ia = /* @__PURE__ */ x(() => e(M).discordStats !== !1);
              ia(Fa, {
                get checked() {
                  return e(Ia);
                },
                onchange: (pa) => re("discordStats", pa)
              });
            }
            var Ya = n(_a, 2), Sa = n(i(Ya));
            {
              let Ia = /* @__PURE__ */ x(() => e(M).discordBrowse !== !1);
              ia(Sa, {
                get checked() {
                  return e(Ia);
                },
                onchange: (pa) => re("discordBrowse", pa)
              });
            }
            var Qa = n(Ya, 2), ds = n(i(Qa));
            {
              let Ia = /* @__PURE__ */ x(() => e(M).discordButtons !== !1);
              ia(ds, {
                get checked() {
                  return e(Ia);
                },
                onchange: (pa) => re("discordButtons", pa)
              });
            }
            v(Bt, Dt);
          };
          S(lt, (Bt) => {
            e(M).discord && Bt(Ve);
          });
        }
        var rt = n(lt, 2), bt = i(rt), Et = i(bt), Yt = n(i(Et)), Ot = n(i(Yt));
        {
          var aa = (Bt) => {
            var Dt = za("It is off at the moment.");
            v(Bt, Dt);
          };
          S(Ot, (Bt) => {
            e(M).discord || Bt(aa);
          });
        }
        var Zt = n(Et);
        Js(Zt, {
          options: [["game", "Playing a game"], ["browse", "Browsing"]],
          get value() {
            return e(p);
          },
          label: "Preview",
          onchange: (Bt) => m(p, Bt, !0)
        });
        var Gt = n(bt);
        {
          var sa = (Bt) => {
            var Dt = H2();
            let Vt;
            var Ta = i(Dt);
            y2(Ta, {
              get p() {
                return e(h);
              }
            }), z(() => Vt = Be(Dt, 1, "dpc svelte-1xc311x", null, Vt, { off: !e(M).discord })), v(Bt, Dt);
          };
          S(Gt, (Bt) => {
            e(h) && Bt(sa);
          });
        }
        var la = n(rt, 2), oa = n(i(la));
        k("click", oa, () => W("https://discord.gg/kBzXWQevw5")), v(_t, te);
      }, st = /* @__PURE__ */ x(() => G("discord"));
      S(Ke, (_t) => {
        e(st) && _t(vt);
      });
    }
    var It = n(Ke, 2);
    {
      var $t = (_t) => {
        var te = F2(), He = n(i(te), 2), Ye = i(He), xe = n(i(Ye));
        ia(xe, {
          get checked() {
            return e(M).autoUpdate;
          },
          onchange: (Sa) => re("autoUpdate", Sa)
        });
        var lt = n(Ye, 2), Ve = n(i(lt), 2), rt = i(Ve), bt = n(rt, 2);
        let Et;
        var Yt = n(bt, 2);
        let Ot;
        At(Ve, (Sa) => En?.(Sa));
        var aa = n(lt, 2);
        {
          var Zt = (Sa) => {
            var Qa = R2(), ds = i(Qa), Ia = n(i(ds)), pa = i(Ia);
            {
              var Cs = (ut) => {
                var Ht = za();
                z((na) => w(Ht, na), [
                  () => e(P) < 100 ? "Downloading the stable version... " + Math.round(e(P)) + "%" : "Starting the installer. Haze closes and the installer puts the stable version back."
                ]), v(ut, Ht);
              }, rs = (ut) => {
                var Ht = za("This downloads the newest stable Haze, closes this beta and installs it over it. Your games, collections and play time are kept. Go back now?");
                v(ut, Ht);
              }, et = (ut) => {
                var Ht = za("Leave the beta and return to the newest stable version. Your games, collections and play time are kept.");
                v(ut, Ht);
              };
              S(pa, (ut) => {
                e(R) ? ut(Cs) : e(ne) ? ut(rs, 1) : ut(et, -1);
              });
            }
            var Pt = n(ds, 2);
            {
              var ra = (ut) => {
                var Ht = N2();
                v(ut, Ht);
              }, ua = (ut) => {
                var Ht = O2(), na = i(Ht), Ba = n(na);
                k("click", na, () => m(ne, !1)), k("click", Ba, N), v(ut, Ht);
              }, zt = (ut) => {
                var Ht = j2(), na = i(Ht);
                ge(na, { name: "back", size: 17 }), k("click", Ht, () => m(ne, !0)), v(ut, Ht);
              };
              S(Pt, (ut) => {
                e(R) ? ut(ra) : e(ne) ? ut(ua, 1) : ut(zt, -1);
              });
            }
            v(Sa, Qa);
          };
          S(aa, (Sa) => {
            c.settings.betaBuild && Sa(Zt);
          });
        }
        var Gt = n(aa, 2), sa = i(Gt);
        ge(sa, { name: "news", size: 20 });
        var la = n(Gt, 2), oa = i(la), Bt = i(oa), Dt = n(i(Bt));
        Or(Dt, {
          get v() {
            return c.version;
          }
        });
        var Vt = n(Bt), Ta = C(Vt), _a = n(oa), Fa = i(_a);
        ge(Fa, { name: "refresh", size: 17 });
        var Ya = n(Fa, 1, !0);
        z(() => {
          xt(rt, `transform: translateX(${e(V) === "release" ? 100 : 0}%)`), Le(bt, "aria-checked", e(V) === "beta"), Et = Be(bt, 1, "svelte-1xc311x", null, Et, { on: e(V) === "beta" }), Le(Yt, "aria-checked", e(V) === "release"), Ot = Be(Yt, 1, "svelte-1xc311x", null, Ot, { on: e(V) === "release" }), w(Ta, `Versions are the year and month, like 26.11.${e(f) ? " This is a beta build." : ""}`), _a.disabled = e(A), w(Ya, e(A) ? "Checking..." : "Check now");
        }), k("click", bt, () => Q("beta")), k("click", Yt, () => Q("release")), k("click", _a, B), v(_t, te);
      }, ta = /* @__PURE__ */ x(() => G("updates"));
      S(It, (_t) => {
        e(ta) && _t($t);
      });
    }
    var Ct = n(It, 2);
    {
      var Lt = (_t) => {
        var te = W2(), He = n(i(te), 2), Ye = n(i(He), 2), xe = n(Ye, 2), lt = n(He, 2);
        {
          var Ve = (Vt) => {
            var Ta = B2(), _a = i(Ta), Fa = n(i(_a)), Ya = C(Fa), Sa = n(_a, 2), Qa = n(Sa, 2);
            z(() => {
              w(Ya, `${e(s).counts.favorites ?? ""} favorites · ${e(s).counts.collections ?? ""} collections · ${e(s).counts.notes ?? ""} notes. A recovery copy is saved first.`), Sa.disabled = e(r), Qa.disabled = e(r);
            }), k("click", Sa, () => m(s, null)), k("click", Qa, d), v(Vt, Ta);
          };
          S(lt, (Vt) => {
            e(s) && Vt(Ve);
          });
        }
        var rt = n(lt, 2), bt = i(rt), Et = n(i(bt)), Yt = i(Et);
        ge(Yt, { name: "folder", size: 17 });
        var Ot = n(bt, 2), aa = n(i(Ot)), Zt = i(aa);
        ge(Zt, { name: "refresh", size: 17 });
        var Gt = n(Ot, 2), sa = n(i(Gt)), la = i(sa);
        ge(la, { name: "layers", size: 17 });
        var oa = n(Gt, 2), Bt = n(i(oa)), Dt = i(Bt);
        ge(Dt, { name: "ext", size: 17 }), z(() => {
          Ye.disabled = e(r), xe.disabled = e(r);
        }), k("click", Ye, l), k("click", xe, o), k("click", Et, () => Ee("app:openDataFolder")), k("click", aa, Z), k("click", sa, ae), k("click", Bt, () => W("https://github.com/imnotfisy/SteamLite/issues")), v(_t, te);
      }, Rt = /* @__PURE__ */ x(() => G("data"));
      S(Ct, (_t) => {
        e(Rt) && _t(Lt);
      });
    }
    var Qt = n(Ct, 2);
    {
      var Ft = (_t) => {
        var te = U2(), He = i(te), Ye = C(He);
        z(() => w(Ye, `No settings match "${e($) ?? ""}"`)), v(_t, te);
      };
      S(Qt, (_t) => {
        e(H) && _t(Ft);
      });
    }
    jt(1, Re, () => as, ye), jt(2, Re, () => as, Se), v(ce, Re);
  }), Xt(Ge, (ce) => m(X, ce), () => e(X)), Xt(ze, (ce) => m(D, ce), () => e(D));
  var Ie = n(ze, 2);
  {
    var Pe = (ce) => {
      var Re = Y2(), qe = n(i(Re), 2), Ae = C(qe, !0);
      z(() => {
        qe.disabled = e(j), w(Ae, e(j) ? "Saving…" : "Save");
      }), k("click", qe, ie), jt(1, Re, () => as, () => ({ y: 18, duration: 380, easing: ja })), jt(2, Re, () => Oa, () => ({ duration: 200 })), v(ce, Re);
    };
    S(Ie, (ce) => {
      e(Y) && ce(Pe);
    });
  }
  z(() => w(De, e(f) ? " (beta build)" : "")), k("input", Xe, be), ca(Xe, () => e($), (ce) => m($, ce)), v(a, le), Mt();
}
Nt(["input", "click"]);
var K2 = /* @__PURE__ */ u('<img alt="" draggable="false" class="svelte-11w59y9"/>'), Rl = /* @__PURE__ */ u('<span class="svelte-11w59y9"> </span>'), X2 = /* @__PURE__ */ u('<span class="pill ok svelte-11w59y9">Profile shared</span>'), Z2 = /* @__PURE__ */ u('<span class="pill svelte-11w59y9">Profile private</span>'), J2 = /* @__PURE__ */ u('<button class="code svelte-11w59y9" title="Copy your friend code"><span><small class="svelte-11w59y9">Your friend code</small><b class="svelte-11w59y9"> </b></span><!></button>'), Q2 = /* @__PURE__ */ u("<button><!> </button>"), e0 = /* @__PURE__ */ u('<img alt="" class="svelte-11w59y9"/>'), t0 = /* @__PURE__ */ u('<span class="signed svelte-11w59y9"><!>In use</span>'), a0 = /* @__PURE__ */ u('<button class="btn sm svelte-11w59y9">Switch</button><button class="btn sm danger svelte-11w59y9">Remove</button>', 1), s0 = /* @__PURE__ */ u('<div><div class="av svelte-11w59y9"><!></div> <div class="grow svelte-11w59y9"><b> </b><div class="faint"> </div></div> <!></div>'), r0 = /* @__PURE__ */ u('<div class="sech rise svelte-11w59y9" style="--i:2"><h2>Steam accounts</h2></div> <div class="card list rise accounts svelte-11w59y9" style="--i:3"><!> <div class="row svelte-11w59y9"><button class="btn svelte-11w59y9"><!>Add a Steam account</button><div class="grow svelte-11w59y9"></div><button class="btn danger svelte-11w59y9"><!>Sign out of all accounts</button></div></div>', 1), n0 = /* @__PURE__ */ u('<div class="sech rise svelte-11w59y9" style="--i:4"><h2>Profile and privacy</h2></div> <div class="card list rise svelte-11w59y9" style="--i:5"><div class="row opt svelte-11w59y9"><div class="grow svelte-11w59y9"><b>Share my profile</b><div class="muted svelte-11w59y9">Other Haze players can see your picture, banner, tagline, top games and the widgets you leave on. Off, and nobody but you can see it.</div></div><!></div> <div class="row opt svelte-11w59y9"><div class="grow svelte-11w59y9"><b>Show my Discord on my profile</b><div class="muted svelte-11w59y9"><!></div></div><span><!></span></div> <div class="row opt svelte-11w59y9"><div class="grow svelte-11w59y9"><b>What others see</b><div class="muted svelte-11w59y9">Change your picture, banner, tagline, colour and widgets, and hide any of them, from the profile editor.</div></div><button class="btn svelte-11w59y9">Open the editor</button></div></div>', 1), i0 = /* @__PURE__ */ u("Signed in as <b> </b> ", 1), l0 = /* @__PURE__ */ u('<span class="bad svelte-11w59y9"> </span>'), o0 = /* @__PURE__ */ u('<button class="btn svelte-11w59y9">Disconnect</button>'), v0 = /* @__PURE__ */ u('<button class="btn discordb svelte-11w59y9"> </button>'), c0 = /* @__PURE__ */ u("Signed in as <b> </b>. It is only used to publish your modules as Gists, and it cannot touch anything else on your account.", 1), d0 = /* @__PURE__ */ u('<button class="btn svelte-11w59y9">Sign out</button>'), u0 = /* @__PURE__ */ u('<button class="btn svelte-11w59y9">Sign in</button>'), f0 = /* @__PURE__ */ u('<div class="sech rise svelte-11w59y9" style="--i:6"><h2>Linked services</h2></div> <div class="card list rise svelte-11w59y9" style="--i:7"><div class="row opt svelte-11w59y9"><div class="svc discord svelte-11w59y9"><img src="/discord/symbol-white.svg" alt="" draggable="false" class="svelte-11w59y9"/></div> <div class="grow svelte-11w59y9"><b>Discord</b><div class="muted svelte-11w59y9"><!><!></div></div> <!></div> <div class="row opt svelte-11w59y9"><div class="svc github svelte-11w59y9"><svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true"><path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.7 5.4-5.27 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5z"></path></svg></div> <div class="grow svelte-11w59y9"><b>GitHub</b><div class="muted svelte-11w59y9"><!></div></div> <!></div></div>', 1), h0 = /* @__PURE__ */ u('<div class="sech rise svelte-11w59y9" style="--i:8"><h2>Your data</h2></div> <div class="card list rise svelte-11w59y9" style="--i:9"><div class="row opt svelte-11w59y9"><div class="grow svelte-11w59y9"><b>Open the data folder</b><div class="muted svelte-11w59y9">Where Haze keeps your settings, favorites, modules and play time, on this PC. Nothing in it is sent anywhere unless you share your profile.</div></div><button class="btn svelte-11w59y9"><!>Open</button></div></div>', 1), p0 = /* @__PURE__ */ u('<div class="content svelte-11w59y9"><!></div>'), m0 = /* @__PURE__ */ u(`<h2 class="svelte-11w59y9">Continue in your browser</h2><p class="muted svelte-11w59y9">Discord's page opened in your browser. Approve it there and this window updates by itself. Haze only asks who you are.</p> <div class="wait svelte-11w59y9"><span class="spin svelte-11w59y9"></span>Waiting for Discord...</div> <div class="dr svelte-11w59y9"><button class="btn">Cancel</button><button class="btn">Open it again</button></div>`, 1), g0 = /* @__PURE__ */ u('<h2 class="svelte-11w59y9">That did not work</h2><p class="muted svelte-11w59y9"> </p><div class="dr svelte-11w59y9"><button class="btn">Close</button><button class="btn primary">Try again</button></div>', 1), Fl = /* @__PURE__ */ u('<div class="back svelte-11w59y9" role="presentation"><div class="dlg glass svelte-11w59y9" role="dialog" tabindex="-1"><!></div></div>'), _0 = /* @__PURE__ */ u('<div class="back svelte-11w59y9" role="presentation"><div class="dlg glass svelte-11w59y9" role="alertdialog" tabindex="-1"><h2 class="svelte-11w59y9">Sign out of Haze?</h2><p class="muted svelte-11w59y9">This signs out of every Steam account in Haze on this PC. Your settings and play time stay where they are.</p> <div class="dr svelte-11w59y9"><button class="btn">Cancel</button><button class="btn danger">Sign out</button></div></div></div>'), b0 = /* @__PURE__ */ u('<h2 class="svelte-11w59y9">Starting...</h2><p class="muted svelte-11w59y9">Asking GitHub for a code.</p>', 1), y0 = /* @__PURE__ */ u('<h2 class="svelte-11w59y9">Sign in to GitHub</h2><p class="muted svelte-11w59y9">Open GitHub and type this code. Haze only asks to create and change Gists, nothing else on your account.</p> <div class="gcode svelte-11w59y9"> </div><div class="dr svelte-11w59y9"><button class="btn">Cancel</button><button class="btn primary">Open GitHub</button></div><p class="muted sm svelte-11w59y9">Waiting for you to approve it...</p>', 1), w0 = /* @__PURE__ */ u('<h2 class="svelte-11w59y9">That did not work</h2><p class="muted svelte-11w59y9"> </p><div class="dr svelte-11w59y9"><button class="btn">Close</button></div>', 1), k0 = /* @__PURE__ */ u('<div class="page account svelte-11w59y9"><h1 class="title">Account</h1> <div class="layout svelte-11w59y9"><div class="identity"><div class="card me rise svelte-11w59y9" style="--i:1"><div class="pic svelte-11w59y9"><!><i></i></div> <div class="who svelte-11w59y9"><h2 class="svelte-11w59y9"> </h2> <div class="faint"> </div> <div class="chips svelte-11w59y9"><span> </span> <!></div></div> <div class="acts svelte-11w59y9"><button class="btn primary svelte-11w59y9"><!>Edit profile</button><button class="btn svelte-11w59y9"><!>View profile</button></div> <!></div></div> <div class="controls svelte-11w59y9"><nav aria-label="Account sections" class="svelte-11w59y9"></nav> <!></div></div></div> <!> <!> <!>', 1);
function x0(a, t) {
  St(t, !0);
  let s = /* @__PURE__ */ K(Ut(c.me)), r = /* @__PURE__ */ K(Ut({ signedIn: !1, login: "" })), l = /* @__PURE__ */ K(Ut(c.discordLink)), o = /* @__PURE__ */ K(!1), d = /* @__PURE__ */ K(""), f = /* @__PURE__ */ K(!1), h = /* @__PURE__ */ K(null), p = 0;
  const g = /* @__PURE__ */ x(() => fa.profiles.find((ue) => ue.steamId === fa.activeId) || fa.profiles[0] || null), _ = /* @__PURE__ */ x(() => c.look && c.look.avatarImage || e(g) && e(g).avatar || ""), y = /* @__PURE__ */ x(() => !!c.settings.onlineShare);
  ga(async () => {
    qs(), Ee("online:me").then((ue) => {
      ue && (m(s, ue, !0), c.me = ue);
    }).catch(() => {
    }), Ee("github:status").then((ue) => ue && m(r, ue, !0)).catch(() => {
    }), Ee("discord:link").then((ue) => {
      m(l, ue, !0), c.discordLink = ue;
    }).catch(() => {
    });
  }), Zr(() => {
    clearInterval(p), clearInterval(M), Ee("github:cancel"), Ee("discord:oauthCancel");
  });
  async function b(ue) {
    await Ee("settings:set", { onlineShare: ue }), c.settings = { ...c.settings, onlineShare: ue }, Qr(), Ee("online:me").then((he) => {
      he && (m(s, he, !0), c.me = he);
    }), mt(ue ? "Your profile can now be seen by other Haze players." : "Your profile is hidden from other Haze players.");
  }
  const T = /* @__PURE__ */ x(() => !!c.settings.onlineDiscord);
  async function q(ue) {
    await Ee("settings:set", { onlineDiscord: ue }), c.settings = { ...c.settings, onlineDiscord: ue }, Ee("online:setLook", {}), mt(ue ? "Your Discord name is shown on your profile." : "Your Discord name is hidden.");
  }
  async function I() {
    const ue = await Ee("app:copyText", e(s).code);
    mt(ue ? "Friend code copied." : "Could not copy it.", ue ? void 0 : "bad");
  }
  const L = () => {
    xa("profile"), c.editOpen = !0;
  };
  let O = /* @__PURE__ */ K("Steam accounts");
  const J = [
    ["Steam accounts", "users"],
    ["Profile and privacy", "eye"],
    ["Linked services", "ext"],
    ["Your data", "folder"]
  ];
  async function ne(ue) {
    await Di(ue), mt("Switched account."), qs();
  }
  async function R(ue) {
    await Ee("account:remove", ue), qs();
  }
  async function P() {
    m(f, !1), await Ni();
  }
  let N = /* @__PURE__ */ K(null), M = 0;
  async function Y() {
    m(d, ""), m(o, !0);
    const ue = await Ee("discord:oauthStart").catch(() => null);
    if (m(o, !1), !ue || !ue.ok) {
      m(d, ue && ue.error || "Could not start the sign-in.", !0);
      return;
    }
    m(N, { step: "wait", url: ue.url }, !0), clearInterval(M), M = setInterval(
      async () => {
        const he = await Ee("discord:oauthPoll").catch(() => null);
        if (!e(N)) return clearInterval(M);
        he && he.done ? (clearInterval(M), m(l, he.link, !0), c.discordLink = he.link, m(N, null), mt("Signed in with Discord as " + he.link.name + ".")) : he && he.error && (clearInterval(M), m(N, { step: "err", err: he.error }, !0));
      },
      1500
    );
  }
  function V() {
    clearInterval(M), Ee("discord:oauthCancel"), m(N, null);
  }
  async function re() {
    await Ee("discord:unlink"), m(l, null), c.discordLink = null;
  }
  async function se() {
    m(h, { step: "work", code: "", uri: "", err: "" }, !0);
    const ue = await Ee("github:start").catch(() => null);
    if (!ue || !ue.ok) return m(
      h,
      {
        ...e(h),
        step: "err",
        err: ue && ue.error || "GitHub could not be reached."
      },
      !0
    );
    m(h, { ...e(h), step: "code", code: ue.code, uri: ue.uri }, !0), clearInterval(p), p = setInterval(
      async () => {
        const he = await Ee("github:poll").catch(() => null);
        if (!e(h) || e(h).step !== "code") return clearInterval(p);
        he && he.done ? (clearInterval(p), m(r, { signedIn: !0, login: he.login }, !0), m(h, null), mt("Signed in to GitHub as " + (he.login || "you") + ".")) : he && he.error && (clearInterval(p), m(h, { ...e(h), step: "err", err: he.error }, !0));
      },
      2e3
    );
  }
  function $() {
    clearInterval(p), Ee("github:cancel"), m(h, null);
  }
  async function E() {
    await Ee("github:signOut"), m(r, { signedIn: !1, login: "" }, !0), mt("Signed out of GitHub.");
  }
  var D = k0(), X = Te(D), H = n(i(X), 2), G = i(H), F = i(G), U = i(F), de = i(U);
  {
    var ye = (ue) => {
      var he = K2();
      z(() => Le(he, "src", e(_))), v(ue, he);
    }, Se = (ue) => {
      var he = Rl(), Ie = C(he, !0);
      z((Pe) => w(Ie, Pe), [
        () => (c.look && c.look.name || e(s) && e(s).name || e(g) && e(g).name || "?")[0].toUpperCase()
      ]), v(ue, he);
    };
    S(de, (ue) => {
      e(_) ? ue(ye) : ue(Se, -1);
    });
  }
  var be = n(de);
  let pe;
  var Q = n(U, 2), j = i(Q), A = C(j, !0), ie = n(j, 2), we = C(ie), B = n(ie, 2), ae = i(B);
  let Z;
  var W = C(ae, !0), ve = n(ae, 2);
  {
    var me = (ue) => {
      var he = X2();
      v(ue, he);
    }, Me = (ue) => {
      var he = Z2();
      v(ue, he);
    };
    S(ve, (ue) => {
      e(y) ? ue(me) : ue(Me, -1);
    });
  }
  var le = n(Q, 2), ze = i(le), Oe = i(ze);
  ge(Oe, { name: "pencil", size: 16 });
  var fe = n(ze), oe = i(fe);
  ge(oe, { name: "user", size: 16 });
  var Ce = n(le, 2);
  {
    var Ue = (ue) => {
      var he = J2(), Ie = i(he), Pe = n(i(Ie)), ce = C(Pe, !0), Re = n(Ie);
      ge(Re, { name: "layers", size: 18 }), z(() => w(ce, e(s).code)), k("click", he, I), v(ue, he);
    };
    S(Ce, (ue) => {
      e(s) && e(s).code && ue(Ue);
    });
  }
  var De = n(G, 2), $e = i(De);
  We($e, 21, () => J, yt, (ue, he) => {
    var Ie = /* @__PURE__ */ x(() => Ca(e(he), 2));
    let Pe = () => e(Ie)[0], ce = () => e(Ie)[1];
    var Re = Q2();
    let qe;
    var Ae = i(Re);
    ge(Ae, {
      get name() {
        return ce();
      },
      size: 16
    });
    var Ne = n(Ae, 1, !0);
    z(() => {
      Le(Re, "aria-pressed", e(O) === Pe()), qe = Be(Re, 1, "svelte-11w59y9", null, qe, { current: e(O) === Pe() }), w(Ne, Pe());
    }), k("click", Re, () => m(O, Pe(), !0)), v(ue, Re);
  });
  var Ze = n($e, 2);
  Ha(Ze, () => e(O), (ue) => {
    var he = p0(), Ie = i(he);
    {
      var Pe = (Ae) => {
        var Ne = r0(), at = n(Te(Ne), 2), Je = i(at);
        We(Je, 17, () => fa.profiles, (ht) => ht.steamId, (ht, Fe) => {
          var tt = s0();
          let Qe;
          var it = i(tt), gt = i(it);
          {
            var je = (Rt) => {
              var Qt = e0();
              z(() => Le(Qt, "src", e(Fe).avatar)), v(Rt, Qt);
            }, ct = (Rt) => {
              var Qt = Rl(), Ft = C(Qt, !0);
              z((_t) => w(Ft, _t), [() => (e(Fe).name || "?")[0].toUpperCase()]), v(Rt, Qt);
            };
            S(gt, (Rt) => {
              e(Fe).avatar ? Rt(je) : Rt(ct, -1);
            });
          }
          var Ke = n(it, 2), vt = i(Ke), st = C(vt, !0), It = n(vt), $t = C(It, !0), ta = n(Ke, 2);
          {
            var Ct = (Rt) => {
              var Qt = t0(), Ft = i(Qt);
              ge(Ft, { name: "check", size: 14, stroke: 3 }), v(Rt, Qt);
            }, Lt = (Rt) => {
              var Qt = a0(), Ft = Te(Qt), _t = n(Ft);
              k("click", Ft, () => ne(e(Fe).steamId)), k("click", _t, () => R(e(Fe).steamId)), v(Rt, Qt);
            };
            S(ta, (Rt) => {
              e(Fe).steamId === fa.activeId ? Rt(Ct) : Rt(Lt, -1);
            });
          }
          z(() => {
            Qe = Be(tt, 1, "row acc svelte-11w59y9", null, Qe, { selected: e(Fe).steamId === fa.activeId }), w(st, e(Fe).name), w($t, e(Fe).steamId);
          }), v(ht, tt);
        });
        var nt = n(Je, 2), ot = i(nt), ft = i(ot);
        ge(ft, { name: "plus", size: 17 });
        var wt = n(ot, 2), kt = i(wt);
        ge(kt, { name: "logout", size: 17 }), k("click", ot, () => c.addAccount = !0), k("click", wt, () => m(f, !0)), v(Ae, Ne);
      }, ce = (Ae) => {
        var Ne = n0(), at = n(Te(Ne), 2), Je = i(at), nt = n(i(Je));
        ia(nt, {
          get checked() {
            return e(y);
          },
          onchange: b
        });
        var ot = n(Je, 2), ft = i(ot), wt = n(i(ft)), kt = i(wt);
        {
          var ht = (Ke) => {
            var vt = za("Sign in with Discord below first.");
            v(Ke, vt);
          }, Fe = (Ke) => {
            var vt = za("Turn on Share my profile first.");
            v(Ke, vt);
          }, tt = (Ke) => {
            var vt = za("Friends see your Discord name on your profile and a small Discord mark next to you in their friends list. It is off until you turn it on.");
            v(Ke, vt);
          };
          S(kt, (Ke) => {
            e(l) ? e(y) ? Ke(tt, -1) : Ke(Fe, 1) : Ke(ht);
          });
        }
        var Qe = n(ft);
        let it;
        var gt = i(Qe);
        {
          let Ke = /* @__PURE__ */ x(() => e(T) && !!e(l) && e(y));
          ia(gt, {
            get checked() {
              return e(Ke);
            },
            onchange: q
          });
        }
        var je = n(ot, 2), ct = n(i(je));
        z(() => it = Be(Qe, 1, "svelte-11w59y9", null, it, { off: !e(l) || !e(y) })), k("click", ct, L), v(Ae, Ne);
      }, Re = (Ae) => {
        var Ne = f0(), at = n(Te(Ne), 2), Je = i(at), nt = n(i(Je), 2), ot = n(i(nt)), ft = i(ot);
        {
          var wt = (Ct) => {
            var Lt = i0(), Rt = n(Te(Lt)), Qt = C(Rt, !0), Ft = n(Rt);
            z(() => {
              w(Qt, e(l).name), w(Ft, `${e(l).username && e(l).username !== e(l).name ? " (" + e(l).username + ")" : ""}${e(l).verified ? ", confirmed by Discord" : ""}. ${e(T) && e(y) ? "Visible on your profile." : "Hidden from other players."}`);
            }), v(Ct, Lt);
          }, kt = (Ct) => {
            var Lt = za("Sign in with your Discord account. Discord's own page opens in your browser, and Haze only learns your name and picture. It never sees your password or your messages.");
            v(Ct, Lt);
          };
          S(ft, (Ct) => {
            e(l) ? Ct(wt) : Ct(kt, -1);
          });
        }
        var ht = n(ft);
        {
          var Fe = (Ct) => {
            var Lt = l0(), Rt = C(Lt, !0);
            z(() => w(Rt, e(d))), v(Ct, Lt);
          };
          S(ht, (Ct) => {
            e(d) && Ct(Fe);
          });
        }
        var tt = n(nt, 2);
        {
          var Qe = (Ct) => {
            var Lt = o0();
            k("click", Lt, re), v(Ct, Lt);
          }, it = (Ct) => {
            var Lt = v0(), Rt = C(Lt, !0);
            z(() => {
              Lt.disabled = e(o), w(Rt, e(o) ? "Opening..." : "Sign in with Discord");
            }), k("click", Lt, Y), v(Ct, Lt);
          };
          S(tt, (Ct) => {
            e(l) ? Ct(Qe) : Ct(it, -1);
          });
        }
        var gt = n(Je, 2), je = n(i(gt), 2), ct = n(i(je)), Ke = i(ct);
        {
          var vt = (Ct) => {
            var Lt = c0(), Rt = n(Te(Lt)), Qt = C(Rt, !0);
            z(() => w(Qt, e(r).login || "you")), v(Ct, Lt);
          }, st = (Ct) => {
            var Lt = za("Connect your GitHub account to manage Gists.");
            v(Ct, Lt);
          };
          S(Ke, (Ct) => {
            e(r).signedIn ? Ct(vt) : Ct(st, -1);
          });
        }
        var It = n(je, 2);
        {
          var $t = (Ct) => {
            var Lt = d0();
            k("click", Lt, E), v(Ct, Lt);
          }, ta = (Ct) => {
            var Lt = u0();
            k("click", Lt, se), v(Ct, Lt);
          };
          S(It, (Ct) => {
            e(r).signedIn ? Ct($t) : Ct(ta, -1);
          });
        }
        v(Ae, Ne);
      }, qe = (Ae) => {
        var Ne = h0(), at = n(Te(Ne), 2), Je = i(at), nt = n(i(Je)), ot = i(nt);
        ge(ot, { name: "folder", size: 17 }), k("click", nt, () => Ee("app:openDataFolder")), v(Ae, Ne);
      };
      S(Ie, (Ae) => {
        e(O) === "Steam accounts" ? Ae(Pe) : e(O) === "Profile and privacy" ? Ae(ce, 1) : e(O) === "Linked services" ? Ae(Re, 2) : e(O) === "Your data" && Ae(qe, 3);
      });
    }
    v(ue, he);
  });
  var Xe = n(X, 2);
  {
    var dt = (ue) => {
      var he = Fl(), Ie = i(he), Pe = i(Ie);
      {
        var ce = (qe) => {
          var Ae = m0(), Ne = n(Te(Ae), 5), at = i(Ne), Je = n(at);
          k("click", at, V), k("click", Je, () => Ee("app:openUrl", e(N).url)), v(qe, Ae);
        }, Re = (qe) => {
          var Ae = g0(), Ne = n(Te(Ae)), at = C(Ne, !0), Je = n(Ne), nt = i(Je), ot = n(nt);
          z(() => w(at, e(N).err)), k("click", nt, V), k("click", ot, () => {
            m(N, null), Y();
          }), v(qe, Ae);
        };
        S(Pe, (qe) => {
          e(N).step === "wait" ? qe(ce) : qe(Re, -1);
        });
      }
      k("click", he, V), k("click", Ie, (qe) => qe.stopPropagation()), k("keydown", Ie, () => {
      }), v(ue, he);
    };
    S(Xe, (ue) => {
      e(N) && ue(dt);
    });
  }
  var _e = n(Xe, 2);
  {
    var ee = (ue) => {
      var he = _0(), Ie = i(he), Pe = n(i(Ie), 3), ce = i(Pe), Re = n(ce);
      k("click", he, () => m(f, !1)), k("click", Ie, (qe) => qe.stopPropagation()), k("keydown", Ie, () => {
      }), k("click", ce, () => m(f, !1)), k("click", Re, P), v(ue, he);
    };
    S(_e, (ue) => {
      e(f) && ue(ee);
    });
  }
  var ke = n(_e, 2);
  {
    var Ge = (ue) => {
      var he = Fl(), Ie = i(he), Pe = i(Ie);
      {
        var ce = (Ae) => {
          var Ne = b0();
          v(Ae, Ne);
        }, Re = (Ae) => {
          var Ne = y0(), at = n(Te(Ne), 3), Je = C(at, !0), nt = n(at), ot = i(nt), ft = n(ot);
          z(() => w(Je, e(h).code)), k("click", ot, $), k("click", ft, () => Ee("app:openUrl", e(h).uri)), v(Ae, Ne);
        }, qe = (Ae) => {
          var Ne = w0(), at = n(Te(Ne)), Je = C(at, !0), nt = n(at), ot = C(nt);
          z(() => w(Je, e(h).err)), k("click", ot, $), v(Ae, Ne);
        };
        S(Pe, (Ae) => {
          e(h).step === "work" ? Ae(ce) : e(h).step === "code" ? Ae(Re, 1) : Ae(qe, -1);
        });
      }
      k("click", he, $), k("click", Ie, (Ae) => Ae.stopPropagation()), k("keydown", Ie, () => {
      }), v(ue, he);
    };
    S(ke, (ue) => {
      e(h) && ue(Ge);
    });
  }
  z(() => {
    pe = Be(be, 1, "dot svelte-11w59y9", null, pe, { off: e(s) && e(s).offline }), w(A, c.look && c.look.name || e(s) && e(s).name || e(g) && e(g).name || "You"), w(we, `Steam ID ${(e(g) && e(g).steamId || e(s) && e(s).steamid || "") ?? ""}`), Z = Be(ae, 1, "pill svelte-11w59y9", null, Z, { ok: e(s) && e(s).linked }), w(W, e(s) && e(s).linked ? "Haze account linked" : e(s) && e(s).offline ? "Haze is offline" : "Not linked yet");
  }), k("click", ze, L), k("click", fe, () => xa("profile")), v(a, D), Mt();
}
Nt(["click", "keydown"]);
var S0 = /* @__PURE__ */ u('<div class="frost svelte-153cihh" aria-hidden="true"></div>'), M0 = /* @__PURE__ */ u('<div class="boot svelte-153cihh"><img src="/icon.png" alt="" class="svelte-153cihh"/></div>'), z0 = /* @__PURE__ */ u('<main class="solo svelte-153cihh"><!></main>'), C0 = /* @__PURE__ */ u('<div class="view svelte-153cihh"><!></div>'), E0 = /* @__PURE__ */ u('<!> <main class="svelte-153cihh"><div class="stretch svelte-153cihh"><!> <!></div></main>', 1), A0 = /* @__PURE__ */ u("<!> <!> <!> <!> <!> <!> <!> <!> <!> <!> <!> <!> <!> <!>", 1);
function T0(a, t) {
  St(t, !0), qt(() => {
    document.documentElement.dataset.gaming = c.running && c.settings.gameLite !== !1 ? "1" : "";
  });
  function s() {
    document.documentElement.dataset.idle = document.documentElement.dataset.gaming === "1" && (document.hidden || !document.hasFocus()) ? "1" : "";
  }
  qt(() => {
    c.running, c.settings.gameLite, s();
  });
  let r = /* @__PURE__ */ K(!1), l = !1;
  qt(() => {
    !l && c.ready && c.signedIn && !c.migrate && !e(d) && !c.onboard && !c.whatsNew && !c.themeNotice && !c.ui.showcase && (l = !0, setTimeout(() => m(r, !0), 600));
  });
  const o = () => {
    m(r, !1), c.ui.showcase || br({ showcase: "1" });
  };
  ga(() => {
    const A = () => m(r, !0);
    return addEventListener("sl-showcase", A), () => removeEventListener("sl-showcase", A);
  });
  let d = /* @__PURE__ */ K(!0);
  function f(A) {
    const ie = A.target, we = ie && (ie.tagName === "INPUT" || ie.tagName === "TEXTAREA" || ie.isContentEditable);
    if (!c.ready || !c.signedIn || c.migrate || c.addAccount || c.confirmClose || document.querySelector('[role="dialog"]')) return;
    const B = (A.ctrlKey || A.metaKey) && !A.altKey && A.key.toLowerCase() === "f", ae = A.key === "/" && !we && !A.ctrlKey && !A.metaKey && !A.altKey;
    (B || ae) && (A.preventDefault(), c.focusSearch = !0, c.view !== "library" && xa("library"));
  }
  ga(() => (pu(), Jo().catch((A) => console.error(A)), addEventListener("keydown", f), document.addEventListener(
    "click",
    (A) => {
      const ie = A.target.closest && A.target.closest("button, .chip");
      ie && !ie.disabled && !ie.closest("nav, .gc") && Br.click();
    },
    !0
  ), addEventListener("focus", s), addEventListener("blur", s), document.addEventListener("visibilitychange", s), () => {
    removeEventListener("keydown", f), removeEventListener("focus", s), removeEventListener("blur", s), document.removeEventListener("visibilitychange", s);
  }));
  const h = () => ({
    left: innerWidth / 2 - 160,
    top: innerHeight / 2 - 50,
    width: 320,
    height: 100
  }), p = {
    home: Sl,
    library: mp,
    activity: D1,
    game: cm,
    news: Wm,
    profile: _g,
    stats: Rg,
    downloads: t_,
    player: b_,
    customise: wb,
    settings: $2,
    account: x0
  }, g = /* @__PURE__ */ x(() => p[c.view] || Sl);
  qt(() => {
    c.ready && c.settings.splash === !1 && e(d) && m(d, !1);
  }), qt(() => {
    c.view !== "home" && c.view !== "game" && du();
  }), qt(() => {
    c.ready && ["home", "library", "activity", "news", "stats", "settings"].includes(c.view) && c.ui.page !== c.view && br({ page: c.view });
  }), qt(() => {
    const A = c.view, ie = c.gameId;
    c.ready && c.settings.discord && Ee("presence:page", { view: A, gameId: ie }).catch(() => {
    });
  }), qt(() => {
    c.view, c.gameId, c.friendsOpen = !1;
  });
  let _ = !1;
  function y() {
    const A = lu(5);
    if (A) {
      if (A.everyLaunch) {
        _ || (_ = !0, c.themeNotice = A);
        return;
      }
      String(c.ui.themeNotice || "").split(",").includes(A.id) || (c.themeNotice = A);
    }
  }
  qt(() => {
    if (c.ready && c.signedIn && !c.migrate && !e(d) && !c.onboard && !c.whatsNew && !c.themeNotice) {
      y();
      const A = setInterval(y, 36e5);
      return window.addEventListener("focus", y), () => {
        clearInterval(A), window.removeEventListener("focus", y);
      };
    }
  });
  let b;
  qt(() => {
    c.view, c.gameId, c.player, b && (b.dispatchEvent(new Event("sl-reset")), b.scrollTop = 0);
  });
  var T = A0(), q = Te(T);
  {
    var I = (A) => {
      $b(A, {});
    };
    S(q, (A) => {
      c.friendsOpen && c.signedIn && !c.migrate && A(I);
    });
  }
  var L = n(q, 2);
  {
    var O = (A) => {
      n2(A, {});
    };
    S(L, (A) => {
      c.live.theme === "xmas" && c.live.snow && c.signedIn && !c.migrate && A(O);
    });
  }
  var J = n(L, 2);
  {
    var ne = (A) => {
      var ie = S0();
      v(A, ie);
    };
    S(J, (A) => {
      !e(d) && c.ready && c.signedIn && !c.migrate && A(ne);
    });
  }
  var R = n(J, 2);
  {
    let A = /* @__PURE__ */ x(() => !e(d) && c.ready && c.signedIn && !c.migrate);
    Qu(R, {
      get showMe() {
        return e(A);
      }
    });
  }
  var P = n(R, 2);
  {
    var N = (A) => {
      wf(A, {
        get ready() {
          return c.ready;
        },
        ondone: () => m(d, !1)
      });
    }, M = (A) => {
      var ie = M0();
      jt(2, ie, () => Oa, () => ({ duration: 300 })), v(A, ie);
    }, Y = (A) => {
      var ie = z0(), we = i(ie);
      a1(we, {}), jt(1, ie, () => Oa, () => ({ duration: 500 })), v(A, ie);
    }, V = (A) => {
      var ie = E0(), we = Te(ie);
      sf(we, {});
      var B = n(we, 2), ae = i(B), Z = i(ae);
      e1(Z, {});
      var W = n(Z, 2);
      Ha(W, () => c.view + (c.gameId || ""), (ve) => {
        var me = C0(), Me = i(me);
        Yc(Me, () => e(g), (le, ze) => {
          ze(le, {});
        }), jt(1, me, () => iv), v(ve, me);
      }), Xt(B, (ve) => b = ve, () => b), At(B, (ve) => lv?.(ve)), v(A, ie);
    };
    S(P, (A) => {
      e(d) ? A(N) : c.ready ? !c.signedIn || c.migrate ? A(Y, 2) : A(V, -1) : A(M, 1);
    });
  }
  var re = n(P, 2);
  {
    var se = (A) => {
      Hf(A, {});
    };
    S(re, (A) => {
      c.addAccount && c.signedIn && A(se);
    });
  }
  var $ = n(re, 2);
  {
    var E = (A) => {
      Kf(A, {});
    };
    S($, (A) => {
      c.update && !c.updateHidden && c.signedIn && !c.migrate && A(E);
    });
  }
  var D = n($, 2);
  {
    var X = (A) => {
      Nf(A, {});
    };
    S(D, (A) => {
      c.confirmClose && A(X);
    });
  }
  var H = n(D, 2);
  {
    var G = (A) => {
      s2(A, {
        get t() {
          return c.themeNotice;
        }
      });
    };
    S(H, (A) => {
      c.themeNotice && !c.onboard && !c.whatsNew && c.signedIn && !c.migrate && !e(d) && A(G);
    });
  }
  var F = n(H, 2);
  {
    var U = (A) => {
      Jb(A, {});
    };
    S(F, (A) => {
      c.onboard && c.signedIn && !c.migrate && !e(d) && A(U);
    });
  }
  var de = n(F, 2);
  {
    var ye = (A) => {
      {
        let ie = /* @__PURE__ */ x(() => ({
          title: "Haze " + c.whatsNew.to + " is installed",
          tag: "What's new",
          content: "You updated from " + c.whatsNew.from + ". Here is what changed.",
          release: c.whatsNew.tag,
          date: ""
        })), we = /* @__PURE__ */ x(h);
        Qo(A, {
          get item() {
            return e(ie);
          },
          get rect() {
            return e(we);
          },
          onclose: () => c.whatsNew = null
        });
      }
    };
    S(de, (A) => {
      c.whatsNew && !e(d) && c.ready && c.signedIn && !c.migrate && A(ye);
    });
  }
  var Se = n(de, 2);
  {
    var be = (A) => {
      wu(A, {});
    };
    S(Se, (A) => {
      c.applying && A(be);
    });
  }
  var pe = n(Se, 2);
  {
    var Q = (A) => {
      bf(A, { onclose: o });
    };
    S(pe, (A) => {
      e(r) && A(Q);
    });
  }
  var j = n(pe, 2);
  zf(j, {}), v(a, T), Mt();
}
function I0() {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  let a = null;
  const t = (s) => {
    const r = s.target.closest && s.target.closest(".gc, .tc, .mc, .gcard");
    if (a && a !== r && (a.style.transform = "", a = null), !r) return;
    a = r;
    const l = r.getBoundingClientRect(), o = ((s.clientX - l.left) / l.width - 0.5) * 2, d = ((s.clientY - l.top) / l.height - 0.5) * 2;
    r.style.transform = "perspective(900px) rotateX(" + (-d * 5).toFixed(2) + "deg) rotateY(" + (o * 6).toFixed(2) + "deg) translateY(-4px) scale(1.018)";
  };
  addEventListener("pointermove", t, { passive: !0 }), document.addEventListener("pointerleave", () => {
    a && (a.style.transform = "", a = null);
  });
}
function P0(a) {
  return document.documentElement.dataset.ui = "27.1", I0(), jc(T0, { target: a });
}
export {
  P0 as start
};
