"use client";

import Image from "next/image";
import { useReducedMotion } from "motion/react";
import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";

import {
  LIVE_SUPPORT_CHAT_VIEWPORT_TOP,
  LIVE_SUPPORT_SLOTS,
  LIVE_SUPPORT_TIMELINE,
  liveSupportCardData,
} from "@/data/home/live-support-card";
import { cn } from "@/lib/utils";

import "@/styles/why-live-support-card.css";

type WhyChooseLiveSupportCardProps = {
  className?: string;
};

type LoopFrame = {
  showA: boolean;
  showTyping1: boolean;
  showB: boolean;
  showC: boolean;
  showTyping2: boolean;
  showD: boolean;
  showPdf: boolean;
  ticksRead: boolean;
  scrollY: number;
  fading: boolean;
  enterA: boolean;
  enterB: boolean;
  enterC: boolean;
  enterD: boolean;
  enterPdf: boolean;
};

function lsPos(x: number, y: number) {
  return {
    left: `calc((${x} - var(--ls-offset-x)) / var(--ls-base) * 100cqw)`,
    top: `calc(${y} / var(--ls-base) * 100cqw)`,
  } as const;
}

function lsChatPos(x: number, y: number) {
  return lsPos(x, y - LIVE_SUPPORT_CHAT_VIEWPORT_TOP);
}

function staticFrame(): LoopFrame {
  return {
    showA: true,
    showTyping1: false,
    showB: true,
    showC: true,
    showTyping2: false,
    showD: true,
    showPdf: true,
    ticksRead: true,
    scrollY: LIVE_SUPPORT_TIMELINE.scrollY,
    fading: false,
    enterA: false,
    enterB: false,
    enterC: false,
    enterD: false,
    enterPdf: false,
  };
}

function frameAt(elapsed: number): LoopFrame {
  const t = LIVE_SUPPORT_TIMELINE;
  const looped = elapsed % t.loopMs;

  const showA = looped >= t.messageA;
  const showTyping1 = looped >= t.typing1Start && looped < t.messageB;
  const showB = looped >= t.messageB;
  const showC = looped >= t.messageC;
  const showTyping2 = looped >= t.typing2Start && looped < t.messageD;
  const showD = looped >= t.messageD;
  const showPdf = looped >= t.scrollStart;

  let scrollY = 0;
  if (looped >= t.scrollStart) {
    const progress = Math.min(
      1,
      (looped - t.scrollStart) / t.scrollDuration,
    );
    scrollY = progress * t.scrollY;
  }

  const fading = looped >= t.fadeStart;

  const within = (start: number, windowMs = 500) =>
    looped >= start && looped < start + windowMs;

  return {
    showA,
    showTyping1,
    showB,
    showC,
    showTyping2,
    showD,
    showPdf,
    ticksRead: showB,
    scrollY,
    fading,
    enterA: within(t.messageA),
    enterB: within(t.messageB),
    enterC: within(t.messageC),
    enterD: within(t.messageD),
    enterPdf: within(t.scrollStart),
  };
}

function slotClass(
  visible: boolean,
  enter: boolean,
  enterClass: string,
  staticMode: boolean,
) {
  if (staticMode) {
    return "why-live-support-card__slot why-live-support-card__slot--shown";
  }
  if (!visible) {
    return "why-live-support-card__slot why-live-support-card__slot--hidden";
  }
  if (enter) {
    return cn(
      "why-live-support-card__slot",
      enterClass,
    );
  }
  return "why-live-support-card__slot why-live-support-card__slot--shown";
}

