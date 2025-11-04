import React, { useState } from 'react';
import { View, TextInput, StyleSheet, Dimensions } from 'react-native';
import { useMutation } from 'convex/react';
import { api } from '../../convex/_generated/api';

const { width } = Dimensions.get('window');
const isMobile = width < 768;

export function TodoInput({ colors }: { colors: any }) {
  const [newTodo, setNewTodo] = useState('');
  const createTodo = useMutation(api.todos.createTodo);

  const handleSubmit = async () => {
    if (newTodo.trim()) {
      try {
        await createTodo({ title: newTodo.trim() });
        setNewTodo('');
      } catch (error) {
        console.error('Error creating todo:', error);
      }
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.cardBg }]}>
      <View style={[styles.checkCircle, { borderColor: colors.checkCircle }]} />
      <TextInput
        style={[styles.input, { color: colors.text }]}
        placeholder="Create a new todo..."
        placeholderTextColor={colors.textMuted}
        value={newTodo}
        onChangeText={setNewTodo}
        onSubmitEditing={handleSubmit}
        returnKeyType="done"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 5,
    paddingHorizontal: 20,
    paddingVertical: isMobile ? 14 : 18,
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.15,
    shadowRadius: 20,
    elevation: 5,
  },
  checkCircle: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 1.5,
    marginRight: 12,
  },
  input: {
    flex: 1,
    fontSize: isMobile ? 12 : 18,
    fontWeight: '400',
  },
});