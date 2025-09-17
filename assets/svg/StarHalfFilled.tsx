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
      fill={props?.color || '#28C1C4'}
      d="M13.949 5.079a1.024 1.024 0 0 0-.892-.704L9.37 4.077 7.946.634a1.022 1.022 0 0 0-1.892 0L4.632 4.077l-3.69.298a1.029 1.029 0 0 0-.585 1.804l2.812 2.427-.856 3.628a1.025 1.025 0 0 0 1.53 1.114L7 11.405l3.158 1.943a1.024 1.024 0 0 0 1.53-1.114l-.86-3.63 2.812-2.426a1.026 1.026 0 0 0 .309-1.1Zm-.959.342L9.946 8.046a.5.5 0 0 0-.16.494l.93 3.925a.023.023 0 0 1 .001.017.024.024 0 0 1-.011.013c-.012.009-.015.007-.024 0l-3.42-2.103A.5.5 0 0 0 7 10.319V.999c.015 0 .017.006.022.017l1.54 3.725a.5.5 0 0 0 .422.308l3.995.322c.01 0 .015 0 .021.018.006.018 0 .025-.01.032Z"
    />
  </Svg>
);

export default SVGComponent;
