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
  initiallyVisible?: boolean;
} & Omit<ComponentPropsWithoutRef<T>, "as" | "children" | "className">;

export const Reveal = <T extends ElementType = "div">({
  as,
  children,
  className,
  initiallyVisible,
  ...props
}: RevealProps<T>) => {
  const Component = (as ?? "div") as ElementType;
  const ref = useRef<HTMLElement | null>(null);
  const [isVisible, setIsVisible] = useState(initiallyVisible ?? false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 },
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return (
    <Component
      ref={ref as never}
      className={cn(
        "opacity-0 scale-95 transition-all duration-700 ease-out will-change-transform",
        isVisible && "opacity-100 scale-100",
        className,
      )}
      {...props}
    >
      {children}
    </Component>
  );
};
