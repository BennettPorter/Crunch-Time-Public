import { getAuth } from "@firebase/auth";
import { push, ref, set } from "firebase/database";
import React, { useState } from "react";
import { ScrollView, StyleSheet } from "react-native";
import { Appbar, Button, Divider, Modal, Portal, TextInput } from "react-native-paper";
import { db } from "../Firebaseconfig";
export default function AppBarWithPost() {
  const [visible, setVisible] = useState(false);

  const auth = getAuth();
  const currentUser = auth.currentUser;
  const username = currentUser?.displayName || currentUser?.email || "Anonymous";

  const [date, setDate] = useState("");
  const [desc, setDesc] = useState("");
  const [field, setField] = useState("");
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
      date,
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
    setDate("");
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

            <TextInput label="Date" value={date} onChangeText={setDate} style={styles.input} />
            <TextInput label="Description" value={desc} onChangeText={setDesc} multiline style={styles.input} />
            <TextInput label="Field" value={field} onChangeText={setField} style={styles.input} />
            <TextInput label="Level" value={level} onChangeText={setLevel} keyboardType="numeric" style={styles.input} />
            <TextInput label="Location" value={location} onChangeText={setLocation} style={styles.input} />
            <TextInput label="Time" value={time} onChangeText={setTime} style={styles.input} />

            <Divider style={{ marginVertical: 10 }} />

            <Button mode="contained" onPress={hideModal} style={styles.button}>
              Dismiss
            </Button>

            <Button mode="contained" onPress={handlePost}>
              Post
            </Button>

          </ScrollView>

        </Modal>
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