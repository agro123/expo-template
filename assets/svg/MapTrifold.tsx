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
      d="M28.615 6.211a1 1 0 0 0-.857-.181l-7.642 1.91-7.668-3.835a1 1 0 0 0-.69-.075l-8 2A1 1 0 0 0 3 7v18a1 1 0 0 0 1.242.97l7.642-1.91 7.668 3.835a1.02 1.02 0 0 0 .69.075l8-2A1 1 0 0 0 29 25V7a1 1 0 0 0-.385-.789M13 6.618l6 3v15.765l-6-3zM5 7.78l6-1.5v15.94l-6 1.5zm22 16.44-6 1.5V9.78l6-1.5z"
      fill={props?.color || '#343330'}
    />
  </Svg>
);
export default SVGComponent;
