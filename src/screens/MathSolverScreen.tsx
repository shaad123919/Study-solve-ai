import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput } from 'react-native';
import { Colors, Radius, Spacing, Typography, Shadows } from '../theme/colors';
import { Header } from '../components/Header';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { MathFormulaView } from '../components/FormulaView';
import { SAMPLE_MATH_SOLUTIONS } from '../data/mockData';
import { MathSolution } from '../types';
import Ionicons from '@expo/vector-icons/Ionicons';

interface MathSolverScreenProps {
  onAskAi: (query: string) => void;
}

export const MathSolverScreen: React.FC<MathSolverScreenProps> = ({ onAskAi }) => {
  const [selectedSolution, setSelectedSolution] = useState<MathSolution>(SAMPLE_MATH_SOLUTIONS[0]);
  const [customQuery, setCustomQuery] = useState('');

  const handleSolveCustom = () => {
    if (customQuery.trim()) {
      onAskAi(`Solve this math problem step-by-step: ${customQuery.trim()}`);
    }
  };

  return (
    <View style={styles.container}>
      <Header title="Math Solver Engine" subtitle="Structured NCERT & Board Step-by-Step Solutions" />

      <ScrollView style={styles.content} contentContainerStyle={styles.scrollPadding} showsVerticalScrollIndicator={false}>
        {/* Sample Problem Selector */}
        <Text style={styles.sectionTitle}>Sample Solved Problems</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.problemScroll}>
          {SAMPLE_MATH_SOLUTIONS.map((sol) => {
            const isSelected = selectedSolution.id === sol.id;
            return (
              <TouchableOpacity
                key={sol.id}
                style={[styles.problemPill, isSelected && styles.problemPillActive]}
                onPress={() => setSelectedSolution(sol)}
              >
                <Ionicons name="calculator" size={14} color={isSelected ? '#ffffff' : Colors.primary} />
                <Text style={[styles.problemPillText, isSelected && styles.problemPillTextActive]}>
                  {sol.title}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* Custom Input Bar */}
        <Card style={styles.inputCard}>
          <Text style={styles.inputLabel}>Solve Your Own Math Problem</Text>
          <View style={styles.inputRow}>
            <TextInput
              style={styles.mathInput}
              placeholder="e.g. 3x² + 5x - 2 = 0 or sin²θ + cos²θ"
              placeholderTextColor={Colors.textMuted}
              value={customQuery}
              onChangeText={setCustomQuery}
            />
            <Button title="Solve" size="sm" onPress={handleSolveCustom} />
          </View>
        </Card>

        {/* MATHEMATICAL BREAKDOWN CARDS */}
        {/* 1. Question Card */}
        <Card style={styles.mathCard} accentBorderColor={Colors.primary}>
          <View style={styles.cardHeader}>
            <Ionicons name="help-circle" size={18} color={Colors.primary} />
            <Text style={styles.cardHeaderTitle}>QUESTION</Text>
            <View style={styles.classBadge}>
              <Text style={styles.classBadgeText}>{selectedSolution.classLevel}</Text>
            </View>
          </View>
          <Text style={styles.questionText}>{selectedSolution.question}</Text>
        </Card>

        {/* 2. Given Information */}
        <Card style={styles.mathCard} accentBorderColor="#0284c7">
          <View style={styles.cardHeader}>
            <Ionicons name="bookmark" size={16} color="#0284c7" />
            <Text style={[styles.cardHeaderTitle, { color: '#0284c7' }]}>GIVEN INFORMATION</Text>
          </View>
          {selectedSolution.given.map((item, idx) => (
            <View key={idx} style={styles.bulletRow}>
              <View style={[styles.dot, { backgroundColor: '#0284c7' }]} />
              <Text style={styles.bulletText}>{item}</Text>
            </View>
          ))}
        </Card>

        {/* 3. What to Find */}
        <Card style={styles.mathCard} accentBorderColor="#d97706">
          <View style={styles.cardHeader}>
            <Ionicons name="location" size={16} color="#d97706" />
            <Text style={[styles.cardHeaderTitle, { color: '#d97706' }]}>TO FIND</Text>
          </View>
          <Text style={styles.toFindText}>{selectedSolution.toFind}</Text>
        </Card>

        {/* 4. Formula Used */}
        <Card style={styles.mathCard} accentBorderColor="#7c3aed">
          <View style={styles.cardHeader}>
            <Ionicons name="code-slash" size={16} color="#7c3aed" />
            <Text style={[styles.cardHeaderTitle, { color: '#7c3aed' }]}>FORMULA USED</Text>
          </View>
          <MathFormulaView formula={selectedSolution.formula} accentColor="#7c3aed" />
        </Card>

        {/* 5. Step-by-Step Solution */}
        <Card style={styles.mathCard} accentBorderColor={Colors.primary}>
          <View style={styles.cardHeader}>
            <Ionicons name="list" size={18} color={Colors.primary} />
            <Text style={styles.cardHeaderTitle}>STEP-BY-STEP SOLUTION</Text>
          </View>

          {selectedSolution.steps.map((st) => (
            <View key={st.stepNum} style={styles.stepBlock}>
              <View style={styles.stepTitleRow}>
                <View style={styles.stepNumberCircle}>
                  <Text style={styles.stepNumberText}>{st.stepNum}</Text>
                </View>
                <Text style={styles.stepBlockTitle}>{st.title}</Text>
              </View>

              <Text style={styles.stepDetailText}>{st.detail}</Text>
              {st.mathExpr && <MathFormulaView formula={st.mathExpr} />}
            </View>
          ))}
        </Card>

        {/* 6. Final Answer Card */}
        <View style={styles.finalAnswerCard}>
          <View style={styles.finalHeader}>
            <Ionicons name="checkmark-done-circle" size={24} color="#ffffff" />
            <Text style={styles.finalHeaderTitle}>FINAL ANSWER</Text>
          </View>
          <Text style={styles.finalAnswerText}>{selectedSolution.finalAnswer}</Text>
        </View>

        {/* 7. Verification */}
        <Card style={styles.mathCard} accentBorderColor={Colors.success}>
          <View style={styles.cardHeader}>
            <Ionicons name="shield-checkmark" size={16} color={Colors.success} />
            <Text style={[styles.cardHeaderTitle, { color: Colors.success }]}>VERIFICATION</Text>
          </View>
          <Text style={styles.verifyText}>{selectedSolution.verification}</Text>
        </Card>

        {/* 8. Common Mistake Alert */}
        <Card style={styles.mistakeCard}>
          <View style={styles.cardHeader}>
            <Ionicons name="warning" size={18} color={Colors.error} />
            <Text style={[styles.cardHeaderTitle, { color: Colors.error }]}>COMMON MISTAKE TO AVOID</Text>
          </View>
          <Text style={styles.mistakeText}>{selectedSolution.commonMistake}</Text>
        </Card>
      </ScrollView>

      <View style={styles.bottomBar}>
        <Button
          title="Ask AI Tutor For Further Clarification"
          icon="chatbubbles"
          variant="secondary"
          onPress={() => onAskAi(`Explain the Math Solution for ${selectedSolution.title} in simpler detail`)}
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
  content: {
    flex: 1,
  },
  scrollPadding: {
    padding: Spacing.md,
    paddingBottom: Spacing.xxl,
  },
  sectionTitle: {
    fontSize: Typography.sizes.sm,
    fontWeight: Typography.weights.bold,
    color: Colors.textSecondary,
    marginBottom: Spacing.xs,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  problemScroll: {
    marginBottom: Spacing.md,
  },
  problemPill: {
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
  problemPillActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  problemPillText: {
    fontSize: Typography.sizes.xs,
    color: Colors.textPrimary,
    fontWeight: Typography.weights.medium,
  },
  problemPillTextActive: {
    color: '#ffffff',
    fontWeight: Typography.weights.bold,
  },
  inputCard: {
    marginBottom: Spacing.md,
  },
  inputLabel: {
    fontSize: Typography.sizes.xs,
    fontWeight: Typography.weights.bold,
    color: Colors.textSecondary,
    marginBottom: Spacing.xs,
  },
  inputRow: {
    flexDirection: 'row',
    gap: Spacing.xs,
  },
  mathInput: {
    flex: 1,
    backgroundColor: Colors.background,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    borderRadius: Radius.sm,
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    fontSize: Typography.sizes.sm,
    color: Colors.textPrimary,
  },
  mathCard: {
    marginBottom: Spacing.md,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: Spacing.sm,
  },
  cardHeaderTitle: {
    fontSize: Typography.sizes.xs,
    fontWeight: Typography.weights.bold,
    color: Colors.primary,
    letterSpacing: 0.8,
  },
  classBadge: {
    marginLeft: 'auto',
    backgroundColor: Colors.primaryLight,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: Radius.sm,
  },
  classBadgeText: {
    fontSize: 10,
    fontWeight: Typography.weights.bold,
    color: Colors.primary,
  },
  questionText: {
    fontSize: Typography.sizes.md,
    fontWeight: Typography.weights.bold,
    color: Colors.textPrimary,
    lineHeight: 22,
  },
  bulletRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
    marginBottom: 4,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  bulletText: {
    fontSize: Typography.sizes.sm,
    color: Colors.textPrimary,
  },
  toFindText: {
    fontSize: Typography.sizes.sm,
    fontWeight: Typography.weights.semibold,
    color: Colors.textPrimary,
  },
  stepBlock: {
    marginBottom: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.cardBorder,
    paddingBottom: Spacing.sm,
  },
  stepTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
    marginBottom: 4,
  },
  stepNumberCircle: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepNumberText: {
    fontSize: 11,
    fontWeight: Typography.weights.bold,
    color: '#ffffff',
  },
  stepBlockTitle: {
    fontSize: Typography.sizes.sm,
    fontWeight: Typography.weights.bold,
    color: Colors.textPrimary,
  },
  stepDetailText: {
    fontSize: Typography.sizes.xs + 1,
    color: Colors.textSecondary,
    lineHeight: 18,
    marginVertical: 4,
  },
  finalAnswerCard: {
    backgroundColor: Colors.success,
    borderRadius: Radius.md,
    padding: Spacing.md,
    marginBottom: Spacing.md,
    shadowColor: Colors.success,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  finalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: Spacing.xs,
  },
  finalHeaderTitle: {
    fontSize: Typography.sizes.xs,
    fontWeight: Typography.weights.bold,
    color: '#ffffff',
    letterSpacing: 1,
  },
  finalAnswerText: {
    fontSize: Typography.sizes.lg,
    fontWeight: Typography.weights.bold,
    color: '#ffffff',
    lineHeight: 26,
  },
  verifyText: {
    fontSize: Typography.sizes.xs + 1,
    color: Colors.textPrimary,
    lineHeight: 20,
    fontFamily: undefined,
  },
  mistakeCard: {
    backgroundColor: Colors.errorLight,
    borderColor: '#fca5a5',
    marginBottom: Spacing.md,
  },
  mistakeText: {
    fontSize: Typography.sizes.xs + 1,
    color: Colors.error,
    fontWeight: Typography.weights.medium,
    lineHeight: 20,
  },
  bottomBar: {
    padding: Spacing.md,
    backgroundColor: Colors.card,
    borderTopWidth: 1,
    borderTopColor: Colors.cardBorder,
  },
});
