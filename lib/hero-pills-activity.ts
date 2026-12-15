export const HERO_PILLS_ACTIVITY_EVENT = "hero-pills-activity";

export type HeroPillsActivityDetail = { moving: boolean };

export function setHeroPillsMoving(moving: boolean) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(
    new CustomEvent<HeroPillsActivityDetail>(HERO_PILLS_ACTIVITY_EVENT, { detail: { moving } }),
  );
}

export function subscribeHeroPillsActivity(
  listener: (moving: boolean) => void,
): () => void {
  const onEvent = (e: Event) => {
    const moving = (e as CustomEvent<HeroPillsActivityDetail>).detail?.moving ?? false;
    listener(moving);
  };
  window.addEventListener(HERO_PILLS_ACTIVITY_EVENT, onEvent);
  return () => window.removeEventListener(HERO_PILLS_ACTIVITY_EVENT, onEvent);
}