export function WhyChooseLiveSupportCard({
  className,
}: WhyChooseLiveSupportCardProps) {
  const reduceMotion = useReducedMotion();
  const staticMode = Boolean(reduceMotion);

  const { assets, messages, banner, pdf, watermark, ariaLabel, inputPlaceholder } =
    liveSupportCardData;

  const [inView, setInView] = useState(false);
  const [tabVisible, setTabVisible] = useState(true);
  const emptyFrame = (): LoopFrame => ({
    showA: false,
    showTyping1: false,
    showB: false,
    showC: false,
    showTyping2: false,
    showD: false,
    showPdf: false,
    ticksRead: false,
    scrollY: 0,
    fading: false,
    enterA: false,
    enterB: false,
    enterC: false,
    enterD: false,
    enterPdf: false,
  });

  const [frame, setFrame] = useState<LoopFrame>(staticFrame);
  const [animStarted, setAnimStarted] = useState(false);

  const rootRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | undefined>(undefined);
  const startRef = useRef<number | undefined>(undefined);
  const loopOffsetRef = useRef(0);
  const pausedRef = useRef(true);
  const animActiveRef = useRef(false);

  const animPaused = !inView || !tabVisible;
  const paused = staticMode || animPaused;
  const showStaticFrame = staticMode || !animStarted;

  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  useEffect(() => {
    animActiveRef.current = animStarted && !staticMode;
  }, [animStarted, staticMode]);

  useEffect(() => {
    if (!animStarted || staticMode) {
      if (rafRef.current !== undefined) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = undefined;
      }
      return;
    }

    const tick = (now: number) => {
      if (!animActiveRef.current) {
        rafRef.current = window.requestAnimationFrame(tick);
        return;
      }

      if (pausedRef.current) {
        if (startRef.current !== undefined) {
          loopOffsetRef.current = now - startRef.current;
          startRef.current = undefined;
        }
        rafRef.current = window.requestAnimationFrame(tick);
        return;
      }

      if (startRef.current === undefined) {
        startRef.current = now - loopOffsetRef.current;
      }

      const elapsed = now - startRef.current;
      setFrame(frameAt(elapsed));
      rafRef.current = window.requestAnimationFrame(tick);
    };

    rafRef.current = window.requestAnimationFrame(tick);

    return () => {
      if (rafRef.current !== undefined) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = undefined;
      }
    };
  }, [animStarted, staticMode]);

  useEffect(() => {
    const onVisibility = () => {
      setTabVisible(document.visibilityState === "visible");
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  useEffect(() => {
    const node = rootRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry) return;
        const ratio = entry.intersectionRatio;
        setInView((prev) => {
          if (ratio >= 0.12) return true;
          if (ratio < 0.04) return false;
          return prev;
        });
      },
      { threshold: [0, 0.04, 0.12, 0.2, 0.3] },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (staticMode || !inView || animStarted) return;

    setAnimStarted(true);
    setFrame(emptyFrame());
    loopOffsetRef.current = 0;
    startRef.current = undefined;
  }, [animStarted, inView, staticMode]);

  useEffect(() => {
    if (!staticMode) return;
    setAnimStarted(false);
    setFrame(staticFrame());
    loopOffsetRef.current = 0;
    startRef.current = undefined;
  }, [staticMode]);

  const slots = LIVE_SUPPORT_SLOTS;
  const displayFrame = showStaticFrame ? staticFrame() : frame;

  return (
    <div
      ref={rootRef}
      className={cn(
        "why-live-support-card",
        showStaticFrame && "why-live-support-card--static",
        animPaused && animStarted && !staticMode && "why-live-support-card--paused",
        className,
      )}
      aria-label={ariaLabel}
    >
      <div className="why-live-support-card__scene" aria-hidden>
        <p
          className="why-live-support-card__watermark"
          style={lsPos(17, 70)}
        >
          {watermark}
        </p>

        <div className="why-live-support-card__glow" aria-hidden>
          <Image
            src={assets.glow}
            alt=""
            width={1000}
            height={521}
            className="why-live-support-card__glow-img"
            aria-hidden
          />
        </div>

        <div
          className="why-live-support-card__phone"
          style={lsPos(90, 42)}
        >
          <div className="why-live-support-card__screen">
            <div className="why-live-support-card__status" aria-hidden>
              <span className="why-live-support-card__status-time">9:41</span>
              <div className="why-live-support-card__status-icons">
                <Image
                  src={assets.cellular}
                  alt=""
                  width={18}
                  height={10}
                  className="why-live-support-card__status-icon why-live-support-card__status-icon--cellular"
                  aria-hidden
                />
                <Image
                  src={assets.wifi}
                  alt=""
                  width={16}
                  height={11}
                  className="why-live-support-card__status-icon why-live-support-card__status-icon--wifi"
                  aria-hidden
                />
                <Image
                  src={assets.battery}
                  alt=""
                  width={24}
                  height={12}
                  className="why-live-support-card__status-icon why-live-support-card__status-icon--battery"
                  aria-hidden
                />
              </div>
            </div>

            <header className="why-live-support-card__nav" aria-hidden>
              <button
                type="button"
                tabIndex={-1}
                className="why-live-support-card__nav-btn"
              >
                <Image
                  src={assets.iconBack}
                  alt=""
                  width={14}
                  height={14}
                  className="why-live-support-card__nav-btn-icon"
                  aria-hidden
                />
              </button>

              <div className="why-live-support-card__nav-center">
                <div className="why-live-support-card__nav-avatar">
                  <Image
                    src={assets.supportAvatar}
                    alt=""
                    width={54}
                    height={36}
                    unoptimized
                    className="why-live-support-card__nav-avatar-img"
                    aria-hidden
                  />
                </div>
                <div className="why-live-support-card__nav-meta">
                  <span className="why-live-support-card__nav-title">
                    Live Support
                  </span>
                  <span className="why-live-support-card__nav-status">
                    <Image
                      src={assets.iconOnlineDot}
                      alt=""
                      width={6}
                      height={6}
                      className="why-live-support-card__nav-dot"
                      aria-hidden
                    />
                    <span className="why-live-support-card__nav-subtitle">
                      Maya · Online
                    </span>
                  </span>
                </div>
              </div>

              <div className="why-live-support-card__nav-actions">
                <button
                  type="button"
                  tabIndex={-1}
                  className="why-live-support-card__nav-btn"
                >
                  <Image
                    src={assets.iconCall}
                    alt=""
                    width={14}
                    height={14}
                    className="why-live-support-card__nav-btn-icon"
                    aria-hidden
                  />
                </button>
                <button
                  type="button"
                  tabIndex={-1}
                  className="why-live-support-card__nav-btn"
                >
                  <Image
                    src={assets.iconMore}
                    alt=""
                    width={14}
                    height={14}
                    className="why-live-support-card__nav-btn-icon"
                    aria-hidden
                  />
                </button>
              </div>
            </header>

            <LiveSupportBanner banner={banner} assets={assets} />

            <div className="why-live-support-card__chat-viewport" aria-hidden>
              <div
                className="why-live-support-card__chat-track"
                style={{
                  transform: `translateY(calc(-${displayFrame.scrollY} / var(--ls-base) * 100cqw))`,
                }}
              >
                <ChatSentA
                  frame={displayFrame}
                  staticMode={showStaticFrame}
                  messages={messages}
                  assets={assets}
                  slots={slots}
                />
                <ChatTyping1
                  frame={displayFrame}
                  staticMode={showStaticFrame}
                  assets={assets}
                  slots={slots}
                />
                <ChatReceivedB
                  frame={displayFrame}
                  staticMode={showStaticFrame}
                  messages={messages}
                  slots={slots}
                />
                <ChatSentC
                  frame={displayFrame}
                  staticMode={showStaticFrame}
                  messages={messages}
                  assets={assets}
                  slots={slots}
                />
                <ChatTyping2
                  frame={displayFrame}
                  staticMode={showStaticFrame}
                  assets={assets}
                  slots={slots}
                />
                <ChatReceivedD
                  frame={displayFrame}
                  staticMode={showStaticFrame}
                  messages={messages}
                  slots={slots}
                />
                <ChatPdf
                  frame={displayFrame}
                  staticMode={showStaticFrame}
                  pdf={pdf}
                  assets={assets}
                  slots={slots}
                />
              </div>
              <div
                className={cn(
                  "why-live-support-card__chat-fade",
                  displayFrame.fading &&
                    !showStaticFrame &&
                    "why-live-support-card__chat-fade--on",
                )}
                aria-hidden
              />
            </div>

            <div className="why-live-support-card__composer" aria-hidden>
              <button
                type="button"
                tabIndex={-1}
                className="why-live-support-card__composer-btn"
              >
                <Image
                  src={assets.iconAttach}
                  alt=""
                  width={20}
                  height={20}
                  className="why-live-support-card__composer-btn-icon"
                  aria-hidden
                />
              </button>
              <span className="why-live-support-card__composer-field">
                {inputPlaceholder}
              </span>
              <button
                type="button"
                tabIndex={-1}
                className="why-live-support-card__composer-btn"
              >
                <Image
                  src={assets.iconMic}
                  alt=""
                  width={20}
                  height={20}
                  className="why-live-support-card__composer-btn-icon"
                  aria-hidden
                />
              </button>
              <button
                type="button"
                tabIndex={-1}
                className="why-live-support-card__composer-btn"
              >
                <Image
                  src={assets.iconSend}
                  alt=""
                  width={24}
                  height={24}
                  className="why-live-support-card__composer-btn-icon why-live-support-card__composer-btn-icon--send"
                  aria-hidden
                />
              </button>
            </div>

            <div className="why-live-support-card__home-indicator" aria-hidden />
          </div>

          <PhoneFrameOverlay assets={assets} />
        </div>
      </div>
    </div>
  );
}

