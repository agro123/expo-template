import React from 'react';
import { Text } from 'react-native';

import {
  AgendoLogoSmall,
  ArrowArcLeft,
  ArrowLeft,
  Bell,
  Calendar,
  CalendarPlus,
  CaretDown,
  CaretLeft,
  CaretRight,
  Check,
  CustomSvgProps,
  Envelope,
  Heart,
  Home,
  MagnifyingGlass,
  MapTrifold,
  Minus,
  SlidersHorizontal,
  Smiley,
  Star,
  User,
  X,
} from '@/assets/svg';

type IconNamesArray = [
  'agendoLogoSmall',
  'arrowArcLeft',
  'arrowLeft',
  'bell',
  'calendar',
  'calendarPlus',
  'careLeft',
  'careRight',
  'caretDown',
  'check',
  'envelope',
  'heart',
  'home',
  'magnifyingGlass',
  'mapTrifold',
  'minus',
  'slidersHorizontal',
  'smiley',
  'star',
  'user',
  'x',
];

export type IconNameType = IconNamesArray[number];

interface Props extends CustomSvgProps {
  iconName: IconNameType;
}

function Icon(props: Props) {
  switch (props.iconName) {
    case 'agendoLogoSmall':
      return <AgendoLogoSmall {...props} />;
    case 'arrowArcLeft':
      return <ArrowArcLeft {...props} />;
    case 'arrowLeft':
      return <ArrowLeft {...props} />;
    case 'bell':
      return <Bell {...props} />;
    case 'calendar':
      return <Calendar {...props} />;
    case 'calendarPlus':
      return <CalendarPlus {...props} />;
    case 'careLeft':
      return <CaretLeft {...props} />;
    case 'careRight':
      return <CaretRight {...props} />;
    case 'caretDown':
      return <CaretDown {...props} />;
    case 'check':
      return <Check {...props} />;
    case 'envelope':
      return <Envelope {...props} />;
    case 'heart':
      return <Heart {...props} />;
    case 'home':
      return <Home {...props} />;
    case 'magnifyingGlass':
      return <MagnifyingGlass {...props} />;
    case 'mapTrifold':
      return <MapTrifold {...props} />;
    case 'minus':
      return <Minus {...props} />;
    case 'slidersHorizontal':
      return <SlidersHorizontal {...props} />;
    case 'smiley':
      return <Smiley {...props} />;
    case 'star':
      return <Star {...props} />;
    case 'user':
      return <User {...props} />;
    case 'x':
      return <X {...props} />;
    default:
      return <Text>No icon</Text>;
  }
}

export default Icon;
