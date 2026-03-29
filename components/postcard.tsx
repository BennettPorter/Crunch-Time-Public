import * as React from "react";
import { useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { PostCardInterface, ReactRow, Status } from "../types";
import Button from "./button";

const PostCard = ({field, level, location, date, time, user, desc, currentUser}:PostCardInterface)=>{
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

    const [userList, setUserList] = useState<ReactRow[]>([]);

    function updateStatus(currentUser: string, newStatus: Status) {
        setUserList(prev => {
        const existing = prev.find(row => row.name === currentUser);

        if (!existing) {
            return [...prev, { name: currentUser, status: newStatus }];
        }

        if (existing.status === newStatus) {
            return prev.filter(row => row.name !== currentUser);
        }

        return prev.map(row =>
            row.name === currentUser
            ? { ...row, status: newStatus }
            : row
        );
        });
    }

    const yesCount = userList.filter(row => row.status === "yes").length;
    const maybeCount = userList.filter(row => row.status === "maybe").length;
    const noCount = userList.filter(row => row.status === "no").length;

    var yesDisplay = "Yes " + yesCount;
    var maybeDisplay = "Maybe " + maybeCount;
    var noDisplay = "No " + noCount;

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
                <Button text={yesDisplay}
                        status="yes" 
                        href="#" 
                        onPress={() => updateStatus(currentUser, "yes")}>
                </Button>
                <Button text={maybeDisplay}
                        status="maybe" 
                        href="#" 
                        onPress={() => updateStatus(currentUser, "maybe")}>
                </Button>
                <Button text={noDisplay}
                        status="no" 
                        href="#" 
                        onPress={() => updateStatus(currentUser, "no")}>
                </Button>
            </View>
        </View>
    )
}
export default PostCard