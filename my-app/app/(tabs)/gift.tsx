import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  FlatList,
  TextInput,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Image } from 'expo-image';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { COLORS, SPACING, SIZES, TYPOGRAPHY, SHADOWS } from '../../theme';
import { Header } from '../../components/Header';
import { ProductCard } from '../../components/ProductCard';
import { Button } from '../../components/Button';
import { useStore } from '../../store/useStore';
import { MOCK_PRODUCTS } from '../../data/mockData';
import { Product } from '../../types';

export default function GiftScreen() {
  const router = useRouter();
  const { language, addToCart } = useStore();
  const [selectedTab, setSelectedTab] = useState<string>('all');

  // Customization States
  const [customMsg, setCustomMsg] = useState('');
  const [wrapStyle, setWrapStyle] = useState<'coir' | 'jute' | 'paper'>('coir');
  const [cardType, setCardType] = useState<'printed' | 'digital'>('printed');

  const translations = {
    en: {
      title: 'Eco Gift Market',
      subtitle: 'Surprise your loved ones with sustainable, breathing gifts 🎁',
      all: 'All Gifts',
      birthday: 'Birthday',
      wedding: 'Wedding',
      corporate: 'Corporate',
      festival: 'Festival',
      customizerTitle: 'Custom Eco Gift Builder ✨',
      customizerSubtitle: 'Customize wrapping & message for any gift pack below:',
      labelMessage: 'Gift Message (Write on Card)',
      messagePlaceholder: 'e.g. Happy Birthday Dad! Keep growing and shining. Love, Rajesh',
      labelWrap: 'Select Eco Wrapping Style',
      wrapCoir: 'Coco Coir Basket (Biodegradable)',
      wrapJute: 'Luxury Jute Sack (Reusable)',
      wrapPaper: 'Seed-Paper Wrap (Planted later)',
      labelCard: 'Greeting Card Format',
      cardPrinted: 'Printed Seed-Paper Card (+₹30)',
      cardDigital: 'Free Digital E-Card',
      customCta: 'Add Custom Gift Packaging',
      appliedText: 'Gift customization applied! Add any gift combo card to cart.',
    },
    hi: {
      title: 'ईको गिफ्ट मार्केट',
      subtitle: 'अपने प्रियजनों को सांस लेते हुए पर्यावरण-अनुकूल उपहार दें 🎁',
      all: 'सभी उपहार',
      birthday: 'जन्मदिन',
      wedding: 'शादी-विवाह',
      corporate: 'कॉर्पोरेट',
      festival: 'त्योहार',
      customizerTitle: 'कस्टम गिफ्ट बिल्डर ✨',
      customizerSubtitle: 'नीचे दिए गए उपहार पैकेट के लिए रैपिंग और संदेश चुनें:',
      labelMessage: 'उपहार संदेश (कार्ड पर लिखें)',
      messagePlaceholder: 'उदा. जन्मदिन मुबारक हो पिताजी! हमेशा मुस्कुराते रहें। स्नेहाधीन, राजेश',
      labelWrap: 'पर्यावरण-अनुकूल रैपिंग स्टाइल चुनें',
      wrapCoir: 'कोको कॉयर बास्केट (जैविक रूप से नष्ट होने योग्य)',
      wrapJute: 'लक्ज़री जूट बोरी (पुनः प्रयोज्य)',
      wrapPaper: 'सीड-पेपर रैप (बाद में लगाया जा सकता है)',
      labelCard: 'ग्रीटिंग कार्ड का प्रकार',
      cardPrinted: 'प्रिंटेड सीड-पेपर कार्ड (+₹30)',
      cardDigital: 'फ्री डिजिटल ई-कार्ड',
      customCta: 'कस्टम गिफ्ट पैकेजिंग जोड़ें',
      appliedText: 'उपहार अनुकूलन लागू किया गया! कोई भी गिफ्ट कॉम्बो कार्ट में जोड़ें।',
    },
  };

  const t = translations[language] || translations.en;

  const giftTabs = [
    { id: 'all', label: t.all, icon: 'gift' },
    { id: 'Birthday Gifts', label: t.birthday, icon: 'cake-variant' },
    { id: 'Wedding Gifts', label: t.wedding, icon: 'ring' },
    { id: 'Corporate Gifts', label: t.corporate, icon: 'briefcase' },
    { id: 'Festival Gifts', label: t.festival, icon: 'firework' },
  ];

  // Filters gifts by category/subCategory
  const giftProducts = MOCK_PRODUCTS.filter(p => {
    if (p.category !== 'gift') return false;
    if (selectedTab === 'all') return true;
    return p.subCategory === selectedTab;
  });

  const handleApplyCustomization = () => {
    if (!customMsg.trim()) {
      Alert.alert(
        language === 'hi' ? 'संदेश खाली है' : 'Message is empty',
        language === 'hi' ? 'कृपया कार्ड पर लिखने के लिए एक संदेश दर्ज करें।' : 'Please enter a message to write on the card.'
      );
      return;
    }
    Alert.alert(
      language === 'hi' ? 'अनुकूलन सहेजा गया!' : 'Customization Applied!',
      t.appliedText
    );
  };

  // Add customized package to cart
  const handleQuickGiftBuy = (product: Product) => {
    // Inject customization details into product description/specifications
    const customizedProduct = {
      ...product,
      name: `${product.name} (Custom Gift Pack)`,
      price: product.price + (cardType === 'printed' ? 30 : 0),
      specifications: {
        ...product.specifications,
        'Wrapping Style': wrapStyle === 'coir' ? 'Coco Coir' : wrapStyle === 'jute' ? 'Luxury Jute' : 'Seed-Paper',
        'Greeting Card': cardType === 'printed' ? 'Printed Seed-Paper' : 'Digital E-Card',
        'Gift Message': customMsg || 'Best Wishes!',
      }
    };
    addToCart(customizedProduct, 1);
    Alert.alert(
      language === 'hi' ? 'कार्ट में जोड़ा गया!' : 'Added to Cart!',
      language === 'hi' ? 'आपका कस्टमाइज्ड गिफ्ट कॉम्बो कार्ट में जोड़ दिया गया है।' : 'Your customized gift combo has been added to the cart.'
    );
  };

  return (
    <View style={styles.container}>
      <Header title="Eco Gifts" />

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* Intro */}
        <View style={styles.introSection}>
          <Text style={styles.titleText}>{t.title}</Text>
          <Text style={styles.subtitleText}>{t.subtitle}</Text>
        </View>

        {/* Gift Builder Panel */}
        <View style={[styles.customizerCard, SHADOWS.medium]}>
          <Text style={styles.customizerTitle}>{t.customizerTitle}</Text>
          <Text style={styles.customizerSubtitle}>{t.customizerSubtitle}</Text>

          {/* Message Input */}
          <View style={styles.fieldContainer}>
            <Text style={styles.fieldLabel}>{t.labelMessage}</Text>
            <TextInput
              style={styles.textArea}
              placeholder={t.messagePlaceholder}
              placeholderTextColor={COLORS.textSecondary}
              multiline
              numberOfLines={3}
              value={customMsg}
              onChangeText={setCustomMsg}
            />
          </View>

          {/* Wrapping Choice */}
          <View style={styles.fieldContainer}>
            <Text style={styles.fieldLabel}>{t.labelWrap}</Text>
            <View style={styles.radioGroup}>
              <TouchableOpacity
                onPress={() => setWrapStyle('coir')}
                style={[styles.radioItem, wrapStyle === 'coir' && styles.radioActive]}
              >
                <MaterialCommunityIcons
                  name={wrapStyle === 'coir' ? 'checkbox-marked-circle' : 'minus-circle-outline'}
                  size={18}
                  color={wrapStyle === 'coir' ? COLORS.primary : COLORS.textSecondary}
                />
                <Text style={[styles.radioText, wrapStyle === 'coir' && styles.radioTextActive]}>
                  {t.wrapCoir}
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => setWrapStyle('jute')}
                style={[styles.radioItem, wrapStyle === 'jute' && styles.radioActive]}
              >
                <MaterialCommunityIcons
                  name={wrapStyle === 'jute' ? 'checkbox-marked-circle' : 'minus-circle-outline'}
                  size={18}
                  color={wrapStyle === 'jute' ? COLORS.primary : COLORS.textSecondary}
                />
                <Text style={[styles.radioText, wrapStyle === 'jute' && styles.radioTextActive]}>
                  {t.wrapJute}
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => setWrapStyle('paper')}
                style={[styles.radioItem, wrapStyle === 'paper' && styles.radioActive]}
              >
                <MaterialCommunityIcons
                  name={wrapStyle === 'paper' ? 'checkbox-marked-circle' : 'minus-circle-outline'}
                  size={18}
                  color={wrapStyle === 'paper' ? COLORS.primary : COLORS.textSecondary}
                />
                <Text style={[styles.radioText, wrapStyle === 'paper' && styles.radioTextActive]}>
                  {t.wrapPaper}
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Greeting Card Choice */}
          <View style={styles.fieldContainer}>
            <Text style={styles.fieldLabel}>{t.labelCard}</Text>
            <View style={styles.row}>
              <TouchableOpacity
                onPress={() => setCardType('printed')}
                style={[styles.choiceChip, cardType === 'printed' && styles.choiceChipActive]}
              >
                <Text style={[styles.choiceText, cardType === 'printed' && styles.choiceTextActive]}>
                  {t.cardPrinted}
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => setCardType('digital')}
                style={[styles.choiceChip, cardType === 'digital' && styles.choiceChipActive]}
              >
                <Text style={[styles.choiceText, cardType === 'digital' && styles.choiceTextActive]}>
                  {t.cardDigital}
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          <Button title={t.customCta} onPress={handleApplyCustomization} variant="primary" size="medium" />
        </View>

        {/* Gift category selection chips */}
        <View style={styles.tabsWrapper}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.tabsScroll}>
            {giftTabs.map(tab => {
              const isSelected = selectedTab === tab.id;
              return (
                <TouchableOpacity
                  key={tab.id}
                  onPress={() => setSelectedTab(tab.id)}
                  style={[styles.tabChip, isSelected && styles.tabChipActive]}
                >
                  <MaterialCommunityIcons
                    name={tab.icon as any}
                    size={16}
                    color={isSelected ? COLORS.white : COLORS.primary}
                    style={styles.tabIcon}
                  />
                  <Text style={[styles.tabLabel, isSelected && styles.tabLabelActive]}>
                    {tab.label}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        </View>

        {/* Display Gifting packs */}
        <View style={styles.giftListContainer}>
          {giftProducts.map(item => (
            <View key={item.id} style={styles.giftProductWrapper}>
              <ProductCard product={item} horizontal={true} />
              
              {/* If customization is configured, show apply buttons */}
              <View style={styles.giftCardActionRow}>
                <TouchableOpacity
                  style={[styles.buyCustomBtn, SHADOWS.light]}
                  onPress={() => handleQuickGiftBuy(item)}
                >
                  <MaterialCommunityIcons name="gift-outline" size={16} color={COLORS.primary} />
                  <Text style={styles.buyCustomText}>
                    {language === 'hi' ? 'कस्टम रैपिंग के साथ खरीदें' : 'Buy with Custom wrapping'}
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          ))}
        </View>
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
  introSection: {
    padding: SPACING.md,
    backgroundColor: COLORS.white,
  },
  titleText: {
    ...TYPOGRAPHY.h1,
    color: COLORS.primary,
  },
  subtitleText: {
    ...TYPOGRAPHY.bodySecondary,
    fontSize: 14,
    marginTop: 4,
  },
  customizerCard: {
    backgroundColor: COLORS.card,
    margin: SPACING.md,
    padding: SPACING.md,
    borderRadius: SIZES.radiusLg,
    borderWidth: 1.5,
    borderColor: COLORS.secondary,
  },
  customizerTitle: {
    ...TYPOGRAPHY.h2,
    fontSize: 18,
    color: COLORS.primary,
  },
  customizerSubtitle: {
    ...TYPOGRAPHY.bodySecondary,
    fontSize: 12,
    marginBottom: SPACING.md,
  },
  fieldContainer: {
    marginBottom: SPACING.md,
  },
  fieldLabel: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 6,
  },
  textArea: {
    backgroundColor: COLORS.background,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    borderRadius: SIZES.radiusMd,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    height: 70,
    fontSize: 13,
    color: COLORS.text,
    textAlignVertical: 'top',
  },
  radioGroup: {
    marginTop: 2,
  },
  radioItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: SPACING.xs,
    paddingHorizontal: SPACING.sm,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: SIZES.radiusSm,
    marginBottom: SPACING.xs,
    backgroundColor: COLORS.white,
  },
  radioActive: {
    borderColor: COLORS.primary,
    backgroundColor: COLORS.primaryLight,
  },
  radioText: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginLeft: SPACING.sm,
    fontWeight: '500',
  },
  radioTextActive: {
    color: COLORS.primary,
    fontWeight: 'bold',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  choiceChip: {
    flex: 1,
    paddingVertical: SPACING.sm,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: SIZES.radiusSm,
    backgroundColor: COLORS.white,
    marginRight: SPACING.xs,
  },
  choiceChipActive: {
    backgroundColor: COLORS.primaryLight,
    borderColor: COLORS.primary,
  },
  choiceText: {
    fontSize: 11,
    fontWeight: '700',
    color: COLORS.textSecondary,
  },
  choiceTextActive: {
    color: COLORS.primary,
  },
  tabsWrapper: {
    backgroundColor: COLORS.white,
    paddingVertical: SPACING.sm,
    borderBottomWidth: 1,
    borderTopWidth: 1,
    borderColor: COLORS.border,
  },
  tabsScroll: {
    paddingHorizontal: SPACING.md,
  },
  tabChip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.xs + 2,
    borderRadius: SIZES.radiusMd,
    borderWidth: 1.5,
    borderColor: COLORS.secondary,
    marginRight: SPACING.sm,
    backgroundColor: COLORS.white,
  },
  tabChipActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  tabIcon: {
    marginRight: 4,
  },
  tabLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.primary,
  },
  tabLabelActive: {
    color: COLORS.white,
    fontWeight: 'bold',
  },
  giftListContainer: {
    padding: SPACING.md,
  },
  giftProductWrapper: {
    marginBottom: SPACING.md,
  },
  giftCardActionRow: {
    flexDirection: 'row',
    marginTop: -SPACING.sm, // connect with horizontal card closely
    marginBottom: SPACING.md,
    justifyContent: 'flex-end',
  },
  buyCustomBtn: {
    backgroundColor: COLORS.primaryLight,
    borderWidth: 1,
    borderColor: COLORS.primary,
    paddingVertical: SPACING.sm,
    paddingHorizontal: SPACING.md,
    borderBottomLeftRadius: SIZES.radiusMd,
    borderBottomRightRadius: SIZES.radiusMd,
    flexDirection: 'row',
    alignItems: 'center',
  },
  buyCustomText: {
    color: COLORS.primary,
    fontSize: 12,
    fontWeight: '700',
    marginLeft: 6,
  },
});
