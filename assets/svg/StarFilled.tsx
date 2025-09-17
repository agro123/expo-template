import * as React from 'react';
import Svg, {Path} from 'react-native-svg';
import {CustomSvgProps} from '.';

const SVGComponent = (props: CustomSvgProps) => (
  <Svg
    width={32 * (props?.size || 1)}
    height={32 * (props?.size || 1)}
    viewBox={props?.viewBox || '0 0 16 16'}
    fill="none"
    //xmlns="http://www.w3.org/2000/svg"
    {...props}>
    <Path
      fill="#28C1C4"
      d="m13.643 6.178-2.812 2.427.857 3.63a1.025 1.025 0 0 1-1.532 1.113L7 11.405l-3.158 1.943a1.025 1.025 0 0 1-1.53-1.114l.86-3.63L.36 6.179a1.029 1.029 0 0 1 .582-1.803l3.688-.298L6.052.635a1.023 1.023 0 0 1 1.892 0l1.422 3.442 3.688.298a1.029 1.029 0 0 1 .585 1.804l.004-.001Z"
    />
  </Svg>
);

export default SVGComponent;
