const env: 'qa' | 'dev' | 'prod' = 'dev';
const LOCAL_API = '192.168.1.56';

const API_URI = {
  private: {
    qa: 'https://distrimotosback.simbiosystemas.com/api',
    prod: 'https://tallerback.distrimotosyamaha.com/api',
    dev: `http://${LOCAL_API}:3000/api/private`,
  },
  public: {
    qa: 'https://distrimotosback.simbiosystemas.com/api',
    prod: 'https://tallerback.distrimotosyamaha.com/api',
    dev: `http://${LOCAL_API}:3000/api/public`,
  },
};
//export const isQA = env === 'qa';
//export const isDev = env === 'dev';
export const PRIVATE_API =
  env && API_URI.private[env] ? API_URI.private[env] : API_URI.private.qa;
export const PUBLIC_API =
  env && API_URI.public[env] ? API_URI.public[env] : API_URI.public.qa;

//export const mediaLibrary = 'https://usc1.contabostorage.com/5937d15a8f714fa0994a9255daffec42:facturamas';
