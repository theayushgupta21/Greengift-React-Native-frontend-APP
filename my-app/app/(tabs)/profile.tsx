import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Switch,
  TextInput,
  Alert,
} from 'react-native';
import { Image } from 'expo-image';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { COLORS, SPACING, SIZES, TYPOGRAPHY, SHADOWS } from '../../theme';
import { Header } from '../../components/Header';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';
import { Input } from '../../components/Input';
import { useStore } from '../../store/useStore';

export default function ProfileScreen() {
  const {
    language,
    setLanguage,
    theme,
    toggleTheme,
    user,
    addAddress,
    removeAddress,
    orders,
  } = useStore();

  const [activeSection, setActiveSection] = useState<'orders' | 'addresses' | 'settings'>('orders');

  // Address Form State
  const [showAddressForm, setShowAddressForm] = useState(false);
  const [label, setLabel] = useState('');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [addressLine, setAddressLine] = useState('');
  const [city, setCity] = useState('');
  const [pincode, setPincode] = useState('');

  const translations = {
    en: {
      ordersTab: 'My Orders 🛍️',
      addressTab: 'Addresses 🏠',
      settingsTab: 'Settings ⚙️',
      ordersTitle: 'Order History',
      noOrders: 'You have not placed any orders yet.',
      addAddressBtn: '+ Add New Address',
      saveAddressBtn: 'Save Address',
      cancelBtn: 'Cancel',
      languageLabel: 'Select Language',
      themeLabel: 'App Theme (Dark Mode)',
      supportLabel: 'Help & Support',
      supportText: 'Got questions? Contact our green helpline.',
      whatsappHelp: 'WhatsApp Support',
      callHelp: 'Call Nursery Helpline',
      logout: 'Log Out',
      addLabel: 'Address Type (e.g. Home, Work)',
      addName: 'Full Name',
      addPhone: 'Phone Number',
      addAddr: 'Street Address',
      addCity: 'City & State',
      addPin: 'Pincode',
      ecoStatsTitle: 'Your Environmental Score',
      treesPlanted: 'Trees Planted',
      carbonOffset: 'Carbon Saved',
      badgesCount: 'Badges Earned',
    },
    hi: {
      ordersTab: 'मेरे ऑर्डर्स 🛍️',
      addressTab: 'पते (पत्ता) 🏠',
      settingsTab: 'सेटिंग्स ⚙️',
      ordersTitle: 'ऑर्डर इतिहास',
      noOrders: 'आपने अभी तक कोई ऑर्डर नहीं दिया है।',
      addAddressBtn: '+ नया पता जोड़ें',
      saveAddressBtn: 'पता सहेजें',
      cancelBtn: 'रद्द करें',
      languageLabel: 'भाषा चुनें (Language)',
      themeLabel: 'ऐप थीम (डार्क मोड)',
      supportLabel: 'सहायता और संपर्क',
      supportText: 'कोई प्रश्न है? हमारी ग्रीन हेल्पलाइन पर संपर्क करें।',
      whatsappHelp: 'व्हाट्सएप सहायता',
      callHelp: 'हेल्पलाइन कॉल करें',
      logout: 'लॉग आउट',
      addLabel: 'पते का नाम (उदा. घर, ऑफिस)',
      addName: 'पूरा नाम',
      addPhone: 'फ़ोन नंबर',
      addAddr: 'गली / मकान नंबर / क्षेत्र',
      addCity: 'शहर और राज्य',
      addPin: 'पिनकोड',
      ecoStatsTitle: 'आपका पर्यावरणीय स्कोर',
      treesPlanted: 'लगाए गए पेड़',
      carbonOffset: 'कार्बन की बचत',
      badgesCount: 'अर्जित बैज',
    },
  };

  const t = translations[language] || translations.en;

  const handleSaveAddress = () => {
    if (!label || !fullName || !phone || !addressLine || !city || !pincode) {
      Alert.alert(
        language === 'hi' ? 'त्रुटि' : 'Error',
        language === 'hi' ? 'कृपया सभी फ़ील्ड भरें।' : 'Please fill all the fields.'
      );
      return;
    }
    addAddress({
      label,
      fullName,
      phone,
      addressLine,
      city,
      pincode,
    });
    // Clear Form
    setLabel('');
    setFullName('');
    setPhone('');
    setAddressLine('');
    setCity('');
    setPincode('');
    setShowAddressForm(false);
    Alert.alert(
      language === 'hi' ? 'सफल' : 'Success',
      language === 'hi' ? 'नया पता सफलतापूर्वक जोड़ दिया गया है।' : 'New address added successfully.'
    );
  };

  const handleCallSupport = () => {
    Alert.alert(
      language === 'hi' ? 'हेल्पलाइन कॉल' : 'Nursery Helpline',
      language === 'hi' ? 'कॉलिंग: +91 98765 43210' : 'Calling: +91 98765 43210'
    );
  };

  const handleLogout = () => {
    Alert.alert(
      language === 'hi' ? 'लॉग आउट' : 'Log Out',
      language === 'hi' ? 'यह एक डेमो ऐप है। लॉग आउट करने की आवश्यकता नहीं है!' : 'This is a demo application. No need to log out!'
    );
  };

  return (
    <View style={styles.container}>
      <Header title="My Profile" />

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* User Card Header */}
        <View style={styles.profileHeader}>
          <Image source={{ uri: user.avatar }} style={styles.avatar} />
          <View style={styles.userMetadata}>
            <Text style={styles.userName}>{user.name}</Text>
            <Text style={styles.userPhone}>{user.phone}</Text>
            <Text style={styles.userEmail}>{user.email}</Text>
          </View>
        </View>

        {/* Environmental impact stats */}
        <View style={[styles.statsCard, SHADOWS.medium]}>
          <Text style={styles.statsCardTitle}>{t.ecoStatsTitle}</Text>
          <View style={styles.statsRow}>
            <View style={styles.statBox}>
              <MaterialCommunityIcons name="tree" size={24} color={COLORS.primary} />
              <Text style={styles.statVal}>{user.treesPlanted}</Text>
              <Text style={styles.statLbl}>{t.treesPlanted}</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statBox}>
              <MaterialCommunityIcons name="leaf" size={24} color="#FFC857" />
              <Text style={styles.statVal}>{user.carbonSavedKg} kg</Text>
              <Text style={styles.statLbl}>{t.carbonOffset}</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statBox}>
              <MaterialCommunityIcons name="medal-outline" size={24} color="#3F51B5" />
              <Text style={styles.statVal}>{user.badges.length}</Text>
              <Text style={styles.statLbl}>{t.badgesCount}</Text>
            </View>
          </View>
        </View>

        {/* Sub Navigation Segment Selector */}
        <View style={styles.subNavbar}>
          <TouchableOpacity
            style={[styles.subNavTab, activeSection === 'orders' && styles.subNavTabActive]}
            onPress={() => setActiveSection('orders')}
          >
            <Text style={[styles.subNavText, activeSection === 'orders' && styles.subNavTextActive]}>
              {t.ordersTab}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.subNavTab, activeSection === 'addresses' && styles.subNavTabActive]}
            onPress={() => setActiveSection('addresses')}
          >
            <Text style={[styles.subNavText, activeSection === 'addresses' && styles.subNavTextActive]}>
              {t.addressTab}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.subNavTab, activeSection === 'settings' && styles.subNavTabActive]}
            onPress={() => setActiveSection('settings')}
          >
            <Text style={[styles.subNavText, activeSection === 'settings' && styles.subNavTextActive]}>
              {t.settingsTab}
            </Text>
          </TouchableOpacity>
        </View>

        {/* SECTION: ORDERS */}
        {activeSection === 'orders' && (
          <View style={styles.sectionBody}>
            <Text style={styles.sectionTitle}>{t.ordersTitle}</Text>
            {orders.length === 0 ? (
              <View style={styles.emptyBox}>
                <MaterialCommunityIcons name="basket-outline" size={48} color={COLORS.textSecondary} />
                <Text style={styles.emptyText}>{t.noOrders}</Text>
              </View>
            ) : (
              orders.map(order => (
                <Card key={order.id} style={styles.orderCard} bordered>
                  <View style={styles.orderHeaderRow}>
                    <Text style={styles.orderId}>{order.id}</Text>
                    <View style={styles.orderStatusBadge}>
                      <Text style={styles.orderStatusText}>{order.status.toUpperCase()}</Text>
                    </View>
                  </View>
                  <Text style={styles.orderDate}>Date: {order.date}</Text>

                  {/* Order items list */}
                  <View style={styles.orderItemsList}>
                    {order.items.map((item, idx) => (
                      <View key={idx} style={styles.orderItemRow}>
                        <Text style={styles.orderItemName} numberOfLines={1}>
                          • {item.product.name}
                        </Text>
                        <Text style={styles.orderItemQty}>
                          x{item.quantity} (₹{item.product.price * item.quantity})
                        </Text>
                      </View>
                    ))}
                  </View>

                  <View style={styles.orderFooterRow}>
                    <View style={styles.orderImpactBadge}>
                      <MaterialCommunityIcons name="tree" size={14} color={COLORS.primary} />
                      <Text style={styles.orderImpactText}>+{order.ecoImpactPoints} Eco Pts</Text>
                    </View>
                    <Text style={styles.orderTotal}>Total: ₹{order.totalAmount}</Text>
                  </View>
                </Card>
              ))
            )}
          </View>
        )}

        {/* SECTION: ADDRESSES */}
        {activeSection === 'addresses' && (
          <View style={styles.sectionBody}>
            {showAddressForm ? (
              <View style={styles.addressForm}>
                <Text style={styles.formTitle}>New Delivery Address</Text>
                <Input label={t.addLabel} placeholder="e.g. Home, Work" value={label} onChangeText={setLabel} />
                <Input label={t.addName} placeholder="Recipient Name" value={fullName} onChangeText={setFullName} />
                <Input label={t.addPhone} placeholder="10-digit Mobile Number" keyboardType="numeric" value={phone} onChangeText={setPhone} />
                <Input label={t.addAddr} placeholder="Flat, House no, Building, Area" value={addressLine} onChangeText={setAddressLine} />
                <Input label={t.addCity} placeholder="City, State" value={city} onChangeText={setCity} />
                <Input label={t.addPin} placeholder="6-digit Pincode" keyboardType="numeric" value={pincode} onChangeText={setPincode} />

                <View style={styles.formButtons}>
                  <TouchableOpacity
                    style={[styles.formBtn, styles.cancelBtn]}
                    onPress={() => setShowAddressForm(false)}
                  >
                    <Text style={styles.cancelBtnText}>{t.cancelBtn}</Text>
                  </TouchableOpacity>

                  <TouchableOpacity style={[styles.formBtn, styles.saveBtn]} onPress={handleSaveAddress}>
                    <Text style={styles.saveBtnText}>{t.saveAddressBtn}</Text>
                  </TouchableOpacity>
                </View>
              </View>
            ) : (
              <>
                {user.savedAddresses.map(addr => (
                  <Card key={addr.id} style={styles.addressCard} bordered>
                    <View style={styles.addressHeaderRow}>
                      <View style={styles.addressLabelBadge}>
                        <Text style={styles.addressLabelText}>{addr.label}</Text>
                      </View>
                      <TouchableOpacity
                        onPress={() => removeAddress(addr.id)}
                        hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                      >
                        <MaterialCommunityIcons name="delete-outline" size={20} color={COLORS.error} />
                      </TouchableOpacity>
                    </View>

                    <Text style={styles.addressName}>{addr.fullName}</Text>
                    <Text style={styles.addressDetails}>{addr.addressLine}</Text>
                    <Text style={styles.addressDetails}>
                      {addr.city} - {addr.pincode}
                    </Text>
                    <Text style={styles.addressPhone}>📞 {addr.phone}</Text>
                  </Card>
                ))}

                <TouchableOpacity
                  style={[styles.addAddressDashedBtn]}
                  onPress={() => setShowAddressForm(true)}
                >
                  <Text style={styles.addAddressDashedText}>{t.addAddressBtn}</Text>
                </TouchableOpacity>
              </>
            )}
          </View>
        )}

        {/* SECTION: SETTINGS */}
        {activeSection === 'settings' && (
          <View style={styles.sectionBody}>
            {/* Language Selection Card */}
            <Card style={styles.settingsGroupCard} bordered>
              <Text style={styles.settingGroupTitle}>{t.languageLabel}</Text>
              <View style={styles.languageToggleContainer}>
                <TouchableOpacity
                  style={[styles.langChoiceBtn, language === 'en' && styles.langChoiceActive]}
                  onPress={() => setLanguage('en')}
                >
                  <Text style={[styles.langChoiceText, language === 'en' && styles.langChoiceTextActive]}>
                    English (अंग्रेजी)
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[styles.langChoiceBtn, language === 'hi' && styles.langChoiceActive]}
                  onPress={() => setLanguage('hi')}
                >
                  <Text style={[styles.langChoiceText, language === 'hi' && styles.langChoiceTextActive]}>
                    हिन्दी (Hindi)
                  </Text>
                </TouchableOpacity>
              </View>
            </Card>

            {/* Theme Toggle Card */}
            <Card style={styles.settingsGroupCard} bordered>
              <View style={styles.settingRow}>
                <View>
                  <Text style={styles.settingTitle}>{t.themeLabel}</Text>
                  <Text style={styles.settingDesc}>Toggle light or dark styling</Text>
                </View>
                <Switch
                  value={theme === 'dark'}
                  onValueChange={toggleTheme}
                  trackColor={{ false: COLORS.border, true: COLORS.secondary }}
                  thumbColor={theme === 'dark' ? COLORS.primary : COLORS.white}
                />
              </View>
            </Card>

            {/* Helpline Support Card */}
            <Card style={styles.settingsGroupCard} bordered>
              <Text style={styles.settingGroupTitle}>{t.supportLabel}</Text>
              <Text style={styles.settingDesc}>{t.supportText}</Text>
              <View style={styles.supportButtonsRow}>
                <TouchableOpacity
                  style={[styles.supportBtn, { backgroundColor: '#25D366' }]}
                  onPress={() => Alert.alert('WhatsApp Chat', 'Opening support chat...')}
                >
                  <MaterialCommunityIcons name="whatsapp" size={20} color={COLORS.white} />
                  <Text style={styles.supportBtnText}>{t.whatsappHelp}</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[styles.supportBtn, { backgroundColor: COLORS.primary }]}
                  onPress={handleCallSupport}
                >
                  <MaterialCommunityIcons name="phone-outline" size={20} color={COLORS.white} />
                  <Text style={styles.supportBtnText}>{t.callHelp}</Text>
                </TouchableOpacity>
              </View>
            </Card>

            <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
              <MaterialCommunityIcons name="logout" size={20} color={COLORS.error} />
              <Text style={styles.logoutText}>{t.logout}</Text>
            </TouchableOpacity>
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
  scrollContent: {
    paddingBottom: SPACING.xl,
  },
  profileHeader: {
    backgroundColor: COLORS.white,
    padding: SPACING.md,
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomLeftRadius: SIZES.radiusLg,
    borderBottomRightRadius: SIZES.radiusLg,
    borderBottomWidth: 1,
    borderColor: COLORS.border,
  },
  avatar: {
    width: 66,
    height: 66,
    borderRadius: 33,
  },
  userMetadata: {
    marginLeft: SPACING.md,
    flex: 1,
  },
  userName: {
    ...TYPOGRAPHY.h2,
    fontSize: 20,
    color: COLORS.text,
  },
  userPhone: {
    fontSize: 13,
    color: COLORS.textSecondary,
    fontWeight: '500',
    marginTop: 2,
  },
  userEmail: {
    fontSize: 12,
    color: COLORS.textSecondary,
  },
  statsCard: {
    backgroundColor: COLORS.card,
    margin: SPACING.md,
    borderRadius: SIZES.radiusLg,
    padding: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  statsCardTitle: {
    ...TYPOGRAPHY.h3,
    fontSize: 14,
    color: COLORS.text,
    textAlign: 'center',
    marginBottom: SPACING.md,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  statBox: {
    flex: 1,
    alignItems: 'center',
  },
  statVal: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.text,
    marginTop: SPACING.xs,
  },
  statLbl: {
    ...TYPOGRAPHY.caption,
    fontSize: 10,
    color: COLORS.textSecondary,
    marginTop: 2,
    textAlign: 'center',
  },
  statDivider: {
    width: 1,
    height: 40,
    backgroundColor: COLORS.border,
  },
  subNavbar: {
    flexDirection: 'row',
    borderBottomWidth: 1.5,
    borderColor: COLORS.border,
    backgroundColor: COLORS.white,
    paddingHorizontal: SPACING.md,
  },
  subNavTab: {
    paddingVertical: SPACING.md,
    marginRight: SPACING.lg,
    borderBottomWidth: 3,
    borderBottomColor: 'transparent',
  },
  subNavTabActive: {
    borderBottomColor: COLORS.primary,
  },
  subNavText: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.textSecondary,
  },
  subNavTextActive: {
    color: COLORS.primary,
    fontWeight: 'bold',
  },
  sectionBody: {
    padding: SPACING.md,
  },
  sectionTitle: {
    ...TYPOGRAPHY.h3,
    color: COLORS.text,
    marginBottom: SPACING.md,
  },
  emptyBox: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: SPACING.xl,
  },
  emptyText: {
    ...TYPOGRAPHY.bodySecondary,
    marginTop: SPACING.sm,
    fontSize: 14,
  },
  orderCard: {
    marginBottom: SPACING.md,
    borderRadius: SIZES.radiusMd,
  },
  orderHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  orderId: {
    fontSize: 13,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  orderStatusBadge: {
    backgroundColor: COLORS.primaryLight,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4,
  },
  orderStatusText: {
    fontSize: 9,
    fontWeight: 'bold',
    color: COLORS.primary,
  },
  orderDate: {
    fontSize: 11,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  orderItemsList: {
    marginTop: SPACING.sm,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: COLORS.border,
    paddingVertical: SPACING.xs,
  },
  orderItemRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 3,
  },
  orderItemName: {
    fontSize: 12,
    color: COLORS.text,
    flex: 1,
  },
  orderItemQty: {
    fontSize: 12,
    color: COLORS.textSecondary,
    fontWeight: '600',
  },
  orderFooterRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: SPACING.sm,
  },
  orderImpactBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E8F5E9',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  orderImpactText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: COLORS.primary,
    marginLeft: 3,
  },
  orderTotal: {
    fontSize: 14,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  addressCard: {
    marginBottom: SPACING.md,
    borderRadius: SIZES.radiusMd,
  },
  addressHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.sm,
  },
  addressLabelBadge: {
    backgroundColor: '#ECEFF1',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  addressLabelText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  addressName: {
    fontSize: 14,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  addressDetails: {
    fontSize: 13,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  addressPhone: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.text,
    marginTop: SPACING.xs,
  },
  addAddressDashedBtn: {
    borderWidth: 1.5,
    borderStyle: 'dashed',
    borderColor: COLORS.primary,
    borderRadius: SIZES.radiusMd,
    paddingVertical: SPACING.md,
    alignItems: 'center',
    backgroundColor: COLORS.white,
    marginTop: SPACING.xs,
  },
  addAddressDashedText: {
    color: COLORS.primary,
    fontWeight: 'bold',
    fontSize: 14,
  },
  addressForm: {
    backgroundColor: COLORS.card,
    borderRadius: SIZES.radiusLg,
    padding: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  formTitle: {
    ...TYPOGRAPHY.h3,
    fontSize: 16,
    color: COLORS.primary,
    marginBottom: SPACING.md,
  },
  formButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: SPACING.md,
  },
  formBtn: {
    flex: 1,
    paddingVertical: SPACING.sm + 2,
    borderRadius: SIZES.radiusMd,
    alignItems: 'center',
  },
  cancelBtn: {
    backgroundColor: '#F5F5F5',
    marginRight: SPACING.sm,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  cancelBtnText: {
    color: COLORS.textSecondary,
    fontWeight: 'bold',
  },
  saveBtn: {
    backgroundColor: COLORS.primary,
  },
  saveBtnText: {
    color: COLORS.white,
    fontWeight: 'bold',
  },
  settingsGroupCard: {
    marginBottom: SPACING.md,
    borderRadius: SIZES.radiusMd,
  },
  settingGroupTitle: {
    ...TYPOGRAPHY.h3,
    fontSize: 14,
    color: COLORS.text,
    marginBottom: SPACING.xs,
  },
  languageToggleContainer: {
    flexDirection: 'row',
    marginTop: SPACING.sm,
  },
  langChoiceBtn: {
    flex: 1,
    paddingVertical: SPACING.sm,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: SIZES.radiusSm,
    alignItems: 'center',
    marginRight: SPACING.xs,
    backgroundColor: COLORS.white,
  },
  langChoiceActive: {
    backgroundColor: COLORS.primaryLight,
    borderColor: COLORS.primary,
  },
  langChoiceText: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.textSecondary,
  },
  langChoiceTextActive: {
    color: COLORS.primary,
  },
  settingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  settingTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  settingDesc: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  supportButtonsRow: {
    flexDirection: 'row',
    marginTop: SPACING.md,
  },
  supportBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: SPACING.sm + 2,
    borderRadius: SIZES.radiusMd,
    marginRight: SPACING.xs,
  },
  supportBtnText: {
    color: COLORS.white,
    fontWeight: 'bold',
    fontSize: 12,
    marginLeft: 6,
  },
  logoutBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFEBEE',
    paddingVertical: SPACING.md,
    borderRadius: SIZES.radiusMd,
    borderWidth: 1,
    borderColor: '#FFCDD2',
    marginTop: SPACING.lg,
  },
  logoutText: {
    color: COLORS.error,
    fontWeight: 'bold',
    fontSize: 14,
    marginLeft: SPACING.sm,
  },
});
