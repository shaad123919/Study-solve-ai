import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Modal } from 'react-native';
import { Colors, Radius, Spacing, Typography, Shadows } from '../theme/colors';
import { Header } from '../components/Header';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { MathFormulaView } from '../components/FormulaView';
import { SAMPLE_FORMULAS } from '../data/mockData';
import { FormulaCard, SubjectName } from '../types';
import Ionicons from '@expo/vector-icons/Ionicons';

interface ExamPrepScreenProps {
  onStartMockTest: () => void;
  onAskAi: (query: string) => void;
}

const EXAMS = ['CBSE Class 10', 'CBSE Class 12', 'JEE Main', 'NEET UG', 'ICSE Class 10'];

const CHAPTERS = [
  { id: 'ch1', name: 'Real Numbers', status: 'Completed', questions: 24 },
  { id: 'ch2', name: 'Polynomials', status: 'Completed', questions: 30 },
  { id: 'ch3', name: 'Pair of Linear Equations', status: 'Completed', questions: 18 },
  { id: 'ch4', name: 'Quadratic Equations', status: 'In Progress', questions: 42 },
  { id: 'ch5', name: 'Arithmetic Progressions', status: 'Pending', questions: 15 },
  { id: 'ch6', name: 'Triangles & Geometry', status: 'Pending', questions: 28 },
];

