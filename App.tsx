import React, { useState } from 'react';
import { View, StyleSheet, SafeAreaView, StatusBar, Platform } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useFonts } from 'expo-font';
import Ionicons from '@expo/vector-icons/Ionicons';

import { Colors, Typography } from './src/theme/colors';
import { AppProvider, useApp } from './src/context/AppContext';
import { SplashScreen } from './src/screens/SplashScreen';
import { AuthWelcomeScreen } from './src/screens/AuthWelcomeScreen';
import { GoogleAuthScreen } from './src/screens/GoogleAuthScreen';
import { PhoneAuthScreen } from './src/screens/PhoneAuthScreen';
import { ProfileSetupScreen } from './src/screens/ProfileSetupScreen';
import { HomeScreen } from './src/screens/HomeScreen';
import { TutorChatScreen } from './src/screens/TutorChatScreen';
import { AskQuestionScreen } from './src/screens/AskQuestionScreen';
import { MathSolverScreen } from './src/screens/MathSolverScreen';
import { PracticeScreen } from './src/screens/PracticeScreen';
import { ProgressScreen } from './src/screens/ProgressScreen';
import { ExamPrepScreen } from './src/screens/ExamPrepScreen';
import { ProfileScreen } from './src/screens/ProfileScreen';
import { SubjectName } from './src/types';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();
const AuthStack = createNativeStackNavigator();

function MainTabNavigator({ navigation }: any) {
  const [tutorQuery, setTutorQuery] = useState<string | undefined>(undefined);
  const [tutorSubject, setTutorSubject] = useState<SubjectName | undefined>(undefined);
  const [practiceSubject, setPracticeSubject] = useState<SubjectName | undefined>(undefined);

  const handleNavigateToTutor = (query?: string, subject?: SubjectName) => {
    if (query) setTutorQuery(query);
    if (subject) setTutorSubject(subject);
    navigation.navigate('TutorTab');
  };

  const handleNavigateToAsk = (mode: 'type' | 'upload' | 'voice' = 'type') => {
    navigation.navigate('AskQuestionModal', { mode });
  };

  const handleNavigateToMathSolver = () => {
    navigation.navigate('MathSolverModal');
  };

  const handleNavigateToPractice = (subject?: SubjectName) => {
    if (subject) setPracticeSubject(subject);
    navigation.navigate('PracticeTab');
  };

  const handleNavigateToExamPrep = () => {
    navigation.navigate('ExamPrepModal');
  };

  const handleNavigateToProgress = () => {
    navigation.navigate('ProgressTab');
  };

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarStyle: {
          backgroundColor: Colors.card,
          borderTopColor: Colors.cardBorder,
          borderTopWidth: 1,
          height: Platform.OS === 'ios' ? 84 : 64,
          paddingBottom: Platform.OS === 'ios' ? 24 : 10,
          paddingTop: 8,
        },
        tabBarActiveTintColor: Colors.primary,
        tabBarInactiveTintColor: Colors.textMuted,
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: Typography.weights.semibold,
        },
        tabBarIcon: ({ focused, color, size }) => {
          let iconName: keyof typeof Ionicons.glyphMap = 'home';

          if (route.name === 'HomeTab') {
            iconName = focused ? 'home' : 'home-outline';
          } else if (route.name === 'TutorTab') {
            iconName = focused ? 'sparkles' : 'sparkles-outline';
          } else if (route.name === 'PracticeTab') {
            iconName = focused ? 'trophy' : 'trophy-outline';
          } else if (route.name === 'ProgressTab') {
            iconName = focused ? 'analytics' : 'analytics-outline';
          } else if (route.name === 'ProfileTab') {
            iconName = focused ? 'person' : 'person-outline';
          }

          return <Ionicons name={iconName} size={size || 22} color={color} />;
        },
      })}
    >
      <Tab.Screen name="HomeTab" options={{ tabBarLabel: 'Home' }}>
        {() => (
          <HomeScreen
            onNavigateToTutor={handleNavigateToTutor}
            onNavigateToAsk={handleNavigateToAsk}
            onNavigateToMathSolver={handleNavigateToMathSolver}
            onNavigateToPractice={handleNavigateToPractice}
            onNavigateToExamPrep={handleNavigateToExamPrep}
            onNavigateToProgress={handleNavigateToProgress}
          />
        )}
      </Tab.Screen>

      <Tab.Screen name="TutorTab" options={{ tabBarLabel: 'AI Tutor' }}>
        {() => (
          <TutorChatScreen
            initialQuery={tutorQuery}
            initialSubject={tutorSubject}
            onNavigateToPractice={handleNavigateToPractice}
          />
        )}
      </Tab.Screen>

      <Tab.Screen name="PracticeTab" options={{ tabBarLabel: 'Practice' }}>
        {() => (
          <PracticeScreen
            initialSubject={practiceSubject}
            onAskAiTutor={(query) => handleNavigateToTutor(query)}
          />
        )}
      </Tab.Screen>

      <Tab.Screen name="ProgressTab" options={{ tabBarLabel: 'Progress' }}>
        {() => <ProgressScreen onNavigateToPractice={handleNavigateToPractice} />}
      </Tab.Screen>

      <Tab.Screen name="ProfileTab" options={{ tabBarLabel: 'Profile' }}>
        {() => <ProfileScreen />}
      </Tab.Screen>
    </Tab.Navigator>
  );
}