function LiveSupportBanner({
  banner,
  assets,
}: {
  banner: typeof liveSupportCardData.banner;
  assets: typeof liveSupportCardData.assets;
}) {
  return (
    <span className="why-live-support-card__banner" aria-hidden>
      <Image
        src={assets.iconSparkle}
        alt=""
        width={23}
        height={23}
        className="why-live-support-card__banner-icon"
        aria-hidden
      />
      <span className="why-live-support-card__banner-copy">
        <span className="why-live-support-card__banner-title">{banner.title}</span>
        <p className="why-live-support-card__banner-line">
          {banner.prefix}
          <span className="why-live-support-card__banner-highlight">
            {banner.highlight}
          </span>
        </p>
      </span>
    </span>
  );
}

type ChatLayerProps = {
  frame: LoopFrame;
  staticMode: boolean;
  messages?: typeof liveSupportCardData.messages;
  assets?: typeof liveSupportCardData.assets;
  slots: typeof LIVE_SUPPORT_SLOTS;
  pdf?: typeof liveSupportCardData.pdf;
};

function ChatSentA({
  frame,
  staticMode,
  messages,
  assets,
  slots,
}: Required<Pick<ChatLayerProps, "frame" | "staticMode" | "messages" | "assets" | "slots">>) {
  return (
    <>
      <ChatSlot
        visible={frame.showA}
        enter={frame.enterA}
        enterClass="why-live-support-card__slot--enter-sent"
        staticMode={staticMode}
        style={lsChatPos(slots.sentA.left, slots.sentA.top)}
      >
        <SentBubble
          text={messages.a.text}
          time={messages.a.time}
          ticksRead={frame.ticksRead}
          assets={assets}
        />
      </ChatSlot>
      <MessageAvatar
        visible={frame.showA}
        staticMode={staticMode}
        style={lsChatPos(slots.sentA.avatarLeft, slots.sentA.avatarTop)}
        src={assets.userAvatar}
      />
    </>
  );
}

