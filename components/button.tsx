import * as React from "react";
import { Pressable, StyleSheet, Text } from "react-native";
import { ButtonInterface } from "../types";

const Button = ({text, status, href, count}:ButtonInterface) => {
    const styles = StyleSheet.create({
        button: { padding: 10, borderRadius: 8, alignSelf: "flex-start" },
        yes: { backgroundColor: "#98b7fa", borderColor: "#0400ff" },
        maybe: { backgroundColor: "#fcd98e", borderColor: "#ff9100" }, 
        no: { backgroundColor: "#f57885", borderColor: "#ff0000" },
        outline: { borderWidth: 2 },
        label: { color: "#fff", fontWeight: "bold" },
    });

    const statusStyle =
        status === "yes" ? styles.yes : status === "no" ? styles.no : styles.maybe;

    const handlePress = () => {
        if (href) {
            if(status == "yes"){
                console.log("i am yes button");
            } else if (status == "maybe") {
                console.log("i am maybe button");
            } else {
                console.log("i am no button");   
            }
            // setCount(count + 1);
        }
    };

    return (
        <Pressable
            onPress={handlePress}
            style={[styles.button, statusStyle]}
            accessibilityRole="button"
        >
            <Text style={styles.label}>
                {text}
                {typeof count === "number" ? ` (${count})` : ""}
            </Text>
        </Pressable>
    )

    
}
export default Button