import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { Colors, Radius, Spacing, Typography, Shadows } from '../theme/colors';
import { Header } from '../components/Header';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { SAMPLE_PRACTICE_QUESTIONS } from '../data/mockData';
import { PracticeQuestion, SubjectName, QuizResult } from '../types';
import { useApp } from '../context/AppContext';
import Ionicons from '@expo/vector-icons/Ionicons';

interface PracticeScreenProps {
  initialSubject?: SubjectName;
  onAskAiTutor: (topicQuery: string) => void;
}

const SUBJECTS: SubjectName[] = [
  'Mathematics',
  'Physics',
  'Chemistry',
  'Biology',
  'Computer Science',
];

const DIFFICULTIES: ('Easy' | 'Medium' | 'Hard')[] = ['Easy', 'Medium', 'Hard'];

export const PracticeScreen: React.FC<PracticeScreenProps> = ({
  initialSubject = 'Mathematics',
  onAskAiTutor,
}) => {
  const { addQuizResult, userProfile } = useApp();

  const [selectedSubject, setSelectedSubject] = useState<SubjectName>(initialSubject);
  const [selectedDifficulty, setSelectedDifficulty] = useState<'Easy' | 'Medium' | 'Hard'>('Medium');
  const [quizState, setQuizState] = useState<'setup' | 'active' | 'completed'>('setup');

  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [userAnswers, setUserAnswers] = useState<{ [qId: string]: string }>({});
  const [score, setScore] = useState(0);

  const currentQuestion: PracticeQuestion = SAMPLE_PRACTICE_QUESTIONS[currentIndex] || SAMPLE_PRACTICE_QUESTIONS[0];

  const handleStartQuiz = () => {
    setCurrentIndex(0);
    setSelectedOption(null);
    setUserAnswers({});
    setScore(0);
    setQuizState('active');
  };

  const handleSelectOption = (opt: string) => {
    if (selectedOption !== null) return; // already selected for current question
    setSelectedOption(opt);
    const isCorrect = opt === currentQuestion.correctAnswer;
    if (isCorrect) {
      setScore((prev) => prev + 1);
    }
    setUserAnswers({ ...userAnswers, [currentQuestion.id]: opt });
  };

  const handleNextQuestion = () => {
    if (currentIndex < SAMPLE_PRACTICE_QUESTIONS.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setSelectedOption(null);
    } else {
      // Complete quiz!
      const finalScore = score + (selectedOption === currentQuestion.correctAnswer ? 0 : 0);
      const accuracy = Math.round((finalScore / SAMPLE_PRACTICE_QUESTIONS.length) * 100);

      const result: QuizResult = {
        date: 'Just now',
        subject: selectedSubject,
        topic: currentQuestion.topic,
        score: finalScore,
        total: SAMPLE_PRACTICE_QUESTIONS.length,
        accuracy,
        weakTopics: accuracy < 80 ? ['Discriminant Calculation', 'Units & Conversions'] : [],
      };
      addQuizResult(result);
      setQuizState('completed');
    }
  };

  return (
    <View style={styles.container}>
      <Header title="Practice Mode" subtitle="Targeted NCERT & Board Practice Quizzes" />

      {quizState === 'setup' && (
        <ScrollView style={styles.content} contentContainerStyle={styles.scrollPadding} showsVerticalScrollIndicator={false}>
          <Text style={styles.sectionHeader}>Customize Your Quiz</Text>

          {/* Subject Selector */}
          <Text style={styles.fieldLabel}>Select Subject</Text>
          <View style={styles.grid}>
            {SUBJECTS.map((s) => {
              const isSelected = selectedSubject === s;
              return (
                <TouchableOpacity
                  key={s}
                  style={[styles.subjectCard, isSelected && styles.subjectCardActive]}
                  onPress={() => setSelectedSubject(s)}
                >
                  <Ionicons
                    name={Colors.subjects[s]?.icon as any || 'book'}
                    size={22}
                    color={isSelected ? Colors.primary : Colors.textSecondary}
                  />
                  <Text style={[styles.subjectText, isSelected && styles.subjectTextActive]}>{s}</Text>
                </TouchableOpacity>
              );
            })}
          </View>

          {/* Difficulty Level */}
          <Text style={styles.fieldLabel}>Difficulty Level</Text>
          <View style={styles.diffRow}>
            {DIFFICULTIES.map((diff) => {
              const isSelected = selectedDifficulty === diff;
              return (
                <TouchableOpacity
                  key={diff}
                  style={[styles.diffBtn, isSelected && styles.diffBtnActive]}
                  onPress={() => setSelectedDifficulty(diff)}
                >
                  <Text style={[styles.diffText, isSelected && styles.diffTextActive]}>{diff}</Text>
                </TouchableOpacity>
              );
            })}
          </View>

          {/* Quiz Summary Card */}
          <Card style={styles.infoCard}>
            <View style={styles.infoRow}>
              <Ionicons name="help-circle-outline" size={20} color={Colors.primary} />
              <Text style={styles.infoTitle}>{SAMPLE_PRACTICE_QUESTIONS.length} Questions</Text>
            </View>
            <View style={styles.infoRow}>
              <Ionicons name="time-outline" size={20} color={Colors.accent} />
              <Text style={styles.infoTitle}>~5 Mins Duration</Text>
            </View>
            <View style={styles.infoRow}>
              <Ionicons name="sparkles-outline" size={20} color={Colors.success} />
              <Text style={styles.infoTitle}>Instant AI Explanations</Text>
            </View>
          </Card>

          <Button
            title="Start Practice Session"
            icon="play"
            size="lg"
            onPress={handleStartQuiz}
            style={{ marginTop: Spacing.md }}
          />
        </ScrollView>
      )}

      {quizState === 'active' && (
        <View style={styles.quizContainer}>
          {/* Top Progress Indicator */}
          <View style={styles.topProgressRow}>
            <Text style={styles.qCounter}>
              Question {currentIndex + 1} of {SAMPLE_PRACTICE_QUESTIONS.length}
            </Text>
            <View style={styles.scoreBadge}>
              <Ionicons name="star" size={14} color={Colors.accent} />
              <Text style={styles.scoreText}>Score: {score}</Text>
            </View>
          </View>

          <View style={styles.progressTrack}>
            <View
              style={[
                styles.progressFill,
                { width: `${((currentIndex + 1) / SAMPLE_PRACTICE_QUESTIONS.length) * 100}%` },
              ]}
            />
          </View>

          <ScrollView style={styles.content} contentContainerStyle={styles.scrollPadding}>
            {/* Question Card */}
            <Card style={styles.qCard}>
              <View style={styles.qHeader}>
                <Text style={styles.qSubjectPill}>
                  {currentQuestion.subject} • {currentQuestion.topic}
                </Text>
                <View style={styles.diffPill}>
                  <Text style={styles.diffPillText}>{currentQuestion.difficulty}</Text>
                </View>
              </View>

              <Text style={styles.qText}>{currentQuestion.question}</Text>
            </Card>

            {/* Answer Options */}
            <Text style={styles.optionsLabel}>Choose Answer:</Text>
            {currentQuestion.options?.map((option, idx) => {
              const isSelected = selectedOption === option;
              const isCorrect = option === currentQuestion.correctAnswer;
              const hasAnswered = selectedOption !== null;

              let btnStyle: any = [styles.optionCard];
              if (hasAnswered) {
                if (isCorrect) btnStyle.push(styles.optionCorrect);
                else if (isSelected) btnStyle.push(styles.optionWrong);
              } else if (isSelected) {
                btnStyle.push(styles.optionSelected);
              }

              return (
                <TouchableOpacity
                  key={idx}
                  activeOpacity={0.8}
                  disabled={hasAnswered}
                  style={btnStyle}
                  onPress={() => handleSelectOption(option)}
                >
                  <View style={styles.optionLeft}>
                    <View
                      style={[
                        styles.optionLetterCircle,
                        hasAnswered && isCorrect && { backgroundColor: Colors.success },
                        hasAnswered && isSelected && !isCorrect && { backgroundColor: Colors.error },
                      ]}
                    >
                      <Text style={styles.optionLetterText}>
                        {String.fromCharCode(65 + idx)}
                      </Text>
                    </View>
                    <Text style={styles.optionText}>{option}</Text>
                  </View>

                  {hasAnswered && isCorrect && (
                    <Ionicons name="checkmark-circle" size={22} color={Colors.success} />
                  )}
                  {hasAnswered && isSelected && !isCorrect && (
                    <Ionicons name="close-circle" size={22} color={Colors.error} />
                  )}
                </TouchableOpacity>
              );
            })}

            {/* AI Explanation Drawer after selecting option */}
            {selectedOption !== null && (
              <Card style={styles.explanationCard}>
                <View style={styles.explanationHeader}>
                  <Ionicons name="bulb" size={18} color={Colors.accent} />
                  <Text style={styles.explanationTitle}>StudySolve AI Explanation</Text>
                </View>
                <Text style={styles.explanationText}>{currentQuestion.explanation}</Text>

                <TouchableOpacity
                  style={styles.askAiBtn}
                  onPress={() => onAskAiTutor(`Explain why ${currentQuestion.correctAnswer} is correct for: ${currentQuestion.question}`)}
                >
                  <Ionicons name="chatbubbles-outline" size={14} color={Colors.primary} />
                  <Text style={styles.askAiBtnText}>Ask AI Tutor to clarify more</Text>
                </TouchableOpacity>
              </Card>
            )}
          </ScrollView>

          {/* Bottom Next Button */}
          <View style={styles.quizFooter}>
            <Button
              title={currentIndex === SAMPLE_PRACTICE_QUESTIONS.length - 1 ? 'Finish Quiz' : 'Next Question'}
              disabled={selectedOption === null}
              icon={currentIndex === SAMPLE_PRACTICE_QUESTIONS.length - 1 ? 'checkmark-done' : 'arrow-forward'}
              onPress={handleNextQuestion}
            />
          </View>
        </View>
      )}

      {quizState === 'completed' && (
        <ScrollView style={styles.content} contentContainerStyle={styles.scrollPadding}>
          <Card style={styles.resultCard}>
            <View style={styles.trophyIconBg}>
              <Ionicons name="trophy" size={48} color={Colors.accent} />
            </View>

            <Text style={styles.resultTitle}>Practice Session Completed!</Text>
            <Text style={styles.resultSub}>{selectedSubject} • Class 10 NCERT</Text>

            <View style={styles.statsGrid}>
              <View style={styles.statBox}>
                <Text style={styles.statNum}>{score} / {SAMPLE_PRACTICE_QUESTIONS.length}</Text>
                <Text style={styles.statLbl}>Score</Text>
              </View>

              <View style={styles.statBox}>
                <Text style={styles.statNum}>
                  {Math.round((score / SAMPLE_PRACTICE_QUESTIONS.length) * 100)}%
                </Text>
                <Text style={styles.statLbl}>Accuracy</Text>
              </View>
            </View>
          </Card>

          {/* Weak topics & recommendations */}
          <Text style={styles.sectionHeader}>Performance Analysis</Text>
          <Card style={styles.analysisCard}>
            <View style={styles.analysisRow}>
              <Ionicons name="checkmark-circle-outline" size={20} color={Colors.success} />
              <Text style={styles.analysisText}>Correct Answers: {score}</Text>
            </View>
            <View style={styles.analysisRow}>
              <Ionicons name="alert-circle-outline" size={20} color={Colors.warning} />
              <Text style={styles.analysisText}>
                Weak Topic Identified: Quadratic Formula Signs
              </Text>
            </View>
          </Card>

          <View style={styles.actionGroup}>
            <Button
              title="Practice Again"
              icon="refresh"
              onPress={handleStartQuiz}
              style={{ marginBottom: Spacing.xs }}
            />
            <Button
              title="Ask AI Tutor For Weak Topics"
              variant="outline"
              icon="chatbubbles"
              onPress={() => onAskAiTutor('Give me a revision plan for my weak topic: Quadratic Formula Signs')}
            />
          </View>
        </ScrollView>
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
    flex: 1,
  },
  scrollPadding: {
    padding: Spacing.md,
    paddingBottom: Spacing.xxl,
  },
  sectionHeader: {
    fontSize: Typography.sizes.md,
    fontWeight: Typography.weights.bold,
    color: Colors.textPrimary,
    marginBottom: Spacing.sm,
  },
  fieldLabel: {
    fontSize: Typography.sizes.xs,
    fontWeight: Typography.weights.bold,
    color: Colors.textSecondary,
    marginBottom: Spacing.xs,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
    marginBottom: Spacing.md,
  },
  subjectCard: {
    width: '48%',
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs + 2,
    backgroundColor: Colors.card,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    padding: Spacing.md - 2,
    borderRadius: Radius.md,
  },
  subjectCardActive: {
    backgroundColor: Colors.primaryLight,
    borderColor: Colors.primary,
  },
  subjectText: {
    fontSize: Typography.sizes.xs + 1,
    fontWeight: Typography.weights.medium,
    color: Colors.textPrimary,
  },
  subjectTextActive: {
    color: Colors.primary,
    fontWeight: Typography.weights.bold,
  },
  diffRow: {
    flexDirection: 'row',
    gap: Spacing.xs,
    marginBottom: Spacing.md,
  },
  diffBtn: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: Spacing.sm + 2,
    backgroundColor: Colors.card,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    borderRadius: Radius.md,
  },
  diffBtnActive: {
    backgroundColor: Colors.accent,
    borderColor: Colors.accent,
  },
  diffText: {
    fontSize: Typography.sizes.xs + 1,
    fontWeight: Typography.weights.medium,
    color: Colors.textSecondary,
  },
  diffTextActive: {
    color: '#ffffff',
    fontWeight: Typography.weights.bold,
  },
  infoCard: {
    gap: Spacing.sm,
    marginBottom: Spacing.md,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs + 4,
  },
  infoTitle: {
    fontSize: Typography.sizes.sm,
    fontWeight: Typography.weights.medium,
    color: Colors.textPrimary,
  },
  quizContainer: {
    flex: 1,
  },
  topProgressRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    paddingTop: Spacing.sm,
    paddingBottom: Spacing.xs,
  },
  qCounter: {
    fontSize: Typography.sizes.xs + 1,
    fontWeight: Typography.weights.bold,
    color: Colors.textPrimary,
  },
  scoreBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: Colors.accentLight,
    paddingHorizontal: Spacing.xs + 4,
    paddingVertical: 2,
    borderRadius: Radius.full,
  },
  scoreText: {
    fontSize: 11,
    fontWeight: Typography.weights.bold,
    color: Colors.accent,
  },
  progressTrack: {
    height: 4,
    backgroundColor: Colors.cardBorder,
    width: '100%',
  },
  progressFill: {
    height: '100%',
    backgroundColor: Colors.primary,
  },
  qCard: {
    marginBottom: Spacing.md,
  },
  qHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.xs + 2,
  },
  qSubjectPill: {
    fontSize: Typography.sizes.xs,
    fontWeight: Typography.weights.bold,
    color: Colors.primary,
  },
  diffPill: {
    backgroundColor: Colors.primaryLight,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: Radius.sm,
  },
  diffPillText: {
    fontSize: 10,
    fontWeight: Typography.weights.bold,
    color: Colors.primary,
  },
  qText: {
    fontSize: Typography.sizes.md,
    fontWeight: Typography.weights.bold,
    color: Colors.textPrimary,
    lineHeight: 24,
  },
  optionsLabel: {
    fontSize: Typography.sizes.xs,
    fontWeight: Typography.weights.bold,
    color: Colors.textSecondary,
    marginBottom: Spacing.xs,
  },
  optionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: Colors.card,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    padding: Spacing.md - 2,
    borderRadius: Radius.md,
    marginBottom: Spacing.xs + 2,
  },
  optionSelected: {
    borderColor: Colors.primary,
    backgroundColor: Colors.primaryLight,
  },
  optionCorrect: {
    borderColor: Colors.success,
    backgroundColor: Colors.successLight,
  },
  optionWrong: {
    borderColor: Colors.error,
    backgroundColor: Colors.errorLight,
  },
  optionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs + 4,
    flex: 1,
  },
  optionLetterCircle: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: Colors.cardBorder,
    alignItems: 'center',
    justifyContent: 'center',
  },
  optionLetterText: {
    fontSize: Typography.sizes.xs,
    fontWeight: Typography.weights.bold,
    color: Colors.textPrimary,
  },
  optionText: {
    fontSize: Typography.sizes.sm,
    color: Colors.textPrimary,
    fontWeight: Typography.weights.medium,
    flex: 1,
  },
  explanationCard: {
    backgroundColor: Colors.accentLight,
    borderColor: '#fde68a',
    marginTop: Spacing.sm,
    marginBottom: Spacing.md,
  },
  explanationHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginBottom: 4,
  },
  explanationTitle: {
    fontSize: Typography.sizes.xs,
    fontWeight: Typography.weights.bold,
    color: Colors.accent,
  },
  explanationText: {
    fontSize: Typography.sizes.xs + 1,
    color: Colors.textPrimary,
    lineHeight: 18,
    marginBottom: Spacing.xs,
  },
  askAiBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingTop: 4,
  },
  askAiBtnText: {
    fontSize: 11,
    fontWeight: Typography.weights.bold,
    color: Colors.primary,
  },
  quizFooter: {
    padding: Spacing.md,
    backgroundColor: Colors.card,
    borderTopWidth: 1,
    borderTopColor: Colors.cardBorder,
  },
  resultCard: {
    alignItems: 'center',
    padding: Spacing.lg,
    marginBottom: Spacing.md,
  },
  trophyIconBg: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: Colors.accentLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.sm,
  },
  resultTitle: {
    fontSize: Typography.sizes.lg,
    fontWeight: Typography.weights.bold,
    color: Colors.textPrimary,
    marginBottom: 2,
  },
  resultSub: {
    fontSize: Typography.sizes.xs,
    color: Colors.textSecondary,
    marginBottom: Spacing.md,
  },
  statsGrid: {
    flexDirection: 'row',
    gap: Spacing.md,
    width: '100%',
  },
  statBox: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: Colors.background,
    padding: Spacing.sm,
    borderRadius: Radius.md,
  },
  statNum: {
    fontSize: Typography.sizes.xl,
    fontWeight: Typography.weights.bold,
    color: Colors.primary,
  },
  statLbl: {
    fontSize: 10,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  analysisCard: {
    gap: Spacing.sm,
    marginBottom: Spacing.md,
  },
  analysisRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs + 2,
  },
  analysisText: {
    fontSize: Typography.sizes.sm,
    fontWeight: Typography.weights.medium,
    color: Colors.textPrimary,
  },
  actionGroup: {
    gap: Spacing.xs,
  },
});
