import * as React from 'react';
import Svg, {Circle} from 'react-native-svg';
import {CustomSvgProps} from '.';

const SVGComponent = (props: CustomSvgProps) => (
  <Svg
    width={7 * (props?.size || 1)}
    height={7 * (props?.size || 1)}
    viewBox="0 0 7 7"
    fill="none"
    //xmlns="http://www.w3.org/2000/svg"
    {...props}>
    <Circle cx={3.5} cy={3.5} r={3} fill="#EC221F" stroke="#fff" />
  </Svg>
);
export default SVGComponent;