function ChatSentC({
  frame,
  staticMode,
  messages,
  assets,
  slots,
}: Required<Pick<ChatLayerProps, "frame" | "staticMode" | "messages" | "assets" | "slots">>) {
  return (
    <>
      <ChatSlot
        visible={frame.showC}
        enter={frame.enterC}
        enterClass="why-live-support-card__slot--enter-sent"
        staticMode={staticMode}
        style={lsChatPos(slots.sentC.left, slots.sentC.top)}
      >
        <SentBubble
          text={messages.c.text}
          time={messages.c.time}
          ticksRead={false}
          assets={assets}
        />
      </ChatSlot>
      <MessageAvatar
        visible={frame.showC}
        staticMode={staticMode}
        style={lsChatPos(slots.sentC.avatarLeft, slots.sentC.avatarTop)}
        src={assets.userAvatar}
      />
    </>
  );
}

function ChatReceivedB({
  frame,
  staticMode,
  messages,
  slots,
}: Pick<ChatLayerProps, "frame" | "staticMode" | "messages" | "slots"> & {
  messages: typeof liveSupportCardData.messages;
}) {
  return (
    <ChatSlot
      visible={frame.showB}
      enter={frame.enterB}
      enterClass="why-live-support-card__slot--enter-received"
      staticMode={staticMode}
      style={lsChatPos(slots.receivedB.left, slots.receivedB.top)}
    >
      <ReceivedBubble text={messages.b.text} time={messages.b.time} />
    </ChatSlot>
  );
}

