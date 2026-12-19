"use client";

import Matter from "matter-js";
import { useEffect, useRef, type PointerEvent as RPointerEvent } from "react";

import { setHeroPillsMoving } from "@/lib/hero-pills-activity";
import { layoutPhonePillHomes } from "@/lib/services/hero-phone-pill-layout";

export type DropPill = { label: string; x: number; y: number; rotate?: number };

type Item = {
  body: Matter.Body;
  mode: "wait" | "intro" | "free" | "home" | "rest" | "held";
  timer: number;
  vx: number; vy: number; va: number;
  px: number; py: number; pa: number;
  restAt: number;
  homeX: number;
  homeY: number;
  homeAngle: number;
  introVx: number;
  introVy: number;
  landed: boolean;
  spawnHalfW: number;
  spawnHalfH: number;
};

const STEP = 1000 / 60;
const DT = STEP / 1000;
const ENTRANCE_READY_DELAY_MS = 300;
const INTRO_DURATION_S = 0.8;
const HOME_STIFFNESS = 110;
const HOME_DAMPING = 21;
const VEL_PER_STEP = 1000 / STEP;
const DROP_STAGGER_S = 0.11;
const INTRO_RELEASE_VY = 10;

const rand = (min: number, max: number) => min + Math.random() * (max - min);

const MAX_SPEED_PER_STEP = 25;
const MAX_SPIN_PER_STEP = 0.2;
const MAX_SPEED = MAX_SPEED_PER_STEP;
const MAX_SPIN = MAX_SPIN_PER_STEP;
const DRAG_THRESHOLD_PX = 6;
const REST_WAKE_COOLDOWN_MS = 600;
const REST_WAKE_MIN_SPEED = 3;

const solid = (b: Matter.Body, on: boolean) => {
  b.collisionFilter.mask = on ? 0xffffffff : 0;
};

type BodyImpulse = Matter.Body & {
  positionImpulse: { x: number; y: number };
};

const resetImpulse = (b: Matter.Body) => {
  const impulse = (b as BodyImpulse).positionImpulse;
  impulse.x = 0;
  impulse.y = 0;
};

const clampFreeMotion = (b: Matter.Body) => {
  const spd = Math.hypot(b.velocity.x, b.velocity.y);
  if (spd > MAX_SPEED) {
    const s = MAX_SPEED / spd;
    Matter.Body.setVelocity(b, { x: b.velocity.x * s, y: b.velocity.y * s });
  }
  if (Math.abs(b.angularVelocity) > MAX_SPIN) {
    Matter.Body.setAngularVelocity(b, Math.sign(b.angularVelocity) * MAX_SPIN);
  }
};

function spawnOverlaps(
  items: Item[],
  self: Item,
  spawnX: number,
  spawnY: number,
) {
  for (const o of items) {
    if (o === self || o.mode === "wait") continue;
    const dx = Math.abs(spawnX - o.body.position.x);
    const dy = Math.abs(spawnY - o.body.position.y);
    if (
      dx < self.spawnHalfW + o.spawnHalfW - 2 &&
      dy < self.spawnHalfH + o.spawnHalfH - 2
    ) {
      return true;
    }
  }
  return false;
}

export type DropPillsPhonePack = { scale: number; viewportWidth: number };

