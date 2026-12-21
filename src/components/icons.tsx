/* Line icons lifted from the design. All are decorative; the control that
   holds one carries the accessible name. */

type ArrowProps = { size?: number; className?: string };

/** The long arrow used in buttons, links and rows. */
export function Arrow({ size = 18, className }: ArrowProps) {
  return (
    <svg
      className={className ? `ar ${className}` : "ar"}
      aria-hidden="true"
      width={size}
      height={Math.round((size * 10) / 18 * 10) / 10}
      viewBox="0 0 18 10"
      fill="none"
    >
      <path
        d="M0 5h16.5M12.5 1l4 4-4 4"
        stroke="currentColor"
        strokeWidth="1.25"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

const paths = {
  menu: "M1 5.5h14M1 10.5h14",
  close: "M2.5 2.5l11 11M13.5 2.5l-11 11",
  prev: "M16 8H1.5M5.5 4l-4 4 4 4",
  next: "M0 8h14.5M10.5 4l4 4-4 4",
  pause: "M5.5 3v10M10.5 3v10",
  play: "M4.5 2.5l8.5 5.5-8.5 5.5z",
  plus: "M8 1.5v13M1.5 8h13",
  drag: "M5.5 4l-4 4 4 4M10.5 4l4 4-4 4",
  down: "M3.5 6l4.5 4.5L12.5 6",
} as const;

export type IconName = keyof typeof paths;

export function Icon({ name }: { name: IconName }) {
  return (
    <svg
      className={`ic ic-${name}`}
      aria-hidden="true"
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
    >
      <path d={paths[name]} stroke="currentColor" strokeWidth="1.25" />
    </svg>
  );
}
