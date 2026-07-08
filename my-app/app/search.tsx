import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Modal,
  ActivityIndicator,
  Dimensions,
} from 'react-native';
import { useRouter } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { COLORS, SPACING, SIZES, TYPOGRAPHY, SHADOWS } from '../theme';
import { Header } from '../components/Header';
import { ProductCard } from '../components/ProductCard';
import { useStore } from '../store/useStore';
import { MOCK_PRODUCTS } from '../data/mockData';
import { Product } from '../types';

const { width } = Dimensions.get('window');

export default function SearchScreen() {
  const router = useRouter();
  const { recentSearches, addRecentSearch, clearRecentSearches, language } = useStore();

  const [query, setQuery] = useState('');
  const [voiceSearchVisible, setVoiceSearchVisible] = useState(false);
  const [listeningState, setListeningState] = useState<'idle' | 'listening' | 'processing'>('idle');

  const translations = {
    en: {
      placeholder: 'Search plants, pots, tools, seeds...',
      recentTitle: 'Recent Searches',
      popularTitle: 'Popular Searches',
      clearAll: 'Clear All',
      voiceTitle: 'Voice Search',
      listening: 'Listening...',
      processing: 'Processing voice...',
      tapMic: 'Tap microphone to start speaking',
      searchResults: 'Search Results',
      noResults: 'No products matched your search. Try "Snake Plant" or "Fertilizer".',
      filterTitle: 'Filter Chips',
    },
    hi: {
      placeholder: 'पौधे, गमले, बीज, खाद खोजें...',
      recentTitle: 'हाल की खोजें',
      popularTitle: 'लोकप्रिय खोजें',
      clearAll: 'सभी मिटाएं',
      voiceTitle: 'आवाज द्वारा खोज',
      listening: 'सुन रहा हूँ...',
      processing: 'आवाज को प्रोसेस कर रहा हूँ...',
      tapMic: 'बोलने के लिए माइक्रोफ़ोन पर टैप करें',
      searchResults: 'खोज के परिणाम',
      noResults: 'कोई परिणाम नहीं मिला। कृपया "तुलसी" या "खाद" लिख कर प्रयास करें।',
      filterTitle: 'फ़िल्टर चिप्स',
    },
  };

  const t = translations[language] || translations.en;

  const popularSearches = ['Monstera', 'Clay Pot', 'Vermicompost', 'Rose', 'Tulsi', 'Gardening Gloves'];

  // Handle direct text submission
  const handleSubmit = (text: string) => {
    if (!text.trim()) return;
    addRecentSearch(text);
    // Redirect to Shop with filter parameters
    router.push({ pathname: '/(tabs)/shop', params: { search: text } });
  };

  // Simulated Voice recognition
  const startVoiceSearch = () => {
    setVoiceSearchVisible(true);
    setListeningState('listening');
    
    // Simulate hearing voice input after 2.5 seconds
    setTimeout(() => {
      setListeningState('processing');
      setTimeout(() => {
        const words = ['Monstera Deliciosa', 'Tulsi Plant', 'Earthy Clay Pot', 'Organic fertilizer'];
        const heardWord = words[Math.floor(Math.random() * words.length)];
        setQuery(heardWord);
        setVoiceSearchVisible(false);
        setListeningState('idle');
        handleSubmit(heardWord);
      }, 1500);
    }, 2500);
  };

  const getFilteredResults = (): Product[] => {
    if (!query.trim()) return [];
    const searchVal = query.toLowerCase();
    return MOCK_PRODUCTS.filter(
      p =>
        p.name.toLowerCase().includes(searchVal) ||
        p.subCategory.toLowerCase().includes(searchVal) ||
        p.category.toLowerCase().includes(searchVal)
    );
  };

  const filteredResults = getFilteredResults();

  return (
    <View style={styles.container}>
      {/* Header bar */}
      <Header title="Search GreenGift" showBack={true} />

      {/* Input bar */}
      <View style={[styles.searchBarWrapper, SHADOWS.light]}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backArrow}>
          <MaterialCommunityIcons name="arrow-left" size={24} color={COLORS.text} />
        </TouchableOpacity>
        <TextInput
          style={styles.inputField}
          placeholder={t.placeholder}
          placeholderTextColor={COLORS.textSecondary}
          value={query}
          onChangeText={setQuery}
          onSubmitEditing={() => handleSubmit(query)}
          autoFocus
          returnKeyType="search"
        />
        {query.length > 0 && (
          <TouchableOpacity onPress={() => setQuery('')} style={styles.clearBtn}>
            <MaterialCommunityIcons name="close-circle" size={18} color={COLORS.textSecondary} />
          </TouchableOpacity>
        )}
        <TouchableOpacity onPress={startVoiceSearch} style={styles.micBtn}>
          <MaterialCommunityIcons name="microphone" size={22} color={COLORS.primary} />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* If search query is empty, show Recents and Populars */}
        {!query.trim() ? (
          <>
            {/* Recents */}
            {recentSearches.length > 0 && (
              <View style={styles.historySection}>
                <View style={styles.sectionHeaderRow}>
                  <Text style={styles.sectionTitle}>{t.recentTitle}</Text>
                  <TouchableOpacity onPress={clearRecentSearches}>
                    <Text style={styles.clearAllText}>{t.clearAll}</Text>
                  </TouchableOpacity>
                </View>
                <View style={styles.historyList}>
                  {recentSearches.map((item, idx) => (
                    <TouchableOpacity
                      key={idx}
                      onPress={() => {
                        setQuery(item);
                        handleSubmit(item);
                      }}
                      style={styles.historyItem}
                    >
                      <MaterialCommunityIcons name="history" size={18} color={COLORS.textSecondary} />
                      <Text style={styles.historyText}>{item}</Text>
                      <MaterialCommunityIcons name="arrow-top-left" size={16} color={COLORS.border} style={styles.arrow} />
                    </TouchableOpacity>
                  ))}
                </View>
              </View>
            )}

            {/* Popular Searches */}
            <View style={styles.historySection}>
              <Text style={styles.sectionTitle}>{t.popularTitle}</Text>
              <View style={styles.chipsGrid}>
                {popularSearches.map((item, idx) => (
                  <TouchableOpacity
                    key={idx}
                    onPress={() => {
                      setQuery(item);
                      handleSubmit(item);
                    }}
                    style={styles.searchChip}
                  >
                    <MaterialCommunityIcons name="trending-up" size={14} color={COLORS.primary} />
                    <Text style={styles.chipText}>{item}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          </>
        ) : (
          /* Show real-time Search Results */
          <View style={styles.resultsSection}>
            <Text style={styles.resultsTitle}>
              {t.searchResults} ({filteredResults.length})
            </Text>

            {filteredResults.length === 0 ? (
              <View style={styles.noResultsBox}>
                <MaterialCommunityIcons name="text-search" size={48} color={COLORS.textSecondary} />
                <Text style={styles.noResultsText}>{t.noResults}</Text>
              </View>
            ) : (
              <View style={styles.resultsGrid}>
                {filteredResults.map(prod => (
                  <ProductCard key={prod.id} product={prod} horizontal={true} />
                ))}
              </View>
            )}
          </View>
        )}
      </ScrollView>

      {/* Voice Search Simulation Modal overlay */}
      <Modal visible={voiceSearchVisible} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>{t.voiceTitle}</Text>
            
            <View style={[styles.micPulseCircle, listeningState === 'listening' && styles.micPulseActive]}>
              {listeningState === 'processing' ? (
                <ActivityIndicator size="large" color={COLORS.white} />
              ) : (
                <MaterialCommunityIcons name="microphone" size={40} color={COLORS.white} />
              )}
            </View>

            <Text style={styles.listeningStatus}>
              {listeningState === 'listening' ? t.listening : t.processing}
            </Text>
            <Text style={styles.modalTip}>{t.tapMic}</Text>

            <TouchableOpacity
              style={styles.modalCloseBtn}
              onPress={() => {
                setVoiceSearchVisible(false);
                setListeningState('idle');
              }}
            >
              <Text style={styles.modalCloseText}>CLOSE</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  searchBarWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    height: 54,
    paddingHorizontal: SPACING.md,
    borderBottomWidth: 1,
    borderColor: COLORS.border,
  },
  backArrow: {
    marginRight: SPACING.sm,
  },
  inputField: {
    flex: 1,
    height: '100%',
    fontSize: 15,
    fontWeight: '500',
    color: COLORS.text,
  },
  clearBtn: {
    padding: 6,
  },
  micBtn: {
    padding: 6,
    marginLeft: 4,
  },
  scrollContent: {
    paddingBottom: SPACING.lg,
  },
  historySection: {
    backgroundColor: COLORS.white,
    padding: SPACING.md,
    marginTop: SPACING.sm,
    borderBottomWidth: 1,
    borderTopWidth: 1,
    borderColor: COLORS.border,
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.sm,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.text,
  },
  clearAllText: {
    fontSize: 12,
    color: COLORS.error,
    fontWeight: '600',
  },
  historyList: {
    marginTop: 2,
  },
  historyItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: SPACING.sm,
    borderBottomWidth: 1,
    borderColor: '#F5F5F5',
  },
  historyText: {
    fontSize: 14,
    color: COLORS.text,
    marginLeft: SPACING.sm,
    flex: 1,
  },
  arrow: {
    transform: [{ rotate: '45deg' }],
  },
  chipsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: SPACING.sm,
  },
  searchChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.primaryLight,
    paddingHorizontal: SPACING.sm + 2,
    paddingVertical: 6,
    borderRadius: SIZES.radiusSm,
    marginRight: SPACING.sm,
    marginBottom: SPACING.sm,
    borderWidth: 1,
    borderColor: COLORS.secondary,
  },
  chipText: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.primary,
    marginLeft: 4,
  },
  resultsSection: {
    padding: SPACING.md,
  },
  resultsTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: SPACING.md,
  },
  noResultsBox: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  noResultsText: {
    fontSize: 13,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginTop: SPACING.md,
    lineHeight: 18,
  },
  resultsGrid: {
    marginTop: SPACING.xs,
  },

  // Modal Voice Search Overlay Styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(27, 67, 50, 0.85)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: COLORS.white,
    borderRadius: SIZES.radiusXl,
    padding: SPACING.xl,
    width: width * 0.8,
    alignItems: 'center',
    ...SHADOWS.dark,
  },
  modalTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: SPACING.xl,
  },
  micPulseCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: SPACING.md,
  },
  micPulseActive: {
    // Pulse animation simulation
    borderWidth: 8,
    borderColor: COLORS.secondary,
  },
  listeningStatus: {
    fontSize: 15,
    fontWeight: 'bold',
    color: COLORS.primary,
    marginVertical: SPACING.sm,
  },
  modalTip: {
    fontSize: 11,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginBottom: SPACING.xl,
  },
  modalCloseBtn: {
    paddingVertical: SPACING.sm,
    paddingHorizontal: SPACING.lg,
  },
  modalCloseText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: COLORS.error,
    letterSpacing: 1,
  },
});
