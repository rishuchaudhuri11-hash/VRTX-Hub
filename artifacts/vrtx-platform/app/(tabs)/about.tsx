import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  StatusBar,
  Platform,
  TouchableOpacity,
  Linking,
} from 'react-native';
import { Feather } from '@expo/vector-icons';
import { useColors } from '@/hooks/useColors';

const WORKS = [
  {
    icon: 'code',
    title: 'Web Building',
    description: 'Building functional, responsive websites from scratch — crafting everything from landing pages to full-featured web apps.',
  },
  {
    icon: 'layout',
    title: 'Web Designing',
    description: 'Designing clean, modern, and visually appealing interfaces that create great user experiences across all devices.',
  },
  {
    icon: 'smartphone',
    title: 'App Development',
    description: 'Creating simple yet powerful mobile and web applications that solve real problems with elegant design.',
  },
  {
    icon: 'trending-up',
    title: 'Digital Marketing',
    description: 'Helping brands grow online through strategic content, social media, SEO, and targeted digital campaigns.',
  },
  {
    icon: 'pen-tool',
    title: 'Graphic Designing',
    description: 'Crafting eye-catching visuals, logos, thumbnails, and brand identities using tools like Canva and Photoshop.',
  },
  {
    icon: 'film',
    title: 'Reel Editing',
    description: 'Editing high-quality short-form content — reels, shorts, and TikToks — optimized for engagement and virality.',
  },
  {
    icon: 'cpu',
    title: 'AI Agent Building',
    description: 'Building intelligent AI agents and automation workflows using tools like n8n, LangChain, and custom GPT integrations.',
  },
];

const SKILLS = [
  { name: 'Python', color: '#3b82f6' },
  { name: 'HTML', color: '#f97316' },
  { name: 'CSS', color: '#06b6d4' },
  { name: 'JavaScript', color: '#eab308' },
  { name: 'React', color: '#38bdf8' },
  { name: 'Bootstrap', color: '#a855f7' },
  { name: 'Frontend', color: '#22c55e' },
  { name: 'Backend', color: '#ec4899' },
  { name: 'AI/Automation', color: '#f59e0b' },
];

export default function AboutScreen() {
  const colors = useColors();

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: colors.background }]}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.scrollContent}
    >
      <StatusBar barStyle="light-content" backgroundColor={colors.background} />

      <View style={styles.headerSection}>
        <View style={[styles.photoWrapper, { borderColor: colors.primary }]}>
          <Image
            source={require('../../assets/images/rishi.png')}
            style={styles.photo}
            resizeMode="cover"
          />
          <View style={[styles.onlineDot, { backgroundColor: '#22c55e', borderColor: colors.background }]} />
        </View>

        <Text style={[styles.name, { color: colors.foreground }]}>Rishi</Text>
        <View style={[styles.badgeRow]}>
          <View style={[styles.badge, { backgroundColor: 'rgba(168,85,247,0.15)', borderColor: colors.primary }]}>
            <Text style={[styles.badgeText, { color: colors.primary }]}>Secondary School Student</Text>
          </View>
        </View>

        <Text style={[styles.tagline, { color: colors.mutedForeground }]}>
          Building the future, one line of code at a time.
        </Text>

        <View style={[styles.statRow]}>
          <View style={styles.statItem}>
            <Text style={[styles.statNumber, { color: colors.primary }]}>7+</Text>
            <Text style={[styles.statLabel, { color: colors.mutedForeground }]}>Skills</Text>
          </View>
          <View style={[styles.statDivider, { backgroundColor: colors.border }]} />
          <View style={styles.statItem}>
            <Text style={[styles.statNumber, { color: colors.accent }]}>587+</Text>
            <Text style={[styles.statLabel, { color: colors.mutedForeground }]}>Courses Curated</Text>
          </View>
          <View style={[styles.statDivider, { backgroundColor: colors.border }]} />
          <View style={styles.statItem}>
            <Text style={[styles.statNumber, { color: colors.gold }]}>∞</Text>
            <Text style={[styles.statLabel, { color: colors.mutedForeground }]}>Curiosity</Text>
          </View>
        </View>
      </View>

      <View style={[styles.section]}>
        <View style={styles.sectionHeader}>
          <View style={[styles.sectionAccent, { backgroundColor: colors.primary }]} />
          <Text style={[styles.sectionTitle, { color: colors.foreground }]}>About Me</Text>
        </View>
        <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <Text style={[styles.aboutText, { color: colors.mutedForeground }]}>
            Hey! I'm <Text style={{ color: colors.primary, fontWeight: '700' }}>Rishi</Text> — a secondary school student with a deep passion for technology and creativity. I spend my time building websites, designing apps, editing reels, and exploring the world of AI automation.{'\n\n'}
            I'm the creator behind <Text style={{ color: colors.accent, fontWeight: '700' }}>VRTX</Text> — a platform built to help people learn, grow, and access premium digital resources. Whether it's curating 500+ courses or building AI-powered tools, I'm always pushing what's possible at my age.{'\n\n'}
            Still learning, always building.
          </Text>
        </View>
      </View>

      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <View style={[styles.sectionAccent, { backgroundColor: colors.accent }]} />
          <Text style={[styles.sectionTitle, { color: colors.foreground }]}>What I Do</Text>
        </View>
        <View style={styles.worksGrid}>
          {WORKS.map((work, i) => (
            <View
              key={work.title}
              style={[styles.workCard, { backgroundColor: colors.surface, borderColor: colors.border }]}
            >
              <View style={[styles.workIconBox, { backgroundColor: getWorkColor(i) + '22' }]}>
                <Feather name={work.icon as any} size={20} color={getWorkColor(i)} />
              </View>
              <Text style={[styles.workTitle, { color: colors.foreground }]}>{work.title}</Text>
              <Text style={[styles.workDesc, { color: colors.mutedForeground }]}>{work.description}</Text>
            </View>
          ))}
        </View>
      </View>

      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <View style={[styles.sectionAccent, { backgroundColor: colors.gold }]} />
          <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Skills & Tech</Text>
        </View>
        <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <View style={styles.skillsWrap}>
            {SKILLS.map((skill) => (
              <View
                key={skill.name}
                style={[styles.skillChip, { backgroundColor: skill.color + '1a', borderColor: skill.color + '55' }]}
              >
                <View style={[styles.skillDot, { backgroundColor: skill.color }]} />
                <Text style={[styles.skillName, { color: skill.color }]}>{skill.name}</Text>
              </View>
            ))}
            <View style={[styles.skillChip, { backgroundColor: colors.muted, borderColor: colors.border }]}>
              <Feather name="plus" size={11} color={colors.mutedForeground} />
              <Text style={[styles.skillName, { color: colors.mutedForeground }]}>Learning more...</Text>
            </View>
          </View>
        </View>
      </View>

      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <View style={[styles.sectionAccent, { backgroundColor: '#ec4899' }]} />
          <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Get in Touch</Text>
        </View>
        <TouchableOpacity
          style={[styles.contactCard, { backgroundColor: colors.surface, borderColor: colors.primary }]}
          activeOpacity={0.75}
          onPress={() => Linking.openURL('https://t.me/fly_vx')}
        >
          <View style={[styles.contactIcon, { backgroundColor: 'rgba(168,85,247,0.15)' }]}>
            <Feather name="send" size={22} color={colors.primary} />
          </View>
          <View style={styles.contactInfo}>
            <Text style={[styles.contactTitle, { color: colors.foreground }]}>DM on Telegram</Text>
            <Text style={[styles.contactSub, { color: colors.mutedForeground }]}>@fly_vx — for collabs, projects & queries</Text>
          </View>
          <Feather name="chevron-right" size={18} color={colors.primary} />
        </TouchableOpacity>
      </View>

      <View style={styles.footer}>
        <Text style={[styles.footerText, { color: colors.mutedForeground }]}>Made with passion by Rishi • VRTX</Text>
      </View>
    </ScrollView>
  );
}

