import { child, get, ref } from "firebase/database";
import * as React from 'react';
import { Text, View } from 'react-native';
import { db } from '../Firebaseconfig';



export default function HomeScreen() {
  //const reference = ref(db, '/posts');
  readData('/posts');
    return (
        <View>
                <Text style={{ color: 'white', marginTop: 50 }}>Search results will appear here</Text>
              </View>
    );
}

async function readData(path : string) {
  try {
    const dbRef = ref(db);
    const snapshot = await get(child(dbRef, path));

    if (snapshot.exists()) {
      console.log("Data retrieved:", snapshot.val());
    } else {
      console.log("No data available at path:", path);
    }
  } catch (error) {
    console.error("Error reading data:", error);
  }
}