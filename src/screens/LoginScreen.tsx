import React, { useState } from 'react';
import { View, Text, TextInput, Pressable, StyleSheet, ActivityIndicator } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/types';
import { LIGHT_COLORS, FONT_SIZES, SPACING } from '../constants/theme';
import { validateEmail, validatePassword } from '../utils/validation';
import { useAuth } from '../context/AuthContext';

type Props = NativeStackScreenProps<RootStackParamList, 'Login'>;

export default function LoginScreen({ navigation }: Props) {
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleLogin = async () => {
    const emailCheck = validateEmail(email);
    if (!emailCheck.isValid) {
      setError(emailCheck.error ?? 'Geçersiz e-posta.');
      return;
    }
    const passCheck = validatePassword(password);
    if (!passCheck.isValid) {
      setError(passCheck.error ?? 'Geçersiz şifre.');
      return;
    }

    try {
      setSubmitting(true);
      setError(null);
      await login(email, password);
    } catch {
      setError('Giriş başarısız. E-posta veya şifre hatalı.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>SporTakip Giriş</Text>

      {error && <Text style={styles.errorText}>{error}</Text>}

      <TextInput
        style={styles.input}
        placeholder="E-posta"
        placeholderTextColor={LIGHT_COLORS.textSecondary}
        keyboardType="email-address"
        autoCapitalize="none"
        value={email}
        onChangeText={setEmail}
      />
      <TextInput
        style={styles.input}
        placeholder="Şifre"
        placeholderTextColor={LIGHT_COLORS.textSecondary}
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      <Pressable style={styles.button} onPress={handleLogin} disabled={submitting}>
        {submitting ? (
          <ActivityIndicator color="#FFFFFF" />
        ) : (
          <Text style={styles.buttonText}>Giriş Yap</Text>
        )}
      </Pressable>

      <Pressable onPress={() => navigation.navigate('Register')}>
        <Text style={styles.linkText}>Hesabın yok mu? Kayıt Ol</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: SPACING.lg, backgroundColor: LIGHT_COLORS.background },
  title: { fontSize: FONT_SIZES.title, fontWeight: 'bold', color: LIGHT_COLORS.text, marginBottom: SPACING.lg, textAlign: 'center' },
  input: { backgroundColor: LIGHT_COLORS.card, borderWidth: 1, borderColor: LIGHT_COLORS.border, borderRadius: 8, padding: 12, fontSize: FONT_SIZES.medium, color: LIGHT_COLORS.text, marginBottom: SPACING.md },
  errorText: { color: LIGHT_COLORS.danger, marginBottom: SPACING.sm, textAlign: 'center' },
  button: { backgroundColor: LIGHT_COLORS.primary, padding: 14, borderRadius: 10, alignItems: 'center', marginBottom: SPACING.md },
  buttonText: { color: '#FFFFFF', fontSize: FONT_SIZES.medium, fontWeight: 'bold' },
  linkText: { color: LIGHT_COLORS.primary, textAlign: 'center', fontSize: FONT_SIZES.medium },
});