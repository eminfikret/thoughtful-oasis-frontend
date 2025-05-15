import * as React from "react";
import Svg, { SvgProps, Path } from "react-native-svg";

interface ArrowLeftIcon extends SvgProps {
   width?: number;
   height?: number;
   fill?: string;
}

const SvgComponent : React.FC<ArrowLeftIcon> = ({
   width = 24,
   height = 24,
   fill = "none",
   ...props
}: ArrowLeftIcon) => (
   <Svg
      {...props}
      width={width}
      height={height}
      viewBox="0 0 34 43">
      <Path
         fillRule="evenodd"
         clipRule="evenodd"
         d="M34 3.32276V22.4568V39.6868C34 42.6352 28.8394 44.1094 25.8142 42.021L2.76938 26.1116C-0.923126 23.5625 -0.923126 19.4163 2.76938 16.8671L11.5335 10.8167L25.8142 0.95787C28.8394 -1.09989 34 0.374329 34 3.32276Z"
         fill={fill}
      />
   </Svg>
);

export default SvgComponent;
