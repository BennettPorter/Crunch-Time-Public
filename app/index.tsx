import { child, get, ref } from "firebase/database";
import * as React from 'react';
import { View } from 'react-native';
import { db } from '../Firebaseconfig';
//import { Button } from "react-native-paper";
import PostCard from '../components/postcard';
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
  post_id: number;
  time: string;
  user: string;
  yes: number;

  constructor(date: string, desc: string, field: string, filters: string[],
    level: number, location: string, maybe: number, no: number, post_id: number, 
    time: string, user: string, yes: number) {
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
  let to_parse: string;
  const [post_list, setPostList] = React.useState<Post[]>([]);
  React.useEffect(() => {
  const fetchPosts = async () => {
    to_parse = await readData('/');
    const json = JSON.parse(JSON.stringify(to_parse));
    const newPosts: Post[] = [];

    Object.entries(json).forEach((post: any) => {
      const new_json = JSON.parse(JSON.stringify(post[1]));

      newPosts.push(
        new Post(new_json.date, new_json.desc, new_json.field, new_json.filters, new_json.level, new_json.location, 
          new_json.maybe, new_json.no, new_json.post_id, new_json.time, new_json.user, new_json.yes
        )
      );
    });
    setPostList(newPosts);
  };

  fetchPosts();
}, []);
    return (
        <View>
          <AppBarWithPost/>
          {post_list.map(post => (
            <PostCard
              key={post.post_id} // Unique key for each element
              field={post.field}
              level={post.level}
              location={post.location}
              date={post.date}
              time={post.time}
              user={post.user}
              desc={post.desc}
            />
          ))}
        </View>
    );
}

async function readData(path : string) {
  try {
    const dbRef = ref(db);
    const snapshot = await get(child(dbRef, path));

    if (snapshot.exists()) {
      console.log("Data retrieved:", snapshot.val());
      return snapshot.val() as string;
    } else {
      console.log("No data available at path:", path);
      return "rip";
    }
  } catch (error) {
    console.error("Error reading data:", error);
    return "rip";
  }
}
