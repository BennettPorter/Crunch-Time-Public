import { getAuth } from "@firebase/auth";
import { onValue, ref } from "firebase/database";
import { doc, onSnapshot } from "firebase/firestore";
import * as React from 'react';
import { FlatList } from 'react-native';
import PostCard from '../components/postcard';
import { db, firestore } from '../Firebaseconfig';
import { ReactList } from '../types';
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


export default function HomeScreen() {
  const [post_list, setPostList] = React.useState<Post[]>([]);
  const [checkedFilters, setCheckedFilters] = React.useState<Record<string, boolean>>({});

  const auth = getAuth();
  const currentUser = auth.currentUser;
  const username = currentUser?.displayName || currentUser?.email || "Anonymous";

 
  React.useEffect(() => {
    if (!currentUser) return;

    const userRef = doc(firestore, "users", currentUser.uid);

    const unsubscribe = onSnapshot(userRef, (snap) => {
      if (snap.exists()) {
        const data = snap.data();
        setCheckedFilters(data.course_filters ?? {});
      }
    });

    return () => unsubscribe();
  }, [currentUser]);

  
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
       
        if (value.user === username) return;

        

        if (activeFilters.length > 0) {
          const postFilters: string[] = value.filters || [];
          if (value.filters === "") {
            return;
          }
          // Show post if any of its filters match any checked filter
          if (!postFilters.some(f => activeFilters.includes(f))) {
            return;
          }
        }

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
    <FlatList
      data={post_list}
      keyExtractor={(item) => item.post_id}
      ListHeaderComponent={<AppBarWithPost />}
      renderItem={({ item, index }) => (
        <PostCard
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
  );
}