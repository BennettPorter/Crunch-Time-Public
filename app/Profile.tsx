import ChangeItem from '@/components/changeEmail';
import { C_Subject, SubjectKey } from '@/constants/filters';
import { db, firestore } from '@/Firebaseconfig';
import { getAuth, signOut } from 'firebase/auth';
import { onValue, ref } from "firebase/database";
import { doc, onSnapshot, setDoc } from "firebase/firestore";
import React from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import { Avatar, Button, Card, Chip, Divider, List, Surface, Text, useTheme } from 'react-native-paper';
import SelfCard from '../components/selfcard';
import { ReactList } from '../types';


export default function ProfileScreen() {
  const [showChangeEmail, setShowChangeEmail] = React.useState(false);
  const [post_list, setPostList] = React.useState<Post[]>([]);

  const theme = useTheme();
  
  const filters = Object.keys(C_Subject) as SubjectKey[];
  const auth = getAuth();
  const currentUser = auth.currentUser;
  const username = currentUser?.displayName || currentUser?.email || "Anonymous";

  class Post {
    date: string;
    desc: string;
    field: string;
    filters: string[];
    level: number;
    location: string;
    maybe: number;
    no: number;
    post_id: string; 
    time: string;
    user: string;
    yes: number;
    userList: ReactList;
  
    constructor(
      date: string,
      desc: string,
      field: string,
      filters: string[],
      level: number,
      location: string,
      maybe: number,
      no: number,
      post_id: string, 
      time: string,
      user: string,
      yes: number,
      userList: ReactList
    ) {
      this.date = date;
      this.desc = desc;
      this.field = field;
      this.filters = filters;
      this.level = level;
      this.location = location;
      this.maybe = maybe;
      this.no = no;
      this.post_id = post_id;
      this.time = time;
      this.user = user;
      this.yes = yes;
      this.userList = userList;
    }
  }

  React.useEffect(() => {
    if (!currentUser) return;

    const userRef = doc(firestore, "users", currentUser.uid);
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
    if (!currentUser) return;

    const nextFilters = {
      ...checkedFilters,
      [key]: !checkedFilters[key],
    };

    setCheckedFilters(nextFilters);

    setDoc(doc(firestore, "users", currentUser.uid), {course_filters: nextFilters}, { merge: true });
    console.log("you have pressed the " + key + " button");
  };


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
    justifyContent: 'space-between',
  },
  header: {
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 10,
    gap: 8,
  },
  name: {
    fontWeight: 'bold',
    marginTop: 8,
  },
  card: {
    margin: 8,
  },
  sectionLabel: {
    fontWeight: '600',
    marginBottom: 4,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
  },
  button: {
    marginBottom: 5,
    marginLeft: 25,
    marginRight: 25,
    backgroundColor: '#003DA5',
    color: '#FFFFFF',
  },
});


React.useEffect(() => {
    const dbRef = ref(db, "posts");

    const unsubscribe = onValue(dbRef, (snapshot) => {
      const data = snapshot.val();

      if (!data) {
        setPostList([]);
        return;
      }

    
      const activeFilters = Object.keys(checkedFilters).filter(
        key => checkedFilters[key]
      );

      const newPosts: Post[] = [];

      Object.entries(data).forEach(([key, value]: any) => {
       
       if (value.user !== username) return;

        newPosts.push(new Post(
          value.date,
          value.desc,
          value.field,
          value.filters,
          value.level,
          value.location,
          value.maybe,
          value.no,
          key,
          value.time,
          value.user,
          value.yes,
          value.userList
        ));
      });

      setPostList(newPosts);
    });

    return () => unsubscribe();
  }, [checkedFilters, username]);

  

  return (
    <Surface style={styles.container}>
      <View>
        {/* Header */}
        <View style={[styles.header, { backgroundColor: theme.colors.primary }]}> 
          <Avatar.Text
            size={72}
            label={currentUser?.displayName ? currentUser.displayName.slice(0, 2).toUpperCase() : 'U'}
            style={{ backgroundColor: theme.colors.primaryContainer }}
            labelStyle={{ color: theme.colors.onPrimaryContainer }}
          />
          <Text variant="headlineSmall" style={[styles.name, { color: theme.colors.onPrimary }]}> 
            {currentUser?.displayName ?? 'User'}
          </Text>
          <Text variant="bodyMedium" style={{ color: theme.colors.onPrimary, opacity: 0.85 }}>
            {currentUser?.email ?? ''}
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
              description={currentUser?.email ?? 'Not set'}
              left={(props) => <List.Icon {...props} icon="email-outline" />}
              right={(props) => <Button {...props} style = {{marginLeft: 'auto'}} mode ="contained" onPress={() => setShowChangeEmail(true)}> Change</Button>}
            />
            <Divider />
            <List.Item
              title="Display Name"
              description={currentUser?.displayName ?? 'Not set'}
              left={(props) => <List.Icon {...props} icon="account-outline" />}
                        
            />
            <Divider />
            <List.Item
              title="Account Created"
              description={
                currentUser?.metadata?.creationTime
                  ? new Date(currentUser.metadata.creationTime).toLocaleDateString()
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
            horizontal={true}
            renderItem={({ item }) => (
              <Chip
                children={item}
                selected={checkedFilters[item] ? true : false}
                onPress={() => toggleFilter(item)}
              />
            )}
          />
        </Card>

        <Button onPress={SignOut} mode="contained" style={styles.button}>Log Out</Button>

        <Text style={{ marginLeft: 10}}>
          Your Posts
        </Text>
        <FlatList
        horizontal={true}
        data={post_list}
        keyExtractor={(item) => item.post_id}
        renderItem={({ item, index }) => (
          <SelfCard
            post={item}
            currentUser={username}
            setPost={(updatedPost: Post) =>
              setPostList(prev => {
                const newPosts = [...prev];
                newPosts[index] = updatedPost;
                return newPosts;
              })
            }
          />
        )}
      />
      </View>
      <ChangeItem
  title="New Email"
  buttonText="Update Email"
  visible={showChangeEmail}
  onClose={() => setShowChangeEmail(false)}
/>
    </Surface>
  );
}