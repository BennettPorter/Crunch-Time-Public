import { getAuth, updateEmail } from "firebase/auth";
import React from "react";
import { StyleSheet } from "react-native";
import { Button, Modal, Portal, TextInput } from "react-native-paper";

interface ChangeItemProps {
  title: string;
  buttonText: string;
  visible: boolean;
  onClose: () => void;
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "white",
    padding: 24,
    margin: 20,
    borderRadius: 16,
    gap: 12,
  },
  button: {
    marginTop: 8,
  },
});

const ChangeItem = ({ title, buttonText, visible, onClose }: ChangeItemProps) => {
  const [text, setText] = React.useState("");

  const handleSubmit = () => {
    emailSet(text);
    onClose();
  };

  return (
    <Portal>
      <Modal visible={visible} onDismiss={onClose} contentContainerStyle={styles.container}>
        <TextInput
          label={title}
          value={text}
          onChangeText={setText}
        />

        <Button mode="contained" onPress={handleSubmit}>
          {buttonText}
        </Button>

        <Button onPress={onClose}>Cancel</Button>
      </Modal>
    </Portal>
  );
};

 

const emailSet = (email: string) => {
  const auth = getAuth();
  const user = auth.currentUser;

  if (!user) {
    console.error("No user is currently signed in");
    return;
  }

  updateEmail(user, email)
    .then(() => {
      console.log("email updated");
    })
    .catch(() => {
      console.log("error email not changed");
    });
};

export default ChangeItem;