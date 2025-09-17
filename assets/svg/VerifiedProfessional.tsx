import * as React from 'react';
import Svg, {Path} from 'react-native-svg';
import {CustomSvgProps} from '.';

const SVGComponent = (props: CustomSvgProps) => (
  <Svg
    width={24 * (props?.size || 1)}
    height={24 * (props?.size || 1)}
    viewBox="0 0 24 24"
    fill="none"
    //xmlns="http://www.w3.org/2000/svg"
    {...props}>
   <Path
      fill="#323232"
      d="M19.5 3.75h-15A1.5 1.5 0 0 0 3 5.25v5.25c0 4.943 2.393 7.938 4.4 9.58 2.162 1.768 4.312 2.37 4.406 2.394a.752.752 0 0 0 .394 0c.093-.025 2.241-.626 4.406-2.394C18.608 18.438 21 15.443 21 10.5V5.25a1.5 1.5 0 0 0-1.5-1.5Zm0 1.5v5.25c0 .254-.008.503-.022.75H12.75v-6h6.75Zm-15 0h6.75v6H4.522a13.153 13.153 0 0 1-.022-.75V5.25Zm.193 7.5h6.557v7.927a12.269 12.269 0 0 1-2.9-1.757c-1.982-1.622-3.206-3.691-3.655-6.17h-.002Zm11 6.133a12.306 12.306 0 0 1-2.943 1.792V12.75h6.554c-.445 2.46-1.654 4.517-3.61 6.133Z"
    />
  </Svg>
);
export default SVGComponent;
