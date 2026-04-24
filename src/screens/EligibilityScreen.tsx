import React, { useMemo, useState } from 'react';
import { Alert, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { Screen } from '@/components/Screen';
import { useAuth } from '@/contexts/AuthContext';
import { colors, radius, spacing } from '@/theme';
import type { UserRole } from '@/types';

type Props = {
  navigation: any;
  route: {
    params?: {
      email: string;
      password: string;
      type: UserRole;
    };
  };
};

export function EligibilityScreen({ navigation, route }: Props) {
  const { signUp } = useAuth();
  const [loading, setLoading] = useState(false);

  const payload = useMemo(() => route.params, [route.params]);

  const onComplete = async () => {
    if (!payload) {
      Alert.alert('Data tidak lengkap', 'Silakan daftar ulang dari halaman Register.');
      return;
    }

    setLoading(true);
    try {
      await signUp(payload.email, payload.password, payload.type);
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Coba lagi.';
      if (message.toLowerCase().includes('already registered')) {
        Alert.alert('Registrasi gagal', message, [
          { text: 'Login', onPress: () => navigation.navigate('Login') },
          { text: 'Ganti email', onPress: () => navigation.goBack() },
        ]);
      } else {
        Alert.alert('Registrasi gagal', message);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <Screen>
      <View style={styles.card}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Text style={styles.backButtonText}>Kembali</Text>
        </TouchableOpacity>

        <Text style={styles.title}>Eligibility Check</Text>
        <Text style={styles.subtitle}>Pastikan informasi akun Anda sudah sesuai sebelum lanjut ke Home.</Text>

        <View style={styles.checkCard}>
          <Text style={styles.checkText}>- Email valid dan aktif</Text>
          <Text style={styles.checkText}>- Role akun sesuai kebutuhan</Text>
          <Text style={styles.checkText}>- Setuju dengan aturan klaim makanan</Text>
        </View>

        <Text style={styles.roleText}>Role terpilih: {payload?.type ?? '-'}</Text>

        <TouchableOpacity style={styles.button} onPress={onComplete} disabled={loading}>
          <Text style={styles.buttonText}>{loading ? 'Memproses...' : 'Lanjut ke Home'}</Text>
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
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: radius.lg,
    padding: spacing.lg,
  },
  backButton: {
    alignSelf: 'flex-start',
    backgroundColor: colors.background,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: radius.sm,
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginBottom: spacing.sm,
  },
  backButtonText: {
    color: colors.text,
    fontWeight: '700',
  },
  title: {
    color: colors.text,
    fontSize: 28,
    fontWeight: '900',
  },
  subtitle: {
    marginTop: 6,
    color: colors.muted,
    lineHeight: 20,
  },
  checkCard: {
    marginTop: spacing.lg,
    backgroundColor: colors.background,
    borderRadius: radius.md,
    borderColor: colors.border,
    borderWidth: 1,
    padding: spacing.md,
    gap: spacing.sm,
  },
  checkText: {
    color: colors.text,
    fontWeight: '600',
  },
  roleText: {
    marginTop: spacing.md,
    color: colors.primary,
    fontWeight: '800',
  },
  button: {
    marginTop: spacing.lg,
    backgroundColor: colors.primary,
    borderRadius: radius.sm,
    paddingVertical: 14,
    alignItems: 'center',
  },
  buttonText: {
    color: colors.white,
    fontWeight: '800',
    fontSize: 16,
  },
});
