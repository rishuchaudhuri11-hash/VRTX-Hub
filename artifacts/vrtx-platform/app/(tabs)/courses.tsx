import React, { useState, useMemo, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TextInput,
  TouchableOpacity,
  Linking,
  ScrollView,
  StatusBar,
  Platform,
} from 'react-native';
import { Ionicons, Feather } from '@expo/vector-icons';
import { COURSES, CATEGORIES, Course } from '../../data/courses';
import { useColors } from '@/hooks/useColors';

export default function CoursesScreen() {
  const colors = useColors();
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filtered = useMemo(() => {
    const q = search.toLowerCase().trim();
    return COURSES.filter((c) => {
      const matchesCat = selectedCategory === 'All' || c.category === selectedCategory;
      const matchesSearch =
        q === '' ||
        c.name.toLowerCase().includes(q) ||
        c.category.toLowerCase().includes(q);
      return matchesCat && matchesSearch;
    });
  }, [search, selectedCategory]);

  const openCourse = useCallback((url: string) => {
    Linking.openURL(url).catch(() => {});
  }, []);

  const renderCourse = useCallback(
    ({ item, index }: { item: Course; index: number }) => (
      <TouchableOpacity
        style={[
          styles.courseCard,
          { backgroundColor: colors.surface, borderColor: colors.border },
        ]}
        activeOpacity={0.75}
        onPress={() => openCourse(item.url)}
      >
        <View style={styles.courseLeft}>
          <View
            style={[styles.indexBadge, { backgroundColor: getBadgeColor(item.category) }]}
          >
            <Text style={styles.indexText}>{index + 1}</Text>
          </View>
        </View>
        <View style={styles.courseInfo}>
          <Text style={[styles.courseName, { color: colors.foreground }]} numberOfLines={2}>
            {item.name}
          </Text>
          <View style={[styles.categoryChip, { backgroundColor: colors.muted }]}>
            <Text style={[styles.categoryChipText, { color: colors.primary }]}>
              {item.category}
            </Text>
          </View>
        </View>
        <Ionicons name="open-outline" size={18} color={colors.accent} style={styles.openIcon} />
      </TouchableOpacity>
    ),
    [openCourse, colors]
  );

  const keyExtractor = useCallback(
    (item: Course, index: number) => `${item.name}-${index}`,
    []
  );

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <StatusBar barStyle="light-content" backgroundColor={colors.background} />

      <View style={styles.header}>
        <Text style={[styles.headerTitle, { color: colors.foreground }]}>Course Library</Text>
        <View style={[styles.countBadge, { backgroundColor: colors.muted }]}>
          <Text style={[styles.headerCount, { color: colors.primary }]}>
            {COURSES.length}+ Courses
          </Text>
        </View>
      </View>

      <View style={styles.searchRow}>
        <View
          style={[
            styles.searchBox,
            { backgroundColor: colors.surface, borderColor: colors.border },
          ]}
        >
          <Feather name="search" size={18} color={colors.mutedForeground} style={styles.searchIcon} />
          <TextInput
            style={[styles.searchInput, { color: colors.foreground }]}
            placeholder="Search courses..."
            placeholderTextColor={colors.mutedForeground}
            value={search}
            onChangeText={setSearch}
            returnKeyType="search"
            autoCapitalize="none"
          />
          {search.length > 0 && (
            <TouchableOpacity
              onPress={() => setSearch('')}
              hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
            >
              <Feather name="x-circle" size={18} color={colors.mutedForeground} />
            </TouchableOpacity>
          )}
        </View>
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.categoryScroll}
        contentContainerStyle={styles.categoryContent}
      >
        {CATEGORIES.map((cat) => {
          const isActive = selectedCategory === cat;
          return (
            <TouchableOpacity
              key={cat}
              style={[
                styles.categoryBtn,
                {
                  backgroundColor: isActive ? colors.primary : colors.surface,
                  borderColor: isActive ? colors.primary : colors.border,
                },
              ]}
              onPress={() => setSelectedCategory(cat)}
              activeOpacity={0.7}
            >
              <Text
                style={[
                  styles.categoryBtnText,
                  { color: isActive ? '#fff' : colors.mutedForeground },
                ]}
              >
                {cat}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      <View style={styles.resultBar}>
        <Text style={[styles.resultText, { color: colors.mutedForeground }]}>
          {filtered.length} course{filtered.length !== 1 ? 's' : ''}
          {selectedCategory !== 'All' ? ` in ${selectedCategory}` : ''}
          {search.trim() ? ` matching "${search.trim()}"` : ''}
        </Text>
      </View>

      <FlatList
        data={filtered}
        renderItem={renderCourse}
        keyExtractor={keyExtractor}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        removeClippedSubviews
        initialNumToRender={20}
        maxToRenderPerBatch={20}
        windowSize={10}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Feather name="search" size={48} color={colors.mutedForeground} />
            <Text style={[styles.emptyText, { color: colors.foreground }]}>No courses found</Text>
            <Text style={[styles.emptySubText, { color: colors.mutedForeground }]}>
              Try a different search or category
            </Text>
          </View>
        }
      />
    </View>
  );
}

function getBadgeColor(category: string): string {
  const map: Record<string, string> = {
    AI: '#7c3aed',
    YouTube: '#dc2626',
    'Social Media': '#0891b2',
    Marketing: '#d97706',
    'E-Commerce': '#059669',
    'Video Editing': '#9333ea',
    Design: '#db2777',
    Business: '#1d4ed8',
    Tech: '#0f766e',
    Freelancing: '#b45309',
    Copywriting: '#6d28d9',
    SEO: '#047857',
    Trading: '#b91c1c',
    Finance: '#1e40af',
    Blogging: '#7c3aed',
    Cybersecurity: '#991b1b',
    'Personal Development': '#065f46',
    'Personal Branding': '#7e22ce',
    Academic: '#1e3a8a',
  };
  return map[category] || '#4b5563';
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingTop: Platform.OS === 'ios' ? 56 : 48,
    paddingHorizontal: 20,
    paddingBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerTitle: {
    fontSize: 26,
    fontWeight: '800',
    letterSpacing: -0.5,
  },
  countBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
  },
  headerCount: {
    fontSize: 13,
    fontWeight: '700',
  },
  searchRow: {
    paddingHorizontal: 16,
    paddingBottom: 10,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderWidth: 1,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    fontWeight: '400',
  },
  categoryScroll: {
    maxHeight: 44,
  },
  categoryContent: {
    paddingHorizontal: 16,
    alignItems: 'center',
  },
  categoryBtn: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 20,
    borderWidth: 1,
    marginRight: 6,
  },
  categoryBtnText: {
    fontSize: 13,
    fontWeight: '600',
  },
  resultBar: {
    paddingHorizontal: 18,
    paddingVertical: 8,
  },
  resultText: {
    fontSize: 12,
    fontWeight: '500',
  },
  listContent: {
    paddingHorizontal: 14,
    paddingBottom: 100,
  },
  courseCard: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 14,
    padding: 14,
    marginBottom: 8,
    borderWidth: 1,
  },
  courseLeft: {
    marginRight: 12,
  },
  indexBadge: {
    width: 36,
    height: 36,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  indexText: {
    color: '#fff',
    fontSize: 11,
    fontWeight: '700',
  },
  courseInfo: {
    flex: 1,
    gap: 6,
  },
  courseName: {
    fontSize: 14,
    fontWeight: '600',
    lineHeight: 19,
  },
  categoryChip: {
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
  },
  categoryChipText: {
    fontSize: 11,
    fontWeight: '600',
  },
  openIcon: {
    marginLeft: 8,
  },
  empty: {
    alignItems: 'center',
    paddingTop: 80,
    gap: 10,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: '700',
  },
  emptySubText: {
    fontSize: 14,
  },
});
