import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Image,
  Alert,
} from 'react-native';
import { Colors, Radius, Spacing, Typography } from '../theme/colors';
import { Header } from '../components/Header';
import { Button } from '../components/Button';
import { useApp } from '../context/AppContext';
import { ClassLevel, Language, SubjectName, ExplanationStyle } from '../types';
import Ionicons from '@expo/vector-icons/Ionicons';

interface AskQuestionScreenProps {
  initialMode?: 'type' | 'upload' | 'voice';
  onSubmit: (questionText: string, subject: SubjectName, style: ExplanationStyle) => void;
}

const CLASSES: ClassLevel[] = ['Class 6', 'Class 7', 'Class 8', 'Class 9', 'Class 10', 'Class 11', 'Class 12', 'College'];
const LANGUAGES: Language[] = ['English', 'Hindi', 'Hinglish'];
const SUBJECTS: SubjectName[] = [
  'Mathematics',
  'Physics',
  'Chemistry',
  'Biology',
  'English',
  'Hindi',
  'History',
  'Computer Science',
];

const STYLES: { name: ExplanationStyle; icon: keyof typeof Ionicons.glyphMap; desc: string }[] = [
  { name: 'Explain Simply', icon: 'bulb-outline', desc: 'Easiest terms with real-world analogies' },
  { name: 'Step-by-Step', icon: 'list-outline', desc: 'Detailed mathematical/logical derivation' },
  { name: 'More Examples', icon: 'book-outline', desc: 'Multiple solved examples for practice' },
  { name: 'Practice Questions', icon: 'checkmark-done-circle-outline', desc: 'Includes targeted NCERT quiz questions' },
];

