export enum FontSize {
  SMALL = 'small',
  NORMAL = 'normal',
  LARGE = 'large',
  XLARGE = 'xlarge',
}

export interface AccessibilitySettings {
  fontSize: FontSize;
  highContrast: boolean;
  ttsEnabled: boolean;
  showSignLanguage: boolean;
}