export function DropPills({
  pills,
  active,
  phonePack,
}: {
  pills: DropPill[];
  active: boolean;
  phonePack?: DropPillsPhonePack;
}) {
  const box = useRef<HTMLDivElement>(null);
  const els = useRef<(HTMLButtonElement | null)[]>([]);
  const items = useRef<Item[]>([]);
  const basePills = useRef(pills);
  basePills.current = pills;
  const data = useRef(pills);
  data.current = pills;
  const phonePackRef = useRef(phonePack);
  phonePackRef.current = phonePack;
  const grab = useRef({
    i: -1,
    x: 0,
    y: 0,
    dx: 0,
    dy: 0,
    sx: 0,
    sy: 0,
    dragging: false,
  });
  const wakeLoopRef = useRef<() => void>(() => {});

  useEffect(() => {
    const el = box.current;
    if (!active || !el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const engine = Matter.Engine.create({ gravity: { x: 0, y: 0 } });
    let frame = 0;
    let last = 0;
    let acc = 0;
    let ready = false;
    let alive = true;
    let walls: Matter.Body[] = [];
    let wallW = 0;
    let wallH = 0;
    let boxW = 0;
    let boxH = 0;
    let looping = false;
    let pillsMovingReported = false;
    const pillHalfW: number[] = [];
    const pillHalfH: number[] = [];
    const domOpacity: string[] = [];
    const domTransform: string[] = [];
    const readyTimer = window.setTimeout(() => {
      if (alive) ready = true;
    }, ENTRANCE_READY_DELAY_MS);

    const setItemMode = (it: Item, mode: Item["mode"]) => {
      if (it.mode === mode) return;
      it.mode = mode;
      resetImpulse(it.body);
    };

    const homeTarget = (p: DropPill, W: number, _H: number) => ({
      x: W / 2 + p.x,
      y: p.y,
      a: ((p.rotate ?? 0) * Math.PI) / 180,
    });

    const applyPhoneHomes = () => {
      const pack = phonePackRef.current;
      if (!pack || !boxW || !boxH) return;
      const sizes = basePills.current.map((_, index) => {
        const node = els.current[index];
        if (!node) return { w: 0, h: 0 };
        return { w: node.offsetWidth, h: node.offsetHeight };
      });
      const homes = layoutPhonePillHomes(
        basePills.current,
        boxW,
        boxH,
        pack.scale,
        pack.viewportWidth,
        sizes,
      );
      data.current = homes;
      items.current.forEach((it, idx) => {
        const p = homes[idx];
        if (!p) return;
        const t = homeTarget(p, boxW, boxH);
        it.homeX = t.x;
        it.homeY = t.y;
        it.homeAngle = t.a;
      });
    };

    const tryReleaseWait = (it: Item, pillIndex: number, W: number) => {
      const p = data.current[pillIndex]!;
      const spawnY = -it.spawnHalfH - 30;
      const b = it.body;
      let spawnX = W / 2 + p.x + rand(-30, 30);
      let tries = 0;
      while (spawnOverlaps(items.current, it, spawnX, spawnY) && tries < 12) {
        spawnX = W / 2 + p.x + rand(-30, 30);
        tries++;
      }
      if (spawnOverlaps(items.current, it, spawnX, spawnY)) return false;

      Matter.Body.setPosition(b, { x: spawnX, y: spawnY });
      Matter.Body.setVelocity(b, { x: 0, y: 0 });
      setItemMode(it, "intro");
      it.timer = INTRO_DURATION_S;
      it.introVx = 0;
      it.introVy = INTRO_RELEASE_VY;
      it.landed = false;
      solid(b, true);
      return true;
    };

    const reportPillsMoving = (moving: boolean) => {
      if (pillsMovingReported === moving) return;
      pillsMovingReported = moving;
      setHeroPillsMoving(moving);
    };

    const syncWalls = () => {
      const W = boxW;
      const H = boxH;
      if (!W || !H || (W === wallW && H === wallH)) return;
      const vis = W;
      const wall = (x: number, y: number, w: number, h: number) =>
        Matter.Bodies.rectangle(x, y, w, h, { isStatic: true });
      const next = [
        wall(W / 2, H + 50, W, 100),
        wall(W / 2 - vis / 2 - 50, 0, 100, H * 3),
        wall(W / 2 + vis / 2 + 50, 0, 100, H * 3),
      ];
      if (walls.length) Matter.Composite.remove(engine.world, walls);
      Matter.Composite.add(engine.world, next);
      walls = next;
      wallW = W;
      wallH = H;
    };

    const cachePillSizes = () => {
      items.current.forEach((it, i) => {
        const node = els.current[i];
        if (!node) return;
        const hw = node.offsetWidth / 2;
        const hh = node.offsetHeight / 2;
        pillHalfW[i] = hw;
        pillHalfH[i] = hh;
        it.spawnHalfW = hw;
        it.spawnHalfH = hh;
      });
    };

    const syncLayout = () => {
      const W = el.offsetWidth;
      const H = el.offsetHeight;
      if (!W || !H) return;
      const sizeChanged = W !== boxW || H !== boxH;
      boxW = W;
      boxH = H;
      syncWalls();
      if (items.current.length) {
        cachePillSizes();
        if (phonePackRef.current) applyPhoneHomes();
      }
      if (sizeChanged) {
        last = 0;
        acc = 0;
        if (phonePackRef.current && items.current.length) {
          for (const it of items.current) {
            Matter.Composite.remove(engine.world, it.body);
          }
          items.current = [];
        }
        ensureLoop();
      }
    };

    const stopLoop = () => {
      if (!looping) return;
      looping = false;
      cancelAnimationFrame(frame);
    };

    const ensureLoop = () => {
      if (!alive || looping) return;
      looping = true;
      last = 0;
      acc = 0;
      frame = requestAnimationFrame(loop);
    };
    wakeLoopRef.current = ensureLoop;

    const init = () => {
      syncLayout();
      const W = boxW;
      const H = boxH;

      if (phonePackRef.current) applyPhoneHomes();

      const ranked = data.current
        .map((p, i) => ({ i, homeY: homeTarget(p, W, H).y }))
        .sort((a, b) => b.homeY - a.homeY);
      const dropOrder = new Map(ranked.map((entry, order) => [entry.i, order]));

      items.current = data.current.map((p, i) => {
        const node = els.current[i]!;
        const w = node.offsetWidth;
        const h = node.offsetHeight;
        const home = homeTarget(p, W, H);
        const holdY = -h / 2 - 30;
        const body = Matter.Bodies.rectangle(
          reduce ? home.x : home.x,
          reduce ? home.y : holdY,
          w,
          h,
          { chamfer: { radius: h / 2 - 1 }, restitution: 0.4, friction: 0.3, frictionAir: 0.015 },
        );
        Matter.Body.setAngle(body, home.a);
        Matter.Body.setAngularVelocity(body, 0);
        Matter.Body.setVelocity(body, { x: 0, y: 0 });
        solid(body, false);
        Matter.Composite.add(engine.world, body);
        const restAt = reduce ? performance.now() : 0;
        return {
          body,
          mode: reduce ? "rest" : "wait",
          timer: (dropOrder.get(i) ?? i) * DROP_STAGGER_S,
          vx: 0,
          vy: 0,
          va: 0,
          px: body.position.x,
          py: body.position.y,
          pa: body.angle,
          restAt,
          homeX: home.x,
          homeY: home.y,
          homeAngle: home.a,
          introVx: 0,
          introVy: 0,
          landed: false,
          spawnHalfW: w / 2,
          spawnHalfH: h / 2,
        } as Item;
      });
      cachePillSizes();
      if (phonePackRef.current) {
        applyPhoneHomes();
        items.current.forEach((it, idx) => {
          const p = data.current[idx];
          if (!p) return;
          const t = homeTarget(p, boxW, boxH);
          it.homeX = t.x;
          it.homeY = t.y;
          it.homeAngle = t.a;
        });
      }
    };

    const step = () => {
      const dt = DT;
      const g = grab.current;
      const now = performance.now();
      const W = boxW;

      if (g.i >= 0 && g.dragging) {
        const held = items.current[g.i];
        if (held) {
          for (const it of items.current) {
            if (it === held) continue;
            if (!Matter.Collision.collides(held.body, it.body)) continue;
            if (it.mode === "rest" || it.mode === "home") {
              setItemMode(it, "free");
              it.timer = 0.4;
              solid(it.body, true);
            } else if (it.mode === "free") {
              it.timer = Math.max(it.timer, 0.4);
            }
          }
        }
      }

      items.current.forEach((it, i) => {
        const b = it.body;
        it.px = b.position.x;
        it.py = b.position.y;
        it.pa = b.angle;

        if (it.mode === "wait") {
          it.timer -= dt;
          if (it.timer <= 0 && !tryReleaseWait(it, i, W)) {
            it.timer = 0;
          }
        } else if (it.mode === "intro") {
          let { introVx: vx, introVy: vy, homeX, homeY } = it;
          const x = b.position.x;
          const y = b.position.y;
          vx = (vx + (homeX - x) * 0.012) * 0.88;
          if (!it.landed) {
            if (y >= homeY) it.landed = true;
            else {
              vy = vy + 0.9;
              if (vy > 24) vy = 24;
            }
          }
          if (it.landed) {
            vy = (vy + (homeY - y) * 0.04) * 0.82;
          }
          it.introVx = vx;
          it.introVy = vy;
          Matter.Body.setVelocity(b, { x: vx, y: vy });
        } else if (it.mode === "free") {
          b.force.y += b.mass * 0.0018;
        } else if (it.mode === "held") {
          const x = (g.x - g.dx - b.position.x) * 0.6;
          const y = (g.y - g.dy - b.position.y) * 0.6;
          const k = Math.min(1, 40 / (Math.hypot(x, y) || 1));
          Matter.Body.setVelocity(b, { x: x * k, y: y * k });
          Matter.Body.setAngularVelocity(b, b.angularVelocity * 0.85);
        }
      });

      Matter.Engine.update(engine, STEP);

      for (const it of items.current) {
        if (it.mode !== "intro") continue;
        Matter.Body.setAngle(it.body, it.homeAngle);
        Matter.Body.setAngularVelocity(it.body, 0);
      }

      for (const it of items.current) {
        if (it.mode === "free") clampFreeMotion(it.body);
      }

      items.current.forEach((it, i) => {
        const b = it.body;
        const p = data.current[i]!;

        if (it.mode === "rest") {
          const t = homeTarget(p, boxW, boxH);
          if (Math.abs(t.x - b.position.x) > 0.5 || Math.abs(t.y - b.position.y) > 0.5) {
            Matter.Body.setPosition(b, { x: t.x, y: t.y });
            Matter.Body.setAngle(b, t.a);
            it.px = t.x;
            it.py = t.y;
            it.pa = t.a;
          }
          const woken = items.current.some((o) => {
            if (o === it) return false;
            if (!Matter.Collision.collides(o.body, b)) return false;
            if (o.mode === "held" && !g.dragging) return false;
            if (now - it.restAt < REST_WAKE_COOLDOWN_MS) return false;
            return o.body.speed > REST_WAKE_MIN_SPEED;
          });
          if (woken) {
            setItemMode(it, "free");
            it.timer = 0.4;
            solid(b, true);
          }
          return;
        }
        if (it.mode === "intro") {
          it.timer -= dt;
          if (it.timer <= 0) {
            setItemMode(it, "home");
            it.vx = it.introVx * VEL_PER_STEP;
            it.vy = it.introVy * VEL_PER_STEP;
            it.va = 0;
            solid(b, false);
          }
          return;
        }
        if (it.mode === "free" && (it.timer -= dt) <= 0) {
          setItemMode(it, "home");
          it.vx = b.velocity.x * VEL_PER_STEP;
          it.vy = b.velocity.y * VEL_PER_STEP;
          it.va = b.angularVelocity * VEL_PER_STEP;
          solid(b, false);
        }
        if (it.mode !== "home") return;
        const { x: tx, y: ty, a: ta } = homeTarget(p, boxW, boxH);
        const da = Math.atan2(Math.sin(ta - b.angle), Math.cos(ta - b.angle));
        it.vx += ((tx - b.position.x) * HOME_STIFFNESS - it.vx * HOME_DAMPING) * dt;
        it.vy += ((ty - b.position.y) * HOME_STIFFNESS - it.vy * HOME_DAMPING) * dt;
        it.va += (da * HOME_STIFFNESS - it.va * HOME_DAMPING) * dt;
        const done =
          Math.hypot(tx - b.position.x, ty - b.position.y) < 0.3 &&
          Math.abs(da) < 0.005;
        Matter.Body.setPosition(
          b,
          done
            ? { x: tx, y: ty }
            : { x: b.position.x + it.vx * dt, y: b.position.y + it.vy * dt },
        );
        Matter.Body.setAngle(b, done ? ta : b.angle + it.va * dt);
        Matter.Body.setVelocity(b, { x: 0, y: 0 });
        Matter.Body.setAngularVelocity(b, 0);
        if (done) {
          setItemMode(it, "rest");
          it.restAt = now;
          solid(b, false);
        }
      });
    };

    const loop = (now: number) => {
      if (!alive) return;
      if (!ready || !boxW) {
        frame = requestAnimationFrame(loop);
        return;
      }
      if (!items.current.length) init();
      acc += Math.min(now - (last || now), 50);
      last = now;
      while (acc >= STEP) {
        step();
        acc -= STEP;
      }
      const t = reduce ? 1 : acc / STEP;
      items.current.forEach((it, i) => {
        const node = els.current[i]!;
        const b = it.body;
        const x = it.px + (b.position.x - it.px) * t;
        const y = it.py + (b.position.y - it.py) * t;
        const a = it.pa + (b.angle - it.pa) * t;
        const op = it.mode === "wait" ? "0" : "1";
        const hw = pillHalfW[i] ?? 0;
        const hh = pillHalfH[i] ?? 0;
        const tf = `translate3d(${x - hw}px,${y - hh}px,0) rotate(${a}rad)`;
        if (domOpacity[i] !== op) {
          node.style.opacity = op;
          domOpacity[i] = op;
        }
        if (domTransform[i] !== tf) {
          node.style.transform = tf;
          domTransform[i] = tf;
        }
      });

      const g = grab.current;
      const allRest =
        items.current.length > 0 && items.current.every((it) => it.mode === "rest");
      if (allRest && g.i < 0) {
        reportPillsMoving(false);
        stopLoop();
        return;
      }
      reportPillsMoving(true);
      frame = requestAnimationFrame(loop);
    };

    const layoutObserver = new ResizeObserver(() => syncLayout());
    layoutObserver.observe(el);
    syncLayout();
    ensureLoop();

    return () => {
      alive = false;
      wakeLoopRef.current = () => {};
      layoutObserver.disconnect();
      reportPillsMoving(false);
      window.clearTimeout(readyTimer);
      stopLoop();
      Matter.Engine.clear(engine);
      items.current = [];
    };
  }, [active]);

  const local = (e: RPointerEvent) => {
    const el = box.current!;
    const r = el.getBoundingClientRect();
    const s = r.width / el.offsetWidth || 1;
    return { x: (e.clientX - r.left) / s, y: (e.clientY - r.top) / s };
  };

  const setItemModeRef = (it: Item, mode: Item["mode"]) => {
    if (it.mode === mode) return;
    it.mode = mode;
    resetImpulse(it.body);
  };

  const beginDragIfNeeded = () => {
    const g = grab.current;
    if (g.i < 0 || g.dragging) return;
    if (Math.hypot(g.x - g.sx, g.y - g.sy) <= DRAG_THRESHOLD_PX) return;
    const it = items.current[g.i];
    if (!it || it.mode === "wait") return;
    g.dragging = true;
    setItemModeRef(it, "held");
    solid(it.body, true);
  };

  const down = (i: number) => (e: RPointerEvent<HTMLButtonElement>) => {
    const it = items.current[i];
    if (!it || it.mode === "wait") return;
    wakeLoopRef.current();
    e.currentTarget.setPointerCapture(e.pointerId);
    const p = local(e);
    grab.current = {
      i,
      x: p.x,
      y: p.y,
      dx: p.x - it.body.position.x,
      dy: p.y - it.body.position.y,
      sx: p.x,
      sy: p.y,
      dragging: false,
    };
  };

  const move = (e: RPointerEvent) => {
    const g = grab.current;
    if (g.i < 0) return;
    const p = local(e);
    g.x = p.x;
    g.y = p.y;
    beginDragIfNeeded();
  };

  const up = () => {
    const g = grab.current;
    if (g.i < 0) return;
    const it = items.current[g.i];
    if (g.dragging && it) {
      setItemModeRef(it, "free");
      it.timer = 0.35;
      solid(it.body, true);
    }
    grab.current = { i: -1, x: 0, y: 0, dx: 0, dy: 0, sx: 0, sy: 0, dragging: false };
  };

  return (
    <div ref={box} className="pointer-events-none absolute inset-0 z-[11] block">
      {pills.map((p, i) => (
        <button
          key={p.label}
          type="button"
          ref={(n) => {
            els.current[i] = n;
          }}
          onPointerDown={down(i)}
          onPointerMove={move}
          onPointerUp={up}
          onPointerCancel={up}
          onLostPointerCapture={up}
          className="hero-drop-pill pointer-events-auto absolute left-0 top-0 inline-flex h-[54px] cursor-grab touch-none select-none items-center whitespace-nowrap rounded-full bg-white/80 px-[26px] text-lg font-medium leading-[1.3] text-[#13203b] opacity-0 shadow-[0px_0.9px_1px_rgba(101,76,255,0.04)] will-change-transform active:cursor-grabbing"
        >
          {p.label}
        </button>
      ))}
    </div>
  );
}