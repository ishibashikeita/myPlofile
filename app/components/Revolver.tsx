"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  LayoutGroup,
  motion,
  useReducedMotion,
} from "framer-motion";
import {
  ArrowLeft,
  FolderKanban,
  Presentation,
  RotateCw,
  Sparkles,
  UserRound,
} from "lucide-react";
import About from "../sections/About";
import Projects from "../sections/Projects";
import Skills from "../sections/Skills";
import { profile } from "../data/profile";

const chambers = [
  { label: "PROFILE", title: "Profile", icon: UserRound, content: null },
  { label: "職務経歴", title: "職務経歴", icon: UserRound, content: About },
  { label: "SKILLS", title: "Skills", icon: Sparkles, content: Skills },
  { label: "発表資料", title: "発表資料", icon: Presentation, content: PresentationContent },
  { label: "WORKS", title: "Projects", icon: FolderKanban, content: Projects },
];

const chamberPositions = [
  { left: "50%", top: "12%" },
  { left: "86.14%", top: "38.24%" },
  { left: "72.34%", top: "80.73%" },
  { left: "27.66%", top: "80.73%" },
  { left: "13.86%", top: "38.24%" },
];

function ProfileContent() {
  return (
    <section className="grid min-h-[calc(100svh-4rem)] bg-[#0d100e] text-[#f2f3ec] md:grid-cols-[1.05fr_0.95fr]">
      <div className="relative order-2 flex flex-col justify-center px-6 pb-12 pt-8 sm:px-12 md:order-1 md:px-16 md:py-16">
        <p className="mb-6 font-mono text-xs tracking-[0.24em] text-[#c7d878]">PROFILE / 01</p>
        <h1 className="text-5xl font-semibold leading-[0.96] sm:text-7xl">{profile.name}</h1>
        <p className="mt-5 max-w-md text-lg text-[#b8bbb0]">{profile.role}</p>
        <p className="mt-8 max-w-xl text-sm leading-7 text-[#c9cbc2] sm:text-base">
          {profile.description[0]}
        </p>
        <a
          href="https://www.stream.co.jp/"
          target="_blank"
          rel="noreferrer"
          className="mt-8 inline-flex w-fit items-center gap-4 border-t border-white/15 pt-4 text-sm transition hover:text-[#c7d878]"
        >
          現在 株式会社Jストリーム <span aria-hidden="true">↗</span>
        </a>
        <div className="mt-6 flex gap-4 text-xs font-semibold tracking-[0.16em]">
          <a href={profile.links.github} target="_blank" rel="noreferrer" className="hover:text-[#c7d878]">
            GITHUB
          </a>
          <a href={profile.links.x} target="_blank" rel="noreferrer" className="hover:text-[#c7d878]">
            X / 2525_ENGINEER
          </a>
        </div>
      </div>

      <div className="relative order-1 min-h-[48svh] overflow-hidden bg-[#171a16] md:order-2 md:min-h-[calc(100svh-4rem)]">
        <Image
          src="/images/profile1.jpg"
          alt="石橋慶太のプロフィール写真"
          fill
          priority
          sizes="(max-width: 768px) 100vw, 48vw"
          className="object-cover object-[50%_38%]"
        />
        <div className="absolute bottom-5 left-5 w-28 rotate-[-4deg] border-[5px] border-[#0d100e] bg-[#0d100e] shadow-xl sm:bottom-8 sm:left-8 sm:w-36">
          <div className="relative aspect-[4/5] overflow-hidden">
            <Image src="/images/profile2.jpg" alt="石橋慶太のポートレート" fill sizes="144px" className="object-cover" />
          </div>
        </div>
      </div>
    </section>
  );
}

