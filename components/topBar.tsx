import React, { useState } from "react";
import { StyleSheet } from "react-native";
import { Appbar, Button, Divider, Modal, Portal, TextInput } from "react-native-paper";

export default function AppBarWithPost() {
  const [visible, setVisible] = useState(false);
  const [text, setText] = useState("");

  const showModal = () => setVisible(true);
  const hideModal = () => setVisible(false);

  const handlePost = () => {
    console.log(text);
    setText("");
    hideModal();
  };

  const Dissmiss = () => {
    setVisible(false);
  };

  return (
    <>

      <Appbar.Header>
        <Appbar.Content title="CrunchTime" />
        <Appbar.Action icon="plus-box" onPress={showModal} />
      </Appbar.Header>
      <Portal>
        <Modal
          visible={visible}
          onDismiss={hideModal}
          contentContainerStyle={styles.modal}
        >
          <TextInput
            label="add some post data"
            value={text}
            onChangeText={setText}
            multiline
            style={{ marginBottom: 12 }}
          />

          <Button mode="contained" onPress={Dissmiss}>
            Dismiss
          </Button>
          <Divider style = { { marginBottom: 8, marginTop: 8}}></Divider>
          <Button mode="contained" onPress={handlePost}>
            Post
          </Button>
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
  },
});