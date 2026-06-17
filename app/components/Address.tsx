"use client";
import { Globe, Mail, User, XIcon } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useState, useRef, useLayoutEffect } from "react";
import { cn } from "@/lib/utils";

type HighlightType = "name" | "email" | "website" | "twitter" | null;

const Address = ({ email = "dev@vineetop.com" }: { email?: string }) => {
  const icons = [
    {
      type: "name" as HighlightType,
      icon: User,
    },
    {
      type: "email" as HighlightType,
      icon: Mail,
    },
    {
      type: "website" as HighlightType,
      icon: Globe,
    },
    {
      type: "twitter" as HighlightType,
      icon: XIcon,
    },
  ];

  const [highlighted, setHighlighted] = useState<HighlightType>(null);

  const [emailName, emailDomain] = email.split("@");
  const domainParts = emailDomain.split(".");
  const domain = domainParts[0];
  const domainExtension = domainParts.slice(1).join(".");

  const containerRef = useRef<HTMLDivElement>(null);
  const nameRef = useRef<HTMLSpanElement>(null);
  const domainRef = useRef<HTMLSpanElement>(null);
  const extensionRef = useRef<HTMLSpanElement>(null);
  const atRef = useRef<HTMLSpanElement>(null);

  type BoxRect = { x: number; y: number; width: number; height: number };
  const [boxRect, setBoxRect] = useState<BoxRect | null>(null);

  useLayoutEffect(() => {
    if (!highlighted || !containerRef.current) {
      setBoxRect(null);
      return;
    }

    const containerBounds = containerRef.current.getBoundingClientRect();

    const refsForType: Record<
      NonNullable<HighlightType>,
      React.RefObject<HTMLSpanElement | null>[]
    > = {
      name: [nameRef],
      email: [nameRef, atRef, domainRef, extensionRef],
      website: [domainRef, extensionRef],
      twitter: [atRef, domainRef, extensionRef],
    };

    const activeRefs = refsForType[highlighted];
    const rects = activeRefs
      .map((r) => r.current?.getBoundingClientRect())
      .filter((r): r is DOMRect => Boolean(r));

    if (rects.length === 0) {
      setBoxRect(null);
      return;
    }

    const padding = 6;
    const left =
      Math.min(...rects.map((r) => r.left)) - containerBounds.left - padding;
    const top =
      Math.min(...rects.map((r) => r.top)) - containerBounds.top - padding;
    const right =
      Math.max(...rects.map((r) => r.right)) - containerBounds.left + padding;
    const bottom =
      Math.max(...rects.map((r) => r.bottom)) - containerBounds.top + padding;

    setBoxRect({ x: left, y: top, width: right - left, height: bottom - top });
  }, [highlighted]);

  const getSegmentsStates = () => {
    switch (highlighted) {
      case "name":
        return {
          name: { active: true, blurred: false },
          domain: { active: false, blurred: true },
          extension: { active: false, blurred: true },
          at: { active: false, blurred: true },
        };
      case "email":
        return {
          name: { active: true, blurred: false },
          domain: { active: true, blurred: false },
          extension: { active: true, blurred: false },
          at: { active: true, blurred: false },
        };
      case "website":
        return {
          name: { active: false, blurred: true },
          domain: { active: true, blurred: false },
          extension: { active: true, blurred: false },
          at: { active: false, blurred: true },
        };
      case "twitter":
        return {
          name: { active: false, blurred: true },
          domain: { active: true, blurred: false },
          extension: { active: true, blurred: false },
          at: { active: true, blurred: false },
        };
      default:
        return {
          name: { active: true, blurred: false },
          domain: { active: true, blurred: false },
          extension: { active: true, blurred: false },
          at: { active: true, blurred: false },
        };
    }
  };

  const segmentsStates = getSegmentsStates();

  return (
    <div className="font-bold w-full flex flex-col items-center justify-center gap-8 p-8">
      <div className=" relative flex flex-col min-h-28 items-center gap-2">
        <div
          ref={containerRef}
          className="relative flex items-center justify-center text-3xl font-medium tracking-tightest md:text-4xl text-neutral-600"
        >
          <TextSegment
            isActive={segmentsStates.name.active}
            isBlurred={segmentsStates.name.blurred}
            segmentRef={nameRef}
          >
            {emailName}
          </TextSegment>
          <TextSegment
            isActive={segmentsStates.at.active}
            isBlurred={segmentsStates.at.blurred}
            segmentRef={atRef}
          >
            @
          </TextSegment>
          <TextSegment
            isActive={segmentsStates.domain.active}
            isBlurred={segmentsStates.domain.blurred}
            segmentRef={domainRef}
          >
            {domain}
          </TextSegment>
          <TextSegment
            isActive={segmentsStates.extension.active}
            isBlurred={segmentsStates.extension.blurred}
            segmentRef={extensionRef}
          >
            .
          </TextSegment>
          <TextSegment
            isActive={segmentsStates.extension.active}
            isBlurred={segmentsStates.extension.blurred}
            segmentRef={extensionRef}
          >
            {domainExtension}
          </TextSegment>

          {/* Marching-ants SVG overlay — single persistent element, position/size tweened */}
          <AnimatePresence>
            {boxRect && (
              <motion.svg
                key="address-box"
                initial={{ opacity: 0 }}
                animate={{
                  opacity: 1,
                  x: boxRect.x,
                  y: boxRect.y,
                  width: boxRect.width,
                  height: boxRect.height,
                }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
                style={{
                  position: "absolute",
                  left: 0,
                  top: 0,
                  pointerEvents: "none",
                  overflow: "visible",
                }}
              >
                <motion.rect
                  animate={{
                    width: boxRect.width - 2,
                    height: boxRect.height - 2,
                  }}
                  transition={{ duration: 0.25, ease: "easeOut" }}
                  x={1}
                  y={1}
                  rx={6}
                  ry={6}
                  fill="none"
                  stroke="#737373"
                  strokeWidth={1.5}
                  strokeDasharray="6 4"
                  style={{ animation: "march 0.4s linear infinite" }}
                />
              </motion.svg>
            )}
          </AnimatePresence>
        </div>
      </div>

      <div className="flex gap-6 mt-4">
        {icons.map(({ type, icon: Icon }) => (
          <motion.button
            onMouseEnter={() => setHighlighted(type)}
            onMouseLeave={() => setHighlighted(null)}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            key={type}
            className="flex items-center gap-2 cursor-pointer"
          >
            <Icon
              className="size-5 transition-all duration-300 text-zinc-900"
              strokeWidth={1.5}
            ></Icon>
            <AnimatePresence>
              {highlighted === type && (
                <motion.div
                  className="absolute inset-0 -z-10 rounded-lg bg-neutral-500/20"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.3 }}
                  key={type}
                ></motion.div>
              )}
            </AnimatePresence>
          </motion.button>
        ))}
      </div>
    </div>
  );
};

export default Address;

const TextSegment = ({
  children,
  isActive,
  isBlurred,
  segmentRef,
}: {
  children: React.ReactNode;
  isActive: boolean;
  isBlurred: boolean;
  segmentRef: React.RefObject<HTMLSpanElement | null>;
}) => {
  return (
    <motion.span
      className={cn(
        "tracking-tight",
        isActive ? "text-neutral-600" : "text-neutral-300",
      )}
      ref={segmentRef}
      animate={{
        opacity: isActive ? 1 : 0.4,
        filter: isBlurred ? "blur(4px)" : "blur(0px)",
        transition: {
          duration: 0.3,
          ease: "easeOut",
        },
      }}
    >
      {children}
    </motion.span>
  );
};
