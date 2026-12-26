import Svg, { Circle, Path, Rect } from 'react-native-svg';

const SHAPES = {
  dashboard: (
    <>
      <Rect x="3.5" y="3.5" width="17" height="7" rx="2" />
      <Path d="M4 15h16M4 19.5h10" />
    </>
  ),
  monitoring: <Path d="M3.5 17h4v-4h4M15 9h3V5.5h2.5M3.5 20.5h17" />,
  tests: (
    <>
      <Circle cx="12" cy="13.5" r="7.5" />
      <Path d="M12 9.5v4l2.5 1.5M9.5 2.8h5" />
    </>
  ),
  reports: <Path d="M6 3h8l4 4v14H6zM9.5 12h5M9.5 16h5M14 3v4h4" />,
  settings: (
    <>
      <Path d="M4 7h9M17 7h3M4 17h3M11 17h9" />
      <Circle cx="15" cy="7" r="2" />
      <Circle cx="9" cy="17" r="2" />
    </>
  ),
  chevron: <Path d="M9.5 5.5l6.5 6.5-6.5 6.5" />,
  external: <Path d="M9 5H5v14h14v-4M13 5h6v6M19 5l-9 9" />,
  check: (
    <>
      <Circle cx="12" cy="12" r="8.5" />
      <Path d="M8.5 12.2l2.4 2.4 4.6-5" />
    </>
  ),
  circle: <Circle cx="12" cy="12" r="8.5" />,
  unknown: (
    <>
      <Circle cx="12" cy="12" r="8.5" strokeDasharray="3.2 3" />
      <Path d="M8.5 12h7" />
    </>
  ),
  warning: <Path d="M12 4l9 16H3zM12 10v4.5M12 17.2v.1" />,
  stop: (
    <>
      <Circle cx="12" cy="12" r="8.5" />
      <Path d="M9 9l6 6M15 9l-6 6" />
    </>
  ),
} as const;

export type IconName = keyof typeof SHAPES;

export function Icon({ name, color, size = 24 }: { name: IconName; color: string; size?: number }) {
  return (
    <Svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round">
      {SHAPES[name]}
    </Svg>
  );
}
