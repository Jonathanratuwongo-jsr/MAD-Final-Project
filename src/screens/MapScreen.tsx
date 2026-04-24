import React, { useEffect } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { CommonActions } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useAuth } from '@/contexts/AuthContext';
import { colors, radius, spacing } from '@/theme';

type Props = {
  navigation: any;
};

export function MapScreen({ navigation }: Props) {
  const { user, signOut } = useAuth();

  const resetToHome = () => {
    navigation.dispatch(
      CommonActions.reset({
        index: 0,
        routes: [{ name: 'Home' }],
      }),
    );
  };

  useEffect(() => {
    // If this screen becomes root after reload, force user back to Home.
    if (!navigation.canGoBack?.()) {
      resetToHome();
    }
  }, [navigation]);

  const handleBack = () => {
    if (navigation.canGoBack?.()) {
      navigation.goBack();
      return;
    }
    resetToHome();
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.content}>
        <View style={styles.topBar}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={handleBack}
            activeOpacity={0.8}
            hitSlop={{ top: 8, right: 8, bottom: 8, left: 8 }}
          >
            <Text style={styles.backButtonText}>Back</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.logoutButton}
            onPress={signOut}
            activeOpacity={0.8}
            hitSlop={{ top: 8, right: 8, bottom: 8, left: 8 }}
          >
            <Text style={styles.logoutText}>Logout</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.infoCard}>
          <Text style={styles.infoTitle}>Food visibility rule</Text>
          <Text style={styles.infoText}>
            {user?.type === 'individual'
              ? 'Only discounted food is shown.'
              : user?.type === 'organization'
                ? 'All food is shown, including FREE FOOD.'
                : 'Admin can manage all food markers.'}
          </Text>
        </View>

        <View style={styles.placeholderCard}>
          <Text style={styles.placeholderTitle}>Map section removed</Text>
          <Text style={styles.placeholderText}>Bagian peta yang kamu screenshot sudah dihapus dari layar ini.</Text>

          <TouchableOpacity style={styles.homeButton} onPress={resetToHome}>
            <Text style={styles.homeButtonText}>Kembali ke Home</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    flex: 1,
    padding: spacing.md,
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  backButton: {
    backgroundColor: colors.primary,
    minHeight: 44,
    minWidth: 100,
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: radius.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backButtonText: {
    color: colors.white,
    fontWeight: '700',
  },
  logoutButton: {
    backgroundColor: colors.danger,
    minHeight: 44,
    minWidth: 100,
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: radius.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoutText: {
    color: colors.white,
    fontWeight: '700',
  },
  infoCard: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.md,
    marginBottom: spacing.md,
  },
  infoTitle: {
    color: colors.text,
    fontWeight: '800',
    marginBottom: 4,
  },
  infoText: {
    color: colors.muted,
    lineHeight: 20,
  },
  placeholderCard: {
    marginTop: spacing.sm,
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.md,
  },
  placeholderTitle: {
    color: colors.text,
    fontWeight: '800',
    marginBottom: 4,
  },
  placeholderText: {
    color: colors.muted,
    lineHeight: 20,
  },
  homeButton: {
    marginTop: spacing.md,
    backgroundColor: colors.accent,
    borderRadius: radius.sm,
    paddingVertical: 12,
    alignItems: 'center',
  },
  homeButtonText: {
    color: colors.white,
    fontWeight: '800',
  },
});
