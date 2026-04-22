/*
Mobile App Development II -- COMP.4631 Honor Statement

The practice of good ethical behavior is essential for maintaining good order
in the classroom, providing an enriching learning experience for students,
and training as a practicing computing professional upon graduation. This
practice is manifested in the University's Academic Integrity policy.

Students are expected to strictly avoid academic dishonesty and adhere to the
Academic Integrity policy as outlined in the course catalog. Violations will
be dealt with as outlined therein. All programming assignments in this class
are to be done by the student alone unless otherwise specified. No outside
help is permitted except the instructor and approved tutors.

I certify that the work submitted with this assignment is mine and was
generated in a manner consistent with this document, the course academic
policy on the course website on Blackboard, and the UMass Lowell academic
code.

Date: March 31, 2026
Names: Riley Miller, Bennet Porter, Thomas Fitzpatrick, Christian Milord
*/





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
  const [filterDate, setFilterDate] = React.useState<number | undefined>(undefined);
  const [levelFilters, setLevelFilters] = React.useState<Record<string, boolean>>({
    "1000-2000": false,
    "2000-3000": false,
    "3000-4000": false,
    "4000-5000": false,
  });

  const auth = getAuth();
  const currentUser = auth.currentUser;
  const username = currentUser?.displayName || currentUser?.email || "Anonymous";

  const isLevelInRange = (level: number, range: string): boolean => {
    const [min, max] = range.split('-').map(Number);
    return level >= min && level < max;
  };

  const checkLevelFilter = (level: number): boolean => {
    const activeLevelFilters = Object.keys(levelFilters).filter(
      key => levelFilters[key]
    );
    
    if (activeLevelFilters.length === 0) return true;
    
    return activeLevelFilters.some(range => isLevelInRange(level, range));
  };

 
  React.useEffect(() => {
    if (!currentUser) return;

    const userRef = doc(firestore, "users", currentUser.uid);

    const unsubscribe = onSnapshot(userRef, (snap) => {
      if (snap.exists()) {
        const data = snap.data();
        setCheckedFilters(data.course_filters ?? {});
        
        // Fetch date filter (timestamp or undefined)
        if (data.date_filter) {
          setFilterDate(data.date_filter);
        } else {
          setFilterDate(undefined);
        }

        // Fetch level filters
        if (data.level_filters) {
          setLevelFilters(data.level_filters);
        }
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
       
       //if (value.user === username) return;

        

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

        
        if (filterDate) {
          const filterDateString = new Date(filterDate).toLocaleDateString("en-US", {
            month: "2-digit",
            day: "2-digit",
            year: "numeric",
          });
          if (value.date !== filterDateString) {
            return;
          }
        }

        // Apply level filtering
        if (!checkLevelFilter(value.level)) {
          return;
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
  }, [checkedFilters, filterDate, levelFilters, username]);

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