import React, { useState } from "react";
import { ScrollView, StyleSheet } from "react-native";
import { Appbar, Button, Divider, Modal, Portal, TextInput } from "react-native-paper";


export default function AppBarWithPost() {
  const [visible, setVisible] = useState(false);

  // state for each constructor field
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
  const [user, setUser] = useState("");
  const [yes, setYes] = useState("");

  const showModal = () => setVisible(true);
  const hideModal = () => setVisible(false);

  const handlePost = () => {
    const post = {
      date,
      desc,
      field,
      filters: filters.split(","), // convert to array
      level: Number(level),
      location,
      maybe: Number(maybe),
      no: Number(no),
      post_id: Number(postId),
      time,
      user,
      yes: Number(yes),
    };

    console.log(post);

    hideModal();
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
            <TextInput label="Filters (comma separated)" value={filters} onChangeText={setFilters} style={styles.input} />
            <TextInput label="Level" value={level} onChangeText={setLevel} keyboardType="numeric" style={styles.input} />
            <TextInput label="Location" value={location} onChangeText={setLocation} style={styles.input} />
            <TextInput label="Maybe" value={maybe} onChangeText={setMaybe} keyboardType="numeric" style={styles.input} />
            <TextInput label="No" value={no} onChangeText={setNo} keyboardType="numeric" style={styles.input} />
            <TextInput label="Post ID" value={postId} onChangeText={setPostId} keyboardType="numeric" style={styles.input} />
            <TextInput label="Time" value={time} onChangeText={setTime} style={styles.input} />
            <TextInput label="User" value={user} onChangeText={setUser} style={styles.input} />
            <TextInput label="Yes" value={yes} onChangeText={setYes} keyboardType="numeric" style={styles.input} />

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