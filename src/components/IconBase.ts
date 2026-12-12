import { createElement, forwardRef } from "react";
import type { IconData, IconNode, WhoIconProps } from "../types";

export interface IconBaseProps extends WhoIconProps {
  name: string;
  iconData: IconData;
}

const toKebab = (s: string) => s.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();

/**
 * Filled variant convention:
 *  - nodes with fill="none" are stroked details (they inherit stroke/strokeWidth)
 *  - every other node is a solid shape (stroke="none"), unless it has `sw`,
 *    which re-enables a stroke of that width to soften sharp corners.
 */
function renderNodes(nodes: IconNode, filled: boolean) {
  return nodes.map(([tag, attrs], i) => {
    const props: Record<string, unknown> = { key: i };
    for (const k in attrs) if (k !== "sw") props[k] = attrs[k];
    if (filled && attrs.fill !== "none") {
      if (attrs.sw !== undefined) props.strokeWidth = attrs.sw;
      else props.stroke = "none";
    }
    return createElement(tag, props);
  });
}

export const IconBase = forwardRef<SVGSVGElement, IconBaseProps>(function IconBase(
  {
    name, iconData, variant = "outline", size = 24, color = "currentColor",
    fill, stroke, strokeWidth = 2, absoluteStrokeWidth = false,
    className, children, ...rest
  },
  ref,
) {
  const useFilled = variant === "filled" && !!iconData.filled;
  const nodes = useFilled ? iconData.filled! : iconData.outline;
  const n = Number(size);
  const sw =
    absoluteStrokeWidth && Number.isFinite(n) && n > 0 ? (Number(strokeWidth) * 24) / n : strokeWidth;
  const labelled = rest["aria-label"] !== undefined || rest["aria-labelledby"] !== undefined;

  return createElement(
    "svg",
    {
      ref,
      xmlns: "http://www.w3.org/2000/svg",
      width: size,
      height: size,
      viewBox: "0 0 24 24",
      fill: fill ?? (useFilled ? color : "none"),
      stroke: stroke ?? color,
      strokeWidth: sw,
      strokeLinecap: "round",
      strokeLinejoin: "round",
      className: ["whoicon", `whoicon-${toKebab(name)}`, className].filter(Boolean).join(" "),
      "aria-hidden": labelled ? undefined : true,
      ...rest,
    },
    ...renderNodes(nodes, useFilled),
    children,
  );
});
