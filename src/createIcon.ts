import { createElement, forwardRef } from "react";
import { IconBase } from "./components/IconBase";
import type { IconData, WhoIcon, WhoIconProps } from "./types";

export function createIcon(name: string, data: IconData): WhoIcon {
  const Icon = forwardRef<SVGSVGElement, WhoIconProps>((props, ref) =>
    createElement(IconBase, { ref, name, iconData: data, ...props }),
  );
  Icon.displayName = name;
  return Icon;
}
