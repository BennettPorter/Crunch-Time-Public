import { Auth } from '@/Firebaseconfig';
import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Avatar, Card, Divider, List, Surface, Text, useTheme } from 'react-native-paper';

export default function ProfileScreen() {
  const theme = useTheme();
  const user = Auth.currentUser;

  return (
    <Surface style={styles.container}>
      {/* Header */}
      <View style={[styles.header, { backgroundColor: theme.colors.primary }]}>
        <Avatar.Text
          size={72}
          label={user?.displayName ? user.displayName.slice(0, 2).toUpperCase() : 'U'}
          style={{ backgroundColor: theme.colors.primaryContainer }}
          labelStyle={{ color: theme.colors.onPrimaryContainer }}
        />
        <Text variant="headlineSmall" style={[styles.name, { color: theme.colors.onPrimary }]}>
          {user?.displayName ?? 'User'}
        </Text>
        <Text variant="bodyMedium" style={{ color: theme.colors.onPrimary, opacity: 0.85 }}>
          {user?.email ?? ''}
        </Text>
      </View>

      {/* Info Card */}
      <Card style={styles.card} mode="elevated">
        <Card.Content>
          <Text variant="titleSmall" style={[styles.sectionLabel, { color: theme.colors.primary }]}>
            Account
          </Text>
          <List.Item
            title="Email"
            description={user?.email ?? 'Not set'}
            left={(props) => <List.Icon {...props} icon="email-outline" />}
          />
          <Divider />
          <List.Item
            title="Display Name"
            description={user?.displayName ?? 'Not set'}
            left={(props) => <List.Icon {...props} icon="account-outline" />}
          />
          <Divider />
          <List.Item
            title="Account Created"
            description={
              user?.metadata?.creationTime
                ? new Date(user.metadata.creationTime).toLocaleDateString()
                : 'Unknown'
            }
            left={(props) => <List.Icon {...props} icon="calendar-outline" />}
          />
        </Card.Content>
      </Card>
    </Surface>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    alignItems: 'center',
    paddingVertical: 75,
    paddingHorizontal: 16,
    gap: 8,
  },
  name: {
    fontWeight: 'bold',
    marginTop: 8,
  },
  card: {
    margin: 16,
  },
  sectionLabel: {
    fontWeight: '600',
    marginBottom: 4,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
  },
});