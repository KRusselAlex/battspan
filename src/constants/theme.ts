/** Colours come from the "Battery Diagnostic - Screens" design. */
export const Colors = {
  light: {
    text: '#11181C',
    textSecondary: '#5A636B',
    background: '#F5F6F8',
    card: '#FFFFFF',
    border: '#E1E4E8',
    tick: '#828C95',
    accent: '#17607A',
    accentSoft: '#D6E7ED',
    neutral: '#E7EAED',
    warning: '#855000',
    warningBackground: '#FBEED6',
    danger: '#B3261E',
    success: '#18794E',
    primary: '#11181C',
    onPrimary: '#FFFFFF',
    logoShell: '#17607A',
    logoSpan: '#4FB68B',
  },
  dark: {
    text: '#ECEDEE',
    textSecondary: '#A3ABB2',
    background: '#0E1011',
    card: '#1A1D1F',
    border: '#2B2F33',
    tick: '#69727A',
    accent: '#7CC4DC',
    accentSoft: '#1E3A45',
    neutral: '#272B2E',
    warning: '#F0B55E',
    warningBackground: '#33260F',
    danger: '#FF9C8F',
    success: '#4CC38A',
    primary: '#ECEDEE',
    onPrimary: '#11181C',
    logoShell: '#9FD2E3',
    logoSpan: '#4CC38A',
  },
} as const;

export type ThemeColor = keyof typeof Colors.light;

export const Spacing = { xs: 4, sm: 8, md: 12, lg: 16, xl: 24 } as const;

export const Radius = { card: 16, button: 14, badge: 8 } as const;
