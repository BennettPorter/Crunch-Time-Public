import HomeScreen from "@/app/index";
import ProfileScreen from "@/app/Profile";
import SearchScreen from "@/app/Search";
import React, { useState } from "react";
import { BottomNavigation, PaperProvider } from "react-native-paper";

export default function AuthGate () {
    
    const [index, setIndex] = useState(0);



    const [routes] = useState ([
        { key: 'home', title: 'Home', focusedIcon: 'home', unfocusedIcon: 'home-outline', testID: 'HomeScreen' },
        { key: 'search', title: 'Search', focusedIcon: 'magnify', unfocusedIcon: 'magnify', testID: 'SearchScreen' },
        { key: 'profile', title: 'Profile', focusedIcon: 'account', unfocusedIcon: 'account-outline', testID: 'ProfileScreen' },

    ])
    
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