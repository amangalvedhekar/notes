import type { ComponentType } from 'react';
import type { SvgProps } from 'react-native-svg';
import { useTheme } from 'tamagui';

export type ThemedIconProps = SvgProps & {
  icon: ComponentType<SvgProps>;
};

/** Resolves monochrome icon colors from the nearest theme, with explicit overrides. */
export const ThemedIcon = ({ icon: Component, color, stroke, ...props }: ThemedIconProps) => {
  const theme = useTheme();
  const resolvedColor = color ?? theme.color?.get() ?? 'currentColor';

  return <Component {...props} color={resolvedColor} stroke={stroke ?? resolvedColor} />;
};
