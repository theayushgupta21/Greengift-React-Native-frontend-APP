import React, { useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  FlatList,
  Linking,
  Platform,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Image } from 'expo-image';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { COLORS, SPACING, SIZES, TYPOGRAPHY, SHADOWS } from '../../theme';
import { Header } from '../../components/Header';
import { ProductCard } from '../../components/ProductCard';
import { FAQAccordion } from '../../components/FAQAccordion';
import { useStore } from '../../store/useStore';
import { MOCK_PRODUCTS, MOCK_REVIEWS, MOCK_FAQS } from '../../data/mockData';

export default function HomeScreen() {
  const router = useRouter();
  const { language, user } = useStore();

  const translations = {
    en: {
      greeting: 'Hello, Rajesh! 👋',
      subGreeting: "Let's grow a greener India today.",
      searchPlaceholder: 'Search plants, pots, seeds, tools...',
      deals: "Today's Hot Deals 🔥",
      categories: 'Browse Categories 🛍️',
      popularPlants: 'Popular Plants 🌟',
      bestSellers: 'Best Sellers 🏆',
      giftCombos: 'Eco Gift Packs 🎁',
      missionTitle: 'Green India Mission 🌳',
      missionText: 'Every purchase plants a tree in drylands. Track your impact live!',
      impactSaved: 'Your Environmental Impact 🌍',
      carbonSaved: 'CO₂ Saved',
      treesPlanted: 'Trees Planted',
      seedBallsBought: 'Seed Balls Thrown',
      totalPlanted: 'Community Total: 14,842 Trees Planted',
      faqTitle: 'Frequently Asked Questions ❓',
      reviewTitle: 'Customer Love ⭐',
      orderWhatsApp: 'Quick Order via WhatsApp',
      whatsAppSubtitle: 'Tap to open, zero typing needed!',
      floatingSupport: 'WhatsApp Order',
      plantText: 'Plants',
      potText: 'Pots',
      seedText: 'Seeds',
      fertText: 'Fertilizers',
      toolText: 'Tools',
      giftText: 'Gifts',
    },
    hi: {
      greeting: 'नमस्ते, राजेश! 👋',
      subGreeting: 'आइए मिलकर भारत को हरा-भरा बनाएं।',
      searchPlaceholder: 'पौधे, गमले, बीज, खाद खोजें...',
      deals: 'आज के धमाकेदार ऑफर्स 🔥',
      categories: 'श्रेणियां चुनें 🛍️',
      popularPlants: 'लोकप्रिय पौधे 🌟',
      bestSellers: 'सबसे ज्यादा बिकने वाले 🏆',
      giftCombos: 'ईको गिफ्ट पैक्स 🎁',
      missionTitle: 'ग्रीन इंडिया मिशन 🌳',
      missionText: 'हर खरीद पर राजस्थान के बंजर इलाकों में एक पेड़ लगेगा!',
      impactSaved: 'आपका पर्यावरणीय प्रभाव 🌍',
      carbonSaved: 'बचाया गया CO₂',
      treesPlanted: 'लगाए गए पेड़',
      seedBallsBought: 'फेंके गए सीड बॉल',
      totalPlanted: 'समुदाय का कुल प्रभाव: 14,842 पेड़ लगाए गए',
      faqTitle: 'अक्सर पूछे जाने वाले प्रश्न ❓',
      reviewTitle: 'हमारे ग्राहकों के विचार ⭐',
      orderWhatsApp: 'व्हाट्सएप से तुरंत ऑर्डर करें',
      whatsAppSubtitle: 'क्लिक करें, बिना टाइप किए ऑर्डर भेजें!',
      floatingSupport: 'व्हाट्सएप ऑर्डर',
      plantText: 'पौधे',
      potText: 'गमले',
      seedText: 'बीज',
      fertText: 'खाद (फर्टिलाइजर)',
      toolText: 'उपकरण',
      giftText: 'गिफ्ट्स',
    },
  };

  const t = translations[language] || translations.en;

  const categories = [
    { id: 'plant', name: t.plantText, icon: 'sprout', color: '#E8F5E9' },
    { id: 'pot', name: t.potText, icon: 'flower-poppy', color: '#EFEBE9' },
    { id: 'seed', name: t.seedText, icon: 'seed-outline', color: '#FFF8E1' },
    { id: 'fertilizer', name: t.fertText, icon: 'bottle-tonic-organic', color: '#F3E5F5' },
    { id: 'tool', name: t.toolText, icon: 'shovel', color: '#ECEFF1' },
    { id: 'gift', name: t.giftText, icon: 'gift-outline', color: '#E1F5FE' },
  ];

  // Pick some items for home screen sections
  const deals = MOCK_PRODUCTS.filter(p => p.originalPrice > p.price).slice(0, 5);
  const popular = MOCK_PRODUCTS.filter(p => p.isPopular && p.category === 'plant').slice(0, 5);
  const bestSellers = MOCK_PRODUCTS.filter(p => p.isBestSeller).slice(0, 5);
  const gifts = MOCK_PRODUCTS.filter(p => p.category === 'gift').slice(0, 5);

  const handleCategoryPress = (categoryId: string) => {
    router.push({ pathname: '/(tabs)/shop', params: { category: categoryId } });
  };

  const handleWhatsAppOrder = () => {
    const message = language === 'hi' 
      ? 'नमस्ते ग्रीनगिफ्ट! मैं एक इको-फ्रेंडली पौधा ऑर्डर करना चाहता हूँ।'
      : 'Hello GreenGift! I would like to order eco-friendly plants.';
    const encoded = encodeURIComponent(message);
    Linking.openURL(`https://wa.me/919876543210?text=${encoded}`);
  };

  return (
    <View style={styles.container}>
      <Header showLocation={true} />

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* User Greeting & Search Box */}
        <View style={styles.heroSection}>
          <Text style={styles.greetingText}>{t.greeting}</Text>
          <Text style={styles.subGreetingText}>{t.subGreeting}</Text>

          <TouchableOpacity
            activeOpacity={0.9}
            onPress={() => router.push('/search')}
            style={[styles.searchBarContainer, SHADOWS.light]}
          >
            <MaterialCommunityIcons name="magnify" size={22} color={COLORS.textSecondary} />
            <Text style={styles.searchBarText}>{t.searchPlaceholder}</Text>
            <MaterialCommunityIcons name="microphone-outline" size={22} color={COLORS.primary} />
          </TouchableOpacity>
        </View>

        {/* Promo Hero Banner */}
        <TouchableOpacity
          activeOpacity={0.9}
          onPress={() => router.push('/(tabs)/gift')}
          style={[styles.promoBanner, SHADOWS.medium]}
        >
          <Image
            source={{ uri: 'https://images.unsplash.com/photo-1549490349-8643362247b5?w=600&auto=format&fit=crop' }}
            style={styles.bannerImage}
            contentFit="cover"
          />
          <View style={styles.bannerOverlay}>
            <View style={styles.bannerBadge}>
              <Text style={styles.bannerBadgeText}>MONSOON OFFER</Text>
            </View>
            <Text style={styles.bannerTitle}>Gift Green, Plant a Tree</Text>
            <Text style={styles.bannerSubtitle}>
              Get a FREE seed ball packet + plant a tree with every gift combo.
            </Text>
            <Text style={styles.bannerCta}>Explore Gift Combos →</Text>
          </View>
        </TouchableOpacity>

        {/* Categories Grid */}
        <View style={styles.sectionContainer}>
          <Text style={styles.sectionTitle}>{t.categories}</Text>
          <View style={styles.categoriesGrid}>
            {categories.map(cat => (
              <TouchableOpacity
                key={cat.id}
                onPress={() => handleCategoryPress(cat.id)}
                style={styles.categoryCard}
              >
                <View style={[styles.categoryIconCircle, { backgroundColor: cat.color }]}>
                  <MaterialCommunityIcons name={cat.icon as any} size={28} color={COLORS.text} />
                </View>
                <Text style={styles.categoryName} numberOfLines={1}>
                  {cat.name}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Today's Deals Section */}
        <View style={styles.sectionContainer}>
          <Text style={styles.sectionTitle}>{t.deals}</Text>
          <FlatList
            data={deals}
            horizontal
            showsHorizontalScrollIndicator={false}
            keyExtractor={item => item.id}
            renderItem={({ item }) => (
              <ProductCard product={item} style={styles.horizontalProductCard} />
            )}
            contentContainerStyle={styles.horizontalListPadding}
          />
        </View>

        {/* Green India Mission Tracker Banner */}
        <View style={[styles.missionBanner, SHADOWS.medium]}>
          <View style={styles.missionHeaderRow}>
            <MaterialCommunityIcons name="tree-outline" size={28} color={COLORS.white} />
            <Text style={styles.missionHeaderTitle}>{t.missionTitle}</Text>
          </View>
          <Text style={styles.missionSubtitle}>{t.missionText}</Text>

          {/* User Live Stats */}
          <View style={styles.statsCard}>
            <Text style={styles.statsTitle}>{t.impactSaved}</Text>
            <View style={styles.statsRow}>
              <View style={styles.statBox}>
                <Text style={styles.statNumber}>{user.carbonSavedKg} kg</Text>
                <Text style={styles.statLabel}>{t.carbonSaved}</Text>
              </View>
              <View style={styles.statDivider} />
              <View style={styles.statBox}>
                <Text style={styles.statNumber}>{user.treesPlanted}</Text>
                <Text style={styles.statLabel}>{t.treesPlanted}</Text>
              </View>
              <View style={styles.statDivider} />
              <View style={styles.statBox}>
                <Text style={styles.statNumber}>{user.seedBallsPurchased}</Text>
                <Text style={styles.statLabel}>{t.seedBallsBought}</Text>
              </View>
            </View>
          </View>

          <Text style={styles.communityPlantedText}>📍 {t.totalPlanted}</Text>
          <TouchableOpacity
            style={styles.learnMoreBtn}
            onPress={() => router.push('/(tabs)/mission')}
          >
            <Text style={styles.learnMoreText}>
              {language === 'hi' ? 'मिशन से जुड़ें →' : 'Join the Mission →'}
            </Text>
          </TouchableOpacity>
        </View>

        {/* Popular Plants Section */}
        <View style={styles.sectionContainer}>
          <Text style={styles.sectionTitle}>{t.popularPlants}</Text>
          <FlatList
            data={popular}
            horizontal
            showsHorizontalScrollIndicator={false}
            keyExtractor={item => item.id}
            renderItem={({ item }) => (
              <ProductCard product={item} style={styles.horizontalProductCard} />
            )}
            contentContainerStyle={styles.horizontalListPadding}
          />
        </View>

        {/* Best Sellers Section */}
        <View style={styles.sectionContainer}>
          <Text style={styles.sectionTitle}>{t.bestSellers}</Text>
          <FlatList
            data={bestSellers}
            horizontal
            showsHorizontalScrollIndicator={false}
            keyExtractor={item => item.id}
            renderItem={({ item }) => (
              <ProductCard product={item} style={styles.horizontalProductCard} />
            )}
            contentContainerStyle={styles.horizontalListPadding}
          />
        </View>

        {/* Eco Gifts Section */}
        <View style={styles.sectionContainer}>
          <Text style={styles.sectionTitle}>{t.giftCombos}</Text>
          <FlatList
            data={gifts}
            horizontal
            showsHorizontalScrollIndicator={false}
            keyExtractor={item => item.id}
            renderItem={({ item }) => (
              <ProductCard product={item} style={styles.horizontalProductCard} />
            )}
            contentContainerStyle={styles.horizontalListPadding}
          />
        </View>

        {/* Call to Order/WhatsApp Widget */}
        <View style={[styles.whatsappWidget, SHADOWS.medium]}>
          <View style={styles.whatsappInfo}>
            <Text style={styles.whatsappTitle}>{t.orderWhatsApp}</Text>
            <Text style={styles.whatsappSub}>{t.whatsAppSubtitle}</Text>
          </View>
          <TouchableOpacity onPress={handleWhatsAppOrder} style={styles.whatsappCallBtn}>
            <MaterialCommunityIcons name="whatsapp" size={26} color={COLORS.white} />
            <Text style={styles.whatsappCallText}>ORDER</Text>
          </TouchableOpacity>
        </View>

        {/* Customer Reviews */}
        <View style={styles.sectionContainer}>
          <Text style={styles.sectionTitle}>{t.reviewTitle}</Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.horizontalListPadding}
          >
            {MOCK_REVIEWS.map(rev => (
              <View key={rev.id} style={[styles.reviewCard, SHADOWS.light]}>
                <View style={styles.reviewHeader}>
                  <Image source={{ uri: rev.userAvatar }} style={styles.reviewAvatar} />
                  <View style={styles.reviewUserMeta}>
                    <Text style={styles.reviewName}>{rev.userName}</Text>
                    <Text style={styles.reviewDate}>{rev.date}</Text>
                  </View>
                  {rev.verified && (
                    <View style={styles.verifiedRow}>
                      <MaterialCommunityIcons name="check-decagram" size={14} color={COLORS.primary} />
                      <Text style={styles.verifiedText}>Verified</Text>
                    </View>
                  )}
                </View>
                <View style={styles.ratingStars}>
                  {[1, 2, 3, 4, 5].map(star => (
                    <MaterialCommunityIcons
                      key={star}
                      name="star"
                      size={14}
                      color={star <= rev.rating ? COLORS.accent : COLORS.border}
                    />
                  ))}
                </View>
                <Text style={styles.reviewComment}>{rev.comment}</Text>
              </View>
            ))}
          </ScrollView>
        </View>

        {/* FAQs */}
        <View style={[styles.sectionContainer, { marginBottom: SPACING.xxl + 20 }]}>
          <Text style={styles.sectionTitle}>{t.faqTitle}</Text>
          <FAQAccordion items={MOCK_FAQS} />
        </View>
      </ScrollView>

      {/* Floating Action Button (FAB) */}
      <TouchableOpacity
        onPress={handleWhatsAppOrder}
        style={[styles.fabButton, SHADOWS.dark]}
        activeOpacity={0.85}
      >
        <MaterialCommunityIcons name="whatsapp" size={30} color={COLORS.white} />
      </TouchableOpacity>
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
  heroSection: {
    backgroundColor: COLORS.white,
    paddingHorizontal: SPACING.md,
    paddingBottom: SPACING.md,
    borderBottomLeftRadius: SIZES.radiusLg,
    borderBottomRightRadius: SIZES.radiusLg,
  },
  greetingText: {
    ...TYPOGRAPHY.h1,
    fontSize: 24,
    color: COLORS.text,
  },
  subGreetingText: {
    ...TYPOGRAPHY.bodySecondary,
    marginTop: 2,
    fontSize: 14,
    fontWeight: '500',
  },
  searchBarContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.background,
    borderRadius: SIZES.radiusMd,
    paddingHorizontal: SPACING.md,
    height: 48,
    marginTop: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  searchBarText: {
    flex: 1,
    color: COLORS.textSecondary,
    fontSize: 14,
    marginLeft: SPACING.sm,
    fontWeight: '500',
  },
  promoBanner: {
    margin: SPACING.md,
    borderRadius: SIZES.radiusLg,
    height: 180,
    overflow: 'hidden',
    position: 'relative',
  },
  bannerImage: {
    width: '100%',
    height: '100%',
  },
  bannerOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(27, 67, 50, 0.65)',
    padding: SPACING.md,
    justifyContent: 'flex-end',
  },
  bannerBadge: {
    backgroundColor: COLORS.accent,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 3,
    borderRadius: 6,
    alignSelf: 'flex-start',
    marginBottom: SPACING.xs,
  },
  bannerBadgeText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  bannerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.white,
  },
  bannerSubtitle: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.85)',
    marginTop: 2,
    lineHeight: 16,
  },
  bannerCta: {
    color: COLORS.accent,
    fontWeight: 'bold',
    fontSize: 13,
    marginTop: SPACING.sm,
  },
  sectionContainer: {
    marginTop: SPACING.lg,
  },
  sectionTitle: {
    ...TYPOGRAPHY.h2,
    fontSize: 18,
    marginHorizontal: SPACING.md,
    marginBottom: SPACING.sm,
  },
  categoriesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: SPACING.sm,
    justifyContent: 'space-between',
  },
  categoryCard: {
    width: '30%',
    alignItems: 'center',
    marginVertical: SPACING.sm,
  },
  categoryIconCircle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    ...SHADOWS.light,
  },
  categoryName: {
    ...TYPOGRAPHY.caption,
    fontWeight: '700',
    color: COLORS.text,
    marginTop: SPACING.xs,
    textAlign: 'center',
  },
  horizontalListPadding: {
    paddingLeft: SPACING.md,
    paddingRight: SPACING.sm,
  },
  horizontalProductCard: {
    width: 160,
    marginRight: SPACING.md,
  },
  missionBanner: {
    backgroundColor: COLORS.primary,
    margin: SPACING.md,
    borderRadius: SIZES.radiusLg,
    padding: SPACING.md,
  },
  missionHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  missionHeaderTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.white,
    marginLeft: SPACING.sm,
  },
  missionSubtitle: {
    color: '#E8F5E9',
    fontSize: 13,
    marginTop: SPACING.xs,
    lineHeight: 18,
    fontWeight: '500',
  },
  statsCard: {
    backgroundColor: COLORS.white,
    borderRadius: SIZES.radiusMd,
    padding: SPACING.md,
    marginTop: SPACING.md,
  },
  statsTitle: {
    ...TYPOGRAPHY.h3,
    fontSize: 14,
    color: COLORS.text,
    textAlign: 'center',
    marginBottom: SPACING.sm,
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
  statNumber: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.primary,
  },
  statLabel: {
    ...TYPOGRAPHY.caption,
    fontSize: 10,
    color: COLORS.textSecondary,
    marginTop: 2,
    textAlign: 'center',
  },
  statDivider: {
    width: 1,
    height: 30,
    backgroundColor: COLORS.border,
  },
  communityPlantedText: {
    color: COLORS.accent,
    fontWeight: '700',
    fontSize: 13,
    textAlign: 'center',
    marginTop: SPACING.md,
  },
  learnMoreBtn: {
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    borderRadius: SIZES.radiusSm,
    paddingVertical: SPACING.sm,
    alignItems: 'center',
    marginTop: SPACING.md,
    borderWidth: 1.2,
    borderColor: 'rgba(255, 255, 255, 0.3)',
  },
  learnMoreText: {
    color: COLORS.white,
    fontWeight: 'bold',
    fontSize: 13,
  },
  whatsappWidget: {
    backgroundColor: '#E8F5E9',
    margin: SPACING.md,
    borderRadius: SIZES.radiusLg,
    padding: SPACING.md,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.secondary,
  },
  whatsappInfo: {
    flex: 1,
    paddingRight: SPACING.sm,
  },
  whatsappTitle: {
    ...TYPOGRAPHY.h3,
    fontSize: 16,
    color: COLORS.text,
  },
  whatsappSub: {
    ...TYPOGRAPHY.bodySecondary,
    fontSize: 12,
    marginTop: 2,
  },
  whatsappCallBtn: {
    backgroundColor: '#25D366',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderRadius: SIZES.radiusMd,
  },
  whatsappCallText: {
    color: COLORS.white,
    fontWeight: 'bold',
    marginLeft: 6,
    fontSize: 13,
  },
  reviewCard: {
    backgroundColor: COLORS.card,
    borderRadius: SIZES.radiusMd,
    padding: SPACING.md,
    width: 280,
    marginRight: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  reviewHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  reviewAvatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
  },
  reviewUserMeta: {
    marginLeft: SPACING.sm,
    flex: 1,
  },
  reviewName: {
    fontSize: 13,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  reviewDate: {
    fontSize: 10,
    color: COLORS.textSecondary,
  },
  verifiedRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.primaryLight,
    paddingHorizontal: 4,
    paddingVertical: 2,
    borderRadius: 4,
  },
  verifiedText: {
    fontSize: 9,
    color: COLORS.primary,
    fontWeight: 'bold',
    marginLeft: 2,
  },
  ratingStars: {
    flexDirection: 'row',
    marginVertical: SPACING.xs,
  },
  reviewComment: {
    fontSize: 12,
    color: COLORS.textSecondary,
    lineHeight: 17,
  },
  fabButton: {
    position: 'absolute',
    bottom: SPACING.md,
    right: SPACING.md,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#25D366',
    justifyContent: 'center',
    alignItems: 'center',
  },
});
