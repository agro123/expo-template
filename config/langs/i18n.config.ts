import i18n from 'i18next';
import {initReactI18next} from 'react-i18next';
import {Platform, NativeModules} from 'react-native';
import lenguages from './common';

i18n.use(initReactI18next).init({
  lng: getDeviceLang(),
  fallbackLng: getDeviceLang(),
  compatibilityJSON: 'v3',
  //ns: ['translationsNS'],
  //defaultNS: 'translationsNS',
  debug: false,
  keySeparator: false,
  interpolation: {
    escapeValue: false, // not needed for react!!
  },
  resources: lenguages,
});
export default i18n;

/**
 * if you define a word like this TEXT: 'you are {{word}}'
 * so you can use t('TEXT', {word: 'WonderFull'})
 */

// IDEA A FUTURO: Tener por defecto ingles y español en la app, pero crear un metodo para traer de firebase diccionarios de idiomas.

function getDeviceLang() {
  try {
    const deviceLanguage =
      Platform.OS === 'ios'
        ? NativeModules.SettingsManager.settings.AppleLocale ||
          NativeModules.SettingsManager.settings.AppleLanguages[0]
        : NativeModules.I18nManager.localeIdentifier;

    const deviceLanguageSplit = deviceLanguage.split('_')[0];
    return deviceLanguageSplit;
  } catch (error) {
    return 'en'; // Idioma por defecto si no se puede obtener el idioma del dispositivo
  }
}