function ChatReceivedD({
  frame,
  staticMode,
  messages,
  slots,
}: Pick<ChatLayerProps, "frame" | "staticMode" | "messages" | "slots"> & {
  messages: typeof liveSupportCardData.messages;
}) {
  return (
    <ChatSlot
      visible={frame.showD}
      enter={frame.enterD}
      enterClass="why-live-support-card__slot--enter-received"
      staticMode={staticMode}
      style={lsChatPos(slots.receivedD.left, slots.receivedD.top)}
    >
      <ReceivedBubble
        text={
          <>
            Great choice! Pro includes up to 25 members, AI features and
            <br />
            priority support.
          </>
        }
        time={messages.d.time}
      />
    </ChatSlot>
  );
}

function ChatTyping1({
  frame,
  staticMode,
  assets,
  slots,
}: Required<Pick<ChatLayerProps, "frame" | "staticMode" | "assets" | "slots">>) {
  return (
    <ChatSlot
      visible={frame.showTyping1}
      enter={false}
      enterClass=""
      staticMode={staticMode}
      style={lsChatPos(slots.typing1.left, slots.typing1.top)}
    >
      <TypingRow assets={assets} />
    </ChatSlot>
  );
}

function ChatTyping2({
  frame,
  staticMode,
  assets,
  slots,
}: Required<Pick<ChatLayerProps, "frame" | "staticMode" | "assets" | "slots">>) {
  return (
    <ChatSlot
      visible={frame.showTyping2}
      enter={false}
      enterClass=""
      staticMode={staticMode}
      style={lsChatPos(slots.typing2.left, slots.typing2.top)}
    >
      <TypingRow assets={assets} />
    </ChatSlot>
  );
}

function ChatPdf({
  frame,
  staticMode,
  pdf,
  assets,
  slots,
}: Required<Pick<ChatLayerProps, "frame" | "staticMode" | "pdf" | "assets" | "slots">>) {
  return (
    <ChatSlot
      visible={frame.showPdf}
      enter={frame.enterPdf}
      enterClass="why-live-support-card__slot--enter-received"
      staticMode={staticMode}
      style={lsChatPos(slots.pdf.left, slots.pdf.top)}
    >
      <div className="why-live-support-card__pdf">
        <span className="why-live-support-card__pdf-badge">PDF</span>
        <span className="why-live-support-card__pdf-body">
          <span className="why-live-support-card__pdf-title">{pdf.title}</span>
          <span className="why-live-support-card__pdf-meta">{pdf.meta}</span>
        </span>
        <button
          type="button"
          tabIndex={-1}
          className="why-live-support-card__pdf-dl"
        >
          <Image
            src={assets.iconDownload}
            alt=""
            width={18}
            height={18}
            className="why-live-support-card__pdf-dl-icon"
            aria-hidden
          />
        </button>
      </div>
    </ChatSlot>
  );
}

