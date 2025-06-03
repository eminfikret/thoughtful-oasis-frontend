import * as React from "react";
import Svg, { SvgProps, Path } from "react-native-svg";


const SvgComponent = (props: SvgProps) => (
   <Svg
      width={60}
      height={60}
      viewBox="9 -4 72 72"
      {...props}
   >
      <Path
         transform="scale(1.30)"
         d="M61.07 12.9 57 8.84a2.93 2.93 0 0 0-4.21 0L28.91 32.73 19.2 23a3 3 0 0 0-4.2 0l-4.06 4.07a2.93 2.93 0 0 0 0 4.21l15.87 15.88a2.84 2.84 0 0 0 2.1.89 2.87 2.87 0 0 0 2.09-.89l30.05-30a2.93 2.93 0 0 0 0-4.21Z"
      />
   </Svg>
);

export default SvgComponent;
