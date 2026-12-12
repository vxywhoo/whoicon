import type { ForwardRefExoticComponent, RefAttributes, SVGAttributes } from "react";

export type IconVariant = "outline" | "filled";

/** One SVG child element: [tag, attributes]. */
export type IconNode = ReadonlyArray<readonly [tag: string, attrs: Record<string, string | number>]>;

export interface IconData {
  outline: IconNode;
  /** Optional solid variant. Falls back to outline when absent. */
  filled?: IconNode;
}

export interface WhoIconProps
  extends Omit<SVGAttributes<SVGSVGElement>, "color" | "fill" | "stroke" | "strokeWidth"> {
  size?: number | string;
  color?: string;
  fill?: string;
  stroke?: string;
  strokeWidth?: number | string;
  /** Keep the on-screen stroke width constant regardless of `size`. */
  absoluteStrokeWidth?: boolean;
  variant?: IconVariant;
}

export type WhoIcon = ForwardRefExoticComponent<WhoIconProps & RefAttributes<SVGSVGElement>>;
