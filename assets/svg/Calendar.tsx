import * as React from 'react';
import Svg, {Path} from 'react-native-svg';
import {CustomSvgProps} from '.';

function Calendar(props: CustomSvgProps) {
  return (
    <Svg
    width={33 * (props?.size || 1)}
    height={32 * (props?.size || 1)}
      viewBox="0 0 33 32"
      fill="none"
      // xmlns="http://www.w3.org/2000/svg"
      {...props}>
      <Path
        d="M26.334 4h-3V3a1 1 0 00-2 0v1h-10V3a1 1 0 00-2 0v1h-3a2 2 0 00-2 2v20a2 2 0 002 2h20a2 2 0 002-2V6a2 2 0 00-2-2zm-17 2v1a1 1 0 102 0V6h10v1a1 1 0 002 0V6h3v4h-20V6h3zm17 20h-20V12h20v14z"
        fill={props?.color || '#CBCDD1'}
      />
    </Svg>
  );
}

export default Calendar;
