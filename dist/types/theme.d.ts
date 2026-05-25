export type ThemeMode = 'light' | 'dark';
export interface ThemeColors {
    primary: string;
    primaryHover: string;
    background: string;
    surface: string;
    surfaceHover: string;
    text: string;
    textSecondary: string;
    border: string;
    sidebar: string;
    sidebarText: string;
    sidebarHover: string;
    navbar: string;
    card: string;
    success: string;
    warning: string;
    error: string;
    info: string;
}
export interface Theme {
    mode: ThemeMode;
    colors: ThemeColors;
}
export interface ThemeContextValue {
    theme: Theme;
    setMode: (mode: ThemeMode) => void;
    toggleMode: () => void;
}
