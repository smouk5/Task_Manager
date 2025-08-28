import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import TaskListScreen from '../screens/TaskListScreen';
import TaskFormScreen from '../screens/TaskFormScreen';
import TaskDetailsScreen from '../screens/TaskDetailsScreen';

export type RootStackParamList = {
  TaskList: undefined;
  TaskForm: { mode: 'create' } | { mode: 'edit'; id: string };
  TaskDetails: { id: string };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function Navigation() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ contentStyle: { backgroundColor: 'transparent' } }}>
        <Stack.Screen name="TaskList" component={TaskListScreen} options={{ title: 'Задачи' }} />
        <Stack.Screen name="TaskForm" component={TaskFormScreen} options={{ title: 'Новая задача' }} />
        <Stack.Screen name="TaskDetails" component={TaskDetailsScreen} options={{ title: 'Задача' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
