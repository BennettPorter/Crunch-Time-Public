import * as React from 'react';
import { Text, View } from 'react-native';
import database from '@react-native-firebase/database';



export default function HomeScreen() {

    database().ref('https://crunchtime-fa6bf-default-rtdb.firebaseio.com/posts').once('value').then(snapshot => {
    console.log('User data: ', snapshot.val());
  });

    return (
        <View>
                <Text style={{ color: 'white', marginTop: 50 }}>Search results will appear here</Text>
              </View>
    );
}