import { getAuth } from "@firebase/auth";
import { onValue, ref } from "firebase/database";
import * as React from 'react';
import { FlatList } from 'react-native';
import PostCard from '../components/postcard';
import { db } from '../Firebaseconfig';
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

  const auth = getAuth();
  const currentUser = auth.currentUser;
  const username = currentUser?.displayName || currentUser?.email || "Anonymous";

  React.useEffect(() => {
    const dbRef = ref(db, "posts");

    const unsubscribe = onValue(dbRef, (snapshot) => {
      const data = snapshot.val();

      if (!data) {
        setPostList([]);
        return;
      }

      const newPosts: Post[] = [];

      Object.entries(data).forEach(([key, value]: any) => {
        // FILTER POSTS OUT AND IN HERE
        // ALL THAT IS FILTERED OUT IS THE CURRENT USERS POST
        // TODO PASS IN THE FILTERS AND DISPLAY THE POSTS BASED ON THAT
        if (value.user === username) return;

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
            value.yes,
            value.userList
          )
        );
      });

      setPostList(newPosts);
    });

    return () => unsubscribe();
  }, []);

  return (
    

      <FlatList
        data =  {post_list}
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
            userList={item.userList}
            currentUser={username}
            />
        )}/>
  );
}