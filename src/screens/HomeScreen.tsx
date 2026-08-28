import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TextInput, TouchableOpacity, Image } from 'react-native';
import { Colors, Radius, Spacing, Typography, Shadows } from '../theme/colors';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { useApp } from '../context/AppContext';
import { SubjectName } from '../types';
import { CONTINUE_LEARNING_ITEMS, POPULAR_QUESTIONS } from '../data/mockData';
import Ionicons from '@expo/vector-icons/Ionicons';

interface HomeScreenProps {
  onNavigateToTutor: (initialQuery?: string, subject?: SubjectName) => void;
  onNavigateToAsk: (mode?: 'type' | 'upload' | 'voice') => void;
  onNavigateToMathSolver: () => void;
  onNavigateToPractice: (subject?: SubjectName) => void;
  onNavigateToExamPrep: () => void;
  onNavigateToProgress: () => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({
  onNavigateToTutor,
  onNavigateToAsk,
  onNavigateToMathSolver,
  onNavigateToPractice,
  onNavigateToExamPrep,
  onNavigateToProgress,
}) => {
  const { userProfile, setActiveSubject } = useApp();
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearchSubmit = () => {
    if (searchQuery.trim()) {
      onNavigateToTutor(searchQuery.trim());
      setSearchQuery('');
    } else {
      onNavigateToAsk('type');
    }
  };

  const handleSubjectClick = (subject: SubjectName) => {
    setActiveSubject(subject);
    onNavigateToTutor(undefined, subject);
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      {/* Top Header */}
      <View style={styles.header}>
        <View style={styles.userRow}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{userProfile.name.charAt(0)}</Text>
          </View>
          <View style={styles.userInfo}>
            <Text style={styles.greeting}>Hi, {userProfile.name} 👋</Text>
            <Text style={styles.userClass}>{userProfile.selectedClass} • {userProfile.board}</Text>
          </View>
        </View>

        <TouchableOpacity style={styles.streakBadge} onPress={onNavigateToProgress}>
          <Ionicons name="flame" size={16} color="#d97706" />
          <Text style={styles.streakText}>{userProfile.streak} Days Streak</Text>
        </TouchableOpacity>
      </View>

      {/* Hero Card */}
      <View style={styles.heroCard}>
        <View style={styles.heroHeader}>
          <View style={styles.aiBadge}>
            <Ionicons name="sparkles" size={14} color="#ffffff" />
            <Text style={styles.aiBadgeText}>AI TUTOR</Text>
          </View>
          <Text style={styles.langPill}>{userProfile.preferredLanguage}</Text>
        </View>

        <Text style={styles.heroTitle}>Ask anything. Understand everything.</Text>
        <Text style={styles.heroSubtitle}>
          Your personal AI tutor for learning, step-by-step solving and continuous practice.
        </Text>

        {/* Search / Question Bar */}
        <View style={styles.searchContainer}>
          <Ionicons name="search" size={20} color={Colors.textMuted} style={{ marginLeft: Spacing.sm }} />
          <TextInput
            style={styles.searchInput}
            placeholder="What do you want to learn today?"
            placeholderTextColor={Colors.textMuted}
            value={searchQuery}
            onChangeText={setSearchQuery}
            onSubmitEditing={handleSearchSubmit}
            returnKeyType="search"
          />
          <TouchableOpacity style={styles.searchButton} onPress={handleSearchSubmit}>
            <Ionicons name="arrow-forward" size={18} color="#ffffff" />
          </TouchableOpacity>
        </View>

        {/* Quick Question Chips */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.chipsScroll}>
          {POPULAR_QUESTIONS.slice(0, 3).map((item) => (
            <TouchableOpacity
              key={item.id}
              style={styles.popularChip}
              onPress={() => onNavigateToTutor(item.text, item.subject as SubjectName)}
            >
              <Ionicons name="help-circle-outline" size={14} color={Colors.primary} />
              <Text style={styles.popularChipText} numberOfLines={1}>{item.text}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Primary Actions Grid */}
      <Text style={styles.sectionTitle}>Quick Actions</Text>
      <View style={styles.actionsGrid}>
        <TouchableOpacity style={styles.actionBtn} onPress={() => onNavigateToAsk('type')}>
          <View style={[styles.actionIconBg, { backgroundColor: '#eef2ff' }]}>
            <Ionicons name="chatbubbles" size={20} color="#4338ca" />
          </View>
          <Text style={styles.actionLabel}>Ask AI</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionBtn} onPress={() => onNavigateToAsk('upload')}>
          <View style={[styles.actionIconBg, { backgroundColor: '#e0f2fe' }]}>
            <Ionicons name="camera" size={20} color="#0369a1" />
          </View>
          <Text style={styles.actionLabel}>Upload Photo</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionBtn} onPress={() => onNavigateToAsk('voice')}>
          <View style={[styles.actionIconBg, { backgroundColor: '#fef3c7' }]}>
            <Ionicons name="mic" size={20} color="#b45309" />
          </View>
          <Text style={styles.actionLabel}>Voice Query</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionBtn} onPress={onNavigateToMathSolver}>
          <View style={[styles.actionIconBg, { backgroundColor: '#f3e8ff' }]}>
            <Ionicons name="calculator" size={20} color="#6b21a8" />
          </View>
          <Text style={styles.actionLabel}>Math Solver</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionBtn} onPress={onNavigateToExamPrep}>
          <View style={[styles.actionIconBg, { backgroundColor: '#ffe4e6' }]}>
            <Ionicons name="document-text" size={20} color="#be123c" />
          </View>
          <Text style={styles.actionLabel}>Exam Prep</Text>
        </TouchableOpacity>
      </View>

