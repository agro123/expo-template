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
      d="M25.708 24.293a1 1 0 0 1-1.415 1.415L16 17.414l-8.292 8.293a1 1 0 0 1-1.415-1.415L14.586 16 6.293 7.708a1 1 0 1 1 1.415-1.415L16 14.586l8.293-8.293a1 1 0 1 1 1.415 1.415L17.414 16z"
      fill={props?.color || '#343330'}
    />
  </Svg>
);
export default SVGComponent;
