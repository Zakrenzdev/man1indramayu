export const animation = {
 ease: "power3.out",
 motionEase: [0.22, 1, 0.36, 1] as [number, number, number, number],
 duration: 0.65,
 stagger: 0.075,
 revealDistance: 16,
 spring: { type: "spring" as const, stiffness: 260, damping: 24, mass: 0.65 },
 desktop: "(min-width: 1024px) and (hover: hover) and (pointer: fine)",
 reduced: "(prefers-reduced-motion: reduce)",
} as const;
