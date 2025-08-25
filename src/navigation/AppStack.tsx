import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import AppTabs from './AppTabs';
import ProductDetailsScreen from '../screens/ProductDetailsScreen';
import { Product } from '../types';

export type AppStackParamList = {
  AppTabs: undefined;
  ProductDetails: { product: Product };
};

const Stack = createStackNavigator<AppStackParamList>();

export default function AppStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen 
        name="AppTabs" 
        component={AppTabs} 
        options={{ headerShown: false }}
      />
      <Stack.Screen 
        name="ProductDetails" 
        component={ProductDetailsScreen}
        options={{ 
          title: 'Product Details',
        }}
      />
    </Stack.Navigator>
  );
}
