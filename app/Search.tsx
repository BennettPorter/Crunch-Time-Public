import { C_Subject, SubjectKey } from '@/constants/filters';
import { Auth, firestore } from '@/Firebaseconfig';
import { doc, onSnapshot, setDoc } from "firebase/firestore";
import React from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import { Button, Chip, TextInput, useTheme } from 'react-native-paper';
import { DatePickerModal } from 'react-native-paper-dates';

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
 
   const [filterDate, setFilterDate] = React.useState<Date | undefined>(undefined);
   const [openDate, setOpenDate] = React.useState(false);
   const [levelFilters, setLevelFilters] = React.useState<Record<string, boolean>>({
     "1000-2000": false,
     "2000-3000": false,
     "3000-4000": false,
     "4000-5000": false,
   });

   const levelRanges = ["1000-2000", "2000-3000", "3000-4000", "4000-5000"];

   React.useEffect(() => {
     if (!user) return;

     const userRef = doc(firestore, "users", user.uid);
     const unsubscribeDoc = onSnapshot(userRef, (snap) => {
       if (snap.exists()) {
         const data = snap.data();
         if (data.date_filter) {
           setFilterDate(new Date(data.date_filter));
         }
         if (data.level_filters) {
           setLevelFilters(data.level_filters);
         }
       }
     });
     return () => unsubscribeDoc();
   }, [user]);
 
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

   const saveDateFilter = (date: Date | undefined) => {
     if (!user) return;

     const timestamp = date ? date.getTime() : null;

     setDoc(doc(firestore, "users", user.uid), { date_filter: timestamp }, { merge: true });
   };

   const toggleLevelFilter = (range: string) => {
     if (!user) return;

     const nextLevelFilters = {
       ...levelFilters,
       [range]: !levelFilters[range],
     };

     setLevelFilters(nextLevelFilters);
     setDoc(doc(firestore, "users", user.uid), { level_filters: nextLevelFilters }, { merge: true });
   };
 
 
   

  return (
    <>
            <View style = {styles.container}>
              <View style={styles.dateFilterContainer}>
                <TextInput
                  label="Filter by Date"
                  value={filterDate ? filterDate.toLocaleDateString("en-US", {
                    month: "2-digit",
                    day: "2-digit",
                    year: "numeric",
                  }) : ""}
                  style={styles.dateInput}
                  editable={false}
                  right={<TextInput.Icon icon="calendar" onPress={() => setOpenDate(true)} />}
                />
                {filterDate && (
                  <Button 
                    mode="text" 
                    onPress={() => {
                      setFilterDate(undefined);
                      saveDateFilter(undefined);
                    }}
                    style={styles.clearButton}
                  >
                    Clear Date
                  </Button>
                )}
              </View>

              <View style={styles.levelFilterContainer}>
                <TextInput
                  label="Level Range"
                  value=""
                  editable={false}
                  style={{ marginBottom: 10 }}
                />
                <View style={styles.chipRow}>
                  {levelRanges.map((range) => (
                    <Chip
                      key={range}
                      style={styles.levelChip}
                      selected={levelFilters[range] ? true : false}
                      onPress={() => toggleLevelFilter(range)}
                    >
                      {range}
                    </Chip>
                  ))}
                </View>
              </View>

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
            
            <DatePickerModal
              mode="single"
              locale="en"
              visible={openDate}
              onDismiss={() => setOpenDate(false)}
              date={filterDate}
              onConfirm={({ date }) => {
                setOpenDate(false);
                setFilterDate(date);
                saveDateFilter(date);
              }}
            />
    </>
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
  dateFilterContainer: {
    width: '100%',
    marginBottom: 20,
    gap: 10,
  },
  dateInput: {
    marginBottom: 8,
  },
  clearButton: {
    alignSelf: 'flex-end',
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
  levelFilterContainer: {
    width: '100%',
    marginBottom: 20,
  },
  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
  },
  levelChip: {
    margin: 4,
  },
});
