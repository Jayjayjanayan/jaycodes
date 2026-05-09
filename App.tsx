import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, TextInput, ScrollView, Dimensions, Platform } from 'react-native';
import { StatusBar } from 'expo-status-bar';

const { width, height } = Dimensions.get('window');

// --- Types & Data (Kept from your previous version) ---
interface GrammarQuestion { id: number; question: string; options: string[]; correct: number; explanation: string; }
interface ScoreEntry { date: string; score: number; }

const NEW_PH_QUESTIONS: GrammarQuestion[] = [
  { id: 1, question: "The Mayon Volcano ______ magnificently yesterday.", options: ["has erupted", "erupted", "erupts"], correct: 1, explanation: "Specific time (yesterday) = Past Simple." },
  { id: 2, question: "I ______ to the intramurals since 2022.", options: ["don't go", "haven't gone", "didn't go"], correct: 1, explanation: "Action starting in the past and continuing to now (since)." },
  { id: 3, question: "My cousin ______ as a call center agent for three years.", options: ["worked", "has worked", "works"], correct: 1, explanation: "Focus on the duration up to the present." },
  { id: 4, question: "We ______ Halo-halo after the mass last Sunday.", options: ["have eaten", "ate", "eat"], correct: 1, explanation: "'Last Sunday' is a finished time." },
  { id: 5, question: "______ you already paid your Meralco bill?", options: ["Did", "Have", "Do"], correct: 1, explanation: "'Already' is used with Present Perfect to show completion." },
  { id: 6, question: "The heavy rain ______ the streets of Manila an hour ago.", options: ["flooded", "has flooded", "floods"], correct: 0, explanation: "'An hour ago' marks a specific past moment." },
  { id: 7, question: "I ______ any P-pop songs until today.", options: ["never heard", "have never heard", "don't hear"], correct: 1, explanation: "Life experience up to the present moment." },
  { id: 8, question: "Liza ______ her degree at UP Diliman in 2019.", options: ["has finished", "finished", "finishes"], correct: 1, explanation: "Completed action in a specific year." },
  { id: 9, question: "Our family ______ Baguio every year before the pandemic.", options: ["has visited", "visited", "visits"], correct: 1, explanation: "Past habit/finished state." },
  { id: 10, question: "They ______ the new bridge in Cebu yet.", options: ["didn't see", "haven't seen", "don't see"], correct: 1, explanation: "Use 'yet' with Present Perfect for expected actions." },
  { id: 11, question: "I ______ my phone at the MRT station this morning.", options: ["lost", "have lost", "lose"], correct: 0, explanation: "'This morning' is treated as a finished time point here." },
  { id: 12, question: "The barangay ______ the vaccination drive yesterday.", options: ["starts", "has started", "started"], correct: 2, explanation: "Past Simple for yesterday's events." },
  { id: 13, question: "She ______ to many islands in the Visayas so far.", options: ["traveled", "has traveled", "travel"], correct: 1, explanation: "'So far' indicates a period leading to the present." },
  { id: 14, question: "We ______ Sinigang for dinner last night.", options: ["had", "have had", "have"], correct: 0, explanation: "Simple past for last night's meal." },
  { id: 15, question: "The teacher ______ the lesson before the bell rang.", options: ["explained", "has explained", "explains"], correct: 0, explanation: "A finished action in a past sequence." }
];

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState('');
  const [activeTab, setActiveTab] = useState<'quiz' | 'history' | 'profile'>('quiz');
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [history, setHistory] = useState<ScoreEntry[]>([]);

  // --- Background Design Component ---
  const IQBackground = () => (
    <View style={styles.bgContainer}>
      <View style={[styles.line, { transform: [{ rotate: '45deg' }], top: 100, left: -50 }]} />
      <View style={[styles.line, { transform: [{ rotate: '-20deg' }], bottom: 150, right: -100 }]} />
      <View style={[styles.node, { top: 120, left: '10%' }]} />
      <View style={[styles.node, { top: height * 0.4, right: '5%' }]} />
      <View style={[styles.node, { bottom: 100, left: '20%' }]} />
    </View>
  );

  const handleLogin = () => { if (username.trim()) setIsLoggedIn(true); };
  const handleLogout = () => { setIsLoggedIn(false); setUsername(''); setHistory([]); resetQuiz(); };
  const resetQuiz = () => { setCurrentQuestion(0); setScore(0); setShowResult(false); setSelectedOption(null); setIsAnswered(false); setActiveTab('quiz'); };

  const handleAnswer = (index: number) => {
    if (isAnswered) return;
    setSelectedOption(index);
    setIsAnswered(true);
    let finalScore = score;
    if (index === NEW_PH_QUESTIONS[currentQuestion].correct) {
      finalScore = score + 1;
      setScore(finalScore);
    }
    setTimeout(() => {
      if (currentQuestion + 1 < NEW_PH_QUESTIONS.length) {
        setCurrentQuestion(c => c + 1);
        setSelectedOption(null);
        setIsAnswered(false);
      } else {
        const newEntry = { date: new Date().toLocaleDateString(), score: finalScore };
        setHistory([newEntry, ...history]);
        setShowResult(true);
      }
    }, 2200);
  };

  if (!isLoggedIn) {
    return (
      <View style={styles.container}>
        <IQBackground />
        <View style={styles.glassCard}>
          <Text style={styles.iqLabel}>COGNITIVE MODULE</Text>
          <Text style={styles.title}>Language IQ</Text>
          <TextInput style={styles.input} placeholder="Candidate Name" placeholderTextColor="#94A3B8" onChangeText={setUsername} value={username} />
          <TouchableOpacity style={styles.mainBtn} onPress={handleLogin}><Text style={styles.btnText}>INITIATE TEST</Text></TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar style="dark" />
      <IQBackground />
      
      <View style={styles.content}>
        {activeTab === 'quiz' && (
          showResult ? (
            <View style={styles.glassCard}>
              <Text style={styles.iqLabel}>ANALYSIS COMPLETE</Text>
              <Text style={styles.title}>{username}</Text>
              <View style={styles.scoreCircle}>
                <Text style={styles.scoreText}>{score}</Text>
                <Text style={styles.scoreSub}>/ 15</Text>
              </View>
              <TouchableOpacity style={styles.mainBtn} onPress={resetQuiz}><Text style={styles.btnText}>RETAKE MODULE</Text></TouchableOpacity>
            </View>
          ) : (
            <View style={styles.quizCard}>
              <View style={styles.progressBar}>
                <View style={[styles.progressFill, { width: `${((currentQuestion + 1) / 15) * 100}%` }]} />
              </View>
              <Text style={styles.progressText}>EVALUATION {currentQuestion + 1} OF 15</Text>
              <Text style={styles.questionText}>{NEW_PH_QUESTIONS[currentQuestion].question}</Text>
              
              {NEW_PH_QUESTIONS[currentQuestion].options.map((opt, i) => {
                const isCorrect = i === NEW_PH_QUESTIONS[currentQuestion].correct;
                const isSelected = selectedOption === i;
                let btnStyle = styles.optBtn;
                if (isAnswered) {
                  if (isCorrect) btnStyle = [styles.optBtn, styles.correct];
                  else if (isSelected) btnStyle = [styles.optBtn, styles.wrong];
                }
                return (
                  <TouchableOpacity key={i} style={btnStyle} onPress={() => handleAnswer(i)} disabled={isAnswered}>
                    <Text style={[styles.optText, isAnswered && (isCorrect || isSelected) && {color: '#fff'}]}>{opt}</Text>
                  </TouchableOpacity>
                );
              })}

              {isAnswered && (
                <View style={styles.explanationBox}>
                  <Text style={styles.explanationText}>{NEW_PH_QUESTIONS[currentQuestion].explanation}</Text>
                </View>
              )}
            </View>
          )
        )}

        {activeTab === 'history' && (
          <View style={styles.fullCard}>
            <Text style={styles.iqLabel}>RECORDS</Text>
            <Text style={styles.title}>Score Log</Text>
            <ScrollView style={{width: '100%'}} showsVerticalScrollIndicator={false}>
              {history.map((item, index) => (
                <View key={index} style={styles.historyItem}>
                  <Text style={styles.hDate}>{item.date}</Text>
                  <Text style={styles.hScore}>{item.score}/15</Text>
                </View>
              ))}
            </ScrollView>
          </View>
        )}

        {activeTab === 'profile' && (
          <View style={styles.glassCard}>
            <View style={styles.avatar}><Text style={styles.avatarText}>{username[0]}</Text></View>
            <Text style={styles.title}>{username}</Text>
            <Text style={styles.iqLabel}>SUBJECT STATUS: ACTIVE</Text>
            <TouchableOpacity style={[styles.mainBtn, {backgroundColor: '#EF4444', marginTop: 20}]} onPress={handleLogout}>
              <Text style={styles.btnText}>TERMINATE SESSION</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>

      <View style={styles.navBar}>
        {['quiz', 'history', 'profile'].map((tab) => (
          <TouchableOpacity key={tab} onPress={() => setActiveTab(tab as any)} style={styles.navBtn}>
            <Text style={[styles.navText, activeTab === tab && styles.navActive]}>{tab.toUpperCase()}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8FAFC' },
  // --- Background Design ---
  bgContainer: { ...StyleSheet.absoluteFillObject, overflow: 'hidden', zIndex: -1 },
  line: { position: 'absolute', width: width * 1.5, height: 1, backgroundColor: '#E2E8F0' },
  node: { position: 'absolute', width: 8, height: 8, borderRadius: 4, backgroundColor: '#94A3B8', borderWeight: 2, borderColor: '#CBD5E1' },
  
  content: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 20 },
  glassCard: { width: '100%', backgroundColor: 'rgba(255,255,255,0.9)', padding: 30, borderRadius: 30, alignItems: 'center', borderWidth: 1, borderColor: '#E2E8F0', shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 10 },
  fullCard: { width: '100%', flex: 0.85, backgroundColor: '#fff', padding: 25, borderRadius: 30, alignItems: 'center', borderWidth: 1, borderColor: '#E2E8F0' },
  
  iqLabel: { fontSize: 10, letterSpacing: 2, color: '#64748B', fontWeight: '800', marginBottom: 8 },
  title: { fontSize: 28, fontWeight: '200', color: '#1E293B', marginBottom: 25, letterSpacing: -1 },
  
  input: { width: '100%', backgroundColor: '#F1F5F9', padding: 18, borderRadius: 15, marginBottom: 20, textAlign: 'center', fontSize: 16, fontWeight: '500' },
  mainBtn: { backgroundColor: '#1E293B', padding: 18, borderRadius: 15, width: '100%', alignItems: 'center' },
  btnText: { color: '#fff', fontWeight: '800', letterSpacing: 1, fontSize: 12 },
  
  quizCard: { width: '100%', backgroundColor: '#fff', padding: 25, borderRadius: 30, elevation: 5, shadowColor: '#000', shadowOpacity: 0.1 },
  progressBar: { height: 4, backgroundColor: '#F1F5F9', borderRadius: 2, marginBottom: 20, overflow: 'hidden' },
  progressFill: { height: '100%', backgroundColor: '#3B82F6' },
  progressText: { fontSize: 10, color: '#94A3B8', fontWeight: '900', marginBottom: 10 },
  questionText: { fontSize: 20, fontWeight: '300', color: '#1E293B', marginBottom: 30, lineHeight: 28 },
  
  optBtn: { padding: 18, borderRadius: 15, marginBottom: 12, borderWidth: 1, borderColor: '#F1F5F9', backgroundColor: '#F8FAFC' },
  optText: { fontWeight: '600', color: '#475569' },
  correct: { backgroundColor: '#10B981', borderColor: '#10B981' },
  wrong: { backgroundColor: '#EF4444', borderColor: '#EF4444' },
  
  explanationBox: { marginTop: 10, padding: 15, backgroundColor: '#F0F9FF', borderRadius: 12, borderLeftWidth: 4, borderLeftColor: '#3B82F6' },
  explanationText: { fontSize: 13, color: '#0369A1', lineHeight: 18, fontWeight: '500' },
  
  scoreCircle: { width: 120, height: 120, borderRadius: 60, borderWidth: 1, borderColor: '#E2E8F0', justifyContent: 'center', alignItems: 'center', marginBottom: 30 },
  scoreText: { fontSize: 40, fontWeight: '200', color: '#1E293B' },
  scoreSub: { fontSize: 14, color: '#94A3B8' },
  
  historyItem: { flexDirection: 'row', justifyContent: 'space-between', padding: 20, borderBottomWidth: 1, borderBottomColor: '#F1F5F9' },
  hDate: { color: '#64748B', fontSize: 13 },
  hScore: { fontWeight: '800', color: '#1E293B' },
  
  avatar: { width: 80, height: 80, borderRadius: 40, backgroundColor: '#F1F5F9', justifyContent: 'center', alignItems: 'center', marginBottom: 15, borderWidth: 1, borderColor: '#E2E8F0' },
  avatarText: { fontSize: 32, fontWeight: '200', color: '#1E293B' },
  
  navBar: { height: 80, backgroundColor: '#fff', flexDirection: 'row', borderTopWidth: 1, borderTopColor: '#F1F5F9', paddingBottom: Platform.OS === 'ios' ? 20 : 0 },
  navBtn: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  navText: { fontSize: 10, fontWeight: '800', color: '#94A3B8', letterSpacing: 1 },
  navActive: { color: '#1E293B' }
});