function AuthenticationFlow({ onAuthComplete }: { onAuthComplete: () => void }) {
  return (
    <AuthStack.Navigator screenOptions={{ headerShown: false }}>
      <AuthStack.Screen name="AuthWelcome">
        {({ navigation }: any) => (
          <AuthWelcomeScreen
            onContinueGoogle={() => navigation.navigate('GoogleAuth')}
            onContinuePhone={() => navigation.navigate('PhoneAuth')}
            onLogin={() => navigation.navigate('GoogleAuth')}
            onSignUp={() => navigation.navigate('PhoneAuth')}
          />
        )}
      </AuthStack.Screen>

      <AuthStack.Screen name="GoogleAuth">
        {({ navigation }: any) => (
          <GoogleAuthScreen
            onSuccess={(isNewUser) => {
              if (isNewUser) {
                navigation.navigate('ProfileSetup');
              } else {
                onAuthComplete();
              }
            }}
            onBack={() => navigation.goBack()}
          />
        )}
      </AuthStack.Screen>

      <AuthStack.Screen name="PhoneAuth">
        {({ navigation }: any) => (
          <PhoneAuthScreen
            onSuccess={(isNewUser) => {
              if (isNewUser) {
                navigation.navigate('ProfileSetup');
              } else {
                onAuthComplete();
              }
            }}
            onBack={() => navigation.goBack()}
          />
        )}
      </AuthStack.Screen>

      <AuthStack.Screen name="ProfileSetup">
        {() => <ProfileSetupScreen onComplete={onAuthComplete} />}
      </AuthStack.Screen>
    </AuthStack.Navigator>
  );
}

function MainAppFlow() {
  const { userProfile, updateProfile } = useApp();
  const [showSplash, setShowSplash] = useState(true);

  if (showSplash) {
    return <SplashScreen onFinish={() => setShowSplash(false)} />;
  }

  // If not authenticated, show Authentication Flow
  if (!userProfile.isAuthenticated) {
    return (
      <NavigationContainer>
        <AuthenticationFlow
          onAuthComplete={() => {
            updateProfile({ isAuthenticated: true });
          }}
        />
      </NavigationContainer>
    );
  }

  // Main Authenticated App Flow
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="MainTabs" component={MainTabNavigator} />

        <Stack.Screen name="AskQuestionModal" options={{ presentation: 'modal' }}>
          {({ route, navigation }: any) => (
            <AskQuestionScreen
              initialMode={route.params?.mode || 'type'}
              onSubmit={(qText, subj, style) => {
                navigation.navigate('MainTabs', {
                  screen: 'TutorTab',
                });
              }}
            />
          )}
        </Stack.Screen>

        <Stack.Screen name="MathSolverModal" options={{ presentation: 'card' }}>
          {({ navigation }: any) => (
            <MathSolverScreen
              onAskAi={(q) => {
                navigation.navigate('MainTabs', {
                  screen: 'TutorTab',
                });
              }}
            />
          )}
        </Stack.Screen>

        <Stack.Screen name="ExamPrepModal" options={{ presentation: 'card' }}>
          {({ navigation }: any) => (
            <ExamPrepScreen
              onStartMockTest={() => {
                navigation.navigate('MainTabs', {
                  screen: 'PracticeTab',
                });
              }}
              onAskAi={(q) => {
                navigation.navigate('MainTabs', {
                  screen: 'TutorTab',
                });
              }}
            />
          )}
        </Stack.Screen>
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default function App() {
  const [fontsLoaded] = useFonts({
    ...Ionicons.font,
  });

  if (!fontsLoaded) {
    return null;
  }

  return (
    <AppProvider>
      <SafeAreaView style={styles.safeArea}>
        <StatusBar barStyle="dark-content" backgroundColor={Colors.background} />
        <MainAppFlow />
      </SafeAreaView>
    </AppProvider>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.background,
  },
});
