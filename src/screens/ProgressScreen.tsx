import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Colors, Radius, Spacing, Typography } from '../theme/colors';
import { Header } from '../components/Header';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { useApp } from '../context/AppContext';
import Ionicons from '@expo/vector-icons/Ionicons';

interface ProgressScreenProps {
  onNavigateToPractice: (topic?: string) => void;
}

const WEEKLY_DATA = [
  { day: 'Mon', questions: 8, heightPercent: 40 },
  { day: 'Tue', questions: 12, heightPercent: 60 },
  { day: 'Wed', questions: 5, heightPercent: 25 },
  { day: 'Thu', questions: 15, heightPercent: 75 },
  { day: 'Fri', questions: 20, heightPercent: 100 },
  { day: 'Sat', questions: 10, heightPercent: 50 },
  { day: 'Sun', questions: 14, heightPercent: 70 },
];

const MASTERED_TOPICS = [
  { subject: 'Mathematics', topic: 'Quadratic Equations', score: '95%' },
  { subject: 'Physics', topic: 'Reflection of Light', score: '90%' },
  { subject: 'Chemistry', topic: 'Acids & Bases', score: '88%' },
  { subject: 'Biology', topic: 'Nutrition in Plants', score: '92%' },
];

const WEAK_TOPICS = [
  { subject: 'Mathematics', topic: 'Trigonometric Identities', accuracy: '55%' },
  { subject: 'Physics', topic: 'Ohm\'s Law Application in Parallel Circuits', accuracy: '60%' },
];

