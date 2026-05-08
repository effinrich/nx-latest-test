import type * as React from 'react';
declare const CHART_COLORS: {
    primary: string;
    secondary: string;
    tertiary: string;
    quaternary: string;
    quinary: string;
};
interface ChartTooltipProps {
    active?: boolean;
    payload?: Array<{
        value: number;
        name: string;
        color: string;
    }>;
    label?: string;
    formatter?: (value: number) => string;
}
declare function ChartTooltip({ active, payload, label, formatter }: ChartTooltipProps): import("react/jsx-runtime").JSX.Element | null;
interface ChartContainerProps extends React.HTMLAttributes<HTMLDivElement> {
    children: React.ReactNode;
    height?: number;
}
declare function ChartContainer({ children, height, className, ...props }: ChartContainerProps): import("react/jsx-runtime").JSX.Element;
interface AreaChartProps {
    data: Array<Record<string, unknown>>;
    dataKey: string;
    xAxisKey: string;
    height?: number;
    color?: keyof typeof CHART_COLORS;
    showGrid?: boolean;
    formatter?: (value: number) => string;
    className?: string;
}
declare function AreaChart({ data, dataKey, xAxisKey, height, color, showGrid, formatter, className }: AreaChartProps): import("react/jsx-runtime").JSX.Element;
interface BarChartProps {
    data: Array<Record<string, unknown>>;
    dataKey: string;
    xAxisKey: string;
    height?: number;
    color?: keyof typeof CHART_COLORS;
    showGrid?: boolean;
    formatter?: (value: number) => string;
    className?: string;
}
declare function BarChart({ data, dataKey, xAxisKey, height, color, showGrid, formatter, className }: BarChartProps): import("react/jsx-runtime").JSX.Element;
interface LineChartProps {
    data: Array<Record<string, unknown>>;
    dataKey: string | string[];
    xAxisKey: string;
    height?: number;
    colors?: Array<keyof typeof CHART_COLORS>;
    showGrid?: boolean;
    formatter?: (value: number) => string;
    className?: string;
}
declare function LineChart({ data, dataKey, xAxisKey, height, colors, showGrid, formatter, className }: LineChartProps): import("react/jsx-runtime").JSX.Element;
declare function Chart(): import("react/jsx-runtime").JSX.Element;
export { AreaChart, BarChart, LineChart, Chart, ChartContainer, ChartTooltip, CHART_COLORS };
