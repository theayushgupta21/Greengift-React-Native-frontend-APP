import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { COLORS, SPACING, SIZES, TYPOGRAPHY, SHADOWS } from '../theme';
import { Header } from '../components/Header';
import { Card } from '../components/Card';
import { useStore } from '../store/useStore';

export default function NotificationsScreen() {
  const { notifications, markAsRead, markAllAsRead, language } = useStore();

  const translations = {
    en: {
      title: 'Notifications',
      markAll: 'Mark all as read',
      empty: 'No notifications yet.',
      orderType: 'Order Update',
      tipType: 'Gardening Tip',
      offerType: 'Offer',
      missionType: 'Mission Update',
    },
    hi: {
      title: 'सूचनाएं (Notifications)',
      markAll: 'सभी पढ़े गए चिह्नित करें',
      empty: 'अभी कोई सूचना नहीं है।',
      orderType: 'ऑर्डर अपडेट',
      tipType: 'बागवानी सलाह',
      offerType: 'ऑफ़र/सूट',
      missionType: 'मिशन अपडेट',
    },
  };

  const t = translations[language] || translations.en;

  const getIcon = (type: string) => {
    switch (type) {
      case 'tip':
        return { name: 'leaf', color: COLORS.primary };
      case 'offer':
        return { name: 'tag-outline', color: '#FF9800' };
      case 'mission':
        return { name: 'tree', color: COLORS.primary };
      case 'order':
      default:
        return { name: 'package-variant-closed', color: '#3F51B5' };
    }
  };

  const getLabel = (type: string) => {
    switch (type) {
      case 'tip':
        return t.tipType;
      case 'offer':
        return t.offerType;
      case 'mission':
        return t.missionType;
      case 'order':
      default:
        return t.orderType;
    }
  };

  return (
    <View style={styles.container}>
      <Header title={t.title} showBack={true} />

      {/* Mark All read bar */}
      {notifications.some(n => !n.read) && (
        <View style={styles.actionHeader}>
          <TouchableOpacity onPress={markAllAsRead} style={styles.markAllBtn}>
            <MaterialCommunityIcons name="check-all" size={16} color={COLORS.primary} />
            <Text style={styles.markAllText}>{t.markAll}</Text>
          </TouchableOpacity>
        </View>
      )}

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {notifications.length === 0 ? (
          <View style={styles.emptyContainer}>
            <MaterialCommunityIcons name="bell-off-outline" size={60} color={COLORS.textSecondary} />
            <Text style={styles.emptyText}>{t.empty}</Text>
          </View>
        ) : (
          <View style={styles.listContainer}>
            {notifications.map(item => {
              const icon = getIcon(item.type);
              return (
                <TouchableOpacity
                  key={item.id}
                  onPress={() => markAsRead(item.id)}
                  style={[
                    styles.notificationCard,
                    !item.read && styles.notificationUnread,
                    SHADOWS.light,
                  ]}
                  activeOpacity={0.8}
                >
                  {/* Left Icon */}
                  <View style={[styles.iconCircle, { backgroundColor: `${icon.color}15` }]}>
                    <MaterialCommunityIcons name={icon.name as any} size={20} color={icon.color} />
                  </View>

                  {/* Body Content */}
                  <View style={styles.cardDetails}>
                    <View style={styles.titleRow}>
                      <Text style={[styles.typeText, { color: icon.color }]}>
                        {getLabel(item.type).toUpperCase()}
                      </Text>
                      <Text style={styles.dateText}>{item.date}</Text>
                    </View>
                    <Text style={[styles.titleText, !item.read && styles.titleUnread]}>
                      {item.title}
                    </Text>
                    <Text style={styles.messageText}>{item.message}</Text>
                  </View>

                  {/* Unread blue dot */}
                  {!item.read && <View style={styles.unreadDot} />}
                </TouchableOpacity>
              );
            })}
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  actionHeader: {
    backgroundColor: COLORS.white,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderBottomWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'flex-end',
  },
  markAllBtn: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  markAllText: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.primary,
    marginLeft: 6,
  },
  scrollContent: {
    paddingBottom: SPACING.xl,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: SPACING.xl,
    paddingTop: 120,
  },
  emptyText: {
    ...TYPOGRAPHY.h3,
    fontSize: 15,
    color: COLORS.textSecondary,
    marginTop: SPACING.md,
  },
  listContainer: {
    padding: SPACING.md,
  },
  notificationCard: {
    flexDirection: 'row',
    backgroundColor: COLORS.card,
    borderRadius: SIZES.radiusMd,
    padding: SPACING.md,
    marginBottom: SPACING.sm,
    borderWidth: 1.2,
    borderColor: COLORS.border,
    position: 'relative',
    alignItems: 'center',
  },
  notificationUnread: {
    borderColor: COLORS.secondary,
    backgroundColor: '#F7FAF6',
  },
  iconCircle: {
    width: 42,
    height: 42,
    borderRadius: 21,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SPACING.md,
  },
  cardDetails: {
    flex: 1,
  },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  typeText: {
    fontSize: 9,
    fontWeight: 'bold',
  },
  dateText: {
    fontSize: 10,
    color: COLORS.textSecondary,
  },
  titleText: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.text,
    marginTop: 2,
  },
  titleUnread: {
    fontWeight: 'bold',
  },
  messageText: {
    fontSize: 12,
    color: COLORS.textSecondary,
    lineHeight: 17,
    marginTop: 4,
  },
  unreadDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#2196F3',
    position: 'absolute',
    top: SPACING.md,
    right: SPACING.sm,
  },
});
