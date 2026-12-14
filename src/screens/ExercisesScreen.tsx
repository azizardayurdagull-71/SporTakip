import React, { useEffect, useState, useMemo } from 'react';
import {
  View,
  Text,
  TextInput,
  FlatList,
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleSheet,
} from 'react-native';
import { fetchExercises } from '../services/api';
import { ApiExercise } from '../types';
import { LIGHT_COLORS, FONT_SIZES, SPACING } from '../constants/theme';

export default function ExercisesScreen() {
  const [exercises, setExercises] = useState<ApiExercise[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Tümü');

  const loadData = async (isRefresh = false) => {
    try {
      if (isRefresh) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }
      setError(null);
      const data = await fetchExercises();
      setExercises(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Veriler alınamadı.');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(exercises.map((item) => item.category)));
    return ['Tümü', ...unique];
  }, [exercises]);

  const filteredExercises = useMemo(() => {
    return exercises.filter((item) => {
      const matchesCategory =
        selectedCategory === 'Tümü' || item.category === selectedCategory;
      const matchesSearch = item.name
        .toLowerCase()
        .includes(searchQuery.trim().toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [exercises, selectedCategory, searchQuery]);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color={LIGHT_COLORS.primary} />
        <Text style={styles.infoText}>Hareketler yükleniyor...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.center}>
        <Text style={styles.errorText}>Hata: {error}</Text>
        <Pressable style={styles.retryBtn} onPress={() => loadData()}>
          <Text style={styles.retryBtnText}>Tekrar Dene</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.searchInput}
        placeholder="Hareket ara (ör. Bench, Squat)..."
        placeholderTextColor={LIGHT_COLORS.textSecondary}
        value={searchQuery}
        onChangeText={setSearchQuery}
      />

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.chipScroll}
        contentContainerStyle={styles.chipContainer}
      >
        {categories.map((cat) => {
          const isActive = cat === selectedCategory;
          return (
            <Pressable
              key={cat}
              style={[styles.chip, isActive && styles.chipActive]}
              onPress={() => setSelectedCategory(cat)}
            >
              <Text style={[styles.chipText, isActive && styles.chipTextActive]}>
                {cat}
              </Text>
            </Pressable>
          );
        })}
      </ScrollView>

      <FlatList
        data={filteredExercises}
        keyExtractor={(item) => item.id.toString()}
        refreshing={refreshing}
        onRefresh={() => loadData(true)}
        contentContainerStyle={
          filteredExercises.length === 0 ? styles.center : styles.list
        }
        ListEmptyComponent={
          <Text style={styles.infoText}>Aramanızla eşleşen hareket bulunamadı.</Text>
        }
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <Text style={styles.cardTitle}>{item.name}</Text>
              <Text style={styles.badge}>{item.category}</Text>
            </View>
            <Text style={styles.equipment}>Ekipman: {item.equipment}</Text>
            <Text style={styles.description} numberOfLines={2}>
              {item.description}
            </Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: LIGHT_COLORS.background, padding: SPACING.md },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: SPACING.lg },
  searchInput: {
    backgroundColor: LIGHT_COLORS.card,
    borderWidth: 1,
    borderColor: LIGHT_COLORS.border,
    borderRadius: 10,
    padding: 12,
    fontSize: FONT_SIZES.medium,
    color: LIGHT_COLORS.text,
    marginBottom: SPACING.sm,
  },
  chipScroll: { maxHeight: 44, marginBottom: SPACING.sm },
  chipContainer: { gap: SPACING.sm, alignItems: 'center' },
  chip: {
    backgroundColor: LIGHT_COLORS.card,
    borderWidth: 1,
    borderColor: LIGHT_COLORS.border,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
  },
  chipActive: { backgroundColor: LIGHT_COLORS.primary, borderColor: LIGHT_COLORS.primary },
  chipText: { fontSize: FONT_SIZES.small, color: LIGHT_COLORS.text, fontWeight: '600' },
  chipTextActive: { color: '#FFFFFF' },
  list: { paddingBottom: SPACING.lg },
  card: {
    backgroundColor: LIGHT_COLORS.card,
    padding: SPACING.md,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: LIGHT_COLORS.border,
    marginBottom: SPACING.sm,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
    gap: 8,
  },
  cardTitle: {
    flex: 1,
    fontSize: FONT_SIZES.medium,
    fontWeight: 'bold',
    color: LIGHT_COLORS.text,
  },
  badge: {
    backgroundColor: '#DBEAFE',
    color: LIGHT_COLORS.primary,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
    fontSize: FONT_SIZES.small,
    fontWeight: '600',
  },
  equipment: { fontSize: FONT_SIZES.small, color: LIGHT_COLORS.primary, marginBottom: 4 },
  description: { fontSize: FONT_SIZES.small, color: LIGHT_COLORS.textSecondary },
  infoText: { marginTop: SPACING.sm, color: LIGHT_COLORS.textSecondary, fontSize: FONT_SIZES.medium },
  errorText: { color: LIGHT_COLORS.danger, fontSize: FONT_SIZES.medium, marginBottom: SPACING.md, textAlign: 'center' },
  retryBtn: { backgroundColor: LIGHT_COLORS.primary, paddingHorizontal: 20, paddingVertical: 10, borderRadius: 8 },
  retryBtnText: { color: '#FFFFFF', fontWeight: 'bold' },
});