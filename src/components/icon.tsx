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
  dash: <Path d="M6 12h12" />,
  info: (
    <>
      <Circle cx="12" cy="12" r="8.5" strokeDasharray="3.2 3" />
      <Path d="M12 8v5M12 16v.2" />
    </>
  ),
  thermometer: <Path d="M10 14V5.5a2 2 0 0 1 4 0V14a4 4 0 1 1-4 0z" />,
  bolt: <Path d="M13 3L5.5 13.5H12L11 21l7.5-10.5H12z" />,
  battery: (
    <>
      <Rect x="3" y="7.5" width="15.5" height="9" rx="2" />
      <Path d="M21 10.5v3M6 10.5v3" />
    </>
  ),
  batteryPlus: (
    <>
      <Rect x="3" y="7.5" width="15.5" height="9" rx="2" />
      <Path d="M21 10.5v3M7.5 12h6.5M10.75 9v6" />
    </>
  ),
  sun: (
    <>
      <Circle cx="12" cy="12" r="4" />
      <Path d="M12 3v2.5M12 18.5V21M3 12h2.5M18.5 12H21M5.6 5.6l1.8 1.8M16.6 16.6l1.8 1.8M5.6 18.4l1.8-1.8M16.6 7.4l1.8-1.8" />
    </>
  ),
  wifi: (
    <Path d="M3.5 9.5c5-4.5 12-4.5 17 0M6.5 13c3.3-3 7.7-3 11 0M9.5 16.3c1.5-1.3 3.5-1.3 5 0M12 19.5v.1" />
  ),
  shield: (
    <Path d="M12 3l7.5 3v6c0 4.5-3.2 7.5-7.5 9-4.3-1.5-7.5-4.5-7.5-9V6zM8.8 12l2.3 2.2 4.2-4.4" />
  ),
  pin: (
    <>
      <Path d="M12 21s-7-6-7-11.5a7 7 0 0 1 14 0C19 15 12 21 12 21z" />
      <Circle cx="12" cy="9.5" r="2.5" />
    </>
  ),
  chat: <Path d="M4 5h16v11h-9l-4.5 4v-4H4z" />,
  play: <Path d="M8 5l11 7-11 7z" />,
  search: (
    <>
      <Circle cx="10.5" cy="10.5" r="6.5" />
      <Path d="M15.5 15.5l5 5" />
    </>
  ),
  trash: <Path d="M4.5 7h15M9 7V4h6v3M6.5 7l1 13.5h9l1-13.5" />,
  pencil: <Path d="M4.5 19.5l1-4.5L16 4.5 19.5 8 9 18.5z" />,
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
