import {TamaguiProvider} from 'tamagui';
import { useColorScheme } from 'react-native';
import { ThemeProviderProps } from './types';
import {createTamagui} from "tamagui";
import { defaultConfig } from '@tamagui/config/v5';

const config = createTamagui({
  ...defaultConfig,

});
export const ThemeProvider = ({children, defaultTheme, ...rest}: ThemeProviderProps) => {
  const scheme = useColorScheme();

  return (
    <TamaguiProvider config={config} {...rest} defaultTheme={defaultTheme ?? scheme ?? 'light'} >
      {children}
    </TamaguiProvider>
  )
}
