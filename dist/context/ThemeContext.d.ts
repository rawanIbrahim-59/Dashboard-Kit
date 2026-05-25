import { ReactNode } from 'react';
import { ThemeMode, ThemeContextValue } from '../types';

export declare const ThemeContext: import('react').Context<ThemeContextValue | null>;
export declare function ThemeProvider({ children, defaultMode, }: {
    children: ReactNode;
    defaultMode?: ThemeMode;
}): import("react/jsx-runtime").JSX.Element;
