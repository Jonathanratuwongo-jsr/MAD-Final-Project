import React, { useState } from 'react';
import { Alert, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

import { Screen } from '@/components/Screen';
import { colors, radius, spacing } from '@/theme';
import type { UserRole } from '@/types';

type Props = {
  navigation: any;
};

const roles: Array<{ label: string; value: UserRole }> = [
  { label: 'Individual', value: 'individual' },
  { label: 'Organization', value: 'organization' },
  { label: 'Admin', value: 'admin' },
];

export function RegisterScreen({ navigation }: Props) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [type, setType] = useState<UserRole>('individual');
  const [loading, setLoading] = useState(false);

  const onSubmit = async () => {
    if (!email || !password) {
      Alert.alert('Validation', 'Email dan password wajib diisi.');
      return;
    }

    setLoading(true);
    try {
      navigation.navigate('Eligibility', {
        email: email.trim().toLowerCase(),
        password,
        type,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Screen>
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Register</Text>
        <Text style={styles.subtitle}>Pilih role sesuai akun Anda.</Text>

        <TextInput
          placeholder="Email"
          placeholderTextColor={colors.muted}
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
          keyboardType="email-address"
          style={styles.input}
        />
        <TextInput
          placeholder="Password"
          placeholderTextColor={colors.muted}
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          style={styles.input}
        />

        <View style={styles.roleGroup}>
          {roles.map((role) => {
            const selected = role.value === type;
            return (
              <TouchableOpacity
                key={role.value}
                onPress={() => setType(role.value)}
                style={[styles.roleChip, selected && styles.roleChipActive]}
              >
                <Text style={[styles.roleText, selected && styles.roleTextActive]}>{role.label}</Text>
              </TouchableOpacity>
            );
          })}
        </View>

        <TouchableOpacity style={styles.button} onPress={onSubmit} disabled={loading}>
          <Text style={styles.buttonText}>{loading ? 'Creating account...' : 'Create account'}</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.link}>Sudah punya akun? Login</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => navigation.navigate('Onboarding')}>
          <Text style={styles.subtleLink}>Kembali ke onboarding</Text>
        </TouchableOpacity>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border,
  },
  cardTitle: {
    fontSize: 26,
    fontWeight: '800',
    color: colors.text,
    marginBottom: 4,
  },
  subtitle: {
    color: colors.muted,
    marginBottom: spacing.md,
  },
  input: {
    backgroundColor: colors.white,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: radius.sm,
    paddingHorizontal: 14,
    paddingVertical: 13,
    marginBottom: spacing.md,
    color: colors.text,
  },
  roleGroup: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
    marginBottom: spacing.md,
  },
  roleChip: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 999,
    backgroundColor: colors.background,
    borderWidth: 1,
    borderColor: colors.border,
  },
  roleChipActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  roleText: {
    fontWeight: '700',
    color: colors.text,
  },
  roleTextActive: {
    color: colors.white,
  },
  button: {
    backgroundColor: colors.primary,
    borderRadius: radius.sm,
    paddingVertical: 14,
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  buttonText: {
    color: colors.white,
    fontWeight: '700',
  },
  link: {
    textAlign: 'center',
    color: colors.accent,
    fontWeight: '700',
    marginBottom: spacing.sm,
  },
  subtleLink: {
    textAlign: 'center',
    color: colors.muted,
    fontWeight: '600',
  },
});
