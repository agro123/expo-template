import {useEffect} from 'react';
import {
  showBottomBar,
  showTopBar,
  runAnimationTopBar,
  renderTopBar,
} from '../config/redux/actions';
import {useIsFocused} from '@react-navigation/native';
import {useAppDispatch} from '.';

interface States {
  htb?: boolean; //isHideTopBar
  hbb?: boolean; //isHideBottomBar
  ustb?: 'down' | 'up'; //isUpSearchTopBar
  rtb?: boolean; //isRenderingTopBar
}

const ACTION_TO_DO: any = {
  htb: showTopBar,
  hbb: showBottomBar,
  ustb: runAnimationTopBar,
  rtb: renderTopBar,
};
/**
 * Initial states for BottomBar and TopBar.
 * This hook executes each time view is focusing.
 *hbb: Indica si la barra inferior está oculta.
 *htb: Indica si la barra superior está oculta.
 *ustb: Estado de la barra superior de búsqueda: 'up' (visible) o 'down' (oculta).
 *rtb: Indica si la barra superior se está renderizando.
 */
//EXAMPLE: useAppBars({ustb: 'down', htb: false, hbb: false, rtb: false})
const useAppBars = (states: States) => {
  const dispatch = useAppDispatch();
  const isFocused = useIsFocused();

  useEffect(() => {
    if (isFocused) {
      for (const state in states) {
        if (state !== undefined && state !== null) {
          dispatch(ACTION_TO_DO[state](states[state as keyof States]));
        }
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isFocused]);
};

export default useAppBars;
