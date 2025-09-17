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
      fill="#24B0B2"
      d="m17.76 5.732-3.492-3.49a1.25 1.25 0 0 0-1.768 0l-9.634 9.633a1.238 1.238 0 0 0-.366.884v3.491a1.25 1.25 0 0 0 1.25 1.25h13.125a.625.625 0 0 0 0-1.25H9.009l8.75-8.75a1.25 1.25 0 0 0 0-1.768ZM7.24 16.25H3.75V12.76l6.875-6.875 3.491 3.491-6.875 6.875ZM15 8.491l-3.49-3.49 1.874-1.876 3.491 3.491L15 8.491Z"
    />
  </Svg>
);
export default SVGComponent;
