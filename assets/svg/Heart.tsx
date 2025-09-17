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
      d="M22.25 5C19.669 5 17.409 6.11 16 7.986 14.591 6.11 12.331 5 9.75 5A7.76 7.76 0 0 0 2 12.75c0 8.75 12.974 15.833 13.526 16.125a1 1 0 0 0 .948 0C17.026 28.582 30 21.5 30 12.75A7.76 7.76 0 0 0 22.25 5M16 26.85c-2.283-1.33-12-7.389-12-14.1A5.757 5.757 0 0 1 9.75 7c2.431 0 4.473 1.295 5.325 3.375a1 1 0 0 0 1.85 0C17.777 8.291 19.819 7 22.25 7A5.757 5.757 0 0 1 28 12.75c0 6.701-9.72 12.769-12 14.1"
      fill={props?.color || '#343330'}
    />
  </Svg>
);
export default SVGComponent;
