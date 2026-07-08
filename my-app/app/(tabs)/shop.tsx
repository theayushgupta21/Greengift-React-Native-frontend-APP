import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
} from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { COLORS, SPACING, SIZES, TYPOGRAPHY, SHADOWS } from '../../theme';
import { Header } from '../../components/Header';
import { ProductCard } from '../../components/ProductCard';
import { Input } from '../../components/Input';
import { useStore } from '../../store/useStore';
import { MOCK_PRODUCTS } from '../../data/mockData';
import { Product } from '../../types';

type SortOption = 'popular' | 'price-low' | 'price-high' | 'rating';

export default function ShopScreen() {
  const params = useLocalSearchParams();
  const { language } = useStore();

  // Search and Layout State
  const [searchQuery, setSearchQuery] = useState('');
  const [isGridView, setIsGridView] = useState(true);
  const [loading, setLoading] = useState(false);

  // Filter States
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [activeSubCategory, setActiveSubCategory] = useState<string>('all');
  const [selectedSort, setSelectedSort] = useState<SortOption>('popular');
  const [priceFilter, setPriceFilter] = useState<number>(1500); // Max Price

  // Reset/sync state when navigation params change
  useEffect(() => {
    if (params.category) {
      setActiveCategory(params.category as string);
      setActiveSubCategory('all');
    }
  }, [params.category]);

  const translations = {
    en: {
      searchPlaceholder: 'Search products in store...',
      sortBy: 'Sort By',
      filterPrice: 'Max Price: ₹',
      grid: 'Grid',
      list: 'List',
      noProducts: 'No products found matching filters.',
      resetFilters: 'Reset Filters',
      all: 'All',
      plants: 'Plants',
      pots: 'Pots',
      seeds: 'Seeds',
      fertilizers: 'Fertilizers',
      tools: 'Tools',
      gifts: 'Gifts',
    },
    hi: {
      searchPlaceholder: 'स्टोर में उत्पाद खोजें...',
      sortBy: 'क्रमबद्ध करें',
      filterPrice: 'अधिकतम मूल्य: ₹',
      grid: 'ग्रिड',
      list: 'सूची',
      noProducts: 'कोई उत्पाद नहीं मिला।',
      resetFilters: 'फ़िल्टर रीसेट करें',
      all: 'सभी',
      plants: 'पौधे',
      pots: 'गमले',
      seeds: 'बीज',
      fertilizers: 'खाद',
      tools: 'उपकरण',
      gifts: 'गिफ्ट्स',
    },
  };

  const t = translations[language] || translations.en;

  const categories = [
    { id: 'all', label: t.all },
    { id: 'plant', label: t.plants },
    { id: 'pot', label: t.pots },
    { id: 'seed', label: t.seeds },
    { id: 'fertilizer', label: t.fertilizers },
    { id: 'tool', label: t.tools },
    { id: 'gift', label: t.gifts },
  ];

  // Specific subcategories for plants
  const plantSubCategories = [
    { id: 'all', label: 'All Plants' },
    { id: 'Indoor', label: 'Indoor' },
    { id: 'Outdoor', label: 'Outdoor' },
    { id: 'Medicinal', label: 'Medicinal' },
    { id: 'Air Purifying', label: 'Air Purifying' },
    { id: 'Flowering', label: 'Flowering' },
    { id: 'Fruit Plants', label: 'Fruit Plants' },
  ];

  const handleCategoryChange = (catId: string) => {
    setLoading(true);
    setActiveCategory(catId);
    setActiveSubCategory('all');
    setTimeout(() => setLoading(false), 300);
  };

  const handleSubCategoryChange = (subCatId: string) => {
    setLoading(true);
    setActiveSubCategory(subCatId);
    setTimeout(() => setLoading(false), 300);
  };

  const resetFilters = () => {
    setSearchQuery('');
    setActiveCategory('all');
    setActiveSubCategory('all');
    setSelectedSort('popular');
    setPriceFilter(1500);
  };

  // Filter and Sort Logic
  const getFilteredProducts = (): Product[] => {
    let filtered = [...MOCK_PRODUCTS];

    // 1. Search Query Filter
    if (searchQuery.trim() !== '') {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        p =>
          p.name.toLowerCase().includes(query) ||
          p.subCategory.toLowerCase().includes(query) ||
          p.description.toLowerCase().includes(query)
      );
    }

    // 2. Category Filter
    if (activeCategory !== 'all') {
      filtered = filtered.filter(p => p.category === activeCategory);
    }

    // 3. SubCategory Filter (For plants)
    if (activeCategory === 'plant' && activeSubCategory !== 'all') {
      filtered = filtered.filter(p => p.subCategory === activeSubCategory);
    }

    // 4. Price Filter
    filtered = filtered.filter(p => p.price <= priceFilter);

    // 5. Sorting
    switch (selectedSort) {
      case 'price-low':
        filtered.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        filtered.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        filtered.sort((a, b) => b.rating - a.rating);
        break;
      case 'popular':
      default:
        // sort by reviews count or popularity flags
        filtered.sort((a, b) => (b.isPopular ? 1 : 0) - (a.isPopular ? 1 : 0));
        break;
    }

    return filtered;
  };

  const filteredProducts = getFilteredProducts();

  return (
    <View style={styles.container}>
      <Header title="GreenGift Store" />

      {/* Search Header Area */}
      <View style={styles.searchSection}>
        <Input
          placeholder={t.searchPlaceholder}
          value={searchQuery}
          onChangeText={setSearchQuery}
          containerStyle={styles.searchInput}
          icon={<MaterialCommunityIcons name="magnify" size={20} color={COLORS.textSecondary} />}
        />

        {/* Grid/List layout toggle */}
        <TouchableOpacity
          onPress={() => setIsGridView(!isGridView)}
          style={[styles.toggleButton, SHADOWS.light]}
        >
          <MaterialCommunityIcons
            name={isGridView ? 'view-list' : 'view-grid'}
            size={22}
            color={COLORS.primary}
          />
        </TouchableOpacity>
      </View>

      {/* Horizontal Category scroll */}
      <View style={styles.categoriesWrapper}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.horizontalScroll}>
          {categories.map(cat => {
            const isSelected = activeCategory === cat.id;
            return (
              <TouchableOpacity
                key={cat.id}
                onPress={() => handleCategoryChange(cat.id)}
                style={[styles.chip, isSelected && styles.chipActive]}
              >
                <Text style={[styles.chipText, isSelected && styles.chipTextActive]}>
                  {cat.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>

      {/* Subcategory scroll (only shown if 'plant' category is selected) */}
      {activeCategory === 'plant' && (
        <View style={styles.subCategoriesWrapper}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.horizontalScroll}>
            {plantSubCategories.map(subCat => {
              const isSelected = activeSubCategory === subCat.id;
              return (
                <TouchableOpacity
                  key={subCat.id}
                  onPress={() => handleSubCategoryChange(subCat.id)}
                  style={[styles.subChip, isSelected && styles.subChipActive]}
                >
                  <Text style={[styles.subChipText, isSelected && styles.subChipTextActive]}>
                    {subCat.label}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        </View>
      )}

      {/* Filter and Sort Chips Row */}
      <View style={styles.filtersBar}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filtersScroll}>
          {/* Sorting Option Picker */}
          <TouchableOpacity
            style={[styles.filterActionChip, selectedSort !== 'popular' && styles.filterActionActive]}
            onPress={() => {
              const options: SortOption[] = ['popular', 'price-low', 'price-high', 'rating'];
              const currentIndex = options.indexOf(selectedSort);
              const nextIndex = (currentIndex + 1) % options.length;
              setSelectedSort(options[nextIndex]);
            }}
          >
            <MaterialCommunityIcons name="sort" size={16} color={selectedSort !== 'popular' ? COLORS.white : COLORS.primary} />
            <Text style={[styles.filterActionText, selectedSort !== 'popular' && styles.filterActionTextActive]}>
              {selectedSort === 'popular' && 'Popular'}
              {selectedSort === 'price-low' && 'Price: Low to High'}
              {selectedSort === 'price-high' && 'Price: High to Low'}
              {selectedSort === 'rating' && 'Top Rated'}
            </Text>
          </TouchableOpacity>

          {/* Quick Price Filters */}
          <TouchableOpacity
            style={[styles.filterActionChip, priceFilter === 300 && styles.filterActionActive]}
            onPress={() => setPriceFilter(priceFilter === 300 ? 1500 : 300)}
          >
            <Text style={[styles.filterActionText, priceFilter === 300 && styles.filterActionTextActive]}>
              Under ₹300
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.filterActionChip, priceFilter === 600 && styles.filterActionActive]}
            onPress={() => setPriceFilter(priceFilter === 600 ? 1500 : 600)}
          >
            <Text style={[styles.filterActionText, priceFilter === 600 && styles.filterActionTextActive]}>
              Under ₹600
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.filterActionChip, (activeCategory !== 'all' || searchQuery !== '') && styles.resetFilterBtn]}
            onPress={resetFilters}
          >
            <Text style={styles.resetFilterText}>{t.resetFilters}</Text>
          </TouchableOpacity>
        </ScrollView>
      </View>

      {/* Main product display grid/list */}
      {loading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={COLORS.primary} />
        </View>
      ) : filteredProducts.length === 0 ? (
        <View style={styles.emptyContainer}>
          <MaterialCommunityIcons name="alert-circle-outline" size={48} color={COLORS.textSecondary} />
          <Text style={styles.emptyText}>{t.noProducts}</Text>
          <TouchableOpacity onPress={resetFilters} style={styles.resetBtn}>
            <Text style={styles.resetBtnText}>{t.resetFilters}</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <FlatList
          key={isGridView ? 'grid' : 'list'} // critical: forces re-render of layout columns
          data={filteredProducts}
          keyExtractor={item => item.id}
          numColumns={isGridView ? 2 : 1}
          renderItem={({ item }) => (
            <ProductCard product={item} horizontal={!isGridView} />
          )}
          contentContainerStyle={styles.productList}
          columnWrapperStyle={isGridView ? styles.gridRow : undefined}
          showsVerticalScrollIndicator={false}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  searchSection: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SPACING.md,
    marginTop: SPACING.sm,
    backgroundColor: COLORS.white,
    paddingBottom: SPACING.xs,
  },
  searchInput: {
    flex: 1,
    marginBottom: 0,
  },
  toggleButton: {
    width: 48,
    height: 48,
    borderRadius: SIZES.radiusMd,
    backgroundColor: COLORS.white,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: SPACING.sm,
    borderWidth: 1.5,
    borderColor: COLORS.border,
  },
  categoriesWrapper: {
    backgroundColor: COLORS.white,
    paddingBottom: SPACING.sm,
    borderBottomWidth: 1,
    borderColor: COLORS.border,
  },
  subCategoriesWrapper: {
    backgroundColor: COLORS.background,
    paddingVertical: SPACING.xs,
  },
  horizontalScroll: {
    paddingHorizontal: SPACING.md,
    alignItems: 'center',
  },
  chip: {
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.xs + 2,
    borderRadius: SIZES.radiusMd,
    backgroundColor: '#F0F4F2',
    marginRight: SPACING.sm,
    borderWidth: 1.5,
    borderColor: 'transparent',
  },
  chipActive: {
    backgroundColor: COLORS.primaryLight,
    borderColor: COLORS.primary,
  },
  chipText: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.textSecondary,
  },
  chipTextActive: {
    color: COLORS.primary,
    fontWeight: 'bold',
  },
  subChip: {
    paddingHorizontal: SPACING.sm + 4,
    paddingVertical: SPACING.xs,
    borderRadius: SIZES.radiusSm,
    backgroundColor: COLORS.white,
    marginRight: SPACING.xs + 2,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  subChipActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  subChipText: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.text,
  },
  subChipTextActive: {
    color: COLORS.white,
    fontWeight: 'bold',
  },
  filtersBar: {
    paddingVertical: SPACING.sm,
    borderBottomWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.white,
  },
  filtersScroll: {
    paddingHorizontal: SPACING.md,
  },
  filterActionChip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SPACING.sm + 2,
    paddingVertical: 5,
    borderRadius: SIZES.radiusSm - 2,
    backgroundColor: '#F5F5F5',
    marginRight: SPACING.sm,
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  filterActionActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  filterActionText: {
    fontSize: 12,
    color: COLORS.text,
    marginLeft: 4,
    fontWeight: '500',
  },
  filterActionTextActive: {
    color: COLORS.white,
    fontWeight: 'bold',
  },
  resetFilterBtn: {
    backgroundColor: '#FFEBEE',
    borderColor: '#FFCDD2',
  },
  resetFilterText: {
    fontSize: 12,
    color: COLORS.error,
    fontWeight: '600',
  },
  productList: {
    padding: SPACING.md,
    paddingBottom: SPACING.xl,
  },
  gridRow: {
    justifyContent: 'space-between',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: SPACING.xl,
  },
  emptyText: {
    ...TYPOGRAPHY.h3,
    fontSize: 16,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginTop: SPACING.md,
    marginBottom: SPACING.lg,
  },
  resetBtn: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.sm,
    borderRadius: SIZES.radiusMd,
  },
  resetBtnText: {
    color: COLORS.white,
    fontWeight: 'bold',
    fontSize: 14,
  },
});
