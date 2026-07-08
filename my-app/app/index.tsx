import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  Platform,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Image } from 'expo-image';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { COLORS, SPACING, SIZES, TYPOGRAPHY, SHADOWS } from '../theme';
import { useStore } from '../store/useStore';
import { Button } from '../components/Button';

export default function OnboardingScreen() {
  const router = useRouter();
  const { language, setLanguage } = useStore();

  const handleStart = () => {
    router.replace('/(tabs)' as any);
  };

  const translations = {
    en: {
      tagline: 'Gift Green • Grow India',
      description: 'Buy plants, organic fertilizers, tools, and eco-gifts. Every purchase plants a native tree under the Green India Mission.',
      selectLang: 'Choose Language / भाषा चुनें',
      cta: 'GET STARTED',
    },
    hi: {
      tagline: 'उपहार हरा दें • भारत हरा बनाएं',
      description: 'पौधे, जैविक खाद, बागवानी उपकरण और ईको-गिफ्ट्स खरीदें। हर खरीद पर ग्रीन इंडिया मिशन के तहत एक पेड़ लगाया जाएगा।',
      selectLang: 'Choose Language / भाषा चुनें',
      cta: 'शुरू करें',
    },
  };

  const t = translations[language] || translations.en;

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        {/* Decorative Top Leaf Icons */}
        <View style={styles.headerDecoration}>
          <MaterialCommunityIcons name="leaf" size={40} color={COLORS.primary} style={{ opacity: 0.2, transform: [{ rotate: '-45deg' }] }} />
          <MaterialCommunityIcons name="leaf" size={60} color={COLORS.primary} style={{ opacity: 0.15, transform: [{ rotate: '15deg' }] }} />
        </View>

        {/* Logo and Branding */}
        <View style={styles.brandContainer}>
          <View style={[styles.logoCircle, SHADOWS.medium]}>
            <Text style={styles.logoEmoji}>🌱</Text>
          </View>
          <Text style={styles.title}>GreenGift</Text>
          <Text style={styles.tagline}>{t.tagline}</Text>
        </View>

        {/* Intro description */}
        <Text style={styles.description}>{t.description}</Text>

        {/* Language Selection */}
        <View style={styles.languageContainer}>
          <Text style={styles.langTitle}>{t.selectLang}</Text>
          <View style={styles.langSelectorRow}>
            <TouchableOpacity
              onPress={() => setLanguage('en')}
              style={[styles.langChip, language === 'en' && styles.langChipActive]}
            >
              <Text style={[styles.langText, language === 'en' && styles.langTextActive]}>
                English
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => setLanguage('hi')}
              style={[styles.langChip, language === 'hi' && styles.langChipActive]}
            >
              <Text style={[styles.langText, language === 'hi' && styles.langTextActive]}>
                हिन्दी (Hindi)
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Get Started Button */}
        <View style={styles.buttonWrapper}>
          <Button
            title={t.cta}
            onPress={handleStart}
            variant="primary"
            size="large"
            icon={<MaterialCommunityIcons name="arrow-right" size={20} color={COLORS.white} />}
            style={styles.ctaBtn}
          />
        </View>

        {/* Environmental Footer */}
        <Text style={styles.footerText}>🌿 100% Eco-friendly Delivery & Zero Plastic packaging</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  content: {
    flex: 1,
    paddingHorizontal: SPACING.lg,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerDecoration: {
    flexDirection: 'row',
    position: 'absolute',
    top: 50,
    justifyContent: 'space-between',
    width: '100%',
    paddingHorizontal: SPACING.xl,
  },
  brandContainer: {
    alignItems: 'center',
    marginTop: SPACING.xl,
  },
  logoCircle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: COLORS.white,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: SPACING.md,
  },
  logoEmoji: {
    fontSize: 54,
  },
  title: {
    ...TYPOGRAPHY.h1,
    fontSize: 42,
    color: COLORS.primary,
    fontWeight: 'bold',
  },
  tagline: {
    ...TYPOGRAPHY.h3,
    fontSize: 16,
    color: COLORS.textSecondary,
    fontWeight: '600',
    marginTop: SPACING.xs,
  },
  description: {
    ...TYPOGRAPHY.body,
    fontSize: 14,
    color: COLORS.textSecondary,
    textAlign: 'center',
    lineHeight: 22,
    marginTop: SPACING.xl,
    paddingHorizontal: SPACING.md,
  },
  languageContainer: {
    marginTop: SPACING.xl + 20,
    width: '100%',
    alignItems: 'center',
  },
  langTitle: {
    fontSize: 13,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: SPACING.sm,
  },
  langSelectorRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    width: '100%',
  },
  langChip: {
    paddingVertical: SPACING.sm,
    paddingHorizontal: SPACING.lg,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    borderRadius: SIZES.radiusMd,
    backgroundColor: COLORS.white,
    marginHorizontal: SPACING.xs,
    width: 130,
    alignItems: 'center',
  },
  langChipActive: {
    backgroundColor: COLORS.primaryLight,
    borderColor: COLORS.primary,
  },
  langText: {
    fontSize: 13,
    fontWeight: 'bold',
    color: COLORS.textSecondary,
  },
  langTextActive: {
    color: COLORS.primary,
  },
  buttonWrapper: {
    marginTop: SPACING.xl + 10,
    width: '100%',
    paddingHorizontal: SPACING.md,
  },
  ctaBtn: {
    width: '100%',
  },
  footerText: {
    ...TYPOGRAPHY.caption,
    fontSize: 11,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginTop: SPACING.xl + 10,
    fontWeight: '600',
  },
});