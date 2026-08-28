import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from 'react-native';
import { Colors, Radius, Spacing, Typography, Shadows } from '../theme/colors';
import { Header } from '../components/Header';
import { MathFormulaView } from '../components/FormulaView';
import { useApp } from '../context/AppContext';
import { ChatMessage, SubjectName, ClassLevel } from '../types';
import Ionicons from '@expo/vector-icons/Ionicons';

interface TutorChatScreenProps {
  initialQuery?: string;
  initialSubject?: SubjectName;
  onNavigateToPractice?: (subject?: SubjectName) => void;
}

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

export const TutorChatScreen: React.FC<TutorChatScreenProps> = ({
  initialQuery,
  initialSubject,
  onNavigateToPractice,
}) => {
  const {
    chatMessages,
    addChatMessage,
    clearChat,
    activeSubject,
    setActiveSubject,
    activeClass,
    activeLanguage,
  } = useApp();

  const [inputQuery, setInputQuery] = useState(initialQuery || '');
  const [isAiTyping, setIsAiTyping] = useState(false);
  const [speakingMessageId, setSpeakingMessageId] = useState<string | null>(null);
  const [selectedPracticeIndex, setSelectedPracticeIndex] = useState<{ [msgId: string]: number }>({});
  const scrollViewRef = useRef<ScrollView>(null);

  useEffect(() => {
    if (initialSubject) {
      setActiveSubject(initialSubject);
    }
  }, [initialSubject]);

  useEffect(() => {
    if (initialQuery) {
      handleSend(initialQuery);
    }
  }, [initialQuery]);

  useEffect(() => {
    scrollViewRef.current?.scrollToEnd({ animated: true });
  }, [chatMessages, isAiTyping]);

  const generateAiResponse = (userQuery: string, subject: SubjectName, styleModifier?: string) => {
    setIsAiTyping(true);

    setTimeout(() => {
      let aiText = '';
      let formulaExpr: string | undefined;
      let stepsArr: string[] | undefined;
      let practiceQ: ChatMessage['practiceQuestion'] | undefined;
      let keyTakeawayText: string | undefined;

      const lower = userQuery.toLowerCase();

      if (styleModifier === 'simpler') {
        aiText = `💡 **Simplified Explanation for ${subject} (${activeLanguage}):**\n\nIs concept ko bilkul everyday real-life se samjho: ${userQuery}. Jab tum ek cycle chalate ho ya fridge ka door kholte ho, physics aur math bas natural balance check karta hai!`;
        keyTakeaway: 'Key Takeaway: Fundamentals will always hold true no matter how complex the formula seems.';
      } else if (styleModifier === 'example') {
        aiText = `📖 **Practical Real-World Example (${subject}):**\n\nFor instance, in NCERT Chapter 4, think of a shopkeeper calculating cost price vs selling price. If 2x + 10 = 50, then x = 20 per item!`;
      } else if (lower.includes('quadratic') || lower.includes('root') || lower.includes('equation') || subject === 'Mathematics') {
        aiText = `Here is the step-by-step breakdown for **${userQuery || 'Quadratic Equations'}** in ${activeLanguage}:\n\nFor any quadratic equation $ax^2 + bx + c = 0$, the roots represent where the parabola crosses the x-axis.`;
        formulaExpr = 'x = (-b ± √(b² - 4ac)) / (2a)';
        stepsArr = [
          'Step 1: Write equation in standard form ax² + bx + c = 0',
          'Step 2: Calculate Discriminant D = b² - 4ac',
          'Step 3: If D ≥ 0, calculate real roots using the Quadratic Formula',
        ];
        keyTakeawayText = 'Formula Tip: Keep track of signs (+ and -) when calculating b² - 4ac.';
        practiceQ = {
          question: 'What are the roots of x² - 5x + 6 = 0?',
          options: ['x = 2, 3', 'x = -2, -3', 'x = 1, 6', 'x = 0, 5'],
          correctIndex: 0,
          explanation: 'Factoring (x - 2)(x - 3) = 0 gives x = 2 and x = 3.',
        };
      } else if (subject === 'Physics' || lower.includes('law') || lower.includes('current')) {
        aiText = `**Physics Explanation (${activeClass}):**\n\n${userQuery || 'Electric Current and Resistance'}\nIn an electric circuit, current flows when there is a potential difference (Voltage) across conductors.`;
        formulaExpr = 'V = I × R  ⇒  I = V / R';
        stepsArr = [
          '1. Identify Voltage (V in Volts)',
          '2. Identify Resistance (R in Ohms Ω)',
          '3. Calculate Current (I in Amperes) = V / R',
        ];
        keyTakeawayText = 'SI Units: Voltage (V), Current (A), Resistance (Ω).';
      } else {
        aiText = `Great question! Here is how StudySolve AI analyzes **${userQuery}** for ${subject} (${activeClass} level):\n\nKey Concept Breakdown:\n1. Core principle and definition\n2. Standard formula application\n3. Common exam question patterns for NCERT & Boards.`;
      }

      const aiMsg: ChatMessage = {
        id: 'msg-' + Date.now(),
        sender: 'ai',
        text: aiText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        subject,
        formula: formulaExpr,
        steps: stepsArr,
        keyTakeaway: keyTakeawayText,
        practiceQuestion: practiceQ,
      };

      addChatMessage(aiMsg);
      setIsAiTyping(false);
    }, 1000);
  };

  const handleSend = (textToSend?: string) => {
    const query = textToSend || inputQuery;
    if (!query.trim()) return;

    const userMsg: ChatMessage = {
      id: 'msg-' + Date.now(),
      sender: 'student',
      text: query.trim(),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      subject: activeSubject,
    };

    addChatMessage(userMsg);
    setInputQuery('');
    generateAiResponse(query.trim(), activeSubject);
  };

  const handleSmartAction = (actionType: 'simpler' | 'example' | 'practice', originalText: string) => {
    if (actionType === 'practice') {
      if (onNavigateToPractice) onNavigateToPractice(activeSubject);
      return;
    }

    const actionPrompt =
      actionType === 'simpler'
        ? `Can you explain this even simpler with everyday Hinglish analogies?`
        : `Can you give another real-world solved example for this?`;

    const userMsg: ChatMessage = {
      id: 'msg-' + Date.now(),
      sender: 'student',
      text: actionPrompt,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      subject: activeSubject,
    };

    addChatMessage(userMsg);
    generateAiResponse(originalText, activeSubject, actionType);
  };

  const toggleSpeak = (id: string) => {
    if (speakingMessageId === id) {
      setSpeakingMessageId(null);
    } else {
      setSpeakingMessageId(id);
      setTimeout(() => {
        setSpeakingMessageId(null);
      }, 3000);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}
    >
      {/* Custom Header */}
      <Header
        title="AI Tutor"
        subtitle={`${activeSubject} • ${activeClass}`}
        badge="Active"
        rightAction={
          <TouchableOpacity style={styles.clearBtn} onPress={clearChat}>
            <Ionicons name="trash-outline" size={18} color={Colors.textSecondary} />
          </TouchableOpacity>
        }
      />

      {/* Subject Filter Bar */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.subjectBar}
        contentContainerStyle={styles.subjectBarContent}
      >
        {ALL_SUBJECTS.map((s) => {
          const isSelected = activeSubject === s;
          return (
            <TouchableOpacity
              key={s}
              style={[styles.subjectPill, isSelected && styles.subjectPillActive]}
              onPress={() => setActiveSubject(s)}
            >
              <Text style={[styles.subjectPillText, isSelected && styles.subjectPillTextActive]}>
                {s}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      {/* Chat Messages */}
      <ScrollView
        ref={scrollViewRef}
        style={styles.chatArea}
        contentContainerStyle={styles.chatContent}
        showsVerticalScrollIndicator={false}
      >
        {chatMessages.map((msg) => {
          const isStudent = msg.sender === 'student';

          return (
            <View
              key={msg.id}
              style={[
                styles.messageWrapper,
                isStudent ? styles.studentWrapper : styles.aiWrapper,
              ]}
            >
              {!isStudent && (
                <View style={styles.aiAvatar}>
                  <Ionicons name="sparkles" size={14} color="#ffffff" />
                </View>
              )}

              <View
                style={[
                  styles.bubble,
                  isStudent ? styles.studentBubble : styles.aiBubble,
                ]}
              >
                {!isStudent && (
                  <View style={styles.aiHeader}>
                    <Text style={styles.aiName}>StudySolve AI</Text>
                    <Text style={styles.msgTime}>{msg.timestamp}</Text>
                  </View>
                )}

                <Text
                  style={[
                    styles.msgText,
                    isStudent ? styles.studentMsgText : styles.aiMsgText,
                  ]}
                >
                  {msg.text}
                </Text>

                {/* Math Formula formatting */}
                {msg.formula && (
                  <MathFormulaView formula={msg.formula} label="Key Formula" />
                )}

                {/* Step-by-step list */}
                {msg.steps && msg.steps.length > 0 && (
                  <View style={styles.stepsContainer}>
                    <Text style={styles.stepsTitle}>Step-by-Step Explanation:</Text>
                    {msg.steps.map((st, idx) => (
                      <View key={idx} style={styles.stepRow}>
                        <View style={styles.stepNumBadge}>
                          <Text style={styles.stepNumText}>{idx + 1}</Text>
                        </View>
                        <Text style={styles.stepDetailText}>{st}</Text>
                      </View>
                    ))}
                  </View>
                )}

                {/* Key Takeaway Box */}
                {msg.keyTakeaway && (
                  <View style={styles.takeawayBox}>
                    <Ionicons name="bulb-outline" size={16} color={Colors.accent} />
                    <Text style={styles.takeawayText}>{msg.keyTakeaway}</Text>
                  </View>
                )}

                {/* Practice question inline card */}
                {msg.practiceQuestion && (
                  <View style={styles.inlineQuizCard}>
                    <View style={styles.inlineQuizHeader}>
                      <Ionicons name="help-circle" size={16} color={Colors.primary} />
                      <Text style={styles.inlineQuizTitle}>Quick Check Question</Text>
                    </View>
                    <Text style={styles.inlineQuizQText}>{msg.practiceQuestion.question}</Text>

                    {msg.practiceQuestion.options.map((opt, oIdx) => {
                      const selected = selectedPracticeIndex[msg.id] === oIdx;
                      const isCorrect = oIdx === msg.practiceQuestion!.correctIndex;
                      const showResult = selectedPracticeIndex[msg.id] !== undefined;

                      return (
                        <TouchableOpacity
                          key={oIdx}
                          disabled={showResult}
                          style={[
                            styles.inlineOptBtn,
                            selected && (isCorrect ? styles.inlineOptCorrect : styles.inlineOptWrong),
                          ]}
                          onPress={() =>
                            setSelectedPracticeIndex({ ...selectedPracticeIndex, [msg.id]: oIdx })
                          }
                        >
                          <Text
                            style={[
                              styles.inlineOptText,
                              selected && { color: isCorrect ? Colors.success : Colors.error, fontWeight: '700' },
                            ]}
                          >
                            {opt}
                          </Text>
                          {showResult && selected && (
                            <Ionicons
                              name={isCorrect ? 'checkmark-circle' : 'close-circle'}
                              size={18}
                              color={isCorrect ? Colors.success : Colors.error}
                            />
                          )}
                        </TouchableOpacity>
                      );
                    })}

                    {selectedPracticeIndex[msg.id] !== undefined && (
                      <Text style={styles.inlineExplanation}>
                        {msg.practiceQuestion.explanation}
                      </Text>
                    )}
                  </View>
                )}

                {/* Smart Quick Actions under AI Messages */}
                {!isStudent && (
                  <View style={styles.smartActionsRow}>
                    <TouchableOpacity
                      style={styles.smartBtn}
                      onPress={() => handleSmartAction('simpler', msg.text)}
                    >
                      <Ionicons name="easel-outline" size={12} color={Colors.primary} />
                      <Text style={styles.smartBtnText}>Explain Simpler</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                      style={styles.smartBtn}
                      onPress={() => handleSmartAction('example', msg.text)}
                    >
                      <Ionicons name="book-outline" size={12} color={Colors.primary} />
                      <Text style={styles.smartBtnText}>Give Example</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                      style={styles.smartBtn}
                      onPress={() => handleSmartAction('practice', msg.text)}
                    >
                      <Ionicons name="flash-outline" size={12} color={Colors.accent} />
                      <Text style={styles.smartBtnText}>Practice This</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                      style={styles.iconOnlyBtn}
                      onPress={() => toggleSpeak(msg.id)}
                    >
                      <Ionicons
                        name={speakingMessageId === msg.id ? 'volume-high' : 'volume-medium-outline'}
                        size={16}
                        color={speakingMessageId === msg.id ? Colors.primary : Colors.textMuted}
                      />
                    </TouchableOpacity>
                  </View>
                )}

                {isStudent && (
                  <Text style={styles.studentTime}>{msg.timestamp}</Text>
                )}
              </View>
            </View>
          );
        })}

        {isAiTyping && (
          <View style={[styles.messageWrapper, styles.aiWrapper]}>
            <View style={styles.aiAvatar}>
              <Ionicons name="sparkles" size={14} color="#ffffff" />
            </View>
            <View style={[styles.bubble, styles.aiBubble, styles.typingBubble]}>
              <Text style={styles.typingText}>StudySolve AI is analyzing question...</Text>
            </View>
          </View>
        )}
      </ScrollView>

      {/* Preset Suggestion Chips above input */}
      <View style={styles.presetContainer}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          <TouchableOpacity
            style={styles.presetChip}
            onPress={() => handleSend('Explain Pythagoras Theorem with step-by-step example')}
          >
            <Text style={styles.presetChipText}>📐 Pythagoras Theorem</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.presetChip}
            onPress={() => handleSend('Derive Ohm\'s Law and draw resistance circuit')}
          >
            <Text style={styles.presetChipText}>⚡ Ohm's Law derivation</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.presetChip}
            onPress={() => handleSend('How to balance a Chemical Equation easily?')}
          >
            <Text style={styles.presetChipText}>🧪 Balancing Equations</Text>
          </TouchableOpacity>
        </ScrollView>
      </View>

      {/* Bottom Input Controls */}
      <View style={styles.inputContainer}>
        <TouchableOpacity
          style={styles.iconBtn}
          onPress={() => Alert.alert('Upload Photo', 'Select image from gallery or camera')}
        >
          <Ionicons name="attach" size={22} color={Colors.textSecondary} />
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.iconBtn}
          onPress={() => Alert.alert('Voice Input', 'Speak your question in English or Hindi')}
        >
          <Ionicons name="mic-outline" size={22} color={Colors.textSecondary} />
        </TouchableOpacity>

        <TextInput
          style={styles.chatInput}
          placeholder="Ask your question..."
          placeholderTextColor={Colors.textMuted}
          value={inputQuery}
          onChangeText={setInputQuery}
          multiline
        />

        <TouchableOpacity
          style={[
            styles.sendBtn,
            !inputQuery.trim() && styles.sendBtnDisabled,
          ]}
          disabled={!inputQuery.trim()}
          onPress={() => handleSend()}
        >
          <Ionicons name="arrow-up" size={20} color="#ffffff" />
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  clearBtn: {
    padding: Spacing.xs + 2,
    backgroundColor: Colors.card,
    borderRadius: Radius.sm,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
  },
  subjectBar: {
    backgroundColor: Colors.card,
    borderBottomWidth: 1,
    borderBottomColor: Colors.cardBorder,
    maxHeight: 44,
  },
  subjectBarContent: {
    paddingHorizontal: Spacing.md,
    alignItems: 'center',
    gap: Spacing.xs,
  },
  subjectPill: {
    paddingHorizontal: Spacing.md,
    paddingVertical: 4,
    borderRadius: Radius.full,
    backgroundColor: Colors.background,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
  },
  subjectPillActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  subjectPillText: {
    fontSize: Typography.sizes.xs,
    fontWeight: Typography.weights.medium,
    color: Colors.textSecondary,
  },
  subjectPillTextActive: {
    color: '#ffffff',
    fontWeight: Typography.weights.bold,
  },
  chatArea: {
    flex: 1,
  },
  chatContent: {
    padding: Spacing.md,
    paddingBottom: Spacing.xl,
  },
  messageWrapper: {
    flexDirection: 'row',
    marginBottom: Spacing.md,
    alignItems: 'flex-start',
  },
  studentWrapper: {
    justifyContent: 'flex-end',
  },
  aiWrapper: {
    justifyContent: 'flex-start',
  },
  aiAvatar: {
    width: 28,
    height: 28,
    borderRadius: Radius.full,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: Spacing.xs + 2,
    marginTop: 2,
  },
  bubble: {
    maxWidth: '85%',
    borderRadius: Radius.lg,
    padding: Spacing.md,
  },
  studentBubble: {
    backgroundColor: Colors.primary,
    borderBottomRightRadius: Radius.xs,
  },
  aiBubble: {
    backgroundColor: Colors.card,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    borderBottomLeftRadius: Radius.xs,
    ...Shadows.subtle,
  },
  aiHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.xs,
  },
  aiName: {
    fontSize: Typography.sizes.xs,
    fontWeight: Typography.weights.bold,
    color: Colors.primary,
  },
  msgTime: {
    fontSize: 10,
    color: Colors.textMuted,
  },
  studentTime: {
    fontSize: 10,
    color: '#93c5fd',
    textAlign: 'right',
    marginTop: 4,
  },
  msgText: {
    fontSize: Typography.sizes.sm + 1,
    lineHeight: 22,
  },
  studentMsgText: {
    color: '#ffffff',
  },
  aiMsgText: {
    color: Colors.textPrimary,
  },
  stepsContainer: {
    marginTop: Spacing.sm,
    backgroundColor: Colors.background,
    padding: Spacing.sm,
    borderRadius: Radius.md,
  },
  stepsTitle: {
    fontSize: Typography.sizes.xs,
    fontWeight: Typography.weights.bold,
    color: Colors.textPrimary,
    marginBottom: Spacing.xs,
  },
  stepRow: {
    flexDirection: 'row',
    marginBottom: Spacing.xs,
    alignItems: 'flex-start',
  },
  stepNumBadge: {
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: Colors.primaryLight,
    borderWidth: 1,
    borderColor: Colors.primaryBorder,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: Spacing.xs,
    marginTop: 2,
  },
  stepNumText: {
    fontSize: 10,
    fontWeight: Typography.weights.bold,
    color: Colors.primary,
  },
  stepDetailText: {
    flex: 1,
    fontSize: Typography.sizes.xs,
    color: Colors.textPrimary,
    lineHeight: 18,
  },
  takeawayBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.accentLight,
    padding: Spacing.sm,
    borderRadius: Radius.md,
    marginTop: Spacing.sm,
    gap: Spacing.xs,
    borderWidth: 1,
    borderColor: '#fde68a',
  },
  takeawayText: {
    fontSize: Typography.sizes.xs,
    color: Colors.accent,
    fontWeight: Typography.weights.medium,
    flex: 1,
  },
  inlineQuizCard: {
    backgroundColor: Colors.background,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    borderRadius: Radius.md,
    padding: Spacing.sm,
    marginTop: Spacing.sm,
  },
  inlineQuizHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginBottom: 4,
  },
  inlineQuizTitle: {
    fontSize: Typography.sizes.xs,
    fontWeight: Typography.weights.bold,
    color: Colors.primary,
  },
  inlineQuizQText: {
    fontSize: Typography.sizes.xs + 1,
    fontWeight: Typography.weights.semibold,
    color: Colors.textPrimary,
    marginBottom: Spacing.xs,
  },
  inlineOptBtn: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: Colors.card,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs + 2,
    borderRadius: Radius.sm,
    marginBottom: 4,
  },
  inlineOptCorrect: {
    backgroundColor: Colors.successLight,
    borderColor: Colors.successBorder,
  },
  inlineOptWrong: {
    backgroundColor: Colors.errorLight,
    borderColor: '#fca5a5',
  },
  inlineOptText: {
    fontSize: Typography.sizes.xs,
    color: Colors.textPrimary,
  },
  inlineExplanation: {
    fontSize: 11,
    color: Colors.textSecondary,
    fontStyle: 'italic',
    marginTop: 4,
  },
  smartActionsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: Spacing.sm,
    paddingTop: Spacing.xs,
    borderTopWidth: 1,
    borderTopColor: Colors.cardBorder,
    gap: Spacing.xs,
    flexWrap: 'wrap',
  },
  smartBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.background,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    paddingHorizontal: Spacing.xs + 4,
    paddingVertical: 4,
    borderRadius: Radius.sm,
    gap: 4,
  },
  smartBtnText: {
    fontSize: 10,
    fontWeight: Typography.weights.semibold,
    color: Colors.textPrimary,
  },
  iconOnlyBtn: {
    padding: 4,
    marginLeft: 'auto',
  },
  typingBubble: {
    paddingVertical: Spacing.sm,
  },
  typingText: {
    fontSize: Typography.sizes.xs,
    color: Colors.textMuted,
    fontStyle: 'italic',
  },
  presetContainer: {
    backgroundColor: Colors.card,
    paddingVertical: Spacing.xs + 2,
    paddingHorizontal: Spacing.sm,
    borderTopWidth: 1,
    borderTopColor: Colors.cardBorder,
  },
  presetChip: {
    backgroundColor: Colors.background,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 4,
    borderRadius: Radius.full,
    marginRight: Spacing.xs,
  },
  presetChipText: {
    fontSize: 11,
    color: Colors.textSecondary,
    fontWeight: Typography.weights.medium,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.card,
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs + 2,
    borderTopWidth: 1,
    borderTopColor: Colors.cardBorder,
  },
  iconBtn: {
    padding: Spacing.xs,
  },
  chatInput: {
    flex: 1,
    maxHeight: 100,
    backgroundColor: Colors.background,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    borderRadius: Radius.md,
    paddingHorizontal: Spacing.sm + 4,
    paddingVertical: Spacing.xs + 4,
    fontSize: Typography.sizes.sm,
    color: Colors.textPrimary,
    marginHorizontal: Spacing.xs,
  },
  sendBtn: {
    width: 36,
    height: 36,
    borderRadius: Radius.full,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sendBtnDisabled: {
    backgroundColor: Colors.textMuted,
    opacity: 0.5,
  },
});
