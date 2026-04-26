import { ref, update } from "firebase/database";
import * as React from "react";
import { StyleSheet, Text, View } from "react-native";
import { db } from "../Firebaseconfig";
import { PostCardInterface, Status } from "../types";
import Button from "./button";

const PostCard = ({post, currentUser, setPost}:PostCardInterface)=>{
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

    const tempUserList = post.userList || [];

    const updateStatus = async (currentUser: string, newStatus: Status) => {
        let updatedList;

        const existing = tempUserList.find(row => row.name === currentUser);

        if (!existing) {
            updatedList = [...tempUserList, { name: currentUser, status: newStatus }];
        } else if (existing.status === newStatus) {
            updatedList = tempUserList.filter(row => row.name !== currentUser);
        } else {
            updatedList = tempUserList.map(row =>
            row.name === currentUser ? { ...row, status: newStatus } : row
            );
        }

        // call setPost with the full post object, keeping other fields unchanged
        try {
            await update(ref(db, `posts/${post.post_id}`), {
                userList: updatedList,
            });
        } catch (error) {
            console.error("Error updating userList:", error);
        }
    };

    const yesCount = tempUserList.filter(row => row.status === "yes").length;
    const maybeCount = tempUserList.filter(row => row.status === "maybe").length;
    const noCount = tempUserList.filter(row => row.status === "no").length;

    var yesDisplay = "Yes " + yesCount;
    var maybeDisplay = "Maybe " + maybeCount;
    var noDisplay = "No " + noCount;

    return (
        <View style={styles.card}>
            <View style={styles.textColumn}>
                <Text style={styles.title}>
                    {post.field} {post.level} {post.location} {post.date} {post.time}
                </Text>
                <Text style={styles.subtitle}>{post.user}</Text>
                <Text style={styles.label}>{post.desc}</Text>
            </View>

            <View style={styles.buttonRow}>
                <Button text={yesDisplay}
                        status="yes" 
                        href="#" 
                        disabled={false}
                        onPress={() => updateStatus(currentUser, "yes")}>
                </Button>
                <Button text={maybeDisplay}
                        status="maybe" 
                        href="#" 
                        disabled={false}
                        onPress={() => updateStatus(currentUser, "maybe")}>
                </Button>
                <Button text={noDisplay}
                        status="no" 
                        href="#" 
                        disabled={false}
                        onPress={() => updateStatus(currentUser, "no")}>
                </Button>
            </View>
        </View>
    )
}
export default PostCard