import { getAuth } from "@firebase/auth";
import { push, ref, set } from "firebase/database";
import React, { useState } from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import { Appbar, Button, Divider, Modal, Portal, TextInput } from "react-native-paper";
import { DatePickerModal } from 'react-native-paper-dates';
import { Dropdown } from 'react-native-paper-dropdown';
import { db } from "../Firebaseconfig";



 const OPTIONS = [
  { label: 'COMP', value: 'COMP' },
  { label: 'CHEM', value: 'CHEM' },
  { label: 'ECON', value: 'ECON' },
  { label: 'EECE', value: 'EECE' },
  { label: 'ENGL', value: 'ENGL' },
  { label: 'HIST', value: 'HIST' },
  { label: 'MATH', value: 'MATH' },
  { label: 'MECH', value: 'MECH' },
];


export default function AppBarWithPost() {
  const [visible, setVisible] = useState(false);

  const auth = getAuth();
  const currentUser = auth.currentUser;
  const username = currentUser?.displayName || currentUser?.email || "Anonymous";

  const [date, setDate] = useState<Date | undefined>(undefined);
  const [openDate, setOpenDate] = useState(false);
  const [desc, setDesc] = useState("");
  const [field, setField] =  useState<string | undefined>(undefined);
  const [filters, setFilters] = useState(""); // comma-separated
  const [level, setLevel] = useState("");
  const [location, setLocation] = useState("");
  const [maybe, setMaybe] = useState("");
  const [no, setNo] = useState("");
  const [postId, setPostId] = useState("");
  const [time, setTime] = useState("");
  const [yes, setYes] = useState("");
  const [userList, setUserList] = useState([]);

  const showModal = () => setVisible(true);
  const hideModal = () => setVisible(false);
  

    
  

  const handlePost = async () => {
  try {

    // "posts" node in realtime database
    const newRef = push(ref(db, "posts"));
    const newID = newRef.key;

    const post = {
      date: date ? date.toLocaleDateString("en-US", {
      month: "2-digit",
      day: "2-digit",
      year: "numeric",
    })
  : "",
      desc,
      field,
      filters: [field.trim().toUpperCase(), ...filters.split(",").map(f => f.trim()).filter(f => f && f.toUpperCase() !== field.trim().toUpperCase())],
      level: Number(level),
      location,
      maybe: Number(maybe),
      no: Number(no),
      postId: newID,
      time,
      user: username,
      userList: userList,
      yes: Number(yes),
      createdAt: Date.now(),
    };

   

    
    

    await set(newRef, post);

    console.log("Post uploaded to Realtime DB!");

    hideModal();

    // clear inputs
    setDate(undefined);
    setDesc("");
    setField("");
    setFilters("");
    setLevel("");
    setLocation("");
    setMaybe("");
    setNo("");
    setPostId("");
    setTime("");
    setUserList([]);
    setYes("");

  } catch (error) {
    console.error("Error uploading post:", error);
  }
};

  return (
    <>
      <Appbar.Header>
        <Appbar.Content title="CrunchTime" />
        <Appbar.Action icon="plus-box" onPress={showModal} />
      </Appbar.Header>
    

      <Portal>
        <Modal visible={visible} onDismiss={hideModal} contentContainerStyle={styles.modal}>
          
          <ScrollView>

            <TextInput
              label="Date"
              value={date ? date.toDateString() : ""}
              style={styles.input}
              editable={false}
              right={<TextInput.Icon icon="calendar" onPress={() => setOpenDate(true)} />}
            />
            <TextInput label="What are you going to be doing?" value={desc} onChangeText={setDesc} multiline style={styles.input} />
           <View   style={styles.input}>
        <Dropdown
          label="Field"
          placeholder="Select Field"
          options={OPTIONS}
          value={field}
          onSelect={setField}
        
        />
        </View> 
            <TextInput label="Level (e.g., 2100, 4050, 1010)" value={level} onChangeText={setLevel} keyboardType="numeric" style={styles.input} />
            <TextInput label="Location (e.g., Lydon 201, Dan 305)" value={location} onChangeText={setLocation} style={styles.input} />
            <TextInput label="Time (e.g., 4-6 p.m, 9-11:30 a.m)" value={time} onChangeText={setTime} style={styles.input} />

            <Divider style={{ marginVertical: 10 }} />

            <Button mode="contained" onPress={hideModal} style={styles.button}>
              Dismiss
            </Button>

            <Button mode="contained" onPress={handlePost}>
              Post
            </Button>

          </ScrollView>

        </Modal>
        <DatePickerModal
  mode="single"
  locale = "en"
  visible={openDate}
  onDismiss={() => setOpenDate(false)}
  date={date}
  onConfirm={({ date }) => {
    setOpenDate(false);
    setDate(date);
  }}
/>
      </Portal>
      
    </>
  );
}

const styles = StyleSheet.create({
  modal: {
    backgroundColor: "white",
    padding: 20,
    margin: 20,
    borderRadius: 12,
    maxHeight: "90%", // important for scroll
  },

  input: {
    marginBottom: 10,
  },
  button: {
    marginBottom: 8,
  },
});