export const ProgressScreen: React.FC<ProgressScreenProps> = ({ onNavigateToPractice }) => {
  const { userProfile, quizHistory } = useApp();

  return (
    <View style={styles.container}>
      <Header title="Learning Progress" subtitle="Detailed Analytics & Study Insights" />

      <ScrollView style={styles.content} contentContainerStyle={styles.scrollPadding} showsVerticalScrollIndicator={false}>
        {/* Streak & Overall Level Banner */}
        <Card style={styles.heroBanner}>
          <View style={styles.heroRow}>
            <View>
              <Text style={styles.heroLabel}>CURRENT LEVEL</Text>
              <Text style={styles.heroVal}>Class 10 CBSE Achiever</Text>
              <Text style={styles.heroSub}>{userProfile.streak} Days Continuous Learning Streak 🔥</Text>
            </View>
            <View style={styles.badgeCircle}>
              <Ionicons name="flame" size={28} color={Colors.accent} />
            </View>
          </View>

          <View style={styles.heroDivider} />

          {/* Key Metrics Grid */}
          <View style={styles.metricGrid}>
            <View style={styles.metricItem}>
              <Text style={styles.metricVal}>{userProfile.questionsAttempted}</Text>
              <Text style={styles.metricLbl}>Questions Solved</Text>
            </View>

            <View style={styles.metricItem}>
              <Text style={styles.metricVal}>{userProfile.accuracy}%</Text>
              <Text style={styles.metricLbl}>Avg Accuracy</Text>
            </View>

            <View style={styles.metricItem}>
              <Text style={styles.metricVal}>4</Text>
              <Text style={styles.metricLbl}>Topics Mastered</Text>
            </View>
          </View>
        </Card>

        {/* Weekly Study Activity Chart */}
        <Text style={styles.sectionHeader}>Weekly Activity</Text>
        <Card style={styles.chartCard}>
          <View style={styles.chartHeader}>
            <Text style={styles.chartTitle}>Questions Solved This Week</Text>
            <Text style={styles.chartTotal}>84 Total</Text>
          </View>

          <View style={styles.chartContainer}>
            {WEEKLY_DATA.map((item, idx) => (
              <View key={idx} style={styles.barCol}>
                <Text style={styles.barValText}>{item.questions}</Text>
                <View style={styles.barTrack}>
                  <View
                    style={[
                      styles.barFill,
                      { height: `${item.heightPercent}%` },
                      idx === 4 && { backgroundColor: Colors.accent }, // highlight Fri
                    ]}
                  />
                </View>
                <Text style={styles.barDayText}>{item.day}</Text>
              </View>
            ))}
          </View>
        </Card>

        {/* Mastered Topics Section */}
        <Text style={styles.sectionHeader}>Topics Mastered (80%+ Accuracy)</Text>
        <View style={styles.topicList}>
          {MASTERED_TOPICS.map((item, idx) => (
            <Card key={idx} style={styles.topicCard}>
              <View style={styles.topicRow}>
                <View style={styles.masteredIcon}>
                  <Ionicons name="checkmark-circle" size={20} color={Colors.success} />
                </View>
                <View style={styles.topicInfo}>
                  <Text style={styles.topicName}>{item.topic}</Text>
                  <Text style={styles.topicSub}>{item.subject}</Text>
                </View>
                <Text style={styles.scorePill}>{item.score}</Text>
              </View>
            </Card>
          ))}
        </View>

        {/* Weak Topics Section with Practice CTAs */}
        <Text style={styles.sectionHeader}>Topics Needing Revision</Text>
        <View style={styles.topicList}>
          {WEAK_TOPICS.map((item, idx) => (
            <Card key={idx} style={styles.weakCard}>
              <View style={styles.topicRow}>
                <View style={styles.weakIcon}>
                  <Ionicons name="alert-circle" size={20} color={Colors.warning} />
                </View>
                <View style={styles.topicInfo}>
                  <Text style={styles.topicName}>{item.topic}</Text>
                  <Text style={styles.topicSub}>{item.subject} • {item.accuracy} Accuracy</Text>
                </View>
                <Button
                  title="Practice"
                  size="sm"
                  variant="outline"
                  onPress={() => onNavigateToPractice(item.topic)}
                />
              </View>
            </Card>
          ))}
        </View>

        {/* Recent Quiz History */}
        <Text style={styles.sectionHeader}>Recent Quizzes</Text>
        {quizHistory.map((q, idx) => (
          <Card key={idx} style={styles.quizHistoryCard}>
            <View style={styles.topicRow}>
              <View>
                <Text style={styles.topicName}>{q.topic}</Text>
                <Text style={styles.topicSub}>{q.subject} • {q.date}</Text>
              </View>
              <View style={styles.scoreBadge}>
                <Text style={styles.scoreBadgeText}>{q.score} / {q.total}</Text>
              </View>
            </View>
          </Card>
        ))}
      </ScrollView>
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
  heroBanner: {
    backgroundColor: Colors.primary,
    marginBottom: Spacing.lg,
    padding: Spacing.md,
  },
  heroRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  heroLabel: {
    fontSize: 10,
    fontWeight: Typography.weights.bold,
    color: '#93c5fd',
    letterSpacing: 1,
  },
  heroVal: {
    fontSize: Typography.sizes.lg,
    fontWeight: Typography.weights.bold,
    color: '#ffffff',
    marginTop: 2,
  },
  heroSub: {
    fontSize: Typography.sizes.xs,
    color: '#fef3c7',
    marginTop: 2,
    fontWeight: Typography.weights.medium,
  },
  badgeCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(255,255,255,0.15)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroDivider: {
    height: 1,
    backgroundColor: 'rgba(255,255,255,0.15)',
    marginVertical: Spacing.md,
  },
  metricGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  metricItem: {
    alignItems: 'center',
    flex: 1,
  },
  metricVal: {
    fontSize: Typography.sizes.xl,
    fontWeight: Typography.weights.bold,
    color: '#ffffff',
  },
  metricLbl: {
    fontSize: 10,
    color: '#bfdbfe',
    marginTop: 2,
  },
  sectionHeader: {
    fontSize: Typography.sizes.md,
    fontWeight: Typography.weights.bold,
    color: Colors.textPrimary,
    marginBottom: Spacing.xs,
    marginTop: Spacing.xs,
  },
  chartCard: {
    marginBottom: Spacing.lg,
  },
  chartHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  chartTitle: {
    fontSize: Typography.sizes.sm,
    fontWeight: Typography.weights.bold,
    color: Colors.textPrimary,
  },
  chartTotal: {
    fontSize: Typography.sizes.xs,
    fontWeight: Typography.weights.bold,
    color: Colors.primary,
  },
  chartContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    height: 130,
    paddingTop: Spacing.sm,
  },
  barCol: {
    alignItems: 'center',
    flex: 1,
    height: '100%',
  },
  barValText: {
    fontSize: 10,
    color: Colors.textMuted,
    marginBottom: 4,
  },
  barTrack: {
    flex: 1,
    width: 14,
    backgroundColor: Colors.cardBorder,
    borderRadius: Radius.sm,
    justifyContent: 'flex-end',
    overflow: 'hidden',
  },
  barFill: {
    width: '100%',
    backgroundColor: Colors.primary,
    borderRadius: Radius.sm,
  },
  barDayText: {
    fontSize: 11,
    fontWeight: Typography.weights.medium,
    color: Colors.textSecondary,
    marginTop: 6,
  },
  topicList: {
    gap: Spacing.xs + 2,
    marginBottom: Spacing.lg,
  },
  topicCard: {
    padding: Spacing.sm + 4,
  },
  weakCard: {
    padding: Spacing.sm + 4,
    backgroundColor: Colors.warningLight,
    borderColor: '#fed7aa',
  },
  topicRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  masteredIcon: {
    marginRight: Spacing.xs + 2,
  },
  weakIcon: {
    marginRight: Spacing.xs + 2,
  },
  topicInfo: {
    flex: 1,
  },
  topicName: {
    fontSize: Typography.sizes.sm,
    fontWeight: Typography.weights.bold,
    color: Colors.textPrimary,
  },
  topicSub: {
    fontSize: 11,
    color: Colors.textSecondary,
  },
  scorePill: {
    fontSize: Typography.sizes.xs,
    fontWeight: Typography.weights.bold,
    color: Colors.success,
  },
  quizHistoryCard: {
    padding: Spacing.sm + 4,
    marginBottom: Spacing.xs,
  },
  scoreBadge: {
    backgroundColor: Colors.primaryLight,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 4,
    borderRadius: Radius.full,
  },
  scoreBadgeText: {
    fontSize: Typography.sizes.xs,
    fontWeight: Typography.weights.bold,
    color: Colors.primary,
  },
});
