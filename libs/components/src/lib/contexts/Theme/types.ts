import React from 'react';
import { TamaguiProviderProps } from 'tamagui';

export interface ThemeProviderProps extends Omit<TamaguiProviderProps, 'defaultTheme'>{
  defaultTheme?: TamaguiProviderProps['defaultTheme'];
  children: React.ReactNode;
}
