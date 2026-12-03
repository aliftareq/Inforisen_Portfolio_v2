export const LIVE_SUPPORT_CANVAS = {
  width: 583,
  height: 649,
  mobileCropBase: 440,
  mobileCropX: 75,
} as const;

export const LIVE_SUPPORT_TIMELINE = {
  loopMs: 11500,
  messageA: 400,
  typing1Start: 1200,
  typing1Duration: 1100,
  messageB: 2300,
  messageC: 4000,
  typing2Start: 4800,
  typing2Duration: 1200,
  messageD: 6000,
  scrollStart: 8000,
  scrollDuration: 700,
  scrollY: 110,
  fadeStart: 10800,
  fadeDuration: 700,
  entryMs: 450,
  entryEasing: "cubic-bezier(0.22, 1, 0.36, 1)",
} as const;

export const LIVE_SUPPORT_CHAT_VIEWPORT_TOP = 180;

export const LIVE_SUPPORT_SLOTS = {
  sentA: { left: 68, top: 189.1, avatarTop: 202.86, avatarLeft: 314.14 },
  receivedB: { left: 19.7, top: 292.5 },
  sentC: { left: 68, top: 395.9, avatarTop: 409.66, avatarLeft: 314.14 },
  receivedD: { left: 19.7, top: 506.2 },
  typing1: { left: 19.7, top: 292.5 },
  typing2: { left: 19.7, top: 506.2 },
  pdf: { left: 59.1, top: 618.4 },
} as const;

const assetBase = "/images/pages/home/why-choose-us/live-support";

export const liveSupportCardData = {
  ariaLabel:
    "Live support chat on mobile showing instant help, plan upgrade conversation, and a PDF attachment",
  watermark: "LIVE SUPPORT",
  assets: {
    glow: `${assetBase}/glow.svg`,
    cellular: `${assetBase}/cellular.svg`,
    wifi: `${assetBase}/wifi.svg`,
    battery: `${assetBase}/battery.svg`,
    iconBack: `${assetBase}/icon-back.svg`,
    iconOnlineDot: `${assetBase}/icon-online-dot.svg`,
    iconCall: `${assetBase}/icon-call.svg`,
    iconMore: `${assetBase}/icon-more.svg`,
    iconSparkle: `${assetBase}/icon-sparkle.svg`,
    iconDoubleTick: `${assetBase}/icon-double-tick.svg`,
    iconDownload: `${assetBase}/icon-download.svg`,
    iconAttach: `${assetBase}/icon-attach.svg`,
    iconMic: `${assetBase}/icon-mic.svg`,
    iconSend: `${assetBase}/icon-send.svg`,
    supportAvatar: `${assetBase}/support-avatar.png`,
    phoneFrame: `${assetBase}/phone-frame.png`,
    userAvatar: `${assetBase}/support-avatar.png`,
  },
  messages: {
    a: {
      text: "Hi! I’d like to upgrade my SaaS plan. Can you help?",
      time: "9:38 AM",
    },
    b: {
      text: "Hi there! Of course. Which plan are you considering?",
      time: "9:39 AM",
    },
    c: {
      text: "The Pro plan. How many team members can I add?",
      time: "9:40 AM",
    },
    d: {
      text: "Great choice! Pro includes up to 25 members, AI features and priority support.",
      time: "9:39 AM",
    },
  },
  banner: {
    title: "Here to help, instantly",
    prefix: "We usually reply in under ",
    highlight: "1 minute.",
  },
  pdf: {
    title: "Pro plan details.pdf",
    meta: "PDF document · 1.2 MB",
  },
  inputPlaceholder: "Type a message…",
} as const;