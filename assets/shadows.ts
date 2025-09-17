import { StyleSheet } from 'react-native';

export const SHADOW_100 = {
    shadowColor: '#0C0C0D',
    shadowOffset: {
        width: 0,
        height: 2,
    },
    shadowOpacity: 0.23,
    shadowRadius: 2.62,

    elevation: 4,
};
export const SHADOW_200 = {
    shadowColor: '#0C0C0D',
    shadowOffset: {
        width: 0,
        height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 4.65,

    elevation: 8,
};

export const SHADOW_300 = {
    shadowColor: '#0C0C0D',
    shadowOffset: {
        width: 0,
        height: 6,
    },
    shadowOpacity: 0.37,
    shadowRadius: 7.49,

    elevation: 12,
};

export const SHADOW_400 = {
    shadowColor: '#0C0C0D',
    shadowOffset: {
        width: 0,
        height: 8,
    },
    shadowOpacity: 0.44,
    shadowRadius: 10.32,

    elevation: 16,
};

export const SHADOW_500 = {
    shadowColor: '#0C0C0D',
    shadowOffset: {
        width: 0,
        height: 10,
    },
    shadowOpacity: 0.51,
    shadowRadius: 13.16,

    elevation: 20,
};

export const SHADOW_600 = {
    shadowColor: '#0C0C0D',
    shadowOffset: {
        width: 0,
        height: 12,
    },
    shadowOpacity: 0.58,
    shadowRadius: 16.0,

    elevation: 24,
};

export default StyleSheet.create({
    shadow100: {
        ...SHADOW_100,
    },
    shadow200: {
        ...SHADOW_200,
    },
    shadow300: {
        ...SHADOW_300,
    },
    shadow400: {
        ...SHADOW_400,
    },
    shadow500: {
        ...SHADOW_500,
    },
    shadow600: {
        ...SHADOW_600,
    },
});
