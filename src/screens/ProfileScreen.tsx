import React from 'react';
import { View, Text, Pressable, FlatList, StyleSheet, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/types';
import { LIGHT_COLORS, FONT_SIZES, SPACING } from '../constants/theme';
import { usePrograms } from '../context/ProgramContext';
import { WorkoutProgram } from '../types';

type NavProp = NativeStackNavigationProp<RootStackParamList>;

export default function ProgramsScreen() {
  const navigation = useNavigation<NavProp>();
  const { programs, deleteProgram } = usePrograms();

  const handleDelete = (item: WorkoutProgram) => {
    Alert.alert('Programı Sil', `"${item.name}" programını silmek istiyor musun?`, [
      { text: 'İptal', style: 'cancel' },
      { text: 'Sil', style: 'destructive', onPress: () => deleteProgram(item.id) },
    ]);
  };

  return (
    <View style={styles.container}>
      <Pressable
        style={styles.addButton}
        onPress={() => navigation.navigate('CreateProgram')}
      >
        <Text style={styles.addButtonText}>+ Yeni Program Oluştur</Text>
      </Pressable>

      <FlatList
        data={programs}
        keyExtractor={(item) => item.id}
        contentContainerStyle={programs.length === 0 ? styles.emptyContainer : styles.list}
        ListEmptyComponent={
          <Text style={styles.emptyText}>Henüz kayıtlı bir antrenman programın yok.</Text>
        }
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <Text style={styles.cardTitle}>{item.name}</Text>
              <Text style={styles.dayBadge}>{item.targetDay}</Text>
            </View>

            {item.exercises.map((ex) => (
              <Text key={ex.id} style={styles.exerciseText}>
                • {ex.name} ({ex.sets} set x {ex.reps} tekrar)
              </Text>
            ))}

            <Pressable style={styles.deleteBtn} onPress={() => handleDelete(item)}>
              <Text style={styles.deleteBtnText}>Sil</Text>
            </Pressable>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: LIGHT_COLORS.background, padding: SPACING.md },
  addButton: {
    backgroundColor: LIGHT_COLORS.primary,
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: SPACING.md,
  },
  addButtonText: { color: '#FFFFFF', fontSize: FONT_SIZES.medium, fontWeight: 'bold' },
  list: { gap: SPACING.sm },
  emptyContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  emptyText: { fontSize: FONT_SIZES.medium, color: LIGHT_COLORS.textSecondary, textAlign: 'center' },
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
    marginBottom: SPACING.sm,
  },
  cardTitle: { fontSize: FONT_SIZES.large, fontWeight: 'bold', color: LIGHT_COLORS.text },
  dayBadge: {
    backgroundColor: '#DBEAFE',
    color: LIGHT_COLORS.primary,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
    fontSize: FONT_SIZES.small,
    fontWeight: '600',
  },
  exerciseText: { fontSize: FONT_SIZES.medium, color: LIGHT_COLORS.textSecondary, marginBottom: 4 },
  deleteBtn: { alignSelf: 'flex-end', marginTop: SPACING.sm },
  deleteBtnText: { color: LIGHT_COLORS.danger, fontSize: FONT_SIZES.small, fontWeight: '600' },
});