import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import QRCode from 'react-native-qrcode-svg';

import { Screen } from '@/components/Screen';
import { useOrders } from '@/contexts/OrderContext';
import { colors, radius, spacing } from '@/theme';

type Props = {
  navigation: any;
  route: {
    params: {
      orderId: string;
    };
  };
};

export function QRCodeScreen({ navigation, route }: Props) {
  const { getOrderById, updateOrderStatus } = useOrders();
  const order = getOrderById(route.params.orderId);

  if (!order) {
    return (
      <Screen>
        <View style={styles.center}>
          <Text style={styles.title}>Order tidak ditemukan</Text>
        </View>
      </Screen>
    );
  }

  if (order.status !== 'ready') {
    return (
      <Screen>
        <View style={styles.centerCard}>
          <Text style={styles.title}>QR belum tersedia</Text>
          <Text style={styles.sub}>QR Code hanya muncul ketika status pesanan READY.</Text>
        </View>
      </Screen>
    );
  }

  const completeOrder = async () => {
    await updateOrderStatus(order.id, 'completed');
    navigation.navigate('History');
  };

  return (
    <Screen>
      <View style={styles.centerCard}>
        <Text style={styles.title}>Claim Your Meal</Text>
        <Text style={styles.sub}>{order.foodName}</Text>

        <View style={styles.qrWrap}>
          <QRCode value={order.claimCode} size={210} color="#111" backgroundColor="#FFF" />
        </View>

        <Text style={styles.code}>{order.claimCode}</Text>

        <TouchableOpacity style={styles.primaryButton} onPress={completeOrder}>
          <Text style={styles.primaryButtonText}>Tandai Sudah Diambil</Text>
        </TouchableOpacity>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  centerCard: {
    marginTop: spacing.xl,
    backgroundColor: '#FFF',
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: '#E8E8E8',
    padding: spacing.lg,
    alignItems: 'center',
  },
  title: {
    color: '#111',
    fontWeight: '900',
    fontSize: 28,
    textAlign: 'center',
  },
  sub: {
    marginTop: spacing.sm,
    color: '#666',
    textAlign: 'center',
  },
  qrWrap: {
    marginTop: spacing.lg,
    padding: spacing.md,
    borderRadius: radius.md,
    backgroundColor: '#FFF',
    borderWidth: 1,
    borderColor: '#DDD',
  },
  code: {
    marginTop: spacing.md,
    color: colors.primary,
    fontWeight: '900',
    fontSize: 20,
  },
  primaryButton: {
    marginTop: spacing.lg,
    width: '100%',
    backgroundColor: colors.primary,
    borderRadius: radius.sm,
    paddingVertical: 13,
    alignItems: 'center',
  },
  primaryButtonText: {
    color: '#FFF',
    fontWeight: '800',
  },
});
