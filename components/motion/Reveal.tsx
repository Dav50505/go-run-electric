"use client";

import {
  type CSSProperties,
  type ComponentPropsWithoutRef,
  type ElementType,
  type ReactNode,
  useEffect,
  useRef,
  useState,
} from "react";
import { cn } from "@/lib/cn";

export type RevealVariant =
  | "fade-up"
  | "fade"
  | "slide-left"
  | "slide-right"
  | "zoom-soft";

export type RevealDirection = "up" | "down" | "left" | "right" | "none";
export type RevealDistance = "sm" | "md" | "lg";

type RevealOwnProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  distance?: RevealDistance;
  direction?: RevealDirection;
  scale?: boolean;
  once?: boolean;
  threshold?: number;
  rootMargin?: string;
  variant?: RevealVariant;
};

export type RevealProps<T extends ElementType = "div"> = RevealOwnProps & {
  as?: T;
} & Omit<ComponentPropsWithoutRef<T>, keyof RevealOwnProps | "as" | "children" | "className">;

const variantDirectionMap: Record<RevealVariant, RevealDirection> = {
  "fade-up": "up",
  fade: "none",
  "slide-left": "left",
  "slide-right": "right",
  "zoom-soft": "up",
};

const variantScaleMap: Record<RevealVariant, boolean> = {
  "fade-up": false,
  fade: false,
  "slide-left": false,
  "slide-right": false,
  "zoom-soft": true,
};

type MotionStyle = CSSProperties & {
  "--reveal-delay"?: string;
};

export default function Reveal<T extends ElementType = "div">({
  as,
  children,
  className,
  delay = 0,
  distance = "md",
  direction,
  scale,
  once = true,
  threshold = 0.18,
  rootMargin = "0px 0px -10% 0px",
  style,
  variant = "fade-up",
  ...rest
}: RevealProps<T>) {
  const Component = (as ?? "div") as ElementType;
  const ref = useRef<HTMLElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const resolvedDirection = direction ?? variantDirectionMap[variant];
  const shouldScale = scale ?? variantScaleMap[variant];

  useEffect(() => {
    const node = ref.current;

    if (!node) {
      return;
    }

    if (typeof window === "undefined") {
      return;
    }

    const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    if (reducedMotionQuery.matches || typeof window.IntersectionObserver === "undefined") {
      const frame = window.requestAnimationFrame(() => {
        setIsVisible(true);
      });

      return () => {
        window.cancelAnimationFrame(frame);
      };
    }

    const observer = new window.IntersectionObserver(
      (entries) => {
        const [entry] = entries;

        if (!entry) {
          return;
        }

        if (entry.isIntersecting) {
          setIsVisible(true);

          if (once) {
            observer.unobserve(entry.target);
          }
          return;
        }

        if (!once) {
          setIsVisible(false);
        }
      },
      {
        threshold,
        rootMargin,
      },
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
    };
  }, [once, rootMargin, threshold]);

  const motionStyle: MotionStyle = {
    ...(style as CSSProperties),
    "--reveal-delay": `${delay}ms`,
  };

  return (
    <Component
      ref={ref}
      className={cn(className)}
      data-reveal={variant}
      data-reveal-direction={resolvedDirection}
      data-reveal-distance={distance}
      data-reveal-scale={shouldScale ? "true" : "false"}
      data-reveal-state={isVisible ? "visible" : "hidden"}
      style={motionStyle}
      {...rest}
    >
      {children}
    </Component>
  );
}
