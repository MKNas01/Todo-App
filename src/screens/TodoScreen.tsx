import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  ImageBackground,
  Dimensions,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import { useQuery, useMutation } from 'convex/react';
import { api } from '../../convex/_generated/api';
import { SafeAreaView } from 'react-native-safe-area-context';
import { TodoInput } from '../components/TodoInput';
import { TodoItem } from '../components/TodoItem';
import { ThemeToggle } from '../components/ThemeToggle';
import { FilterBar } from '../components/FilterBar';
import { useTheme } from '../hooks/useTheme';
import { BACKGROUND_IMAGES } from '../theme/images';

const { width } = Dimensions.get('window');
const isMobile = width < 768;

type FilterType = 'all' | 'active' | 'completed';

export default function TodoScreen() {
  const { theme, colors, toggleTheme } = useTheme();
  const [filter, setFilter] = useState<FilterType>('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Convex queries and mutations
  const todos = useQuery(api.todos.getTodos) ?? [];
  const clearCompleted = useMutation(api.todos.clearCompleted);

  // Filter todos
  const filteredTodos = todos.filter((todo) => {
    const matchesSearch = todo.title.toLowerCase().includes(searchQuery.toLowerCase());
    if (filter === 'active') return !todo.completed && matchesSearch;
    if (filter === 'completed') return todo.completed && matchesSearch;
    return matchesSearch;
  });

  const activeCount = todos.filter((t) => !t.completed).length;

  const backgroundImage = isMobile
    ? BACKGROUND_IMAGES[theme].mobile
    : BACKGROUND_IMAGES[theme].desktop;

  const handleClearCompleted = async () => {
    try {
      await clearCompleted();
    } catch (error) {
      console.error('Error clearing completed todos:', error);
    }
  };

  if (todos === undefined) {
    return (
      <View style={[styles.loadingContainer, { backgroundColor: colors.background }]}>
        <ActivityIndicator size="large" color={colors.text} />
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Background Image */}
      <ImageBackground
        source={backgroundImage}
        style={styles.backgroundImage}
        resizeMode="cover"
      />

      <SafeAreaView style={styles.safeArea} edges={['top']}>
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.title}>TODO</Text>
            <ThemeToggle theme={theme} onToggle={toggleTheme} />
          </View>

          {/* Input */}
          <TodoInput colors={colors} />

          {/* Todo List */}
          <View
            style={[
              styles.todoList,
              {
                backgroundColor: colors.cardBg,
                shadowColor: colors.shadow,
              },
            ]}
          >
            {filteredTodos.length === 0 ? (
              <View style={styles.emptyState}>
                <Text style={[styles.emptyText, { color: colors.textMuted }]}>
                  {searchQuery ? 'No todos found' : 'No todos yet. Create one to get started!'}
                </Text>
              </View>
            ) : (
              filteredTodos.map((todo, index) => (
                <TodoItem
                  key={todo._id}
                  todo={todo}
                  colors={colors}
                  isLast={index === filteredTodos.length - 1}
                />
              ))
            )}

            {/* Footer */}
            <View style={styles.footer}>
              <Text style={[styles.footerText, { color: colors.textMuted }]}>
                {activeCount} {activeCount === 1 ? 'item' : 'items'} left
              </Text>

              {!isMobile && (
                <FilterBar filter={filter} setFilter={setFilter} colors={colors} />
              )}

              <TouchableOpacity
                onPress={handleClearCompleted}
                accessibilityLabel="Clear completed todos"
                accessibilityRole="button"
              >
                <Text style={[styles.footerText, { color: colors.textMuted }]}>
                  Clear Completed
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Mobile Filter */}
          {isMobile && (
            <View
              style={[
                styles.mobileFilter,
                {
                  backgroundColor: colors.cardBg,
                  shadowColor: colors.shadow,
                },
              ]}
            >
              <FilterBar filter={filter} setFilter={setFilter} colors={colors} />
            </View>
          )}

          {/* Drag Hint */}
          <Text style={[styles.dragHint, { color: colors.textMuted }]}>
            Drag and drop to reorder list
          </Text>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  backgroundImage: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 300,
    width: '100%',
  },
  safeArea: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 24,
    paddingTop: isMobile ? 48 : 70,
    paddingBottom: 40,
    maxWidth: 540,
    width: '100%',
    alignSelf: 'center',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 40,
  },
  title: {
    fontSize: isMobile ? 26 : 40,
    fontWeight: '700',
    letterSpacing: isMobile ? 10 : 15,
    color: '#FFF',
  },
  todoList: {
    borderRadius: 5,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.15,
    shadowRadius: 20,
    elevation: 5,
    overflow: 'hidden',
  },
  emptyState: {
    padding: 40,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 14,
    textAlign: 'center',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  footerText: {
    fontSize: isMobile ? 12 : 14,
    fontWeight: '400',
  },
  mobileFilter: {
    flexDirection: 'row',
    justifyContent: 'center',
    borderRadius: 5,
    paddingVertical: 15,
    marginTop: 16,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.15,
    shadowRadius: 20,
    elevation: 5,
  },
  dragHint: {
    textAlign: 'center',
    fontSize: 14,
    fontWeight: '400',
    marginTop: 40,
  },
});