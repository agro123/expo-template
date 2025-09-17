import * as React from 'react';
import Svg, {Path} from 'react-native-svg';
import {CustomSvgProps} from '.';
const SVGComponent = (props: CustomSvgProps) => (
  <Svg
    width={32 * (props?.size || 1)}
    height={32 * (props?.size || 1)}
    viewBox="0 0 32 32"
    fill="none"
    //xmlns="http://www.w3.org/2000/svg"
    {...props}>
    <Path
      d="m26.707 12.708-10 10a1 1 0 0 1-1.415 0l-10-10a1 1 0 1 1 1.415-1.415L16 20.586l9.292-9.293a1.002 1.002 0 0 1 1.632.324 1 1 0 0 1-.217 1.09"
      fill={props?.color || '#343330'}
    />
  </Svg>
);
export default SVGComponent;
