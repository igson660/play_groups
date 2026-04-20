declare module "react-resizable-panels" {
  import * as React from "react";

  export type PanelGroupProps = React.HTMLAttributes<HTMLDivElement> & {
    autoSaveId?: string;
    direction?: "horizontal" | "vertical";
    id?: string;
    keyboardResizeBy?: number | null;
    onLayout?: (sizes: number[]) => void;
    storage?: {
      getItem(name: string): string | null;
      setItem(name: string, value: string): void;
    };
    tagName?: keyof React.JSX.IntrinsicElements;
  };

  export type PanelProps = React.HTMLAttributes<HTMLDivElement> & {
    collapsedSize?: number;
    collapsible?: boolean;
    defaultSize?: number;
    id?: string;
    maxSize?: number;
    minSize?: number;
    onCollapse?: () => void;
    onExpand?: () => void;
    onResize?: (size: number, prevSize: number | undefined) => void;
    order?: number;
    tagName?: keyof React.JSX.IntrinsicElements;
  };

  export type PanelResizeHandleProps = React.HTMLAttributes<HTMLDivElement> & {
    disabled?: boolean;
    hitAreaMargins?: {
      coarse: number;
      fine: number;
    };
    id?: string;
    tagName?: keyof React.JSX.IntrinsicElements;
  };

  export const PanelGroup: React.ForwardRefExoticComponent<
    PanelGroupProps & React.RefAttributes<HTMLDivElement>
  >;

  export const Panel: React.ForwardRefExoticComponent<
    PanelProps & React.RefAttributes<HTMLDivElement>
  >;

  export const PanelResizeHandle: React.ForwardRefExoticComponent<
    PanelResizeHandleProps & React.RefAttributes<HTMLDivElement>
  >;
}
