import { C_Subject } from '@/constants/filters';
import { Auth, app } from '@/Firebaseconfig';
import { doc, getFirestore, onSnapshot, setDoc } from "firebase/firestore";
import React from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import { Avatar, Card, Chip, Divider, List, Surface, Text, useTheme } from 'react-native-paper';

export default function ProfileScreen() {
  type SubjectKey = keyof typeof C_Subject;

  const theme = useTheme();
  const user = Auth.currentUser;
  
  const filters = Object.keys(C_Subject) as SubjectKey[];

  const firestore = getFirestore(app);
  if (user) {
    const userRef = doc(firestore, "users", user.uid);

    const unsubscribeDoc = onSnapshot(userRef, (snap) => {
        if (snap.exists()) {
        const data = snap.data();
        setCheckedFilters(data.course_filters ?? {});
      }
      });
    }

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
          />
          <Divider />
          <List.Item
            title="Display Name"
            description={user?.displayName ?? 'Not set'}
            left={(props) => <List.Icon {...props} icon="account-outline" />}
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

    
    
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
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