function ChatSlot({
  visible,
  enter,
  enterClass,
  staticMode,
  style,
  children,
}: {
  visible: boolean;
  enter: boolean;
  enterClass: string;
  staticMode: boolean;
  style: CSSProperties;
  children: ReactNode;
}) {
  return (
    <div
      className={slotClass(visible, enter, enterClass, staticMode)}
      style={style}
    >
      {children}
    </div>
  );
}

function SentBubble({
  text,
  time,
  ticksRead,
  assets,
}: {
  text: string;
  time: string;
  ticksRead: boolean;
  assets: typeof liveSupportCardData.assets;
}) {
  return (
    <div className="why-live-support-card__bubble-wrap">
      <div className="why-live-support-card__bubble why-live-support-card__bubble--sent">
        {text}
        <div className="why-live-support-card__bubble-foot">
          <span className="why-live-support-card__bubble-time">{time}</span>
          <Image
            src={assets.iconDoubleTick}
            alt=""
            width={13}
            height={13}
            className={cn(
              "why-live-support-card__tick",
              ticksRead && "why-live-support-card__tick--read",
            )}
            aria-hidden
          />
        </div>
      </div>
    </div>
  );
}

function ReceivedBubble({
  text,
  time,
}: {
  text: ReactNode;
  time: string;
}) {
  return (
    <div className="why-live-support-card__bubble-wrap">
      <div className="why-live-support-card__bubble why-live-support-card__bubble--received">
        {text}
      </div>
      <span className="why-live-support-card__bubble-time why-live-support-card__bubble-time--received">
        {time}
      </span>
    </div>
  );
}

function TypingRow({ assets }: { assets: typeof liveSupportCardData.assets }) {
  return (
    <div className="why-live-support-card__typing">
      <SupportAvatarThumb
        assets={assets}
        className="why-live-support-card__typing-avatar"
        imgClass="why-live-support-card__typing-avatar-img"
      />
      <div className="why-live-support-card__typing-bubble" aria-hidden>
        <span className="why-live-support-card__typing-dot" />
        <span className="why-live-support-card__typing-dot" />
        <span className="why-live-support-card__typing-dot" />
      </div>
    </div>
  );
}

function SupportAvatarThumb({
  assets,
  className,
  imgClass,
}: {
  assets: typeof liveSupportCardData.assets;
  className: string;
  imgClass: string;
}) {
  return (
    <div className={className}>
      <Image
        src={assets.supportAvatar}
        alt=""
        width={28}
        height={28}
        unoptimized
        className={imgClass}
        aria-hidden
      />
    </div>
  );
}

function MessageAvatar({
  visible,
  staticMode,
  style,
  src,
}: {
  visible: boolean;
  staticMode: boolean;
  style: React.CSSProperties;
  src: string;
}) {
  if (!visible && !staticMode) return null;
  return (
    <ChatSlot
      visible={visible}
      enter={false}
      enterClass=""
      staticMode={staticMode}
      style={style}
    >
      <div className="why-live-support-card__msg-avatar">
        <Image
          src={src}
          alt=""
          width={28}
          height={28}
          unoptimized
          className="why-live-support-card__msg-avatar-img"
          aria-hidden
        />
      </div>
    </ChatSlot>
  );
}

function PhoneFrameOverlay({
  assets,
}: {
  assets: typeof liveSupportCardData.assets;
}) {
  return (
    <div className="why-live-support-card__frame">
      <Image
        src={assets.phoneFrame}
        alt=""
        width={410}
        height={836}
        unoptimized
        className="why-live-support-card__frame-img"
        aria-hidden
      />
    </div>
  );
}