      {/* Subjects Grid */}
      <View style={styles.sectionHeaderRow}>
        <Text style={styles.sectionTitle}>Subjects</Text>
        <Text style={styles.sectionMeta}>{userProfile.selectedClass}</Text>
      </View>

      <View style={styles.subjectGrid}>
        {(Object.keys(Colors.subjects) as SubjectName[]).map((subj) => {
          const config = Colors.subjects[subj];
          return (
            <TouchableOpacity
              key={subj}
              style={[styles.subjectCard, { backgroundColor: config.bg, borderColor: config.border }]}
              onPress={() => handleSubjectClick(subj)}
            >
              <View style={styles.subjectHeader}>
                <View style={styles.subjectIconCircle}>
                  <Ionicons name={config.icon as any} size={22} color={config.text} />
                </View>
                <Ionicons name="chevron-forward" size={16} color={config.text} />
              </View>
              <Text style={[styles.subjectName, { color: config.text }]}>{subj}</Text>
              <Text style={styles.subjectSubText}>NCERT • Interactive AI</Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {/* Continue Learning */}
      <Text style={styles.sectionTitle}>Continue Learning</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.horizontalScroll}>
        {CONTINUE_LEARNING_ITEMS.map((item) => (
          <Card
            key={item.id}
            style={styles.continueCard}
            onPress={() => handleSubjectClick(item.subject)}
          >
            <View style={styles.continueHeader}>
              <Text style={styles.continueSubject}>{item.subject}</Text>
              <Text style={styles.continuePercent}>{Math.round(item.progress * 100)}%</Text>
            </View>
            <Text style={styles.continueTitle}>{item.title}</Text>
            <Text style={styles.continueTopic}>Last: {item.lastTopic}</Text>
            <View style={styles.progressBarTrack}>
              <View style={[styles.progressBarFill, { width: `${item.progress * 100}%` }]} />
            </View>
          </Card>
        ))}
      </ScrollView>

      {/* Recommended Practice */}
      <Text style={styles.sectionTitle}>Recommended Practice</Text>
      <Card style={styles.practiceBanner} onPress={() => onNavigateToPractice('Mathematics')}>
        <View style={styles.practiceLeft}>
          <View style={styles.practiceBadge}>
            <Ionicons name="trophy-outline" size={14} color={Colors.accent} />
            <Text style={styles.practiceBadgeText}>DAILY QUIZ</Text>
          </View>
          <Text style={styles.practiceTitle}>Class 10 CBSE Math & Physics Practice</Text>
          <Text style={styles.practiceDesc}>5 High-Yield NCERT Questions • Instant AI Explanations</Text>
        </View>
        <Button
          title="Start"
          size="sm"
          icon="play"
          onPress={() => onNavigateToPractice('Mathematics')}
        />
      </Card>

      {/* Quick Progress Look */}
      <Text style={styles.sectionTitle}>Your Progress Summary</Text>
      <Card style={styles.progressSummaryCard} onPress={onNavigateToProgress}>
        <View style={styles.progressGrid}>
          <View style={styles.progressItem}>
            <Text style={styles.progressVal}>{userProfile.questionsAttempted}</Text>
            <Text style={styles.progressLbl}>Questions Solved</Text>
          </View>
          <View style={styles.progressDivider} />
          <View style={styles.progressItem}>
            <Text style={styles.progressVal}>{userProfile.accuracy}%</Text>
            <Text style={styles.progressLbl}>Avg Accuracy</Text>
          </View>
          <View style={styles.progressDivider} />
          <View style={styles.progressItem}>
            <Text style={styles.progressVal}>4/5</Text>
            <Text style={styles.progressLbl}>Topics Mastered</Text>
          </View>
        </View>
      </Card>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  content: {
    padding: Spacing.md,
    paddingBottom: Spacing.xxl,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: Spacing.md,
    marginTop: Spacing.xs,
  },
  userRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  avatar: {
    width: 42,
    height: 42,
    borderRadius: Radius.full,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    color: '#ffffff',
    fontWeight: Typography.weights.bold,
    fontSize: Typography.sizes.lg,
  },
  userInfo: {
    justifyContent: 'center',
  },
  greeting: {
    fontSize: Typography.sizes.md,
    fontWeight: Typography.weights.bold,
    color: Colors.textPrimary,
  },
  userClass: {
    fontSize: Typography.sizes.xs,
    color: Colors.textSecondary,
  },
  streakBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.accentLight,
    paddingHorizontal: Spacing.sm + 2,
    paddingVertical: Spacing.xs,
    borderRadius: Radius.full,
    gap: 4,
    borderWidth: 1,
    borderColor: '#fde68a',
  },
  streakText: {
    fontSize: Typography.sizes.xs,
    fontWeight: Typography.weights.bold,
    color: Colors.accent,
  },
  heroCard: {
    backgroundColor: Colors.primary,
    borderRadius: Radius.lg,
    padding: Spacing.md,
    marginBottom: Spacing.lg,
    ...Shadows.card,
  },
  heroHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  aiBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: Spacing.xs + 4,
    paddingVertical: 2,
    borderRadius: Radius.sm,
    gap: 4,
  },
  aiBadgeText: {
    fontSize: 10,
    fontWeight: Typography.weights.bold,
    color: '#ffffff',
    letterSpacing: 0.5,
  },
  langPill: {
    fontSize: 11,
    color: '#bfdbfe',
    fontWeight: Typography.weights.medium,
  },
  heroTitle: {
    fontSize: Typography.sizes.xl,
    fontWeight: Typography.weights.bold,
    color: '#ffffff',
    marginBottom: Spacing.xs,
    lineHeight: 28,
  },
  heroSubtitle: {
    fontSize: Typography.sizes.xs,
    color: '#93c5fd',
    lineHeight: 18,
    marginBottom: Spacing.md,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderRadius: Radius.md,
    paddingRight: 4,
    marginBottom: Spacing.sm,
  },
  searchInput: {
    flex: 1,
    paddingVertical: Spacing.sm + 2,
    paddingHorizontal: Spacing.xs,
    fontSize: Typography.sizes.sm,
    color: Colors.textPrimary,
  },
  searchButton: {
    backgroundColor: Colors.accent,
    width: 36,
    height: 36,
    borderRadius: Radius.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  chipsScroll: {
    flexDirection: 'row',
  },
  popularChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    borderRadius: Radius.full,
    marginRight: Spacing.xs,
    gap: 4,
    maxWidth: 220,
  },
  popularChipText: {
    fontSize: 11,
    color: Colors.textPrimary,
    fontWeight: Typography.weights.medium,
  },
  sectionTitle: {
    fontSize: Typography.sizes.md,
    fontWeight: Typography.weights.bold,
    color: Colors.textPrimary,
    marginBottom: Spacing.sm,
    marginTop: Spacing.xs,
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.xs,
  },
  sectionMeta: {
    fontSize: Typography.sizes.xs,
    color: Colors.textMuted,
    fontWeight: Typography.weights.medium,
  },
  actionsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: Spacing.lg,
  },
  actionBtn: {
    alignItems: 'center',
    width: '18%',
  },
  actionIconBg: {
    width: 48,
    height: 48,
    borderRadius: Radius.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 6,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
  },
  actionLabel: {
    fontSize: 11,
    fontWeight: Typography.weights.medium,
    color: Colors.textPrimary,
    textAlign: 'center',
  },
  subjectGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
    marginBottom: Spacing.lg,
  },
  subjectCard: {
    width: '48%',
    borderRadius: Radius.md,
    padding: Spacing.md,
    borderWidth: 1,
  },
  subjectHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.xs,
  },
  subjectIconCircle: {
    width: 32,
    height: 32,
    borderRadius: Radius.sm,
    backgroundColor: '#ffffff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  subjectName: {
    fontSize: Typography.sizes.sm + 1,
    fontWeight: Typography.weights.bold,
    marginBottom: 2,
  },
  subjectSubText: {
    fontSize: 10,
    color: Colors.textSecondary,
  },
  horizontalScroll: {
    marginBottom: Spacing.lg,
  },
  continueCard: {
    width: 220,
    marginRight: Spacing.md,
  },
  continueHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  continueSubject: {
    fontSize: Typography.sizes.xs,
    fontWeight: Typography.weights.semibold,
    color: Colors.primary,
  },
  continuePercent: {
    fontSize: Typography.sizes.xs,
    fontWeight: Typography.weights.bold,
    color: Colors.accent,
  },
  continueTitle: {
    fontSize: Typography.sizes.sm,
    fontWeight: Typography.weights.bold,
    color: Colors.textPrimary,
    marginBottom: 2,
  },
  continueTopic: {
    fontSize: 11,
    color: Colors.textSecondary,
    marginBottom: Spacing.sm,
  },
  progressBarTrack: {
    height: 5,
    backgroundColor: Colors.cardBorder,
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: Colors.primary,
  },
  practiceBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: Spacing.lg,
    backgroundColor: Colors.card,
    borderLeftWidth: 4,
    borderLeftColor: Colors.accent,
  },
  practiceLeft: {
    flex: 1,
    marginRight: Spacing.sm,
  },
  practiceBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginBottom: 4,
  },
  practiceBadgeText: {
    fontSize: 10,
    fontWeight: Typography.weights.bold,
    color: Colors.accent,
  },
  practiceTitle: {
    fontSize: Typography.sizes.sm,
    fontWeight: Typography.weights.bold,
    color: Colors.textPrimary,
    marginBottom: 2,
  },
  practiceDesc: {
    fontSize: 11,
    color: Colors.textSecondary,
  },
  progressSummaryCard: {
    backgroundColor: Colors.card,
    marginBottom: Spacing.md,
  },
  progressGrid: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  progressItem: {
    alignItems: 'center',
    flex: 1,
  },
  progressVal: {
    fontSize: Typography.sizes.lg,
    fontWeight: Typography.weights.bold,
    color: Colors.primary,
  },
  progressLbl: {
    fontSize: 10,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  progressDivider: {
    width: 1,
    height: 28,
    backgroundColor: Colors.cardBorder,
  },
});
