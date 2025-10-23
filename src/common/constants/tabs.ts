import AccountScreen from '../../modules/Account/screens/AccountScreen';
import CartScreen from '../../modules/Cart/screens/CartScreen';
import HomeScreen from '../../modules/Home/screens/HomeScreen';
import SavedScreen from '../../modules/Saved/screens/SavedScreen';
import SearchScreen from '../../modules/Search/screens/SearchScreen';

import { BottomTabTypes } from '../types';
import { Icons } from './Icons';

export const bottomTabs: BottomTabTypes[] = [
  {
    name: 'Home',
    component: HomeScreen,
    activeImage: Icons.HomeSelectedIcon,
    inactiveImage: Icons.HomeIcon,
  },
  {
    name: 'Search',
    component: SearchScreen,
    activeImage: Icons.SearchSelectedIcon,
    inactiveImage: Icons.SearchIcon,
  },
  {
    name: 'Saved',
    component: SavedScreen,
    activeImage: Icons.SavedSelectedIcon,
    inactiveImage: Icons.SavedIcon,
  },
  {
    name: 'Cart',
    component: CartScreen,
    activeImage: Icons.CartSelectedIcon,
    inactiveImage: Icons.CartIcon,
  },
  {
    name: 'Account',
    component: AccountScreen,
    activeImage: Icons.AccountSelectedIcon,
    inactiveImage: Icons.AccountIcon,
  },
];
