import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/types';
import { LIGHT_COLORS, FONT_SIZES, SPACING } from '../constants/theme';

type NavProp = NativeStackNavigationProp<RootStackParamList>;

export default function ProgramsScreen() {
  const navigation = useNavigation<NavProp>();

  return (
    <View style={styles.container}>
      <Text style={styles.emptyText}>Henüz kayıtlı bir antrenman programın yok.</Text>
      <Pressable
        style={styles.button}
        onPress={() => navigation.navigate('CreateProgram')}
      >
        <Text style={styles.buttonText}>+ Yeni Program Oluştur</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: SPACING.lg,
    backgroundColor: LIGHT_COLORS.background,
  },
  emptyText: {
    fontSize: FONT_SIZES.medium,
    color: LIGHT_COLORS.textSecondary,
    marginBottom: SPACING.md,
    textAlign: 'center',
  },
  button: {
    backgroundColor: LIGHT_COLORS.primary,
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 10,
  },
  buttonText: { color: '#FFFFFF', fontSize: FONT_SIZES.medium, fontWeight: 'bold' },
});