export const ExamPrepScreen: React.FC<ExamPrepScreenProps> = ({ onStartMockTest, onAskAi }) => {
  const [selectedExam, setSelectedExam] = useState('CBSE Class 10');
  const [selectedSubject, setSelectedSubject] = useState<SubjectName>('Mathematics');
  const [formulaModalVisible, setFormulaModalVisible] = useState(false);
  const [activeFormula, setActiveFormula] = useState<FormulaCard>(SAMPLE_FORMULAS[0]);

  const handleOpenFormula = (f: FormulaCard) => {
    setActiveFormula(f);
    setFormulaModalVisible(true);
  };

  return (
    <View style={styles.container}>
      <Header title="Exam Preparation Hub" subtitle="NCERT High-Yield Revision & Mock Tests" />

      <ScrollView style={styles.content} contentContainerStyle={styles.scrollPadding} showsVerticalScrollIndicator={false}>
        {/* Target Exam Banner */}
        <Card style={styles.examBanner}>
          <View style={styles.examRow}>
            <View style={{ flex: 1 }}>
              <Text style={styles.examSubtitle}>TARGET EXAM COUNTDOWN</Text>
              <Text style={styles.examTitle}>{selectedExam}</Text>
              <Text style={styles.examTimer}>⏳ 45 Days Remaining</Text>
            </View>
            <View style={styles.targetIcon}>
              <Ionicons name="trophy" size={32} color="#ffffff" />
            </View>
          </View>
        </Card>

        {/* Select Exam Dropdown Pills */}
        <Text style={styles.sectionHeader}>Select Target Exam</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.examScroll}>
          {EXAMS.map((ex) => {
            const isSelected = selectedExam === ex;
            return (
              <TouchableOpacity
                key={ex}
                style={[styles.examPill, isSelected && styles.examPillActive]}
                onPress={() => setSelectedExam(ex)}
              >
                <Ionicons
                  name={isSelected ? 'ribbon' : 'ribbon-outline'}
                  size={14}
                  color={isSelected ? '#ffffff' : Colors.primary}
                />
                <Text style={[styles.examPillText, isSelected && styles.examPillTextActive]}>{ex}</Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* Revision Feature Action Cards */}
        <Text style={styles.sectionHeader}>Revision Toolkit</Text>
        <View style={styles.toolGrid}>
          <TouchableOpacity style={styles.toolCard} onPress={() => handleOpenFormula(SAMPLE_FORMULAS[0])}>
            <View style={[styles.toolIconCircle, { backgroundColor: '#eef2ff' }]}>
              <Ionicons name="document-text" size={22} color="#4338ca" />
            </View>
            <Text style={styles.toolTitle}>Formula Sheet</Text>
            <Text style={styles.toolSub}>Quick memory cards</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.toolCard} onPress={onStartMockTest}>
            <View style={[styles.toolIconCircle, { backgroundColor: '#ffe4e6' }]}>
              <Ionicons name="timer" size={22} color="#be123c" />
            </View>
            <Text style={styles.toolTitle}>Mock Test</Text>
            <Text style={styles.toolSub}>Full 30-min exam</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.toolCard}
            onPress={() => onAskAi(`Give me high-yield 5-mark NCERT question list for ${selectedExam} ${selectedSubject}`)}
          >
            <View style={[styles.toolIconCircle, { backgroundColor: '#fef3c7' }]}>
              <Ionicons name="sparkles" size={22} color="#b45309" />
            </View>
            <Text style={styles.toolTitle}>5-Yr PYQs</Text>
            <Text style={styles.toolSub}>Top repeated questions</Text>
          </TouchableOpacity>
        </View>

        {/* High Yield Formula Cards Section */}
        <View style={styles.sectionRow}>
          <Text style={styles.sectionHeader}>Important Formulas</Text>
          <TouchableOpacity onPress={() => handleOpenFormula(SAMPLE_FORMULAS[0])}>
            <Text style={styles.viewAllText}>View All</Text>
          </TouchableOpacity>
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.formulaScroll}>
          {SAMPLE_FORMULAS.map((f) => (
            <Card key={f.id} style={styles.formulaCard} onPress={() => handleOpenFormula(f)}>
              <View style={styles.formulaCardHeader}>
                <Text style={styles.formulaSubject}>{f.subject}</Text>
                <Text style={styles.formulaChapter}>{f.chapter}</Text>
              </View>
              <Text style={styles.formulaName}>{f.formulaName}</Text>
              <MathFormulaView formula={f.formulaExpr} />
              <Text style={styles.formulaNote} numberOfLines={2}>📌 {f.keyNote}</Text>
            </Card>
          ))}
        </ScrollView>

        {/* Chapter Completion Checklist */}
        <Text style={styles.sectionHeader}>NCERT Chapter Revision Plan ({selectedSubject})</Text>
        <View style={styles.chapterList}>
          {CHAPTERS.map((ch) => (
            <Card key={ch.id} style={styles.chapterCard}>
              <View style={styles.chapterRow}>
                <View style={styles.chapterLeft}>
                  <Ionicons
                    name={ch.status === 'Completed' ? 'checkmark-circle' : ch.status === 'In Progress' ? 'time' : 'ellipse-outline'}
                    size={22}
                    color={ch.status === 'Completed' ? Colors.success : ch.status === 'In Progress' ? Colors.accent : Colors.textMuted}
                  />
                  <View style={{ marginLeft: Spacing.xs + 2 }}>
                    <Text style={styles.chapterName}>{ch.name}</Text>
                    <Text style={styles.chapterSub}>{ch.questions} Solved Questions</Text>
                  </View>
                </View>

                <Button
                  title={ch.status === 'Completed' ? 'Revise' : 'Start'}
                  size="sm"
                  variant={ch.status === 'Completed' ? 'outline' : 'primary'}
                  onPress={() => onAskAi(`Revise NCERT Chapter: ${ch.name} for ${selectedExam}`)}
                />
              </View>
            </Card>
          ))}
        </View>
      </ScrollView>

      {/* FORMULA MODAL */}
      <Modal visible={formulaModalVisible} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <View>
                <Text style={styles.modalSubject}>{activeFormula.subject} • {activeFormula.chapter}</Text>
                <Text style={styles.modalTitle}>{activeFormula.formulaName}</Text>
              </View>
              <TouchableOpacity style={styles.closeBtn} onPress={() => setFormulaModalVisible(false)}>
                <Ionicons name="close" size={24} color={Colors.textPrimary} />
              </TouchableOpacity>
            </View>

            <MathFormulaView formula={activeFormula.formulaExpr} />

            <Text style={styles.modalLabel}>VARIABLES:</Text>
            <Text style={styles.modalVarText}>{activeFormula.variables}</Text>

            <Text style={styles.modalLabel}>EXAM KEY NOTE:</Text>
            <View style={styles.modalNoteBox}>
              <Text style={styles.modalNoteText}>{activeFormula.keyNote}</Text>
            </View>

            <Button
              title="Ask AI Tutor to solve problems with this formula"
              icon="sparkles"
              onPress={() => {
                setFormulaModalVisible(false);
                onAskAi(`Give me 3 solved questions using the formula: ${activeFormula.formulaExpr}`);
              }}
              style={{ marginTop: Spacing.md }}
            />
          </View>
        </View>
      </Modal>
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
  examBanner: {
    backgroundColor: Colors.primary,
    marginBottom: Spacing.lg,
    padding: Spacing.md,
  },
  examRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  examSubtitle: {
    fontSize: 10,
    fontWeight: Typography.weights.bold,
    color: '#93c5fd',
    letterSpacing: 1,
  },
  examTitle: {
    fontSize: Typography.sizes.lg,
    fontWeight: Typography.weights.bold,
    color: '#ffffff',
    marginVertical: 2,
  },
  examTimer: {
    fontSize: Typography.sizes.xs,
    color: '#fef3c7',
    fontWeight: Typography.weights.semibold,
  },
  targetIcon: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: 'rgba(255,255,255,0.15)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  sectionHeader: {
    fontSize: Typography.sizes.md,
    fontWeight: Typography.weights.bold,
    color: Colors.textPrimary,
    marginBottom: Spacing.xs,
    marginTop: Spacing.xs,
  },
  sectionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: Spacing.xs,
  },
  viewAllText: {
    fontSize: Typography.sizes.xs,
    fontWeight: Typography.weights.bold,
    color: Colors.primary,
  },
  examScroll: {
    marginBottom: Spacing.lg,
  },
  examPill: {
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
  examPillActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  examPillText: {
    fontSize: Typography.sizes.xs,
    color: Colors.textPrimary,
    fontWeight: Typography.weights.medium,
  },
  examPillTextActive: {
    color: '#ffffff',
    fontWeight: Typography.weights.bold,
  },
  toolGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: Spacing.lg,
  },
  toolCard: {
    width: '31%',
    backgroundColor: Colors.card,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    borderRadius: Radius.md,
    padding: Spacing.sm,
    alignItems: 'center',
  },
  toolIconCircle: {
    width: 44,
    height: 44,
    borderRadius: Radius.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.xs,
  },
  toolTitle: {
    fontSize: Typography.sizes.xs + 1,
    fontWeight: Typography.weights.bold,
    color: Colors.textPrimary,
  },
  toolSub: {
    fontSize: 10,
    color: Colors.textSecondary,
    textAlign: 'center',
    marginTop: 2,
  },
  formulaScroll: {
    marginBottom: Spacing.lg,
  },
  formulaCard: {
    width: 260,
    marginRight: Spacing.md,
  },
  formulaCardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  formulaSubject: {
    fontSize: 10,
    fontWeight: Typography.weights.bold,
    color: Colors.primary,
  },
  formulaChapter: {
    fontSize: 10,
    color: Colors.textMuted,
  },
  formulaName: {
    fontSize: Typography.sizes.sm,
    fontWeight: Typography.weights.bold,
    color: Colors.textPrimary,
    marginBottom: 2,
  },
  formulaNote: {
    fontSize: 11,
    color: Colors.textSecondary,
    marginTop: 4,
  },
  chapterList: {
    gap: Spacing.xs + 2,
  },
  chapterCard: {
    padding: Spacing.sm + 4,
  },
  chapterRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  chapterLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  chapterName: {
    fontSize: Typography.sizes.sm,
    fontWeight: Typography.weights.bold,
    color: Colors.textPrimary,
  },
  chapterSub: {
    fontSize: 11,
    color: Colors.textSecondary,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: Colors.card,
    borderTopLeftRadius: Radius.xl,
    borderTopRightRadius: Radius.xl,
    padding: Spacing.lg,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: Spacing.sm,
  },
  modalSubject: {
    fontSize: Typography.sizes.xs,
    fontWeight: Typography.weights.bold,
    color: Colors.primary,
  },
  modalTitle: {
    fontSize: Typography.sizes.lg,
    fontWeight: Typography.weights.bold,
    color: Colors.textPrimary,
  },
  closeBtn: {
    padding: 4,
  },
  modalLabel: {
    fontSize: 10,
    fontWeight: Typography.weights.bold,
    color: Colors.textMuted,
    marginTop: Spacing.sm,
    letterSpacing: 0.8,
  },
  modalVarText: {
    fontSize: Typography.sizes.xs + 1,
    color: Colors.textPrimary,
    marginTop: 2,
  },
  modalNoteBox: {
    backgroundColor: Colors.accentLight,
    padding: Spacing.sm,
    borderRadius: Radius.sm,
    marginTop: 4,
  },
  modalNoteText: {
    fontSize: Typography.sizes.xs,
    color: Colors.accent,
    fontWeight: Typography.weights.medium,
  },
});
