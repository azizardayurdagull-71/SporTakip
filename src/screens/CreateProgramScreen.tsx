import React, { useRef, useState, ComponentRef } from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Alert,
} from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/types';
import { LIGHT_COLORS, FONT_SIZES, SPACING } from '../constants/theme';
import { validateProgramForm } from '../utils/validation';
import { usePrograms } from '../context/ProgramContext';

type Props = NativeStackScreenProps<RootStackParamList, 'CreateProgram'>;
type TextInputRef = ComponentRef<typeof TextInput>;

export default function CreateProgramScreen({ navigation }: Props) {
  const { addProgram } = usePrograms();

  const [name, setName] = useState('');
  const [targetDay, setTargetDay] = useState('');
  const [exerciseName, setExerciseName] = useState('');
  const [sets, setSets] = useState('3');
  const [reps, setReps] = useState('12');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const dayRef = useRef<TextInputRef>(null);
  const exerciseRef = useRef<TextInputRef>(null);
  const setsRef = useRef<TextInputRef>(null);
  const repsRef = useRef<TextInputRef>(null);

  const handleSave = () => {
    const result = validateProgramForm(name, targetDay, exerciseName, sets, reps);
    if (!result.isValid) {
      setErrorMsg(result.error ?? 'Lütfen alanları kontrol edin.');
      return;
    }

    addProgram(name, targetDay, {
      name: exerciseName,
      sets: Number(sets),
      reps: Number(reps),
    });

    setErrorMsg(null);
    Alert.alert('Başarılı', `"${name.trim()}" programı kaydedildi.`, [
      { text: 'Tamam', onPress: () => navigation.goBack() },
    ]);
  };

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <Text style={styles.title}>Yeni Antrenman Programı</Text>

        {errorMsg && (
          <View style={styles.errorBox}>
            <Text style={styles.errorText}>{errorMsg}</Text>
          </View>
        )}

        <Text style={styles.label}>Program Adı</Text>
        <TextInput
          style={styles.input}
          placeholder="Örn: Göğüs & Arka Kol"
          placeholderTextColor={LIGHT_COLORS.textSecondary}
          value={name}
          onChangeText={setName}
          returnKeyType="next"
          onSubmitEditing={() => dayRef.current?.focus()}
        />

        <Text style={styles.label}>Hedef Gün</Text>
        <TextInput
          ref={dayRef}
          style={styles.input}
          placeholder="Örn: Pazartesi"
          placeholderTextColor={LIGHT_COLORS.textSecondary}
          value={targetDay}
          onChangeText={setTargetDay}
          returnKeyType="next"
          onSubmitEditing={() => exerciseRef.current?.focus()}
        />

        <Text style={styles.label}>İlk Hareket Adı</Text>
        <TextInput
          ref={exerciseRef}
          style={styles.input}
          placeholder="Örn: Bench Press"
          placeholderTextColor={LIGHT_COLORS.textSecondary}
          value={exerciseName}
          onChangeText={setExerciseName}
          returnKeyType="next"
          onSubmitEditing={() => setsRef.current?.focus()}
        />

        <View style={styles.row}>
          <View style={styles.half}>
            <Text style={styles.label}>Set</Text>
            <TextInput
              ref={setsRef}
              style={styles.input}
              keyboardType="number-pad"
              value={sets}
              onChangeText={setSets}
              returnKeyType="next"
              onSubmitEditing={() => repsRef.current?.focus()}
            />
          </View>
          <View style={styles.half}>
            <Text style={styles.label}>Tekrar</Text>
            <TextInput
              ref={repsRef}
              style={styles.input}
              keyboardType="number-pad"
              value={reps}
              onChangeText={setReps}
              returnKeyType="done"
              onSubmitEditing={handleSave}
            />
          </View>
        </View>

        <Pressable style={styles.button} onPress={handleSave}>
          <Text style={styles.buttonText}>Programı Kaydet</Text>
        </Pressable>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: LIGHT_COLORS.background },
  container: { padding: SPACING.lg },
  title: {
    fontSize: FONT_SIZES.large,
    fontWeight: 'bold',
    color: LIGHT_COLORS.text,
    marginBottom: SPACING.md,
  },
  label: {
    fontSize: FONT_SIZES.small,
    fontWeight: '600',
    color: LIGHT_COLORS.textSecondary,
    marginBottom: 4,
    marginTop: SPACING.sm,
  },
  input: {
    backgroundColor: LIGHT_COLORS.card,
    borderWidth: 1,
    borderColor: LIGHT_COLORS.border,
    borderRadius: 8,
    padding: 12,
    fontSize: FONT_SIZES.medium,
    color: LIGHT_COLORS.text,
  },
  row: { flexDirection: 'row', gap: SPACING.md },
  half: { flex: 1 },
  errorBox: {
    backgroundColor: '#FEE2E2',
    padding: 10,
    borderRadius: 8,
    marginBottom: SPACING.sm,
  },
  errorText: { color: LIGHT_COLORS.danger, fontSize: FONT_SIZES.small },
  button: {
    backgroundColor: LIGHT_COLORS.primary,
    padding: 14,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: SPACING.lg,
  },
  buttonText: { color: '#FFFFFF', fontSize: FONT_SIZES.medium, fontWeight: 'bold' },
});