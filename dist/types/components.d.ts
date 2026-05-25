import { ReactNode, HTMLAttributes, ButtonHTMLAttributes } from 'react';

export interface SidebarItem {
    label: string;
    icon?: ReactNode;
    href?: string;
    onClick?: () => void;
    active?: boolean;
    badge?: string | number;
    divider?: boolean;
    children?: SidebarItem[];
}
export interface SidebarProps extends HTMLAttributes<HTMLElement> {
    items: SidebarItem[];
    collapsed?: boolean;
    onToggle?: () => void;
    logo?: ReactNode;
    footer?: ReactNode;
}
export interface NavbarProps extends HTMLAttributes<HTMLElement> {
    title?: string;
    onMenuClick?: () => void;
    actions?: ReactNode;
    user?: {
        name: string;
        avatar?: string;
    };
}
export interface LayoutProps {
    children: ReactNode;
    sidebar?: ReactNode;
    navbar?: ReactNode;
    sidebarCollapsed?: boolean;
}
export interface CardProps extends HTMLAttributes<HTMLDivElement> {
    title?: string;
    subtitle?: string;
    action?: ReactNode;
    padding?: boolean;
}
export interface WidgetProps extends HTMLAttributes<HTMLDivElement> {
    title: string;
    value: string | number;
    icon?: ReactNode;
    trend?: 'up' | 'down' | 'neutral';
    trendValue?: string;
    variant?: 'primary' | 'success' | 'warning' | 'error' | 'info';
}
export interface TableColumn<T = Record<string, unknown>> {
    key: string;
    header: string;
    render?: (row: T, index: number) => ReactNode;
    sortable?: boolean;
    width?: string;
}
export interface TableProps<T = Record<string, unknown>> extends HTMLAttributes<HTMLDivElement> {
    columns: TableColumn<T>[];
    data: T[];
    keyExtractor?: (row: T, index: number) => string;
    loading?: boolean;
    emptyMessage?: string;
}
export interface ChartWrapperProps extends HTMLAttributes<HTMLDivElement> {
    title?: string;
    aspectRatio?: number;
}
export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
    size?: 'sm' | 'md' | 'lg';
    loading?: boolean;
    fullWidth?: boolean;
}
export interface AuthLayoutProps {
    children: ReactNode;
    title?: string;
    subtitle?: string;
    logo?: ReactNode;
    className?: string;
}
