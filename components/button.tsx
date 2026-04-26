import * as React from "react";
import { Pressable, StyleSheet, Text } from "react-native";
import { ButtonInterface } from "../types";



const Button = ({text, status, href, onPress, pressable, disabled}:ButtonInterface) => {
    const styles = StyleSheet.create({
        button: { padding: 10, borderRadius: 8, alignSelf: "flex-start" },
        yes: { backgroundColor: "#98b7fa", borderColor: "#0400ff" },
        maybe: { backgroundColor: "#fcd98e", borderColor: "#ff9100" }, 
        no: { backgroundColor: "#f57885", borderColor: "#ff0000" },
        delete: { backgroundColor: "#5a4d4e", borderColor: "#816f6f" },
        outline: { borderWidth: 2 },
        label: { color: "#fff", fontWeight: "bold" },
    });

    const statusStyle =
        status === "yes" ? styles.yes : status === "no" ? styles.no : status === "maybe" ? styles.maybe : styles.delete;

    return (
        <Pressable
            onPress={onPress}
            disabled={disabled}
            style={[styles.button, statusStyle]}
            accessibilityRole="button"
        >
            <Text style={styles.label}>
                {text}
            </Text>
        </Pressable>
    )

    
}
export default Button