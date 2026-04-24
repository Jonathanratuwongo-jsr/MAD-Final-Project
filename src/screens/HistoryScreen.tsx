import React from 'react';
import { Alert, FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { Screen } from '@/components/Screen';
import { useAuth } from '@/contexts/AuthContext';
import { useOrders } from '@/contexts/OrderContext';
import { colors, radius, spacing } from '@/theme';

function statusColor(status: string) {
  if (status === 'ready') return '#0CB987';
  if (status === 'completed') return '#3267D8';
  return '#E67E22';
}

type Props = {
  navigation: any;
};

export function HistoryScreen({ navigation }: Props) {
  const { user } = useAuth();
  const { orders, loadingOrders, deleteOrder } = useOrders();

  const onDeleteCompleted = (orderId: string, foodName: string) => {
    Alert.alert('Hapus riwayat', `Hapus riwayat ${foodName}?`, [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Hapus',
        style: 'destructive',
        onPress: async () => {
          await deleteOrder(orderId);
        },
      },
    ]);
  };

  return (
    <Screen>
      <View style={styles.headerRow}>
        <Text style={styles.title}>History</Text>
        <View style={styles.headerActions}>
          <TouchableOpacity style={styles.schedulerButton} onPress={() => navigation.navigate('ClaimScheduler')}>
            <Text style={styles.schedulerButtonText}>📅 Scheduler</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => navigation.navigate('Home')}>
            <Text style={styles.link}>Home</Text>
          </TouchableOpacity>
        </View>
      </View>

      <FlatList
        data={orders}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingBottom: spacing.lg }}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.foodName}>{item.foodName}</Text>
            <Text style={styles.price}>{item.priceLabel}</Text>
            <View style={styles.metaRow}>
              <Text style={[styles.status, { color: statusColor(item.status) }]}>{item.status.toUpperCase()}</Text>
              <Text style={styles.code}>{item.claimCode}</Text>
            </View>
            {item.status === 'completed' ? (
              <TouchableOpacity style={styles.deleteButton} onPress={() => onDeleteCompleted(item.id, item.foodName)}>
                <Text style={styles.deleteButtonText}>Hapus</Text>
              </TouchableOpacity>
            ) : null}
          </View>
        )}
        ListEmptyComponent={<Text style={styles.empty}>{loadingOrders ? 'Memuat...' : 'Belum ada riwayat pesanan.'}</Text>}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  headerActions: {
    flexDirection: 'row',
    gap: spacing.sm,
    alignItems: 'center',
  },
  schedulerButton: {
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.md,
    paddingVertical: 8,
    borderRadius: radius.sm,
  },
  schedulerButtonText: {
    color: '#FFF',
    fontWeight: '700',
    fontSize: 12,
  },
  title: {
    color: '#111',
    fontWeight: '900',
    fontSize: 32,
  },
  link: {
    color: colors.primary,
    fontWeight: '700',
  },
  card: {
    backgroundColor: '#FFF',
    borderWidth: 1,
    borderColor: '#E8E8E8',
    borderRadius: radius.md,
    padding: spacing.md,
    marginBottom: spacing.sm,
  },
  foodName: {
    color: '#111',
    fontSize: 20,
    fontWeight: '900',
  },
  price: {
    color: '#555',
    marginTop: 4,
    fontWeight: '700',
  },
  metaRow: {
    marginTop: spacing.sm,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  status: {
    fontWeight: '900',
  },
  code: {
    color: '#888',
    fontSize: 12,
    fontWeight: '600',
  },
  deleteButton: {
    marginTop: spacing.sm,
    alignSelf: 'flex-end',
    backgroundColor: colors.danger,
    borderRadius: radius.sm,
    paddingHorizontal: spacing.md,
    paddingVertical: 8,
  },
  deleteButtonText: {
    color: '#FFF',
    fontWeight: '700',
    fontSize: 12,
  },
  empty: {
    color: '#777',
    textAlign: 'center',
    marginTop: spacing.xl,
  },
});
