import { render, screen } from '@testing-library/react-native';
import { Text } from 'react-native';
import type { SvgProps } from 'react-native-svg';
import { Theme } from 'tamagui';
import { ThemedIcon } from '../../src/lib/components/atoms/ThemedIcon';
import { ThemeProvider } from '../../src/lib/contexts/Theme';

jest.mock('react-native/Libraries/Utilities/useColorScheme', () => ({
  __esModule: true,
  default: () => 'dark',
}));

const Probe = ({ color, stroke }: SvgProps) => (
  <Text testID="colors">{JSON.stringify({ color, stroke })}</Text>
);
const colors = () => JSON.parse(screen.getByTestId('colors').props.children);

it('updates icon colors when the active theme changes', () => {
  const { rerender } = render(
    <ThemeProvider defaultTheme="light"><ThemedIcon icon={Probe} /></ThemeProvider>
  );
  const light = colors();
  expect(light.color).toBeTruthy();
  expect(light.stroke).toBe(light.color);
  rerender(<ThemeProvider defaultTheme="dark"><ThemedIcon icon={Probe} /></ThemeProvider>);
  expect(colors().color).not.toBe(light.color);
  expect(colors().stroke).toBe(colors().color);
});

it('follows device appearance unless an explicit theme overrides it', () => {
  const { rerender } = render(<ThemeProvider><ThemedIcon icon={Probe} /></ThemeProvider>);
  const device = colors();
  rerender(<ThemeProvider defaultTheme="dark"><ThemedIcon icon={Probe} /></ThemeProvider>);
  expect(colors()).toEqual(device);
  rerender(<ThemeProvider defaultTheme="light"><ThemedIcon icon={Probe} /></ThemeProvider>);
  expect(colors()).not.toEqual(device);
});

it('uses the nearest theme and preserves explicit color and stroke overrides', () => {
  const { rerender } = render(
    <ThemeProvider defaultTheme="light"><Theme name="dark"><ThemedIcon icon={Probe} /></Theme></ThemeProvider>
  );
  const nested = colors();
  rerender(<ThemeProvider defaultTheme="dark"><ThemedIcon icon={Probe} /></ThemeProvider>);
  expect(colors()).toEqual(nested);
  rerender(<ThemeProvider><ThemedIcon icon={Probe} color="purple" /></ThemeProvider>);
  expect(colors()).toEqual({ color: 'purple', stroke: 'purple' });
  rerender(<ThemeProvider><ThemedIcon icon={Probe} color="purple" stroke="orange" /></ThemeProvider>);
  expect(colors()).toEqual({ color: 'purple', stroke: 'orange' });
});
