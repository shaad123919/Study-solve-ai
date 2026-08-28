import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ActivityIndicator, Image } from 'react-native';
import { Colors, Radius, Spacing, Typography } from '../theme/colors';
import { Header } from '../components/Header';
import { Button } from '../components/Button';
import { useApp } from '../context/AppContext';
import Ionicons from '@expo/vector-icons/Ionicons';

interface GoogleAuthScreenProps {
  onSuccess: (isNewUser: boolean) => void;
  onBack: () => void;
}

const MOCK_ACCOUNTS = [
  { name: 'Rohan Sharma', email: 'rohan.sharma@gmail.com', avatar: 'R' },
  { name: 'Priya Patel', email: 'priya.patel.study@gmail.com', avatar: 'P' },
];

export const GoogleAuthScreen: React.FC<GoogleAuthScreenProps> = ({ onSuccess, onBack }) => {
  const { loginWithGoogle } = useApp();
  const [selectedAccount, setSelectedAccount] = useState(MOCK_ACCOUNTS[0]);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleGoogleSignIn = async (account = selectedAccount) => {
    setLoading(true);
    setErrorMsg(null);

    try {
      const { isNewUser } = await loginWithGoogle(account.email, account.name);
      setLoading(false);
      onSuccess(isNewUser);
    } catch (err) {
      setLoading(false);
      setErrorMsg('Google Sign In failed. Please check network connection and try again.');
    }
  };

  return (
    <View style={styles.container}>
      <Header title="Google Sign In" showBack onBack={onBack} />

      <View style={styles.content}>
        {/* Google Header Logo */}
        <View style={styles.googleBrandArea}>
          <View style={styles.googleGLogo}>
            <Text style={styles.gLetter}>G</Text>
          </View>
          <Text style={styles.title}>Sign in with Google</Text>
          <Text style={styles.sub}>Choose an account to continue to StudySolve AI</Text>
        </View>

        {errorMsg && (
          <View style={styles.errorCard}>
            <Ionicons name="alert-circle" size={18} color={Colors.error} />
            <Text style={styles.errorText}>{errorMsg}</Text>
          </View>
        )}

        {/* Account Selector List */}
        <View style={styles.accountList}>
          {MOCK_ACCOUNTS.map((acc, idx) => {
            const isSelected = selectedAccount.email === acc.email;
            return (
              <TouchableOpacity
                key={idx}
                style={[styles.accountCard, isSelected && styles.accountCardSelected]}
                onPress={() => setSelectedAccount(acc)}
                disabled={loading}
              >
                <View style={styles.avatarCircle}>
                  <Text style={styles.avatarText}>{acc.avatar}</Text>
                </View>
                <View style={styles.accountInfo}>
                  <Text style={styles.accountName}>{acc.name}</Text>
                  <Text style={styles.accountEmail}>{acc.email}</Text>
                </View>

                <Ionicons
                  name={isSelected ? 'radio-button-on' : 'radio-button-off'}
                  size={20}
                  color={isSelected ? Colors.primary : Colors.textMuted}
                />
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Action Controls */}
        <View style={styles.actionSection}>
          <Button
            title={`Continue as ${selectedAccount.name.split(' ')[0]}`}
            size="lg"
            loading={loading}
            onPress={() => handleGoogleSignIn(selectedAccount)}
          />

          <Button
            title="Use Another Account"
            variant="outline"
            disabled={loading}
            onPress={() => {
              const customAcc = { name: 'New Student', email: 'new.student@gmail.com', avatar: 'N' };
              setSelectedAccount(customAcc);
              handleGoogleSignIn(customAcc);
            }}
            style={{ marginTop: Spacing.xs }}
          />
        </View>

        {/* Security Assurance */}
        <View style={styles.securityBox}>
          <Ionicons name="lock-closed-outline" size={14} color={Colors.textMuted} />
          <Text style={styles.securityText}>
            StudySolve AI strictly respects Google OAuth 2.0 privacy standards. Your password is never shared.
          </Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  content: {
    padding: Spacing.lg,
    flex: 1,
    justifyContent: 'center',
  },
  googleBrandArea: {
    alignItems: 'center',
    marginBottom: Spacing.xl,
  },
  googleGLogo: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#ffffff',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    marginBottom: Spacing.sm,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 3,
  },
  gLetter: {
    fontSize: 28,
    fontWeight: Typography.weights.bold,
    color: '#4285f4',
  },
  title: {
    fontSize: Typography.sizes.xl,
    fontWeight: Typography.weights.bold,
    color: Colors.textPrimary,
  },
  sub: {
    fontSize: Typography.sizes.xs + 1,
    color: Colors.textSecondary,
    marginTop: 2,
    textAlign: 'center',
  },
  errorCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.errorLight,
    borderWidth: 1,
    borderColor: '#fca5a5',
    padding: Spacing.sm,
    borderRadius: Radius.md,
    gap: Spacing.xs,
    marginBottom: Spacing.md,
  },
  errorText: {
    fontSize: Typography.sizes.xs,
    color: Colors.error,
    flex: 1,
  },
  accountList: {
    gap: Spacing.sm,
    marginBottom: Spacing.xl,
  },
  accountCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.card,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    borderRadius: Radius.md,
    padding: Spacing.md,
  },
  accountCardSelected: {
    borderColor: Colors.primary,
    backgroundColor: Colors.primaryLight,
  },
  avatarCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: Spacing.md,
  },
  avatarText: {
    fontSize: Typography.sizes.md,
    fontWeight: Typography.weights.bold,
    color: '#ffffff',
  },
  accountInfo: {
    flex: 1,
  },
  accountName: {
    fontSize: Typography.sizes.sm + 1,
    fontWeight: Typography.weights.bold,
    color: Colors.textPrimary,
  },
  accountEmail: {
    fontSize: Typography.sizes.xs,
    color: Colors.textSecondary,
  },
  actionSection: {
    gap: Spacing.xs,
    marginBottom: Spacing.lg,
  },
  securityBox: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingHorizontal: Spacing.md,
  },
  securityText: {
    fontSize: 11,
    color: Colors.textMuted,
    textAlign: 'center',
  },
});
