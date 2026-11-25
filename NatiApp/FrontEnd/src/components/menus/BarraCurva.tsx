import Svg, { Path } from "react-native-svg";

export default function BarraCurva() {
  return (
    <Svg width="350" height="100" viewBox="0 0 350 100">
      <Path
        d="
          M 0 30
          Q 0 0 30 0
          L 115 0
          C 140 0 140 38 175 38
          C 210 38 210 0 235 0
          L 320 0
          Q 350 0 350 30
          L 350 70
          Q 350 100 320 100
          L 30 100
          Q 0 100 0 70
          Z
        "
        fill="white"
      />
    </Svg>
  );
}
