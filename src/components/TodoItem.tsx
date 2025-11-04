import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Dimensions } from 'react-native';
import { X, Check } from 'lucide-react-native';
import { useMutation } from 'convex/react';
import { api } from '../../convex/_generated/api';
import Animated, { 
  useAnimatedStyle, 
  withSpring,
  useSharedValue 
} from 'react-native-reanimated';

const { width } = Dimensions.get('window');
const isMobile = width < 768;

export function TodoItem({ todo, colors, isLast }: any) {
  const toggleTodo = useMutation(api.todos.toggleTodo);
  const deleteTodo = useMutation(api.todos.deleteTodo);
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handleToggle = async () => {
    scale.value = withSpring(0.95, {}, () => {
      scale.value = withSpring(1);
    });
    
    try {
      await toggleTodo({ id: todo._id });
    } catch (error) {
      console.error('Error toggling todo:', error);
    }
  };

  const handleDelete = async () => {
    try {
      await deleteTodo({ id: todo._id });
    } catch (error) {
      console.error('Error deleting todo:', error);
    }
  };

  return (
    <Animated.View 
      style={[
        styles.container,
        { borderBottomColor: colors.border },
        isLast && styles.lastItem,
        animatedStyle
      ]}
    >
      <TouchableOpacity 
        style={styles.left} 
        onPress={handleToggle}
        accessibilityRole="checkbox"
        accessibilityState={{ checked: todo.completed }}
      >
        <View style={[
          styles.checkbox,
          { borderColor: colors.checkCircle },
          todo.completed && styles.checkboxCompleted
        ]}>
          {todo.completed && <Check size={11} color="#FFF" strokeWidth={3} />}
        </View>
        <Text style={[
          styles.text,
          { color: todo.completed ? colors.completedText : colors.text },
          todo.completed && styles.textCompleted
        ]}>
          {todo.title}
        </Text>
      </TouchableOpacity>
      
      <TouchableOpacity 
        onPress={handleDelete}
        style={styles.deleteButton}
        accessibilityLabel="Delete todo"
      >
        <X size={18} color={colors.textMuted} />
      </TouchableOpacity>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: isMobile ? 16 : 20,
    borderBottomWidth: 1,
  },
  lastItem: {
    borderBottomWidth: 0,
  },
  left: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 1.5,
    marginRight: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxCompleted: {
    backgroundColor: '#5C8DFF',
    borderColor: '#5C8DFF',
  },
  text: {
    fontSize: isMobile ? 12 : 18,
    fontWeight: '400',
    flex: 1,
  },
  textCompleted: {
    textDecorationLine: 'line-through',
  },
  deleteButton: {
    padding: 4,
  },
});