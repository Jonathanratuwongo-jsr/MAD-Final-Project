import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { Screen } from '@/components/Screen';
import { colors, radius, spacing } from '@/theme';

type Props = {
  navigation: any;
};

export function OnboardingScreen({ navigation }: Props) {
  return (
    <Screen>
      <View style={styles.heroCard}>
        <Text style={styles.logo}>ZeroBite</Text>
        <Text style={styles.tagline}>Every Bite Matters</Text>
        <Text style={styles.description}>
          Temukan makanan resto terdekat dengan diskon besar, dan salurkan FREE FOOD ke organisasi yang berhak.
        </Text>
      </View>

      <View style={styles.featureList}>
        <Text style={styles.featureItem}>- Nearby resto deals berbasis lokasi</Text>
        <Text style={styles.featureItem}>- Claim FREE FOOD terbatas dan terkontrol</Text>
        <Text style={styles.featureItem}>- QR pickup saat makanan sudah ready</Text>
      </View>

      <TouchableOpacity style={styles.cta} onPress={() => navigation.navigate('Login')}>
        <Text style={styles.ctaText}>Mulai Sekarang</Text>
      </TouchableOpacity>
    </Screen>
  );
}

const styles = StyleSheet.create({
  heroCard: {
    backgroundColor: colors.primary,
    borderRadius: radius.lg,
    padding: spacing.lg,
    marginTop: spacing.lg,
  },
  logo: {
    color: colors.white,
    fontSize: 38,
    fontWeight: '900',
    letterSpacing: 0.4,
  },
  tagline: {
    color: '#D9F5DD',
    marginTop: 4,
    fontSize: 18,
    fontWeight: '700',
  },
  description: {
    color: '#EEF7EF',
    marginTop: spacing.md,
    lineHeight: 22,
    fontSize: 15,
  },
  featureList: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderColor: colors.border,
    borderWidth: 1,
    marginTop: spacing.lg,
    padding: spacing.md,
    gap: spacing.sm,
  },
  featureItem: {
    color: colors.text,
    fontSize: 15,
    lineHeight: 21,
    fontWeight: '600',
  },
  cta: {
    marginTop: 'auto',
    marginBottom: spacing.lg,
    backgroundColor: colors.accent,
    borderRadius: radius.md,
    paddingVertical: 16,
    alignItems: 'center',
  },
  ctaText: {
    color: colors.white,
    fontSize: 17,
    fontWeight: '800',
  },
});
