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
      d="M28 16a1 1 0 0 1-1 1H7.414l7.294 7.293a1 1 0 0 1-.325 1.631 1 1 0 0 1-1.09-.216l-9-9a1 1 0 0 1 0-1.415l9-9a1 1 0 1 1 1.415 1.415L7.414 15H27a1 1 0 0 1 1 1"
      fill={props?.color || '#343330'}
    />
  </Svg>
);
export default SVGComponent;
