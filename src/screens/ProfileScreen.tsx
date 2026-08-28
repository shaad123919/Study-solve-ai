import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Switch, TextInput, Alert } from 'react-native';
import { Colors, Radius, Spacing, Typography } from '../theme/colors';
import { Header } from '../components/Header';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { useApp } from '../context/AppContext';
import { ClassLevel, Language, SubjectName } from '../types';
import Ionicons from '@expo/vector-icons/Ionicons';

const CLASSES: ClassLevel[] = ['Class 6', 'Class 7', 'Class 8', 'Class 9', 'Class 10', 'Class 11', 'Class 12', 'College'];
const LANGUAGES: Language[] = ['English', 'Hindi', 'Hinglish'];

export const ProfileScreen: React.FC = () => {
  const { userProfile, updateProfile, resetApp, logout } = useApp();

  const [isEditingName, setIsEditingName] = useState(false);
  const [nameInput, setNameInput] = useState(userProfile.name);
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [dailyReminderEnabled, setDailyReminderEnabled] = useState(true);

  const handleSaveName = () => {
    if (nameInput.trim()) {
      updateProfile({ name: nameInput.trim() });
    }
    setIsEditingName(false);
  };

  const handleLogout = () => {
    Alert.alert(
      'Log Out',
      'Are you sure you want to log out of StudySolve AI?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Log Out', style: 'destructive', onPress: () => logout() },
      ]
    );
  };

  const handleResetData = () => {
    Alert.alert(
      'Reset Demo Data',
      'Are you sure you want to reset all user settings and start onboarding again?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Reset', style: 'destructive', onPress: () => resetApp() },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <Header title="Profile & Settings" subtitle="Account & Learning Preferences" />

      <ScrollView style={styles.content} contentContainerStyle={styles.scrollPadding} showsVerticalScrollIndicator={false}>
        {/* User Card */}
        <Card style={styles.profileCard}>
          <View style={styles.avatarLarge}>
            <Text style={styles.avatarText}>{userProfile.name ? userProfile.name.charAt(0) : 'S'}</Text>
          </View>

          {isEditingName ? (
            <View style={styles.editNameRow}>
              <TextInput
                style={styles.nameInput}
                value={nameInput}
                onChangeText={setNameInput}
                autoFocus
              />
              <Button title="Save" size="sm" onPress={handleSaveName} />
            </View>
          ) : (
            <TouchableOpacity style={styles.nameRow} onPress={() => setIsEditingName(true)}>
              <Text style={styles.profileName}>{userProfile.name}</Text>
              <Ionicons name="pencil" size={16} color={Colors.primary} />
            </TouchableOpacity>
          )}

          <Text style={styles.profileSub}>
            {userProfile.selectedClass} • {userProfile.board} • {userProfile.preferredLanguage}
          </Text>

          {/* Authentication Badge */}
          <View style={styles.authBadge}>
            <Ionicons
              name={userProfile.authMethod === 'phone' ? 'call-outline' : 'logo-google'}
              size={14}
              color={Colors.primary}
            />
            <Text style={styles.authBadgeText}>
              {userProfile.authMethod === 'phone'
                ? `Phone Verified (${userProfile.phoneNumber || '+91 98765 43210'})`
                : `Google Verified (${userProfile.email || 'rohan.sharma@gmail.com'})`}
            </Text>
          </View>
        </Card>

        {/* Learning Preferences */}
        <Text style={styles.sectionHeader}>Class & Curriculum</Text>
        <Card style={styles.settingsCard}>
          <Text style={styles.fieldLabel}>Selected Class</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.horizScroll}>
            {CLASSES.map((c) => {
              const isSelected = userProfile.selectedClass === c;
              return (
                <TouchableOpacity
                  key={c}
                  style={[styles.pill, isSelected && styles.pillActive]}
                  onPress={() => updateProfile({ selectedClass: c })}
                >
                  <Text style={[styles.pillText, isSelected && styles.pillTextActive]}>{c}</Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>

          <Text style={[styles.fieldLabel, { marginTop: Spacing.sm }]}>Explanation Language</Text>
          <View style={styles.langRow}>
            {LANGUAGES.map((l) => {
              const isSelected = userProfile.preferredLanguage === l;
              return (
                <TouchableOpacity
                  key={l}
                  style={[styles.langBox, isSelected && styles.langBoxActive]}
                  onPress={() => updateProfile({ preferredLanguage: l })}
                >
                  <Text style={[styles.langText, isSelected && styles.langTextActive]}>{l}</Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </Card>

        {/* Notifications & Reminders */}
        <Text style={styles.sectionHeader}>Notifications & Study Reminders</Text>
        <Card style={styles.settingsCard}>
          <View style={styles.switchRow}>
            <View style={{ flex: 1 }}>
              <Text style={styles.switchTitle}>Study Streak Reminders</Text>
              <Text style={styles.switchSub}>Daily alert to maintain your 5-day streak</Text>
            </View>
            <Switch
              value={dailyReminderEnabled}
              onValueChange={setDailyReminderEnabled}
              trackColor={{ false: Colors.cardBorder, true: Colors.primary }}
            />
          </View>

          <View style={[styles.switchRow, { borderTopWidth: 1, borderTopColor: Colors.cardBorder, paddingTop: Spacing.xs }]}>
            <View style={{ flex: 1 }}>
              <Text style={styles.switchTitle}>Exam Countdown Alerts</Text>
              <Text style={styles.switchSub}>Weekly tips for CBSE Class 10 preparation</Text>
            </View>
            <Switch
              value={notificationsEnabled}
              onValueChange={setNotificationsEnabled}
              trackColor={{ false: Colors.cardBorder, true: Colors.primary }}
            />
          </View>
        </Card>

        {/* About App */}
        <Text style={styles.sectionHeader}>About App</Text>
        <Card style={styles.settingsCard}>
          <View style={styles.aboutRow}>
            <Text style={styles.aboutTitle}>StudySolve AI</Text>
            <Text style={styles.aboutVal}>v2.4.0 Production</Text>
          </View>
          <Text style={styles.aboutDesc}>
            Built specifically for Indian students from Class 6-12 preparing for NCERT, CBSE, ICSE & State Boards.
          </Text>
        </Card>

        {/* Account Actions */}
        <View style={styles.actionRowGroup}>
          <Button
            title="Log Out of StudySolve AI"
            variant="outline"
            icon="log-out-outline"
            onPress={handleLogout}
            style={styles.logoutBtn}
          />

          <Button
            title="Reset App Data"
            variant="ghost"
            icon="trash-outline"
            onPress={handleResetData}
          />
        </View>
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
  profileCard: {
    alignItems: 'center',
    padding: Spacing.lg,
    marginBottom: Spacing.lg,
  },
  avatarLarge: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.sm,
  },
  avatarText: {
    fontSize: Typography.sizes.hero,
    fontWeight: Typography.weights.bold,
    color: '#ffffff',
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  profileName: {
    fontSize: Typography.sizes.lg,
    fontWeight: Typography.weights.bold,
    color: Colors.textPrimary,
  },
  editNameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
  },
  nameInput: {
    backgroundColor: Colors.background,
    borderWidth: 1,
    borderColor: Colors.primary,
    borderRadius: Radius.sm,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 4,
    fontSize: Typography.sizes.md,
    color: Colors.textPrimary,
  },
  profileSub: {
    fontSize: Typography.sizes.xs,
    color: Colors.textSecondary,
    marginTop: 2,
    marginBottom: Spacing.xs,
  },
  authBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.primaryLight,
    borderWidth: 1,
    borderColor: Colors.primaryBorder,
    paddingHorizontal: Spacing.sm + 2,
    paddingVertical: 4,
    borderRadius: Radius.full,
    gap: 6,
    marginTop: 4,
  },
  authBadgeText: {
    fontSize: 11,
    fontWeight: Typography.weights.semibold,
    color: Colors.primary,
  },
  sectionHeader: {
    fontSize: Typography.sizes.md,
    fontWeight: Typography.weights.bold,
    color: Colors.textPrimary,
    marginBottom: Spacing.xs,
    marginTop: Spacing.xs,
  },
  settingsCard: {
    marginBottom: Spacing.md,
  },
  fieldLabel: {
    fontSize: Typography.sizes.xs,
    fontWeight: Typography.weights.bold,
    color: Colors.textSecondary,
    marginBottom: Spacing.xs,
  },
  horizScroll: {
    marginBottom: Spacing.xs,
  },
  pill: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    borderRadius: Radius.full,
    backgroundColor: Colors.background,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    marginRight: Spacing.xs,
  },
  pillActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  pillText: {
    fontSize: Typography.sizes.xs,
    color: Colors.textSecondary,
  },
  pillTextActive: {
    color: '#ffffff',
    fontWeight: Typography.weights.bold,
  },
  langRow: {
    flexDirection: 'row',
    gap: Spacing.xs,
  },
  langBox: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: Spacing.xs + 2,
    borderRadius: Radius.md,
    backgroundColor: Colors.background,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
  },
  langBoxActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  langText: {
    fontSize: Typography.sizes.xs,
    color: Colors.textSecondary,
  },
  langTextActive: {
    color: '#ffffff',
    fontWeight: Typography.weights.bold,
  },
  switchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Spacing.xs,
  },
  switchTitle: {
    fontSize: Typography.sizes.sm,
    fontWeight: Typography.weights.bold,
    color: Colors.textPrimary,
  },
  switchSub: {
    fontSize: 11,
    color: Colors.textSecondary,
  },
  aboutRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  aboutTitle: {
    fontSize: Typography.sizes.sm,
    fontWeight: Typography.weights.bold,
    color: Colors.textPrimary,
  },
  aboutVal: {
    fontSize: Typography.sizes.xs,
    color: Colors.primary,
    fontWeight: Typography.weights.bold,
  },
  aboutDesc: {
    fontSize: 11,
    color: Colors.textSecondary,
    lineHeight: 16,
  },
  actionRowGroup: {
    gap: Spacing.xs,
    marginTop: Spacing.sm,
  },
  logoutBtn: {
    borderColor: Colors.error,
  },
});
