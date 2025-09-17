import * as colors from '@/assets/colors';
import React, { useMemo } from 'react';
import { StyleProp, TouchableHighlight, View, ViewStyle } from 'react-native';
import Icon, { IconNameType } from '../Icon';
import styles from './styles';

interface Props {
  onPress: () => void;
  iconName?: IconNameType;
  disabled?: boolean;
  type?: 'primary' | 'secondary' | 'subtle';
  size?: 'large' | 'medium' | 'small';
  shape?: 'circle' | 'square';
  mt?: string | number;
  mb?: string | number;
  mh?: string | number;
  mv?: string | number;
  ml?: string | number;
  mr?: string | number;
  style?: StyleProp<ViewStyle>;
  iconStyle?: StyleProp<ViewStyle>;
  accessibilityLabel?: string;
}

const IconButton: React.FC<Props> = props => {
  const {
    onPress,
    iconName = 'smiley',
    mt,
    mb,
    mh,
    mv,
    ml,
    mr,
    disabled,
    type = 'primary',
    size = 'medium',
    shape = 'circle',
    style,
    iconStyle,
    accessibilityLabel,
  } = props;

  const marginStyles = {
    marginTop: mt,
    marginBottom: mb,
    marginHorizontal: mh,
    marginVertical: mv,
    marginLeft: ml,
    marginRight: mr,
  };

  const typeButtonStyle: any = useMemo(() => {
    if (disabled) {
      return {
        primary: {
          color: colors.NEUTRAL_500,
          borderColor: 'transparent',
          backgroundColor: colors.NEUTRAL_300,
        },
        secondary: {
          color: colors.NEUTRAL_500,
          borderColor: colors.NEUTRAL_500,
          borderWidth: 1,
          backgroundColor: colors.NEUTRAL_300,
        },
        subtle: {
          color: colors.NEUTRAL_500,
          borderColor: colors.NEUTRAL_300,
          backgroundColor: colors.NEUTRAL_300,
          borderWidth: 1,
          borderStyle: 'dashed',
        },
      }[type];
    }
    return {
      primary: {
        color: colors.NEUTRAL_50,
        borderColor: 'transparent',
        backgroundColor: colors.PRIMARY,
      },
      secondary: {
        color: colors.NEUTRAL_800,
        borderColor: colors.NEUTRAL_200,
        borderWidth: 1,
        backgroundColor: colors.SECONDARY,
      },
      subtle: {
        color: colors.NEUTRAL_900,
        borderColor: 'transparent',
        backgroundColor: 'transparent',
      },
    }[type];
  }, [type, disabled]);

  const pressedButtonStyle: any = useMemo(
    () =>
      ({
        primary: colors.GREEN_800,
        secondary: colors.NEUTRAL_200,
        subtle: colors.NEUTRAL_300,
      }[type]),
    [type],
  );

  const sizeButtonStyle: StyleProp<any> = useMemo(
    () =>
      ({
        large: {
          width: 40,
          height: 40,
          borderRadius: shape === 'square' ? 6 : 40,
        },
        medium: {
          minWidth: 30,
          height: 30,
          borderRadius: shape === 'square' ? 6 : 30,
        },
        small: {
          minWidth: 24,
          height: 24,
          borderRadius: shape === 'square' ? 6 : 24,
        },
      }[size]),
    [size, shape],
  );

  return (
    <TouchableHighlight
      style={[
        styles.container,
        typeButtonStyle,
        sizeButtonStyle,
        marginStyles,
        style,
      ]}
      onPress={onPress}
      disabled={disabled}
      underlayColor={pressedButtonStyle}>
      <View>
        <Icon
          iconName={iconName}
          color={typeButtonStyle.color}
          width={size === 'large' ? 18 : 14}
          height={size === 'large' ? 18 : 14}
          style={iconStyle}
          accessibilityLabel={accessibilityLabel}
        />
      </View>
    </TouchableHighlight>
  );
};

export default IconButton;
