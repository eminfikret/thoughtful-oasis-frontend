import * as React from "react";
import Svg, { SvgProps, G, Path } from "react-native-svg";

const SvgComponent = (props: SvgProps) => {
   return (
      <Svg
         {...props}
         width={props.width || 24}
         height={props.height || 24}
         viewBox="0 0 24 24"
      >
         <G
            stroke={props.fill}
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
         >
            <Path
               d="M17 12a1 1 0 1 0 2 0 1 1 0 0 0-2 0ZM11 12a1 1 0 1 0 2 0 1 1 0 0 0-2 0ZM5 12a1 1 0 1 0 2 0 1 1 0 0 0-2 0Z"/>
         </G>
      </Svg>
   );
};

export default SvgComponent;
