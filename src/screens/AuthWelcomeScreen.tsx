import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image, ScrollView } from 'react-native';
import { Colors, Radius, Spacing, Typography, Shadows } from '../theme/colors';
import { Button } from '../components/Button';
import { TermsPrivacyModal } from '../components/TermsPrivacyModal';
import Ionicons from '@expo/vector-icons/Ionicons';

interface AuthWelcomeScreenProps {
  onContinueGoogle: () => void;
  onContinuePhone: () => void;
  onLogin: () => void;
  onSignUp: () => void;
}

export const AuthWelcomeScreen: React.FC<AuthWelcomeScreenProps> = ({
  onContinueGoogle,
  onContinuePhone,
  onLogin,
  onSignUp,
}) => {
  const [legalModalType, setLegalModalType] = useState<'terms' | 'privacy' | null>(null);

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {/* Brand Badge */}
        <View style={styles.headerArea}>
          <View style={styles.logoBadge}>
            <Ionicons name="sparkles" size={42} color="#ffffff" />
          </View>
          <Text style={styles.brandName}>StudySolve AI</Text>
          <Text style={styles.tagline}>“Learn smarter. Understand better.”</Text>
        </View>

        {/* Hero Welcome Card */}
        <View style={styles.welcomeCard}>
          <Text style={styles.heading}>Welcome to StudySolve AI 👋</Text>
          <Text style={styles.subtitle}>
            Your personal AI tutor for smarter learning, solving NCERT questions, and mastering board exams.
          </Text>

          {/* Feature Pillars */}
          <View style={styles.featureList}>
            <View style={styles.featureRow}>
              <View style={styles.featureIcon}>
                <Ionicons name="checkmark-circle" size={16} color={Colors.primary} />
              </View>
              <Text style={styles.featureText}>Step-by-step Math & Science solutions</Text>
            </View>

            <View style={styles.featureRow}>
              <View style={styles.featureIcon}>
                <Ionicons name="checkmark-circle" size={16} color={Colors.primary} />
              </View>
              <Text style={styles.featureText}>Personalized explanations in English & Hinglish</Text>
            </View>

            <View style={styles.featureRow}>
              <View style={styles.featureIcon}>
                <Ionicons name="checkmark-circle" size={16} color={Colors.primary} />
              </View>
              <Text style={styles.featureText}>Practice quizzes aligned with Class 6–12 CBSE</Text>
            </View>
          </View>
        </View>

        {/* Primary Auth Actions */}
        <View style={styles.actionsContainer}>
          {/* Custom Google Button */}
          <TouchableOpacity style={styles.googleBtn} activeOpacity={0.85} onPress={onContinueGoogle}>
            <View style={styles.googleIconCircle}>
              <Text style={styles.googleGText}>G</Text>
            </View>
            <Text style={styles.googleBtnText}>Continue with Google</Text>
          </TouchableOpacity>

          {/* Phone Button */}
          <Button
            title="Continue with Phone Number"
            variant="secondary"
            icon="call-outline"
            size="lg"
            onPress={onContinuePhone}
            style={styles.phoneBtn}
          />

          {/* Secondary Text Links */}
          <View style={styles.linkRow}>
            <TouchableOpacity onPress={onLogin}>
              <Text style={styles.linkText}>
                Already have an account? <Text style={styles.linkHighlight}>Log in</Text>
              </Text>
            </TouchableOpacity>

            <View style={styles.dotDivider} />

            <TouchableOpacity onPress={onSignUp}>
              <Text style={styles.linkText}>
                New student? <Text style={styles.linkHighlight}>Sign up</Text>
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>

      {/* Footer Legal Terms */}
      <View style={styles.legalFooter}>
        <Text style={styles.legalText}>
          By continuing, you agree to our{' '}
          <Text style={styles.legalLink} onPress={() => setLegalModalType('terms')}>
            Terms of Service
          </Text>{' '}
          and{' '}
          <Text style={styles.legalLink} onPress={() => setLegalModalType('privacy')}>
            Privacy Policy
          </Text>
          .
        </Text>
      </View>

      {/* Terms/Privacy Modal */}
      {legalModalType && (
        <TermsPrivacyModal
          visible={true}
          type={legalModalType}
          onClose={() => setLegalModalType(null)}
        />
      )}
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
    paddingTop: Spacing.xxl,
    alignItems: 'center',
  },
  headerArea: {
    alignItems: 'center',
    marginBottom: Spacing.lg,
  },
  logoBadge: {
    width: 80,
    height: 80,
    borderRadius: 20,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.sm,
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 6,
  },
  brandName: {
    fontSize: Typography.sizes.hero - 4,
    fontWeight: Typography.weights.bold,
    color: Colors.textPrimary,
    letterSpacing: -0.5,
  },
  tagline: {
    fontSize: Typography.sizes.xs + 1,
    color: Colors.textSecondary,
    fontStyle: 'italic',
    marginTop: 2,
  },
  welcomeCard: {
    width: '100%',
    backgroundColor: Colors.card,
    borderRadius: Radius.lg,
    padding: Spacing.lg,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    marginBottom: Spacing.xl,
    ...Shadows.subtle,
  },
  heading: {
    fontSize: Typography.sizes.xl,
    fontWeight: Typography.weights.bold,
    color: Colors.textPrimary,
    marginBottom: Spacing.xs,
  },
  subtitle: {
    fontSize: Typography.sizes.sm,
    color: Colors.textSecondary,
    lineHeight: 20,
    marginBottom: Spacing.md,
  },
  featureList: {
    gap: Spacing.xs + 2,
    borderTopWidth: 1,
    borderTopColor: Colors.cardBorder,
    paddingTop: Spacing.sm,
  },
  featureRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs + 2,
  },
  featureIcon: {
    marginTop: 1,
  },
  featureText: {
    fontSize: Typography.sizes.xs + 1,
    color: Colors.textPrimary,
    fontWeight: Typography.weights.medium,
  },
  actionsContainer: {
    width: '100%',
    gap: Spacing.sm,
  },
  googleBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    borderRadius: Radius.lg,
    paddingVertical: Spacing.md - 2,
    paddingHorizontal: Spacing.lg,
    shadowColor: '#1c1c1c',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 2,
  },
  googleIconCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#ea4335',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: Spacing.sm,
  },
  googleGText: {
    color: '#ffffff',
    fontWeight: Typography.weights.bold,
    fontSize: 14,
  },
  googleBtnText: {
    fontSize: Typography.sizes.md,
    fontWeight: Typography.weights.bold,
    color: Colors.textPrimary,
  },
  phoneBtn: {
    borderRadius: Radius.lg,
  },
  linkRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: Spacing.sm,
    gap: Spacing.xs + 2,
  },
  linkText: {
    fontSize: Typography.sizes.xs + 1,
    color: Colors.textSecondary,
  },
  linkHighlight: {
    color: Colors.primary,
    fontWeight: Typography.weights.bold,
  },
  dotDivider: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: Colors.textMuted,
  },
  legalFooter: {
    padding: Spacing.md,
    alignItems: 'center',
  },
  legalText: {
    fontSize: 11,
    color: Colors.textMuted,
    textAlign: 'center',
    lineHeight: 16,
  },
  legalLink: {
    color: Colors.primary,
    fontWeight: Typography.weights.semibold,
    textDecorationLine: 'underline',
  },
});
