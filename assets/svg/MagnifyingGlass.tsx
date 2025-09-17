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
      d="m28.708 27.293-6.26-6.258a11.014 11.014 0 1 0-1.413 1.414l6.258 6.258a1.003 1.003 0 0 0 1.415 0 1 1 0 0 0 0-1.415M5 14a9 9 0 1 1 9 9 9.01 9.01 0 0 1-9-9"
      fill={props?.color || '#fff'}
    />
  </Svg>
);
export default SVGComponent;
