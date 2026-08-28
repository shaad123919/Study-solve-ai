import React from 'react';
import { View, Text, StyleSheet, Modal, ScrollView, TouchableOpacity } from 'react-native';
import { Colors, Radius, Spacing, Typography } from '../theme/colors';
import { Button } from './Button';
import Ionicons from '@expo/vector-icons/Ionicons';

interface TermsPrivacyModalProps {
  visible: boolean;
  type: 'terms' | 'privacy';
  onClose: () => void;
}

export const TermsPrivacyModal: React.FC<TermsPrivacyModalProps> = ({ visible, type, onClose }) => {
  const isTerms = type === 'terms';

  return (
    <Modal visible={visible} transparent animationType="slide">
      <View style={styles.overlay}>
        <View style={styles.modalCard}>
          <View style={styles.header}>
            <View style={styles.titleRow}>
              <Ionicons
                name={isTerms ? 'document-text-outline' : 'shield-checkmark-outline'}
                size={22}
                color={Colors.primary}
              />
              <Text style={styles.title}>{isTerms ? 'Terms of Service' : 'Privacy Policy'}</Text>
            </View>
            <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
              <Ionicons name="close" size={22} color={Colors.textPrimary} />
            </TouchableOpacity>
          </View>

          <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
            <Text style={styles.updatedText}>Last updated: October 2024 • StudySolve AI</Text>

            {isTerms ? (
              <>
                <Text style={styles.heading}>1. Acceptance of Terms</Text>
                <Text style={styles.paragraph}>
                  By creating an account or accessing StudySolve AI, you agree to be bound by these terms. StudySolve AI is an artificial intelligence powered tutoring platform designed to assist students from Class 6 to 12 in understanding mathematics, science, and humanities concepts.
                </Text>

                <Text style={styles.heading}>2. Use of AI Tutoring Features</Text>
                <Text style={styles.paragraph}>
                  StudySolve AI provides instant solutions, step-by-step mathematical explanations, and practice questions. While our AI strive for 100% accuracy based on NCERT guidelines, explanations should be used as educational study aid alongside school curriculum.
                </Text>

                <Text style={styles.heading}>3. User Accounts & Security</Text>
                <Text style={styles.paragraph}>
                  You are responsible for maintaining the confidentiality of your login credentials (via Google or Phone OTP). Never share your OTP codes with anyone.
                </Text>
              </>
            ) : (
              <>
                <Text style={styles.heading}>1. Data We Collect</Text>
                <Text style={styles.paragraph}>
                  We collect minimal learning information necessary to personalize your tutoring experience: your name, grade/class, preferred language, and subject selections. We do NOT collect unnecessary personal information.
                </Text>

                <Text style={styles.heading}>2. Secure Phone & Google Login</Text>
                <Text style={styles.paragraph}>
                  Authentication is handled securely via encrypted single-use 6-digit OTPs and OAuth 2.0. Passwords and OTP codes are never stored or displayed in plain text after entry.
                </Text>

                <Text style={styles.heading}>3. Data Protection</Text>
                <Text style={styles.paragraph}>
                  Your practice scores, chat history, and study progress are stored securely on your device and encrypted cloud storage solely for tracking your personal learning journey.
                </Text>
              </>
            )}
          </ScrollView>

          <View style={styles.footer}>
            <Button title="I Understand & Agree" onPress={onClose} size="md" />
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  modalCard: {
    backgroundColor: Colors.card,
    borderTopLeftRadius: Radius.xl,
    borderTopRightRadius: Radius.xl,
    padding: Spacing.lg,
    maxHeight: '80%',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
  },
  title: {
    fontSize: Typography.sizes.lg,
    fontWeight: Typography.weights.bold,
    color: Colors.textPrimary,
  },
  closeBtn: {
    padding: 4,
  },
  scroll: {
    marginBottom: Spacing.md,
  },
  updatedText: {
    fontSize: Typography.sizes.xs,
    color: Colors.textMuted,
    marginBottom: Spacing.md,
  },
  heading: {
    fontSize: Typography.sizes.sm,
    fontWeight: Typography.weights.bold,
    color: Colors.textPrimary,
    marginTop: Spacing.sm,
    marginBottom: 4,
  },
  paragraph: {
    fontSize: Typography.sizes.xs + 1,
    color: Colors.textSecondary,
    lineHeight: 20,
    marginBottom: Spacing.xs,
  },
  footer: {
    paddingTop: Spacing.xs,
  },
});
