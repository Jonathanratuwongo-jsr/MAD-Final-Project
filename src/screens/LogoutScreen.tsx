import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { Screen } from '@/components/Screen';
import { useAuth } from '@/contexts/AuthContext';
import { colors, radius, spacing } from '@/theme';

export function LogoutScreen() {
  const { user, signOut } = useAuth();

  return (
    <Screen>
      <View style={styles.card}>
        <Text style={styles.title}>Logout</Text>
        <Text style={styles.subtitle}>Anda login sebagai {user?.email}. Setelah logout Anda akan kembali ke Onboarding.</Text>

        <TouchableOpacity style={styles.primaryButton} onPress={signOut}>
          <Text style={styles.primaryButtonText}>Logout Sekarang</Text>
        </TouchableOpacity>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  card: {
    marginTop: spacing.xl,
    backgroundColor: '#FFF',
    borderWidth: 1,
    borderColor: '#E8E8E8',
    borderRadius: radius.lg,
    padding: spacing.lg,
  },
  title: {
    color: '#111',
    fontWeight: '900',
    fontSize: 32,
  },
  subtitle: {
    color: '#666',
    marginTop: spacing.sm,
    lineHeight: 21,
  },
  primaryButton: {
    marginTop: spacing.lg,
    backgroundColor: '#0B0B0B',
    borderRadius: radius.sm,
    paddingVertical: 14,
    alignItems: 'center',
  },
  primaryButtonText: {
    color: '#FFF',
    fontWeight: '800',
    fontSize: 16,
  },
});
