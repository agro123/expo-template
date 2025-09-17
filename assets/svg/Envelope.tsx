import * as React from 'react';
import Svg, {Path} from 'react-native-svg';
import {CustomSvgProps} from '.';

const SVGComponent = (props: CustomSvgProps) => (
  <Svg
    width={35 * (props?.size || 1)}
    height={35 * (props?.size || 1)}
    viewBox="0 0 16 16"
    fill="none"
    //xmlns="http://www.w3.org/2000/svg"
    {...props}>
    <Path
      d="M14 3H2a.5.5 0 00-.5.5V12a1 1 0 001 1h11a1 1 0 001-1V3.5A.5.5 0 0014 3zm-1.286 1L8 8.322 3.286 4h9.428zm.786 8h-11V4.637l5.162 4.732a.5.5 0 00.676 0L13.5 4.637V12z"
      fill="#323232"
    />
  </Svg>
);
export default SVGComponent;
