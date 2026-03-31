import { C_Subject, SubjectKey } from '@/constants/filters';
import { Auth, firestore } from '@/Firebaseconfig';
import { doc, onSnapshot, setDoc } from "firebase/firestore";
import React from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import { Chip, useTheme } from 'react-native-paper';

export default function SearchScreen() {
   const theme = useTheme();
   const user = Auth.currentUser;
   
    const filters = Object.keys(C_Subject) as SubjectKey[];
 
   React.useEffect(() => {
     if (!user) return;
 
     const userRef = doc(firestore, "users", user.uid);
     const unsubscribeDoc = onSnapshot(userRef, (snap) => {
       if (snap.exists()) {
         const data = snap.data();
         setCheckedFilters(data.course_filters ?? {});
       }
     });
     return () => unsubscribeDoc();
   });
 
   const [checkedFilters, setCheckedFilters] = React.useState<Record<SubjectKey, boolean>>(
     () =>
       filters.reduce((acc, key) => {
         acc[key] = false;
         return acc;
       }, {} as Record<SubjectKey, boolean>)
   );
 
   const toggleFilter = (key: SubjectKey) => {
     if (!user) return;
 
     const nextFilters = {
       ...checkedFilters,
       [key]: !checkedFilters[key],
     };
 
     setCheckedFilters(nextFilters);
 
     setDoc(doc(firestore, "users", user.uid), {course_filters: nextFilters}, { merge: true });
     console.log("you have pressed the " + key + " button");
   };
 
 
   

  return (

            <View style = {styles.container}>
              <FlatList
                data={filters}
                keyExtractor={(item) => item}
               
        
                renderItem={({ item }) => (
                  <Chip
                  style = {styles.chip}
                    children={item}
                    selected={checkedFilters[item] ? true : false}
                    onPress={() => toggleFilter(item)}
                  />
                )}
              />

              </View>
            
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
    marginTop: 100
  },
  row: {
    flex: 1,
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  chip: {
    flex: 1,
    marginHorizontal: 6,
    marginVertical: 4,
    minWidth: 100,
    alignItems: 'center',
  },
});
