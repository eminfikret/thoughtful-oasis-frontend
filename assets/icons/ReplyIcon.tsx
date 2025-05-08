import * as React from "react";
import Svg, { SvgProps, Path } from "react-native-svg";

const SvgComponent = (props: SvgProps) => (
   <Svg
      {...props}
      width={24}
      height={24}
      viewBox="0 0 24 24"
   >
      <Path
         stroke="#000"
         strokeLinecap="round"
         strokeLinejoin="round"
         strokeWidth={2}
         d="M20 17v-1.2c0-1.68 0-2.52-.327-3.162a3 3 0 0 0-1.311-1.311C17.72 11 16.88 11 15.2 11H4m0 0 4-4m-4 4 4 4"
      />
   </Svg>
);

export default SvgComponent;
