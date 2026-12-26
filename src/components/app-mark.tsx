import Svg, { Rect } from 'react-native-svg';

/** App mark from the design. Decorative: the app name is always next to it. */
export function AppMark({ size = 72 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 1024 1024">
      <Rect width="1024" height="1024" rx="230" fill="#17607A" />
      <Rect x="430" y="232" width="324" height="560" rx="72" fill="#A9E0C6" />
      <Rect x="162" y="332" width="60" height="360" rx="30" fill="#FFFFFF" />
      <Rect x="322" y="452" width="60" height="240" rx="30" fill="#FFFFFF" />
      <Rect x="482" y="332" width="60" height="360" rx="30" fill="#17607A" />
      <Rect x="642" y="452" width="60" height="240" rx="30" fill="#17607A" />
      <Rect x="802" y="332" width="60" height="360" rx="30" fill="#FFFFFF" />
    </Svg>
  );
}
