import {
  ComponentPropsWithoutRef,
  ElementType,
  ReactNode,
  useEffect,
  useRef,
  useState,
} from "preact/compat";
import { cn } from "@/lib/utils";

type RevealProps<T extends ElementType> = {
  as?: T;
  children: ReactNode;
  className?: string;
} & Omit<ComponentPropsWithoutRef<T>, "as" | "children" | "className">;

export const Reveal = <T extends ElementType = "div">({
  as,
  children,
  className,
  ...props
}: RevealProps<T>) => {
  const Component = (as ?? "div") as ElementType;
  const ref = useRef<HTMLElement | null>(null);
  const [state, setState] = useState<"initial" | "hidden" | "visible">("initial");

  useEffect(() => {
    const element = ref.current;
    if (!element || typeof IntersectionObserver === "undefined") return;

    const rect = element.getBoundingClientRect();
    // Keep above-the-fold and already-visible elements immediately visible (protects LCP)
    if (rect.top < window.innerHeight * 0.96) {
      return;
    }

    // Respect reduced motion preference immediately
    if (
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    setState("hidden");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setState("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05, rootMargin: "0px 0px -24px 0px" },
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return (
    <Component
      ref={ref as never}
      className={cn(
        state === "hidden" &&
          "opacity-0 translate-y-4 transition-[opacity,transform] duration-500 ease-out will-change-transform",
        state === "visible" &&
          "opacity-100 translate-y-0 transition-[opacity,transform] duration-500 ease-out",
        className,
      )}
      {...props}
    >
      {children}
    </Component>
  );
};
