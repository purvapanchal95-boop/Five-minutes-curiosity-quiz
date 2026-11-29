import React, { useEffect, useRef, useState } from 'react';
import { View, Text, ScrollView, TextInput, StyleSheet, ActivityIndicator, Switch } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { LinearGradient } from 'expo-linear-gradient';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { COURSES, ALL_CATS, CAT_ART } from './data';
import Art from './Art';
import { LANGS, STR } from './i18n';
import { generateQuiz } from './ai';
import { Glass, Tap, Appear, Pop, Countdown, H } from './ui';

const fmt = t => `0${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}`;
const pickRandom = a => a[Math.floor(Math.random() * a.length)];

export default function App() {
  const [screen, setScreen] = useState('home');
  const [course, setCourse] = useState(null);
  const [i, setI] = useState(0);
