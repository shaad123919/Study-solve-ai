import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TextInput, TouchableOpacity } from 'react-native';
import { Colors, Radius, Spacing, Typography, Shadows } from '../theme/colors';
import { Header } from '../components/Header';
import { Button } from '../components/Button';
import { useApp } from '../context/AppContext';
import { ClassLevel, Language, SubjectName } from '../types';
import Ionicons from '@expo/vector-icons/Ionicons';

interface ProfileSetupScreenProps {
  onComplete: () => void;
}

const CLASSES: ClassLevel[] = ['Class 6', 'Class 7', 'Class 8', 'Class 9', 'Class 10', 'Class 11', 'Class 12', 'College'];
const BOARDS = ['CBSE Board', 'ICSE / ISC', 'State Board', 'IB / Cambridge'];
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

export const ProfileSetupScreen: React.FC<ProfileSetupScreenProps> = ({ onComplete }) => {
  const { completeProfileSetup, userProfile } = useApp();

  const [name, setName] = useState(userProfile.name || 'Rohan Sharma');
  const [selectedClass, setSelectedClass] = useState<ClassLevel>(userProfile.selectedClass || 'Class 10');
  const [selectedBoard, setSelectedBoard] = useState<string>(userProfile.board || 'CBSE Board');
  const [preferredLanguage, setPreferredLanguage] = useState<Language>(userProfile.preferredLanguage || 'Hinglish');
  const [selectedSubjects, setSelectedSubjects] = useState<SubjectName[]>([
    'Mathematics',
    'Physics',
    'Chemistry',
    'Biology',
  ]);
  const [isDone, setIsDone] = useState(false);

  const toggleSubject = (subj: SubjectName) => {
    if (selectedSubjects.includes(subj)) {
      if (selectedSubjects.length > 1) {
        setSelectedSubjects(selectedSubjects.filter((s) => s !== subj));
      }
    } else {
      setSelectedSubjects([...selectedSubjects, subj]);
    }
  };

  const handleFinish = () => {
    completeProfileSetup({
      name: name.trim() || 'Student',
      selectedClass,
      preferredLanguage,
      subjects: selectedSubjects,
      board: selectedBoard,
    });
    setIsDone(true);
    setTimeout(() => {
      onComplete();
    }, 1200);
  };

  if (isDone) {
    return (
      <View style={styles.successContainer}>
        <View style={styles.successCard}>
          <View style={styles.successIconBg}>
            <Ionicons name="checkmark-circle" size={56} color={Colors.success} />
          </View>
          <Text style={styles.successTitle}>Your StudySolve AI profile is ready! 🎉</Text>
          <Text style={styles.successSub}>
            Welcome aboard, {name}! Setting up your personalized NCERT AI tutor workspace...
          </Text>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Header title="Set Up Your Learning Profile" subtitle="Customize AI Tutor for NCERT & School Curriculum" />

      <ScrollView style={styles.scroll} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {/* Name */}
        <Text style={styles.fieldLabel}>Your Full Name</Text>
        <TextInput
          style={styles.textInput}
          placeholder="e.g. Rohan Sharma"
          placeholderTextColor={Colors.textMuted}
          value={name}
          onChangeText={setName}
        />

        {/* Class Selection */}
        <Text style={styles.fieldLabel}>Select Your Class / Grade</Text>
        <View style={styles.grid}>
          {CLASSES.map((cls) => {
            const isSelected = selectedClass === cls;
            return (
              <TouchableOpacity
                key={cls}
                style={[styles.chip, isSelected && styles.chipActive]}
                onPress={() => setSelectedClass(cls)}
              >
                <Ionicons
                  name={isSelected ? 'checkmark-circle' : 'school-outline'}
                  size={16}
                  color={isSelected ? Colors.primary : Colors.textSecondary}
                />
                <Text style={[styles.chipText, isSelected && styles.chipTextActive]}>{cls}</Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Board Selection */}
        <Text style={styles.fieldLabel}>Education Board (Optional)</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.horizScroll}>
          {BOARDS.map((bd) => {
            const isSelected = selectedBoard === bd;
            return (
              <TouchableOpacity
                key={bd}
                style={[styles.boardPill, isSelected && styles.boardPillActive]}
                onPress={() => setSelectedBoard(bd)}
              >
                <Text style={[styles.boardText, isSelected && styles.boardTextActive]}>{bd}</Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* Explanation Language */}
        <Text style={styles.fieldLabel}>Preferred Explanation Language</Text>
        <View style={styles.langRow}>
          {LANGUAGES.map((lang) => {
            const isSelected = preferredLanguage === lang;
            return (
              <TouchableOpacity
                key={lang}
                style={[styles.langCard, isSelected && styles.langCardActive]}
                onPress={() => setPreferredLanguage(lang)}
              >
                <Text style={[styles.langTitle, isSelected && styles.langTitleActive]}>{lang}</Text>
                <Text style={styles.langSub}>
                  {lang === 'Hinglish' ? 'Hindi + English mix' : lang === 'Hindi' ? 'शुद्ध हिंदी' : 'Pure English'}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Main Subjects */}
        <Text style={styles.fieldLabel}>Select Your Main Subjects</Text>
        <View style={styles.grid}>
          {ALL_SUBJECTS.map((subj) => {
            const isSelected = selectedSubjects.includes(subj);
            return (
              <TouchableOpacity
                key={subj}
                style={[styles.subjectChip, isSelected && styles.subjectChipActive]}
                onPress={() => toggleSubject(subj)}
              >
                <Ionicons
                  name={isSelected ? 'checkbox' : 'square-outline'}
                  size={18}
                  color={isSelected ? Colors.primary : Colors.textMuted}
                />
                <Text style={[styles.subjectText, isSelected && styles.subjectTextActive]}>{subj}</Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </ScrollView>

      {/* Footer */}
      <View style={styles.footer}>
        <Button
          title="Continue to Home Dashboard"
          size="lg"
          icon="arrow-forward"
          onPress={handleFinish}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scroll: {
    flex: 1,
  },
  content: {
    padding: Spacing.lg,
    paddingBottom: Spacing.xxl,
  },
  fieldLabel: {
    fontSize: Typography.sizes.xs,
    fontWeight: Typography.weights.bold,
    color: Colors.textSecondary,
    marginBottom: Spacing.xs,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  textInput: {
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
    width: '48%',
  },
  chipActive: {
    backgroundColor: Colors.primaryLight,
    borderColor: Colors.primary,
  },
  chipText: {
    fontSize: Typography.sizes.xs + 1,
    color: Colors.textSecondary,
    fontWeight: Typography.weights.medium,
  },
  chipTextActive: {
    color: Colors.primary,
    fontWeight: Typography.weights.bold,
  },
  horizScroll: {
    marginBottom: Spacing.md,
  },
  boardPill: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs + 2,
    borderRadius: Radius.full,
    backgroundColor: Colors.card,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    marginRight: Spacing.xs,
  },
  boardPillActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  boardText: {
    fontSize: Typography.sizes.xs,
    color: Colors.textSecondary,
  },
  boardTextActive: {
    color: '#ffffff',
    fontWeight: Typography.weights.bold,
  },
  langRow: {
    flexDirection: 'row',
    gap: Spacing.xs,
    marginBottom: Spacing.md,
  },
  langCard: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.xs,
    borderRadius: Radius.md,
    backgroundColor: Colors.card,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
  },
  langCardActive: {
    backgroundColor: Colors.primaryLight,
    borderColor: Colors.primary,
  },
  langTitle: {
    fontSize: Typography.sizes.sm,
    fontWeight: Typography.weights.bold,
    color: Colors.textPrimary,
  },
  langTitleActive: {
    color: Colors.primary,
  },
  langSub: {
    fontSize: 10,
    color: Colors.textSecondary,
    marginTop: 2,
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
    fontSize: Typography.sizes.xs + 1,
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
  },
  successContainer: {
    flex: 1,
    backgroundColor: Colors.background,
    justifyContent: 'center',
    alignItems: 'center',
    padding: Spacing.xl,
  },
  successCard: {
    backgroundColor: Colors.card,
    borderRadius: Radius.xl,
    padding: Spacing.xl,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    ...Shadows.card,
  },
  successIconBg: {
    marginBottom: Spacing.md,
  },
  successTitle: {
    fontSize: Typography.sizes.xl,
    fontWeight: Typography.weights.bold,
    color: Colors.textPrimary,
    textAlign: 'center',
    marginBottom: Spacing.xs,
  },
  successSub: {
    fontSize: Typography.sizes.sm,
    color: Colors.textSecondary,
    textAlign: 'center',
    lineHeight: 20,
  },
});
