import { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import { useNavigation } from '@react-navigation/native';
import { TabParamList } from './NavTypes';

export const useTabNav = () => useNavigation<BottomTabNavigationProp<TabParamList>>();
