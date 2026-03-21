import HomeScreen from "@/app/index";
import LoginScreen from "@/app/loginScreen";
import ProfileScreen from "@/app/Profile";
import SearchScreen from "@/app/Search";
import { Auth } from "@/Firebaseconfig";
import { onAuthStateChanged, User } from "firebase/auth";
import React, { useEffect, useState } from "react";
import { ActivityIndicator, View } from "react-native";
import { BottomNavigation, PaperProvider } from "react-native-paper";


export default function AuthGate () {
    
    const [index, setIndex] = useState(0);
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState<boolean>(true);

  

    const [routes] = useState ([
        { key: 'home', title: 'Home', focusedIcon: 'home', unfocusedIcon: 'home-outline', testID: 'HomeScreen' },
        { key: 'search', title: 'Search', focusedIcon: 'magnify', unfocusedIcon: 'magnify', testID: 'SearchScreen' },
        { key: 'profile', title: 'Profile', focusedIcon: 'account', unfocusedIcon: 'account-outline', testID: 'ProfileScreen' },

    ]);


    useEffect(() => {

    const unsubscribe = onAuthStateChanged(Auth, (firebaseUser) => {
      setUser(firebaseUser);
      setLoading(false);
    });

    return unsubscribe;

  }, []);

  if (loading) {
    return (
      <View style={{flex:1, justifyContent:"center", alignItems:"center"}}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  if (!user) {
    return <LoginScreen/>;
  }
    
    const renderScene = BottomNavigation.SceneMap({
    home: () => <HomeScreen />,
    search: () => <SearchScreen />,
    profile: () => <ProfileScreen />,
  });
    
    
    return (
    <PaperProvider>
      <BottomNavigation
        navigationState={{ index, routes }}
        onIndexChange={setIndex}
        renderScene={renderScene}
      />
    </PaperProvider>
  );
}