import {ShowNotificationProps} from '../components/ToastNotification/toastNotification.interface';
import {showToastNotification} from '../config/redux/toastNotificationSlice';
import {useAppDispatch} from './';

const useToastNotification = () => {
  const dispatch = useAppDispatch();

  return (props: ShowNotificationProps) => dispatch(showToastNotification(props));
};

export default useToastNotification;
