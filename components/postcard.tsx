import * as React from "react";
import { StyleSheet, Text, View } from "react-native";
import { PostCardInterface } from "../types";
import Button from "./button";

const PostCard = ({field, level, location, date, time, user, desc}:PostCardInterface)=>{
    const styles = StyleSheet.create({
        card: {
            borderWidth: 3,
            borderColor: "#98b7fa",
            borderRadius: 8,
            padding: 10,
            minHeight: 140,
            justifyContent: "space-between"
        },
        textColumn: {
            alignItems: "flex-start",
        },
        title: { 
            fontSize: 18,
            fontWeight: 700,
            marginBottom: 6
        },
        subtitle: { fontSize: 14, marginBottom: 4 },
        label: { fontSize: 12 },
        buttonRow: {
            flexDirection: "row",
            justifyContent: "flex-end",
            gap: 8
        }
    });

    return (
        <View style={styles.card}>
            <View style={styles.textColumn}>
                <Text style={styles.title}>
                    {field} {level} {location} {date} {time}
                </Text>
                <Text style={styles.subtitle}>{user}</Text>
                <Text style={styles.label}>{desc}</Text>
            </View>

            <View style={styles.buttonRow}>
                <Button text="Yes" status="yes" href="#" count={0}/>
                <Button text="Maybe" status="maybe" href="#" count={0}/>
                <Button text="No" status="no" href="#" count={0}/>
            </View>
        </View>
    )
}
export default PostCard