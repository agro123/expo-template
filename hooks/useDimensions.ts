import { useState, useEffect } from 'react';
import { Dimensions } from 'react-native';

const useScreenDimensions = () => {
  const [screen, setScreen] = useState(Dimensions.get('window'));

  useEffect(() => {
    const onChange = ({ window }: any) => setScreen(window);

    const subscription = Dimensions.addEventListener('change', onChange);

    return () => subscription.remove(); // Cleanup
  }, []);

  return screen;
};

export default useScreenDimensions;
