import * as React from "react";
import Svg, { SvgProps, Path } from "react-native-svg";

const SvgComponent = (props: SvgProps) => (
   <Svg
      width={24}
      height={24}
      viewBox="0 0 20 20"
      {...props}
   >
      <Path
         strokeLinecap="round"
         strokeLinejoin="round"
         strokeWidth={2}
         d="m15.667 8 2.083 2.5L15.667 8ZM15.667 13l2.083-2.5-2.083 2.5Z"
         clipRule="evenodd"
      />
      <Path
         strokeLinecap="round"
         strokeWidth={2}
         d="M16.5 10.5H10M4 3.5h9M4 17.5h9M13 3.5v4M13 13.5v4M4 3.5v14"
      />
   </Svg>
);

export default SvgComponent;
