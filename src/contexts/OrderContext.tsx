import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

import { useAuth } from '@/contexts/AuthContext';
import type { MealOrder, OrderStatus } from '@/types';

type CreateOrderInput = {
  foodId: string;
  foodName: string;
  priceLabel: string;
  initialStatus: OrderStatus;
};

type OrderContextValue = {
  orders: MealOrder[];
  loadingOrders: boolean;
  createOrder: (input: CreateOrderInput) => Promise<MealOrder>;
  findOrderByFoodId: (foodId: string) => MealOrder | undefined;
  getOrderById: (orderId: string) => MealOrder | undefined;
  updateOrderStatus: (orderId: string, status: OrderStatus) => Promise<void>;
  deleteOrder: (orderId: string) => Promise<void>;
};

const OrderContext = createContext<OrderContextValue | undefined>(undefined);

function sessionOrderKey(userId: string) {
  return `zerobite.orders.${userId}`;
}

function makeClaimCode(foodId: string) {
  const token = Math.random().toString(36).slice(2, 8).toUpperCase();
  return `ZB-${foodId.slice(-4).toUpperCase()}-${token}`;
}

export function OrderProvider({ children }: { children: React.ReactNode }) {
  const { user } = useAuth();
  const [orders, setOrders] = useState<MealOrder[]>([]);
  const [loadingOrders, setLoadingOrders] = useState(true);

  useEffect(() => {
    let mounted = true;

    (async () => {
      if (!user?._id) {
        if (mounted) {
          setOrders([]);
          setLoadingOrders(false);
        }
        return;
      }

      setLoadingOrders(true);
      try {
        const stored = await AsyncStorage.getItem(sessionOrderKey(user._id));
        const parsed = stored ? (JSON.parse(stored) as MealOrder[]) : [];
        if (mounted) {
          setOrders(parsed.sort((a, b) => b.createdAt - a.createdAt));
        }
      } catch {
        if (mounted) {
          setOrders([]);
        }
      } finally {
        if (mounted) {
          setLoadingOrders(false);
        }
      }
    })();

    return () => {
      mounted = false;
    };
  }, [user?._id]);

  const persist = useCallback(async (nextOrders: MealOrder[]) => {
    setOrders(nextOrders);
    if (user?._id) {
      await AsyncStorage.setItem(sessionOrderKey(user._id), JSON.stringify(nextOrders));
    }
  }, [user?._id]);

  const createOrder = useCallback(async (input: CreateOrderInput) => {
    const existing = orders.find((order) => order.foodId === input.foodId && order.status !== 'completed');
    if (existing) {
      return existing;
    }

    const nextOrder: MealOrder = {
      id: `order-${Date.now()}`,
      foodId: input.foodId,
      foodName: input.foodName,
      priceLabel: input.priceLabel,
      status: input.initialStatus,
      claimCode: makeClaimCode(input.foodId),
      createdAt: Date.now(),
    };

    const nextOrders = [nextOrder, ...orders];
    await persist(nextOrders);
    return nextOrder;
  }, [orders, persist]);

  const getOrderById = useCallback((orderId: string) => {
    return orders.find((order) => order.id === orderId);
  }, [orders]);

  const findOrderByFoodId = useCallback((foodId: string) => {
    return orders.find((order) => order.foodId === foodId && order.status !== 'completed');
  }, [orders]);

  const updateOrderStatus = useCallback(async (orderId: string, status: OrderStatus) => {
    const nextOrders = orders.map((order) => (order.id === orderId ? { ...order, status } : order));
    await persist(nextOrders);
  }, [orders, persist]);

  const deleteOrder = useCallback(async (orderId: string) => {
    const nextOrders = orders.filter((order) => order.id !== orderId);
    await persist(nextOrders);
  }, [orders, persist]);

  const value = useMemo(
    () => ({
      orders,
      loadingOrders,
      createOrder,
      findOrderByFoodId,
      getOrderById,
      updateOrderStatus,
      deleteOrder,
    }),
    [orders, loadingOrders, createOrder, findOrderByFoodId, getOrderById, updateOrderStatus, deleteOrder],
  );

  return <OrderContext.Provider value={value}>{children}</OrderContext.Provider>;
}

export function useOrders() {
  const context = useContext(OrderContext);
  if (!context) {
    throw new Error('useOrders must be used within OrderProvider');
  }
  return context;
}
