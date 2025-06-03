import * as React from "react";
import Svg, { SvgProps, Path } from "react-native-svg";

const SvgComponent = (props: SvgProps) => (
   <Svg
      {...props}
      width={24}
      height={19}
      viewBox="0 0 24 19"
   >
      <Path
         d="M22 17V15.2C22 12.6797 22 11.4197 21.5913 10.457C21.2318 9.61025 20.6581 8.9219 19.9525 8.4905C19.1502 8 18.1002 8 16 8H2M2 8L7 2M2 8L7 14"
         stroke="#0063B4"
         strokeWidth="3"
         strokeLinecap="round"
         strokeLinejoin="round"
         fill="none"
      />
   </Svg>
);

export default SvgComponent;