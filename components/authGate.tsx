import HomeScreen from "@/app/index";
import LoginScreen from "@/app/loginScreen";
import ProfileScreen from "@/app/Profile";
import SearchScreen from "@/app/Search";
import SignUpScreen from "@/app/signUpScreen";
import { Auth } from "@/Firebaseconfig";
import { onAuthStateChanged, User } from "firebase/auth";
import React, { useEffect, useState } from "react";
import { View } from "react-native";
import { ActivityIndicator, BottomNavigation, PaperProvider } from "react-native-paper";
import { umlTheme } from "./colorTheme";


export default function AuthGate () {
    
    const [index, setIndex] = useState(0);
    const [authScreen, setAuthScreen] = useState<"login" | "signup">("login");
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState<boolean>(true);

  

    const [routes] = useState ([
        { key: 'home', title: 'Sessions', testID: 'HomeScreen', focusedIcon: 'book-open-page-variant', unfocusedIcon: 'book-open-page-variant'},
        { key: 'search', title: 'Filter', focusedIcon: 'filter', unfocusedIcon: 'filter', testID: 'SearchScreen' },
        { key: 'profile', title: 'Profile', focusedIcon: 'account-circle', unfocusedIcon: 'account-circle', testID: 'ProfileScreen' },

    ]);


    useEffect(() => {

    const unsubscribe = onAuthStateChanged(Auth, (firebaseUser) => {
      setUser(firebaseUser);
      setLoading(false);
    });

    return unsubscribe;

  }, []);

  // if (loading) {
  //   return (
  //     <View style={{flex:1, justifyContent:"center", alignItems:"center"}}>
  //       <ActivityIndicator size="large" />
  //     </View>
  //   );
  // }

  // if (!user) {
  //   return <LoginScreen/>;
  // }
    
    const renderScene = BottomNavigation.SceneMap({
    home: () => <HomeScreen />,
    search: () => <SearchScreen />,
    profile: () => <ProfileScreen />,
  });
    
    
    return (
    <PaperProvider theme={umlTheme}>
      
      {loading ? (
        <View style={{ flex:1, justifyContent:"center", alignItems:"center" }}>
          <ActivityIndicator size="large" />
        </View>
      ) : !user ? (
        authScreen === "login" ? (
          <LoginScreen onSwitchToSignUp={() => setAuthScreen("signup")} />
        ) : (
          <SignUpScreen onSwitchToLogin={() => setAuthScreen("login")} />
        )
      ) : (
        <BottomNavigation
          navigationState={{ index, routes }}
          onIndexChange={setIndex}
          renderScene={renderScene}
          barStyle={{backgroundColor: umlTheme.colors.primary}}
        />
      )}

    </PaperProvider>
  );
}