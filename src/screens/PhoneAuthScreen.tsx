import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import { Colors, Radius, Spacing, Typography } from '../theme/colors';
import { Header } from '../components/Header';
import { Button } from '../components/Button';
import { useApp } from '../context/AppContext';
import Ionicons from '@expo/vector-icons/Ionicons';

interface PhoneAuthScreenProps {
  onSuccess: (isNewUser: boolean) => void;
  onBack: () => void;
}

const COUNTRIES = [
  { code: '+91', flag: '🇮🇳', name: 'India' },
  { code: '+1', flag: '🇺🇸', name: 'USA' },
  { code: '+44', flag: '🇬🇧', name: 'UK' },
  { code: '+971', flag: '🇦🇪', name: 'UAE' },
];

export const PhoneAuthScreen: React.FC<PhoneAuthScreenProps> = ({ onSuccess, onBack }) => {
  const { sendPhoneOtp, verifyPhoneOtp } = useApp();

  const [step, setStep] = useState<'phone' | 'otp'>('phone');
  const [selectedCountry, setSelectedCountry] = useState(COUNTRIES[0]);
  const [phoneNumber, setPhoneNumber] = useState('9876543210');
  
  // OTP state (6 digit array)
  const [otpDigits, setOtpDigits] = useState<string[]>(['1', '2', '3', '4', '5', '6']);
  const [timer, setTimer] = useState<number>(30);
  const [loading, setLoading] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const inputRefs = useRef<(TextInput | null)[]>([]);

  useEffect(() => {
    let interval: any;
    if (step === 'otp' && timer > 0) {
      interval = setInterval(() => setTimer((t) => t - 1), 1000);
    }
    return () => clearInterval(interval);
  }, [step, timer]);

  const handleSendOtp = async () => {
    const cleaned = phoneNumber.replace(/\D/g, '');
    if (cleaned.length < 10) {
      setErrorMsg('Please enter a valid 10-digit mobile number.');
      return;
    }

    setLoading(true);
    setErrorMsg(null);

    try {
      await sendPhoneOtp(cleaned, selectedCountry.code);
      setLoading(false);
      setStep('otp');
      setTimer(30);
    } catch (err) {
      setLoading(false);
      setErrorMsg('Failed to send OTP. Please try again.');
    }
  };

  const handleDigitChange = (text: string, index: number) => {
    const newOtp = [...otpDigits];
    newOtp[index] = text.slice(-1);
    setOtpDigits(newOtp);

    // Auto focus next box
    if (text && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyPress = (e: any, index: number) => {
    if (e.nativeEvent.key === 'Backspace' && !otpDigits[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleVerifyOtp = async () => {
    const fullOtp = otpDigits.join('');
    if (fullOtp.length < 6) {
      setErrorMsg('Please enter the complete 6-digit OTP code.');
      return;
    }

    setLoading(true);
    setErrorMsg(null);

    try {
      const { isNewUser } = await verifyPhoneOtp(fullOtp, phoneNumber);
      setLoading(false);
      onSuccess(isNewUser);
    } catch (err: any) {
      setLoading(false);
      setErrorMsg(err.message || 'Invalid OTP code. Please enter 123456 to verify.');
    }
  };

  const handleResendOtp = () => {
    if (timer === 0) {
      setTimer(30);
      setErrorMsg(null);
      // Resend simulation
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <Header
        title={step === 'phone' ? 'Phone Login' : 'Verify OTP'}
        showBack
        onBack={() => {
          if (step === 'otp') {
            setStep('phone');
            setErrorMsg(null);
          } else {
            onBack();
          }
        }}
      />

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {step === 'phone' && (
          <View>
            <View style={styles.iconCircle}>
              <Ionicons name="call-outline" size={32} color={Colors.primary} />
            </View>

            <Text style={styles.title}>Enter Your Phone Number</Text>
            <Text style={styles.subtitle}>
              We will send you a 6-digit one-time password (OTP) to log in securely.
            </Text>

            {errorMsg && (
              <View style={styles.errorBox}>
                <Ionicons name="alert-circle" size={16} color={Colors.error} />
                <Text style={styles.errorText}>{errorMsg}</Text>
              </View>
            )}

            {/* Country Selector Pills */}
            <Text style={styles.label}>Select Country Code</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.countryScroll}>
              {COUNTRIES.map((c) => {
                const isSelected = selectedCountry.code === c.code;
                return (
                  <TouchableOpacity
                    key={c.code}
                    style={[styles.countryPill, isSelected && styles.countryPillActive]}
                    onPress={() => setSelectedCountry(c)}
                  >
                    <Text style={styles.flagText}>{c.flag}</Text>
                    <Text style={[styles.countryCodeText, isSelected && styles.countryCodeTextActive]}>
                      {c.code} ({c.name})
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </ScrollView>

            {/* Phone Number Input */}
            <Text style={styles.label}>Mobile Number</Text>
            <View style={styles.phoneInputRow}>
              <View style={styles.codeBadge}>
                <Text style={styles.codeBadgeText}>{selectedCountry.flag} {selectedCountry.code}</Text>
              </View>
              <TextInput
                style={styles.phoneInput}
                placeholder="98765 43210"
                placeholderTextColor={Colors.textMuted}
                keyboardType="phone-pad"
                value={phoneNumber}
                onChangeText={(val) => {
                  setPhoneNumber(val);
                  setErrorMsg(null);
                }}
                maxLength={10}
              />
            </View>

            <Button
              title="Get OTP Code"
              size="lg"
              loading={loading}
              icon="paper-plane-outline"
              onPress={handleSendOtp}
              style={{ marginTop: Spacing.lg }}
            />
          </View>
        )}

        {step === 'otp' && (
          <View>
            <View style={styles.iconCircle}>
              <Ionicons name="key-outline" size={32} color={Colors.accent} />
            </View>

            <Text style={styles.title}>Enter 6-Digit OTP</Text>
            <Text style={styles.subtitle}>
              Verification code sent to{' '}
              <Text style={styles.highlightPhone}>{selectedCountry.code} {phoneNumber}</Text>
            </Text>

            {errorMsg && (
              <View style={styles.errorBox}>
                <Ionicons name="alert-circle" size={16} color={Colors.error} />
                <Text style={styles.errorText}>{errorMsg}</Text>
              </View>
            )}

            {/* 6-Digit OTP Box Grid */}
            <View style={styles.otpGrid}>
              {otpDigits.map((digit, index) => (
                <TextInput
                  key={index}
                  ref={(ref) => (inputRefs.current[index] = ref)}
                  style={[styles.otpBox, digit ? styles.otpBoxFilled : null]}
                  keyboardType="number-pad"
                  maxLength={1}
                  value={digit}
                  onChangeText={(text) => handleDigitChange(text, index)}
                  onKeyPress={(e) => handleKeyPress(e, index)}
                  secureTextEntry // Obscure OTP per prompt requirement
                />
              ))}
            </View>

            {/* Resend Timer */}
            <View style={styles.resendRow}>
              <Text style={styles.resendLabel}>Didn't receive code?</Text>
              <TouchableOpacity disabled={timer > 0} onPress={handleResendOtp}>
                <Text style={[styles.resendAction, timer > 0 && styles.resendDisabled]}>
                  {timer > 0 ? `Resend OTP in ${timer}s` : 'Resend OTP Now'}
                </Text>
              </TouchableOpacity>
            </View>

            <Button
              title="Verify & Proceed"
              size="lg"
              loading={loading}
              icon="checkmark-circle-outline"
              onPress={handleVerifyOtp}
              style={{ marginTop: Spacing.lg }}
            />
          </View>
        )}
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  content: {
    padding: Spacing.lg,
    paddingTop: Spacing.xl,
  },
  iconCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: Colors.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.md,
    borderWidth: 1,
    borderColor: Colors.primaryBorder,
  },
  title: {
    fontSize: Typography.sizes.xl,
    fontWeight: Typography.weights.bold,
    color: Colors.textPrimary,
    marginBottom: Spacing.xs,
  },
  subtitle: {
    fontSize: Typography.sizes.sm,
    color: Colors.textSecondary,
    lineHeight: 20,
    marginBottom: Spacing.lg,
  },
  highlightPhone: {
    color: Colors.textPrimary,
    fontWeight: Typography.weights.bold,
  },
  errorBox: {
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
  label: {
    fontSize: Typography.sizes.xs,
    fontWeight: Typography.weights.bold,
    color: Colors.textSecondary,
    marginBottom: Spacing.xs,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  countryScroll: {
    marginBottom: Spacing.md,
  },
  countryPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs + 2,
    borderRadius: Radius.full,
    backgroundColor: Colors.card,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    marginRight: Spacing.xs,
  },
  countryPillActive: {
    backgroundColor: Colors.primaryLight,
    borderColor: Colors.primary,
  },
  flagText: {
    fontSize: 14,
  },
  countryCodeText: {
    fontSize: Typography.sizes.xs,
    color: Colors.textSecondary,
  },
  countryCodeTextActive: {
    color: Colors.primary,
    fontWeight: Typography.weights.bold,
  },
  phoneInputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.card,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    borderRadius: Radius.md,
    overflow: 'hidden',
  },
  codeBadge: {
    backgroundColor: Colors.background,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.md - 2,
    borderRightWidth: 1,
    borderRightColor: Colors.cardBorder,
  },
  codeBadgeText: {
    fontSize: Typography.sizes.md,
    fontWeight: Typography.weights.bold,
    color: Colors.textPrimary,
  },
  phoneInput: {
    flex: 1,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.md - 2,
    fontSize: Typography.sizes.lg,
    color: Colors.textPrimary,
    fontWeight: Typography.weights.semibold,
    letterSpacing: 1,
  },
  otpGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: Spacing.lg,
    marginTop: Spacing.xs,
  },
  otpBox: {
    width: 44,
    height: 52,
    borderRadius: Radius.md,
    backgroundColor: Colors.card,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    textAlign: 'center',
    fontSize: Typography.sizes.xl,
    fontWeight: Typography.weights.bold,
    color: Colors.textPrimary,
  },
  otpBoxFilled: {
    borderColor: Colors.primary,
    backgroundColor: Colors.primaryLight,
  },
  resendRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: Spacing.xs,
  },
  resendLabel: {
    fontSize: Typography.sizes.xs,
    color: Colors.textSecondary,
  },
  resendAction: {
    fontSize: Typography.sizes.xs,
    fontWeight: Typography.weights.bold,
    color: Colors.primary,
  },
  resendDisabled: {
    color: Colors.textMuted,
  },
});
