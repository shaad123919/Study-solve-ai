// Theme colors as requested in specifications
export const Colors = {
  background: '#f7f4ed',
  card: '#fcfbf8',
  cardBorder: '#eceae4',
  textPrimary: '#1c1c1c',
  textSecondary: '#5f5f5d',
  textMuted: '#8c8c88',
  
  // Brand Accents
  primary: '#1e3a8a', // Deep navy
  primaryLight: '#eff6ff',
  primaryBorder: '#bfdbfe',
  accent: '#d97706', // Warm Amber
  accentLight: '#fef3c7',
  
  // Status & Feedback
  success: '#16a34a',
  successLight: '#f0fdf4',
  successBorder: '#bbf7d0',
  error: '#dc2626',
  errorLight: '#fef2f2',
  warning: '#ea580c',
  warningLight: '#fff7ed',
  info: '#0284c7',
  infoLight: '#f0f9ff',

  // Subject Palette
  subjects: {
    Mathematics: { bg: '#eef2ff', text: '#4338ca', border: '#c7d2fe', icon: 'calculator' },
    Physics: { bg: '#e0f2fe', text: '#0369a1', border: '#bae6fd', icon: 'flash' },
    Chemistry: { bg: '#ccfbf1', text: '#0f766e', border: '#99f6e4', icon: 'flask' },
    Biology: { bg: '#dcfce7', text: '#15803d', border: '#bbf7d0', icon: 'leaf' },
    English: { bg: '#ffe4e6', text: '#be123c', border: '#fecdd3', icon: 'book' },
    Hindi: { bg: '#fef3c7', text: '#b45309', border: '#fde68a', icon: 'language' },
    History: { bg: '#ffedd5', text: '#c2410c', border: '#fed7aa', icon: 'time' },
    'Computer Science': { bg: '#f3e8ff', text: '#6b21a8', border: '#e9d5ff', icon: 'code-slash' },
  }
};

export const Typography = {
  fontFamily: undefined, // Default system font
  sizes: {
    xs: 12,
    sm: 14,
    md: 16,
    lg: 18,
    xl: 22,
    xxl: 26,
    hero: 32,
  },
  weights: {
    regular: '400' as const,
    medium: '500' as const,
    semibold: '600' as const,
    bold: '700' as const,
  }
};

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 40,
};

export const Radius = {
  sm: 6,
  md: 10,
  lg: 14,
  xl: 20,
  full: 999,
};

export const Shadows = {
  subtle: {
    shadowColor: '#1c1c1c',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 2,
  },
  card: {
    shadowColor: '#1c1c1c',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 10,
    elevation: 3,
  }
};
