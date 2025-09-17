import {Linking} from 'react-native';
import {createNavigationContainerRef} from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const openOnBrowser = async (url: string) => {
  try {
    const canOpenUrl = await Linking.canOpenURL(url);
    if (canOpenUrl) {
      Linking.openURL(url);
    }
  } catch (e) {
    throw new Error(`openOnBrowser: ${e}`);
  }
};

/* export const createFormData = (photo: any) => {
  const data = new FormData();
  data.append('file', {
    name: photo.fileName,
    type: photo.type,
    uri: Platform.OS === 'ios' ? photo.uri.replace('file://', '') : photo.uri,
  });

  return data;
};
 */

export const navigationRef = createNavigationContainerRef();
export function navigate(name: any, params?: any) {
  if (navigationRef.isReady()) {
    navigationRef.navigate(name, params);
  }
}

export const clearReducer = (initialState: any) => (state: any) => {
  for (const key in initialState) {
    state[key] = initialState[key];
  }
};

export const headerWithToken = async (headers: Headers) => {
  const token = await AsyncStorage.getItem('authToken');
  if (token) {
    headers.set('authorization', `Bearer ${token}`);
  }
  return headers;
};

export const secondsToString = (seconds: number) => {
  let hour: any = Math.floor(seconds / 3600);
  hour = hour < 10 ? '0' + hour : hour;
  let minute: any = Math.floor((seconds / 60) % 60);
  minute = minute < 10 ? '0' + minute : minute;
  let second: any = seconds % 60;
  second = second < 10 ? '0' + second : second;
  return `${hour === '00' ? '' : hour + ':'}${minute}:${second}`;
};

export const capitalize = (str: any) => {
  // eslint-disable-next-line curly
  if (!str) return ''; // Return empty string if input is falsy
  return str.charAt(0).toUpperCase() + str.slice(1);
};
