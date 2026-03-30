
import { getAuth } from "@firebase/auth";
import { onValue, ref } from "firebase/database";
import { doc, onSnapshot } from "firebase/firestore";
import * as React from 'react';
import { FlatList } from 'react-native';
import PostCard from '../components/postcard';
import { db, firestore } from '../Firebaseconfig';
import AppBarWithPost from './../components/topBar';

export class Post {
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
    yes: number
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
  }
}

export default function HomeScreen() {
  const [post_list, setPostList] = React.useState<Record<string, any>>({});
  const [checkedFilters, setCheckedFilters] = React.useState<Record<string, boolean>>({});

  const auth = getAuth();
  const currentUser = auth.currentUser;
  const username = currentUser?.displayName || currentUser?.email || "Anonymous";

  React.useEffect(() => {
    if (!currentUser) {
      setCheckedFilters({});
      return;
    }

    const userRef = doc(firestore, "users", currentUser.uid);
    const unsubscribe = onSnapshot(
      userRef,
      (snap) => {
        if (snap.exists()) {
          console.log("Filters loaded:", snap.data()?.course_filters);
          setCheckedFilters(snap.data()?.course_filters ?? {});
        } else {
          console.log("No user doc, setting empty filters");
          setCheckedFilters({});
        }
      },
      (error) => {
        console.error("Snapshot error:", error);
      }
    );

    return () => {
      console.log("Unsubscribing from user snapshot");
      unsubscribe();
    };
  }, [currentUser?.uid]);

  React.useEffect(() => {
    const dbRef = ref(db, "posts");

    const unsubscribe = onValue(dbRef, (snapshot) => {
      const data = snapshot.val();

      if (!data) {
        setPostList({});
        return;
      }

      setPostList(data);
      });

      return () => unsubscribe();
  }, []);
const postList = React.useMemo(() => {
  const newPosts: Post[] = [];

      Object.entries(post_list).forEach(([key, value]: [string, any]) => {
        
        if (value.user === username) return;

        if (checkedFilters[value.field] === true) {
          newPosts.push(
            new Post(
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
              value.yes
            )
          );
        }
      });
    console.log("Filtered posts count:", newPosts.length, "Filters:", checkedFilters);  // Debug
  return newPosts;
}, [post_list, checkedFilters, username]); 

  return (
    

      <FlatList
        data =  {postList}
        keyExtractor={(item) => item.post_id}
        ListHeaderComponent={<AppBarWithPost/>}
        renderItem={({item}) => (
          <PostCard
            field={item.field}
            level={item.level}
            location={item.location}
            date={item.date}
            time={item.time}
            user={item.user}
            desc={item.desc}
            />
        )}/>
  );
}