function getWorkColor(i: number): string {
  const colors = ['#a855f7', '#06b6d4', '#22c55e', '#f97316', '#ec4899', '#3b82f6', '#f59e0b'];
  return colors[i % colors.length];
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 100,
  },
  headerSection: {
    alignItems: 'center',
    paddingTop: Platform.OS === 'ios' ? 60 : 52,
    paddingBottom: 28,
    paddingHorizontal: 20,
  },
  photoWrapper: {
    width: 110,
    height: 110,
    borderRadius: 55,
    borderWidth: 3,
    marginBottom: 16,
    overflow: 'hidden',
    position: 'relative',
  },
  photo: {
    width: '100%',
    height: '100%',
  },
  onlineDot: {
    position: 'absolute',
    bottom: 6,
    right: 6,
    width: 14,
    height: 14,
    borderRadius: 7,
    borderWidth: 2,
  },
  name: {
    fontSize: 30,
    fontWeight: '800',
    letterSpacing: -0.5,
    marginBottom: 8,
  },
  badgeRow: {
    marginBottom: 12,
  },
  badge: {
    paddingHorizontal: 14,
    paddingVertical: 5,
    borderRadius: 20,
    borderWidth: 1,
  },
  badgeText: {
    fontSize: 13,
    fontWeight: '600',
  },
  tagline: {
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 20,
    lineHeight: 20,
    fontStyle: 'italic',
  },
  statRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 0,
  },
  statItem: {
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  statNumber: {
    fontSize: 22,
    fontWeight: '800',
  },
  statLabel: {
    fontSize: 11,
    fontWeight: '500',
    marginTop: 2,
  },
  statDivider: {
    width: 1,
    height: 32,
  },
  section: {
    paddingHorizontal: 16,
    marginBottom: 20,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    gap: 8,
  },
  sectionAccent: {
    width: 4,
    height: 20,
    borderRadius: 2,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
  },
  card: {
    borderRadius: 16,
    padding: 18,
    borderWidth: 1,
  },
  aboutText: {
    fontSize: 14,
    lineHeight: 22,
  },
  worksGrid: {
    gap: 10,
  },
  workCard: {
    borderRadius: 14,
    padding: 16,
    borderWidth: 1,
  },
  workIconBox: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  workTitle: {
    fontSize: 15,
    fontWeight: '700',
    marginBottom: 4,
  },
  workDesc: {
    fontSize: 13,
    lineHeight: 19,
  },
  skillsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  skillChip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1,
    gap: 5,
  },
  skillDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
  },
  skillName: {
    fontSize: 13,
    fontWeight: '600',
  },
  contactCard: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1.5,
    gap: 14,
  },
  contactIcon: {
    width: 48,
    height: 48,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  contactInfo: {
    flex: 1,
  },
  contactTitle: {
    fontSize: 15,
    fontWeight: '700',
    marginBottom: 2,
  },
  contactSub: {
    fontSize: 12,
  },
  footer: {
    alignItems: 'center',
    paddingVertical: 10,
  },
  footerText: {
    fontSize: 12,
  },
});
