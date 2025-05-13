import * as React from "react";
import Svg, { SvgProps, Path } from "react-native-svg";

const SvgComponent = (props: SvgProps) => (
   <Svg
      {...props}
      width={24}
      height={24}
      viewBox="0 0 32 32"
   >
      <Path
         d="M28 12h-8V4a4 4 0 1 0-8 0v8H4a4 4 0 1 0 0 8h8v8a4 4 0 1 0 8 0v-8h8a4 4 0 1 0 0-8"
      />
   </Svg>
);

export default SvgComponent;