export const AskQuestionScreen: React.FC<AskQuestionScreenProps> = ({
  initialMode = 'type',
  onSubmit,
}) => {
  const { userProfile, activeClass, setActiveClass, activeLanguage, setActiveLanguage } = useApp();

  const [inputMode, setInputMode] = useState<'type' | 'upload' | 'voice'>(initialMode);
  const [questionText, setQuestionText] = useState('');
  const [selectedSubject, setSelectedSubject] = useState<SubjectName>('Mathematics');
  const [selectedStyle, setSelectedStyle] = useState<ExplanationStyle>('Step-by-Step');
  const [mockPhotoSelected, setMockPhotoSelected] = useState<boolean>(false);
  const [isRecording, setIsRecording] = useState<boolean>(false);

  const handleSubmit = () => {
    let finalQuery = questionText.trim();

    if (inputMode === 'upload' && !finalQuery) {
      finalQuery = mockPhotoSelected
        ? 'Solve the math problem in this uploaded photo: 2x² - 7x + 3 = 0'
        : 'Please solve the uploaded textbook question page.';
    } else if (inputMode === 'voice' && !finalQuery) {
      finalQuery = 'Explain Ohm\'s Law and how to calculate resistance in series.';
    }

    if (!finalQuery) {
      Alert.alert('Please enter or attach a question', 'Type your query or upload a photo to proceed.');
      return;
    }

    onSubmit(finalQuery, selectedSubject, selectedStyle);
  };

  return (
    <View style={styles.container}>
      <Header title="Ask Question" subtitle="Multi-modal AI Homework & Problem Solver" />

      {/* Input Mode Selector Bar */}
      <View style={styles.modeTabs}>
        <TouchableOpacity
          style={[styles.modeTab, inputMode === 'type' && styles.modeTabActive]}
          onPress={() => setInputMode('type')}
        >
          <Ionicons
            name="create-outline"
            size={18}
            color={inputMode === 'type' ? Colors.primary : Colors.textSecondary}
          />
          <Text style={[styles.modeTabText, inputMode === 'type' && styles.modeTabTextActive]}>
            Type Query
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.modeTab, inputMode === 'upload' && styles.modeTabActive]}
          onPress={() => setInputMode('upload')}
        >
          <Ionicons
            name="camera-outline"
            size={18}
            color={inputMode === 'upload' ? Colors.primary : Colors.textSecondary}
          />
          <Text style={[styles.modeTabText, inputMode === 'upload' && styles.modeTabTextActive]}>
            Scan / Upload
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.modeTab, inputMode === 'voice' && styles.modeTabActive]}
          onPress={() => setInputMode('voice')}
        >
          <Ionicons
            name="mic-outline"
            size={18}
            color={inputMode === 'voice' ? Colors.primary : Colors.textSecondary}
          />
          <Text style={[styles.modeTabText, inputMode === 'voice' && styles.modeTabTextActive]}>
            Voice
          </Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} contentContainerStyle={styles.scrollPadding} showsVerticalScrollIndicator={false}>
        {/* INPUT MODE VIEW */}
        {inputMode === 'type' && (
          <View style={styles.box}>
            <Text style={styles.boxLabel}>Your Question / Topic</Text>
            <TextInput
              style={styles.textInputArea}
              placeholder="e.g. Find the roots of 2x² - 7x + 3 = 0, or explain Photosynthesis process..."
              placeholderTextColor={Colors.textMuted}
              multiline
              value={questionText}
              onChangeText={setQuestionText}
            />
          </View>
        )}

        {inputMode === 'upload' && (
          <View style={styles.box}>
            <Text style={styles.boxLabel}>Upload Question Image / Scan</Text>
            <TouchableOpacity
              style={styles.uploadArea}
              onPress={() => setMockPhotoSelected(!mockPhotoSelected)}
            >
              <Ionicons
                name={mockPhotoSelected ? 'checkmark-circle' : 'cloud-upload-outline'}
                size={40}
                color={mockPhotoSelected ? Colors.success : Colors.primary}
              />
              <Text style={styles.uploadTitle}>
                {mockPhotoSelected ? 'Question Image Loaded ✓' : 'Tap to take photo or choose from gallery'}
              </Text>
              <Text style={styles.uploadSub}>
                Supports NCERT textbook pages, handwritten questions & diagrams
              </Text>
            </TouchableOpacity>

            {mockPhotoSelected && (
              <View style={styles.photoPreviewCard}>
                <Ionicons name="image" size={24} color={Colors.primary} />
                <Text style={styles.photoPreviewText}>math_question_ch4.png (OCR Scanned)</Text>
              </View>
            )}
          </View>
        )}

        {inputMode === 'voice' && (
          <View style={styles.box}>
            <Text style={styles.boxLabel}>Voice Assistant</Text>
            <View style={styles.voiceArea}>
              <TouchableOpacity
                style={[styles.micCircle, isRecording && styles.micCircleRecording]}
                onPress={() => setIsRecording(!isRecording)}
              >
                <Ionicons name={isRecording ? 'stop' : 'mic'} size={36} color="#ffffff" />
              </TouchableOpacity>
              <Text style={styles.voiceStatus}>
                {isRecording ? 'Listening... Speak your question now' : 'Tap mic button and speak in English/Hindi'}
              </Text>
            </View>
          </View>
        )}

        {/* CONFIGURATION OPTIONS */}
        <Text style={styles.sectionHeader}>Question Settings</Text>

        {/* Select Subject */}
        <Text style={styles.fieldLabel}>Subject</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.horizScroll}>
          {SUBJECTS.map((s) => (
            <TouchableOpacity
              key={s}
              style={[styles.chip, selectedSubject === s && styles.chipActive]}
              onPress={() => setSelectedSubject(s)}
            >
              <Text style={[styles.chipText, selectedSubject === s && styles.chipTextActive]}>{s}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Select Class & Language */}
        <View style={styles.rowTwoCols}>
          <View style={styles.col}>
            <Text style={styles.fieldLabel}>Class Level</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              {CLASSES.map((c) => (
                <TouchableOpacity
                  key={c}
                  style={[styles.chipSmall, activeClass === c && styles.chipActive]}
                  onPress={() => setActiveClass(c)}
                >
                  <Text style={[styles.chipText, activeClass === c && styles.chipTextActive]}>{c}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
        </View>

        <View style={{ marginTop: Spacing.sm }}>
          <Text style={styles.fieldLabel}>Language</Text>
          <View style={styles.langRow}>
            {LANGUAGES.map((l) => (
              <TouchableOpacity
                key={l}
                style={[styles.langChip, activeLanguage === l && styles.chipActive]}
                onPress={() => setActiveLanguage(l)}
              >
                <Text style={[styles.chipText, activeLanguage === l && styles.chipTextActive]}>{l}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Explanation Style */}
        <Text style={[styles.fieldLabel, { marginTop: Spacing.md }]}>Explanation Style</Text>
        <View style={styles.styleGrid}>
          {STYLES.map((st) => {
            const isSelected = selectedStyle === st.name;
            return (
              <TouchableOpacity
                key={st.name}
                style={[styles.styleCard, isSelected && styles.styleCardActive]}
                onPress={() => setSelectedStyle(st.name)}
              >
                <View style={styles.styleHeader}>
                  <Ionicons
                    name={st.icon}
                    size={20}
                    color={isSelected ? Colors.primary : Colors.textSecondary}
                  />
                  <Text style={[styles.styleTitle, isSelected && styles.styleTitleActive]}>
                    {st.name}
                  </Text>
                </View>
                <Text style={styles.styleDesc}>{st.desc}</Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </ScrollView>

      {/* Footer CTA */}
      <View style={styles.footer}>
        <Button
          title="Solve with StudySolve AI"
          icon="sparkles"
          size="lg"
          onPress={handleSubmit}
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
  modeTabs: {
    flexDirection: 'row',
    backgroundColor: Colors.card,
    borderBottomWidth: 1,
    borderBottomColor: Colors.cardBorder,
  },
  modeTab: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.md - 2,
    gap: 6,
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  modeTabActive: {
    borderBottomColor: Colors.primary,
    backgroundColor: Colors.primaryLight,
  },
  modeTabText: {
    fontSize: Typography.sizes.xs + 1,
    fontWeight: Typography.weights.medium,
    color: Colors.textSecondary,
  },
  modeTabTextActive: {
    color: Colors.primary,
    fontWeight: Typography.weights.bold,
  },
  content: {
    flex: 1,
  },
  scrollPadding: {
    padding: Spacing.md,
    paddingBottom: Spacing.xxl,
  },
  box: {
    backgroundColor: Colors.card,
    borderRadius: Radius.md,
    padding: Spacing.md,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    marginBottom: Spacing.md,
  },
  boxLabel: {
    fontSize: Typography.sizes.xs,
    fontWeight: Typography.weights.bold,
    color: Colors.textSecondary,
    marginBottom: Spacing.xs,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  textInputArea: {
    minHeight: 110,
    fontSize: Typography.sizes.md,
    color: Colors.textPrimary,
    textAlignVertical: 'top',
  },
  uploadArea: {
    borderWidth: 2,
    borderColor: Colors.primaryBorder,
    borderStyle: 'dashed',
    borderRadius: Radius.md,
    padding: Spacing.lg,
    alignItems: 'center',
    backgroundColor: Colors.primaryLight,
  },
  uploadTitle: {
    fontSize: Typography.sizes.sm,
    fontWeight: Typography.weights.bold,
    color: Colors.textPrimary,
    marginTop: Spacing.xs,
    textAlign: 'center',
  },
  uploadSub: {
    fontSize: 11,
    color: Colors.textSecondary,
    textAlign: 'center',
    marginTop: 2,
  },
  photoPreviewCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.background,
    padding: Spacing.sm,
    borderRadius: Radius.sm,
    marginTop: Spacing.sm,
    gap: Spacing.xs,
  },
  photoPreviewText: {
    fontSize: Typography.sizes.xs,
    fontWeight: Typography.weights.medium,
    color: Colors.primary,
  },
  voiceArea: {
    alignItems: 'center',
    paddingVertical: Spacing.md,
  },
  micCircle: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.sm,
  },
  micCircleRecording: {
    backgroundColor: Colors.error,
  },
  voiceStatus: {
    fontSize: Typography.sizes.xs,
    color: Colors.textSecondary,
    textAlign: 'center',
  },
  sectionHeader: {
    fontSize: Typography.sizes.md,
    fontWeight: Typography.weights.bold,
    color: Colors.textPrimary,
    marginBottom: Spacing.xs,
  },
  fieldLabel: {
    fontSize: Typography.sizes.xs,
    fontWeight: Typography.weights.bold,
    color: Colors.textSecondary,
    marginBottom: Spacing.xs,
  },
  horizScroll: {
    marginBottom: Spacing.sm,
  },
  chip: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs + 2,
    borderRadius: Radius.full,
    backgroundColor: Colors.card,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    marginRight: Spacing.xs,
  },
  chipSmall: {
    paddingHorizontal: Spacing.sm + 2,
    paddingVertical: 4,
    borderRadius: Radius.full,
    backgroundColor: Colors.card,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    marginRight: Spacing.xs,
  },
  chipActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  chipText: {
    fontSize: Typography.sizes.xs,
    color: Colors.textSecondary,
    fontWeight: Typography.weights.medium,
  },
  chipTextActive: {
    color: '#ffffff',
    fontWeight: Typography.weights.bold,
  },
  rowTwoCols: {
    flexDirection: 'row',
    gap: Spacing.sm,
  },
  col: {
    flex: 1,
  },
  langRow: {
    flexDirection: 'row',
    gap: Spacing.xs,
  },
  langChip: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: Spacing.xs + 2,
    borderRadius: Radius.md,
    backgroundColor: Colors.card,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
  },
  styleGrid: {
    gap: Spacing.xs + 2,
  },
  styleCard: {
    backgroundColor: Colors.card,
    borderRadius: Radius.md,
    padding: Spacing.md - 2,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
  },
  styleCardActive: {
    backgroundColor: Colors.primaryLight,
    borderColor: Colors.primary,
  },
  styleHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
    marginBottom: 2,
  },
  styleTitle: {
    fontSize: Typography.sizes.sm,
    fontWeight: Typography.weights.bold,
    color: Colors.textPrimary,
  },
  styleTitleActive: {
    color: Colors.primary,
  },
  styleDesc: {
    fontSize: 11,
    color: Colors.textSecondary,
  },
  footer: {
    padding: Spacing.md,
    backgroundColor: Colors.card,
    borderTopWidth: 1,
    borderTopColor: Colors.cardBorder,
  },
});