function PresentationContent() {
  return (
    <section className="min-h-[calc(100svh-4rem)] bg-[#0d100e] px-5 py-10 text-[#f2f3ec] sm:px-8 sm:py-14">
      <div className="mx-auto max-w-6xl py-4 sm:py-8">
        <h2 className="text-2xl font-medium">登壇資料</h2>
        <p className="mt-5 text-sm text-[#a9ada3]">スライド / 2026年12月17日</p>
        <h3 className="mt-2 text-xl font-medium leading-snug sm:text-2xl">
          新卒1年目からスクラム開発現場を助けた話
        </h3>
        <div className="mt-6 aspect-video w-full overflow-hidden rounded-lg border border-white/10 bg-[#151711]">
          <iframe
            title="新卒1年目からスクラム開発現場を助けた話"
            src="https://speakerdeck.com/player/1e7ca9ddb2a84ad9896c7dfe5bd297d5"
            className="size-full border-0"
            allow="fullscreen"
            allowFullScreen
            loading="lazy"
          />
        </div>
        <a
          href="https://speakerdeck.com/2525engineer/jiko-shoukai-purezen-shiryou-ishibashi-keita"
          target="_blank"
          rel="noreferrer"
          className="mt-4 inline-flex text-sm text-[#c9cbc2] transition hover:text-[#c7d878]"
        >
          Speaker Deckで開く <span className="ml-2" aria-hidden="true">↗</span>
        </a>

        <div className="mt-12 border-t border-white/15 pt-8">
          <h2 className="text-2xl font-medium">記事</h2>
          <a
            href="https://zenn.dev/2525_engineer/articles/3dc3a0bf046fa3"
            target="_blank"
            rel="noreferrer"
            className="group mt-5 grid overflow-hidden rounded-lg border border-white/10 bg-white/[0.03] text-[#f2f3ec] transition hover:border-[#c7d878]/40 sm:grid-cols-[minmax(0,1.1fr)_minmax(15rem,0.9fr)]"
          >
            <div className="relative aspect-[1200/630] overflow-hidden bg-[#151711]">
              <Image
                src="/images/zenn-refinement-og.png"
                alt="なぜTypeScriptにはRefinement型がないのか - Zennの記事サムネイル"
                fill
                sizes="(max-width: 640px) 100vw, 60vw"
                className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
              />
            </div>
            <div className="flex flex-col justify-center gap-3 p-4 sm:p-6">
              <span className="text-xs text-[#a9ada3]">Zenn / 2026年3月7日</span>
              <h3 className="text-lg font-medium leading-snug sm:text-xl">
                なぜTypeScriptにはRefinement型がないのか
              </h3>
              <span className="text-sm text-[#c7d878]">記事を読む ↗</span>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}

export default function Revolver() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [screen, setScreen] = useState<"wheel" | "detail">("wheel");
  const [isZooming, setIsZooming] = useState(false);
  const [transitionDelay, setTransitionDelay] = useState(560);
  const [origin, setOrigin] = useState({ x: 50, y: 22 });
  const wheelRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const rotationRef = useRef(0);
  const pointerGesture = useRef<{
    pointerId: number;
    startX: number;
    startY: number;
    startTime: number;
    startRotation: number;
    lastX: number;
    lastY: number;
    lastTime: number;
    peakVelocityX: number;
    peakVelocityY: number;
    axis: "x" | "y" | null;
    captured: boolean;
  } | null>(null);
  const shouldReduceMotion = useReducedMotion();
  const activeChamber = chambers[activeIndex];
  const ActiveContent = activeChamber.content;

  useEffect(() => {
    if (!isZooming) return;

    const transitionTimer = window.setTimeout(() => setScreen("detail"), transitionDelay);
    return () => window.clearTimeout(transitionTimer);
  }, [isZooming, transitionDelay]);

  const setTransitionOrigin = () => {
    const bounds = wheelRef.current?.getBoundingClientRect();
    if (bounds) {
      setOrigin({
        x: ((bounds.left + bounds.width / 2) / window.innerWidth) * 100,
        y: ((bounds.top + bounds.height * 0.1808) / window.innerHeight) * 100,
      });
    }
  };

  const enterChamber = (index: number, delay = 80) => {
    setTransitionOrigin();
    setActiveIndex(index);
    setTransitionDelay(delay);
    setIsZooming(true);
  };

  const setRingRotation = (degrees: number, duration = 0) => {
    const ring = ringRef.current;
    if (!ring) return;

    const easing = "cubic-bezier(0.12, 0.68, 0.13, 1)";
    const transition = duration > 0 ? `transform ${duration}s ${easing}` : "none";
    ring.style.transition = transition;
    ring.style.transform = `rotate(${degrees}deg)`;
    ring.querySelectorAll<HTMLElement>("[data-counter-rotation]").forEach((label) => {
      label.style.transition = transition;
      label.style.transform = `rotate(${-degrees}deg)`;
    });
    rotationRef.current = degrees;
  };

  const openChamber = (index: number) => {
    if (isZooming) return;
    const forwardSteps = (index - activeIndex + chambers.length) % chambers.length;
    const shortestSteps = forwardSteps > chambers.length / 2
      ? forwardSteps - chambers.length
      : forwardSteps;
    const targetRotation = rotationRef.current - shortestSteps * 72;
    const duration = shouldReduceMotion ? 0.12 : 0.42;
    setRingRotation(targetRotation, duration);
    enterChamber(index, duration * 1000 + 100);
  };

  const finishGesture = (
    info: { offset: { x: number; y: number }; velocity: { x: number; y: number } },
    axis: "x" | "y" | null,
  ) => {
    if (isZooming) return;

    const selectedAxis = axis ?? (
      Math.abs(info.offset.x) + Math.abs(info.velocity.x) >= Math.abs(info.offset.y) + Math.abs(info.velocity.y)
        ? "x"
        : "y"
    );
    const offset = info.offset[selectedAxis];
    const velocity = info.velocity[selectedAxis];

    if (Math.abs(offset) < 18 && Math.abs(velocity) < 180) return;

    const turns = shouldReduceMotion ? 0 : Math.min(5, Math.floor(Math.abs(velocity) / 650));
    const direction = Math.sign(velocity || offset);
    const projectedRotation = rotationRef.current + direction * turns * 360;
    const targetRotation = Math.round(projectedRotation / 72) * 72;
    const targetStep = Math.round(-targetRotation / 72);
    const targetIndex = ((targetStep % chambers.length) + chambers.length) % chambers.length;
    const duration = shouldReduceMotion ? 0.12 : Math.min(2.8, 0.4 + turns * 0.45);

    setRingRotation(targetRotation, duration);
    enterChamber(targetIndex, duration * 1000 + 100);
  };

  const returnToWheel = () => {
    setIsZooming(false);
    setScreen("wheel");
  };

  return (
    <LayoutGroup>
    <AnimatePresence mode="sync" initial={false}>
      {screen === "wheel" ? (
        <motion.main
          key="wheel"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.28, ease: "easeIn" } }}
          className="fixed inset-0 z-50 flex h-dvh items-center justify-center overflow-hidden bg-[#0b0d0b] text-zinc-100"
        >
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_48%,rgba(113,119,82,0.2),transparent_58%),linear-gradient(180deg,#101310,#090b09_75%)]" />
          <div className="pointer-events-none absolute inset-0 opacity-[0.12] [background-image:repeating-linear-gradient(0deg,transparent_0px,transparent_3px,rgba(255,255,255,0.07)_4px)]" />

          <motion.div
            ref={wheelRef}
            onPointerDown={(event) => {
              if (isZooming || event.button !== 0 || pointerGesture.current) return;
              pointerGesture.current = {
                pointerId: event.pointerId,
                startX: event.clientX,
                startY: event.clientY,
                startTime: event.timeStamp,
                startRotation: rotationRef.current,
                lastX: event.clientX,
                lastY: event.clientY,
                lastTime: event.timeStamp,
                peakVelocityX: 0,
                peakVelocityY: 0,
                axis: null,
                captured: false,
              };
            }}
            onPointerMove={(event) => {
              const gesture = pointerGesture.current;
              if (!gesture || gesture.pointerId !== event.pointerId) return;

              const offsetX = event.clientX - gesture.startX;
              const offsetY = event.clientY - gesture.startY;
              const distanceFromStart = Math.hypot(offsetX, offsetY);

              if (!gesture.captured && event.nativeEvent.isTrusted && distanceFromStart > 10) {
                event.currentTarget.setPointerCapture(event.pointerId);
                gesture.captured = true;
              }

              if (!gesture.axis && distanceFromStart > 4) {
                gesture.axis = Math.abs(offsetX) >= Math.abs(offsetY) ? "x" : "y";
              }

              if (gesture.axis) {
                const distance = gesture.axis === "x" ? offsetX : offsetY;
                setRingRotation(gesture.startRotation + distance * 0.78);
              }

              const elapsed = Math.max(event.timeStamp - gesture.lastTime, 16);
              const velocityX = ((event.clientX - gesture.lastX) / elapsed) * 1000;
              const velocityY = ((event.clientY - gesture.lastY) / elapsed) * 1000;
              if (Math.abs(velocityX) > Math.abs(gesture.peakVelocityX)) gesture.peakVelocityX = velocityX;
              if (Math.abs(velocityY) > Math.abs(gesture.peakVelocityY)) gesture.peakVelocityY = velocityY;
              gesture.lastX = event.clientX;
              gesture.lastY = event.clientY;
              gesture.lastTime = event.timeStamp;
            }}
            onPointerUp={(event) => {
              const gesture = pointerGesture.current;
              if (!gesture || gesture.pointerId !== event.pointerId) return;

              const totalElapsed = Math.max(event.timeStamp - gesture.startTime, 16);
              const offsetX = event.clientX - gesture.startX;
              const offsetY = event.clientY - gesture.startY;
              const averageVelocityX = (offsetX / totalElapsed) * 1000;
              const averageVelocityY = (offsetY / totalElapsed) * 1000;

              finishGesture({
                offset: { x: offsetX, y: offsetY },
                velocity: {
                  x: Math.abs(gesture.peakVelocityX) > Math.abs(averageVelocityX)
                    ? gesture.peakVelocityX
                    : averageVelocityX,
                  y: Math.abs(gesture.peakVelocityY) > Math.abs(averageVelocityY)
                    ? gesture.peakVelocityY
                    : averageVelocityY,
                },
              }, gesture.axis);
              pointerGesture.current = null;
            }}
            onPointerCancel={() => {
              const gesture = pointerGesture.current;
              if (gesture) setRingRotation(gesture.startRotation, 0.16);
              pointerGesture.current = null;
            }}
            className="relative z-10 size-[min(98vw,90svh)] shrink-0 touch-none select-none cursor-grab active:cursor-grabbing md:size-[min(76vw,90svh)]"
            aria-label="弾倉をスワイプまたはドラッグして項目を選ぶ"
          >
            <div className="absolute -inset-[3%] rounded-[50%] border border-[#c6b987]/45 shadow-[0_0_70px_rgba(174,157,92,0.12)]" />
            <div className="absolute -inset-[1%] rounded-[50%] border-[5px] border-[#5c5b50] bg-[linear-gradient(110deg,#34352f,#838071_17%,#292a25_31%,#777365_48%,#232520_66%,#6e6b5d_82%,#272923)] shadow-[inset_0_2px_5px_rgba(255,255,255,0.45),inset_0_-12px_30px_rgba(0,0,0,0.8),0_30px_80px_rgba(0,0,0,0.65)]" />
            <div className="absolute inset-[3%] rounded-[50%] border border-white/20" />
            <div className="absolute inset-[7%] rounded-[50%] border border-dashed border-[#d6cda7]/35" />

            <div
              ref={ringRef}
              style={{ transform: "rotate(0deg)" }}
              className="absolute inset-[8%] rounded-[50%] border border-black/50 bg-[radial-gradient(ellipse_at_50%_40%,#5a5a4f_0%,#393a34_45%,#20221e_74%,#131512_100%)] shadow-[inset_0_5px_18px_rgba(255,255,255,0.15),inset_0_-20px_40px_rgba(0,0,0,0.7)]"
            >
              <div className="absolute inset-[5%] rounded-[50%] border border-white/10" />
              <div className="absolute inset-[10%] rounded-[50%] border border-black/40" />

              {chambers.map((chamber, index) => {
                const isActive = index === activeIndex;

                return (
                  <motion.button
                    key={chamber.label}
                    type="button"
                    onClick={() => openChamber(index)}
                    aria-label={`${chamber.title}を開く`}
                    aria-pressed={isActive}
                    layoutId={`chamber-${chamber.label}`}
                    animate={{ opacity: isZooming && !isActive ? 0.3 : 1 }}
                    transition={{ opacity: { duration: 0.18 } }}
                    style={chamberPositions[index]}
                    className={`absolute flex size-[clamp(3.75rem,12vw,5.25rem)] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-[5px] text-sm font-mono shadow-[inset_0_5px_12px_rgba(0,0,0,0.9),0_2px_3px_rgba(255,255,255,0.12)] transition-colors md:size-[clamp(5rem,9vw,8rem)] ${
                      isActive
                        ? "border-[#c7b66f] bg-[radial-gradient(circle_at_38%_28%,#4a4937,#161813_62%)] text-[#e2d38c]"
                        : "border-[#777466] bg-[radial-gradient(circle_at_35%_25%,#3b3b34,#111310_66%)] text-zinc-500 hover:border-[#c7b66f] hover:text-[#e2d38c]"
                    }`}
                  >
                    <span className="absolute inset-[5px] rounded-full border border-white/10" />
                    <span
                      className="relative"
                      data-counter-rotation
                      style={{ transform: "rotate(0deg)" }}
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </motion.button>
                );
              })}

              <div className="absolute left-1/2 top-1/2 flex size-[5.5rem] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#9a9170] bg-[radial-gradient(circle_at_35%_25%,#555448,#24251f_65%,#10110f)] shadow-[inset_0_3px_8px_rgba(255,255,255,0.17),inset_0_-8px_16px_rgba(0,0,0,0.8)] sm:size-28 md:size-36">
                <div className="absolute inset-2 rounded-full border border-dashed border-white/15" />
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 36, repeat: Infinity, ease: "linear" }}
                  className="flex size-7 items-center justify-center text-[#d3c37e] sm:size-9"
                >
                  <RotateCw className="size-full" strokeWidth={1} />
                </motion.div>
              </div>
            </div>

            <div className="pointer-events-none absolute inset-0 rounded-[50%] border-[1px] border-white/10" />
          </motion.div>
        </motion.main>
      ) : (
        <motion.main
          key="detail"
          initial={shouldReduceMotion ? { opacity: 0 } : { clipPath: `circle(0vmax at ${origin.x}% ${origin.y}%)` }}
          animate={shouldReduceMotion ? { opacity: 1 } : { clipPath: `circle(220vmax at ${origin.x}% ${origin.y}%)` }}
          exit={shouldReduceMotion ? { opacity: 0 } : { clipPath: `circle(0vmax at ${origin.x}% ${origin.y}%)` }}
          transition={{ duration: shouldReduceMotion ? 0.2 : 0.88, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[60] overflow-y-auto bg-[#0b0d0b] text-zinc-100"
        >
          <div className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-white/10 bg-[#0b0d0b]/85 px-5 backdrop-blur-xl sm:px-8">
            <button
              type="button"
              onClick={returnToWheel}
              aria-label="弾倉に戻る"
              title="弾倉に戻る"
              className="flex items-center gap-3 text-zinc-300 transition hover:text-lime-200"
            >
              <ArrowLeft className="size-5" />
              <span className="text-xs font-semibold tracking-[0.16em]">CYLINDER</span>
            </button>
            <p className="font-mono text-xs tracking-[0.18em] text-zinc-500">
              {String(activeIndex + 1).padStart(2, "0")} / {String(chambers.length).padStart(2, "0")}
              <span className="ml-3 text-zinc-300">{activeChamber.label}</span>
            </p>
          </div>

          <motion.div
            layoutId={`chamber-${activeChamber.label}`}
            transition={{ layout: { type: "spring", visualDuration: 0.5, bounce: 0.12 } }}
            className="pointer-events-none fixed right-5 top-[4.5rem] z-30 flex size-10 items-center justify-center rounded-full border border-[#c7b66f] bg-[#191a15] font-mono text-[0.65rem] text-[#e2d38c]"
          >
            {String(activeIndex + 1).padStart(2, "0")}
          </motion.div>
          <div className="pb-12">
            {activeIndex === 0 ? (
              <ProfileContent />
            ) : ActiveContent ? (
              <ActiveContent />
            ) : null}
          </div>
        </motion.main>
      )}
    </AnimatePresence>
    </LayoutGroup>
  );
}
