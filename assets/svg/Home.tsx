import * as React from 'react';
import Svg, {Path} from 'react-native-svg';
import {CustomSvgProps} from '.';
const SVGComponent = (props: CustomSvgProps) => (
  <Svg
    width={32 * (props?.size || 1)}
    height={32 * (props?.size || 1)}
    viewBox="0 0 32 32"
    fill="none"
    {...props}>
    <Path
      d="m27.414 13.585-10-10a2 2 0 0 0-2.828 0l-10 10A1.98 1.98 0 0 0 4 15v12a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1v-7h4v7a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1V15a1.98 1.98 0 0 0-.586-1.415M26 26h-6v-7a1 1 0 0 0-1-1h-6a1 1 0 0 0-1 1v7H6V15L16 5l10 10z"
      fill={props?.color || '#343330'}
    />
  </Svg>
);
export default SVGComponent;
