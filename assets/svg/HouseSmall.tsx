import * as React from 'react';
import Svg, {Path} from 'react-native-svg';
import {CustomSvgProps} from '.';

const SVGComponent = (props: CustomSvgProps) => (
  <Svg
    width={20 * (props?.size || 1)}
    height={20 * (props?.size || 1)}
    viewBox="0 0 20 20"
    fill="none"
    //xmlns="http://www.w3.org/2000/svg"
    {...props}>
   <Path
      fill="#343330"
      d="M18.75 16.25H17.5v-5.625l.183.183a.627.627 0 0 0 .884-.886L10.884 2.24a1.25 1.25 0 0 0-1.768 0L1.433 9.92a.625.625 0 1 0 .884.884l.183-.18v5.625H1.25a.625.625 0 1 0 0 1.25h17.5a.625.625 0 0 0 0-1.25Zm-15-6.875L10 3.125l6.25 6.25v6.875H12.5v-4.375a.625.625 0 0 0-.625-.625h-3.75a.625.625 0 0 0-.625.625v4.375H3.75V9.375Zm7.5 6.875h-2.5V12.5h2.5v3.75Z"
    />
  </Svg>
);
export default SVGComponent;
