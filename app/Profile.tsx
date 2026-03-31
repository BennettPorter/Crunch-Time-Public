import { C_Subject, SubjectKey } from '@/constants/filters';
import { Auth, firestore } from '@/Firebaseconfig';
import { doc, onSnapshot, setDoc } from "firebase/firestore";
import React from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import { Avatar, Card, Chip, Divider, List, Surface, Text, useTheme } from 'react-native-paper';
import { Auth } from '@/Firebaseconfig';
import { getAuth, signOut } from 'firebase/auth';
import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Avatar, Button, Card, Divider, List, Surface, Text, useTheme } from 'react-native-paper';

export default function ProfileScreen() {
  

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

    setDoc(doc(firestore, "users", user.uid), {course_filters: nextFilters, merge: true});
    console.log("you have pressed the " + key + " button");
  };


  

  return (
    <Surface style={styles.container}>
      <View>
      {/* Header */}
      <View style={[styles.header, { backgroundColor: theme.colors.primary }]}>
        <Avatar.Text
          size={72}
          label={user?.displayName ? user.displayName.slice(0, 2).toUpperCase() : 'U'}
          style={{ backgroundColor: theme.colors.primaryContainer }}
          labelStyle={{ color: theme.colors.onPrimaryContainer }}
        />
        <Text variant="headlineSmall" style={[styles.name, { color: theme.colors.onPrimary }]}>
          {user?.displayName ?? 'User'}
        </Text>
        <Text variant="bodyMedium" style={{ color: theme.colors.onPrimary, opacity: 0.85 }}>
          {user?.email ?? ''}
        </Text>
      </View>

      {/* Info Card */}
      <Card style={styles.card} mode="elevated">
        <Card.Content>
          <Text variant="titleSmall" style={[styles.sectionLabel, { color: theme.colors.primary }]}>
            Account
          </Text>
          <List.Item
            title="Email"
            description={user?.email ?? 'Not set'}
            left={(props) => <List.Icon {...props} icon="email-outline" />}
            right={(props) => <Button {...props} style = {{marginLeft: 'auto'}} mode ="contained" onPress={resestEmail}> Change</Button>}
          />
          <Divider />
          <List.Item
            title="Display Name"
            description={user?.displayName ?? 'Not set'}
            left={(props) => <List.Icon {...props} icon="account-outline" />}
            right={(props) => <Button {...props} style = {{marginLeft: 'auto'}} mode ="contained" onPress={resestEmail}> Change</Button>}           
          />
          <Divider />
          <List.Item
            title="Account Created"
            description={
              user?.metadata?.creationTime
                ? new Date(user.metadata.creationTime).toLocaleDateString()
                : 'Unknown'
            }
            left={(props) => <List.Icon {...props} icon="calendar-outline" />}
          />
        </Card.Content>
      </Card>

      {/* Checkboxes */}
      
      <Card style={styles.card} mode="elevated">
        <FlatList
          data={filters}
          keyExtractor={(item) => item}
          horizontal = {true}
          renderItem={({ item }) => (
            <Chip
                children = {item}
                selected ={checkedFilters[item] ? true : false}
                onPress={
                  () => toggleFilter(item)
                }
            />
          )}
        />
      </Card>

    </Surface>

    
    
      </View>
      <Button onPress = {SignOut} mode = "contained" style = {styles.button}>Log Out</Button>
    </Surface>

            


  );



  
}

const resestEmail = () => {
  console.log("changing email here lol");
}

const SignOut = async () => {
  try {
    await signOut(getAuth());
  } catch (error) {
    console.log("Error signing out:", error);
  }
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'space-between'
  },
  header: {
    alignItems: 'center',
    paddingVertical: 75,
    paddingHorizontal: 16,
    gap: 8,
  },
  name: {
    fontWeight: 'bold',
    marginTop: 8,
  },
  card: {
    margin: 16,
  },
  sectionLabel: {
    fontWeight: '600',
    marginBottom: 4,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
  },
});
  button: {
    marginBottom: 75,
    marginLeft: 25,
    marginRight: 25,
    backgroundColor: '#003DA5',
    color: '#FFFFFF'

  }
});
