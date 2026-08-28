import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput } from 'react-native';
import { Colors, Radius, Spacing, Typography } from '../theme/colors';
import { Button } from '../components/Button';
import { ClassLevel, Language, SubjectName } from '../types';
import { useApp } from '../context/AppContext';
import Ionicons from '@expo/vector-icons/Ionicons';

const CLASSES: ClassLevel[] = ['Class 6', 'Class 7', 'Class 8', 'Class 9', 'Class 10', 'Class 11', 'Class 12', 'College'];
const LANGUAGES: Language[] = ['English', 'Hindi', 'Hinglish'];
const ALL_SUBJECTS: SubjectName[] = [
  'Mathematics',
  'Physics',
  'Chemistry',
  'Biology',
  'English',
  'Hindi',
  'History',
  'Computer Science',
];

interface OnboardingScreenProps {
  onComplete: () => void;
}

export const OnboardingScreen: React.FC<OnboardingScreenProps> = ({ onComplete }) => {
  const { completeOnboarding } = useApp();
  const [step, setStep] = useState<number>(1);
  const [name, setName] = useState<string>('');
  const [selectedClass, setSelectedClass] = useState<ClassLevel>('Class 10');
  const [preferredLanguage, setPreferredLanguage] = useState<Language>('Hinglish');
  const [selectedSubjects, setSelectedSubjects] = useState<SubjectName[]>([
    'Mathematics',
    'Physics',
    'Chemistry',
    'Biology',
  ]);

  const toggleSubject = (subj: SubjectName) => {
    if (selectedSubjects.includes(subj)) {
      if (selectedSubjects.length > 1) {
        setSelectedSubjects(selectedSubjects.filter((s) => s !== subj));
      }
    } else {
      setSelectedSubjects([...selectedSubjects, subj]);
    }
  };

  const handleNext = () => {
    if (step < 3) {
      setStep(step + 1);
    } else {
      completeOnboarding({
        name,
        selectedClass,
        preferredLanguage,
        subjects: selectedSubjects,
      });
      onComplete();
    }
  };

  return (
    <View style={styles.container}>
      {/* Header Bar */}
      <View style={styles.header}>
        <View style={styles.stepIndicator}>
          {[1, 2, 3].map((s) => (
            <View
              key={s}
              style={[
                styles.stepDot,
                step >= s && styles.stepDotActive,
                step === s && styles.stepDotCurrent,
              ]}
            />
          ))}
        </View>
        <Text style={styles.stepText}>Step {step} of 3</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {step === 1 && (
          <View>
            <Text style={styles.title}>Personalize Your Learning 🎓</Text>
            <Text style={styles.subtitle}>
              Tell us your details so StudySolve AI can adapt explanations to your school curriculum.
            </Text>

            <Text style={styles.label}>Your Name</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g. Rohan Sharma"
              placeholderTextColor={Colors.textMuted}
              value={name}
              onChangeText={setName}
            />

            <Text style={styles.label}>Select Your Class / Grade</Text>
            <View style={styles.grid}>
              {CLASSES.map((cls) => (
                <TouchableOpacity
                  key={cls}
                  style={[styles.chip, selectedClass === cls && styles.chipActive]}
                  onPress={() => setSelectedClass(cls)}
                >
                  <Ionicons
                    name={selectedClass === cls ? 'checkmark-circle' : 'school-outline'}
                    size={16}
                    color={selectedClass === cls ? Colors.primary : Colors.textSecondary}
                  />
                  <Text style={[styles.chipText, selectedClass === cls && styles.chipTextActive]}>
                    {cls}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        )}

        {step === 2 && (
          <View>
            <Text style={styles.title}>Preferred Explanation Language 💬</Text>
            <Text style={styles.subtitle}>
              How would you like your AI tutor to answer questions? You can change this anytime.
            </Text>

            <View style={styles.verticalList}>
              {LANGUAGES.map((lang) => {
                const isSelected = preferredLanguage === lang;
                return (
                  <TouchableOpacity
                    key={lang}
                    style={[styles.languageCard, isSelected && styles.languageCardActive]}
                    onPress={() => setPreferredLanguage(lang)}
                  >
                    <View style={styles.languageInfo}>
                      <Text style={[styles.languageTitle, isSelected && styles.languageTitleActive]}>
                        {lang}
                      </Text>
                      <Text style={styles.languageDesc}>
                        {lang === 'English' && 'Clear, textbook-style explanation in English'}
                        {lang === 'Hindi' && 'शुद्ध एवं सरल हिंदी में संपूर्ण विवरण'}
                        {lang === 'Hinglish' && 'Easy everyday mix of Hindi & English for quick understanding'}
                      </Text>
                    </View>
                    <Ionicons
                      name={isSelected ? 'radio-button-on' : 'radio-button-off'}
                      size={22}
                      color={isSelected ? Colors.primary : Colors.textMuted}
                    />
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>
        )}

        {step === 3 && (
          <View>
            <Text style={styles.title}>Select Your Main Subjects 📚</Text>
            <Text style={styles.subtitle}>
              Pick the subjects you want StudySolve AI to assist you with most frequently.
            </Text>

            <View style={styles.grid}>
              {ALL_SUBJECTS.map((subj) => {
                const isSelected = selectedSubjects.includes(subj);
                return (
                  <TouchableOpacity
                    key={subj}
                    style={[
                      styles.subjectChip,
                      isSelected && styles.subjectChipActive,
                    ]}
                    onPress={() => toggleSubject(subj)}
                  >
                    <Ionicons
                      name={isSelected ? 'checkbox' : 'square-outline'}
                      size={18}
                      color={isSelected ? Colors.primary : Colors.textMuted}
                    />
                    <Text style={[styles.subjectText, isSelected && styles.subjectTextActive]}>
                      {subj}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>
        )}
      </ScrollView>

      {/* Bottom Control */}
      <View style={styles.footer}>
        {step > 1 && (
          <Button
            title="Back"
            variant="outline"
            onPress={() => setStep(step - 1)}
            style={{ flex: 1, marginRight: Spacing.sm }}
          />
        )}
        <Button
          title={step === 3 ? 'Start Learning' : 'Continue'}
          onPress={handleNext}
          icon={step === 3 ? 'sparkles' : 'arrow-forward'}
          style={{ flex: step > 1 ? 2 : 1 }}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
    paddingTop: Spacing.xl,
  },
  header: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.cardBorder,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  stepIndicator: {
    flexDirection: 'row',
    gap: 6,
  },
  stepDot: {
    width: 24,
    height: 6,
    borderRadius: 3,
    backgroundColor: Colors.cardBorder,
  },
  stepDotActive: {
    backgroundColor: Colors.primaryBorder,
  },
  stepDotCurrent: {
    width: 32,
    backgroundColor: Colors.primary,
  },
  stepText: {
    fontSize: Typography.sizes.xs,
    fontWeight: Typography.weights.semibold,
    color: Colors.textSecondary,
  },
  scrollContent: {
    padding: Spacing.lg,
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
    marginBottom: Spacing.lg,
    lineHeight: 20,
  },
  label: {
    fontSize: Typography.sizes.sm,
    fontWeight: Typography.weights.semibold,
    color: Colors.textPrimary,
    marginTop: Spacing.sm,
    marginBottom: Spacing.xs + 2,
  },
  input: {
    backgroundColor: Colors.card,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    borderRadius: Radius.md,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.md - 2,
    fontSize: Typography.sizes.md,
    color: Colors.textPrimary,
    marginBottom: Spacing.md,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
    marginBottom: Spacing.md,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm + 2,
    borderRadius: Radius.md,
    backgroundColor: Colors.card,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    minWidth: '47%',
  },
  chipActive: {
    backgroundColor: Colors.primaryLight,
    borderColor: Colors.primary,
  },
  chipText: {
    fontSize: Typography.sizes.sm,
    fontWeight: Typography.weights.medium,
    color: Colors.textSecondary,
  },
  chipTextActive: {
    color: Colors.primary,
    fontWeight: Typography.weights.bold,
  },
  verticalList: {
    gap: Spacing.sm,
  },
  languageCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: Spacing.md,
    backgroundColor: Colors.card,
    borderRadius: Radius.md,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
  },
  languageCardActive: {
    backgroundColor: Colors.primaryLight,
    borderColor: Colors.primary,
  },
  languageInfo: {
    flex: 1,
    marginRight: Spacing.md,
  },
  languageTitle: {
    fontSize: Typography.sizes.md,
    fontWeight: Typography.weights.bold,
    color: Colors.textPrimary,
    marginBottom: 2,
  },
  languageTitleActive: {
    color: Colors.primary,
  },
  languageDesc: {
    fontSize: Typography.sizes.xs,
    color: Colors.textSecondary,
    lineHeight: 16,
  },
  subjectChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.md - 2,
    borderRadius: Radius.md,
    backgroundColor: Colors.card,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    width: '48%',
  },
  subjectChipActive: {
    backgroundColor: Colors.primaryLight,
    borderColor: Colors.primary,
  },
  subjectText: {
    fontSize: Typography.sizes.sm,
    fontWeight: Typography.weights.medium,
    color: Colors.textPrimary,
  },
  subjectTextActive: {
    color: Colors.primary,
    fontWeight: Typography.weights.bold,
  },
  footer: {
    padding: Spacing.md,
    backgroundColor: Colors.card,
    borderTopWidth: 1,
    borderTopColor: Colors.cardBorder,
    flexDirection: 'row',
  },
});
