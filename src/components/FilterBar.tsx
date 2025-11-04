import React from 'react';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';

type FilterType = 'all' | 'active' | 'completed';

interface FilterBarProps {
  filter: FilterType;
  setFilter: (filter: FilterType) => void;
  colors: any;
}

export function FilterBar({ filter, setFilter, colors }: FilterBarProps) {
  const filters: FilterType[] = ['all', 'active', 'completed'];

  return (
    <View style={styles.container}>
      {filters.map((f) => (
        <TouchableOpacity
          key={f}
          onPress={() => setFilter(f)}
          style={styles.filterButton}
          accessibilityLabel={`Show ${f} todos`}
          accessibilityRole="button"
        >
          <Text
            style={[
              styles.filterText,
              { color: colors.textMuted },
              filter === f && { color: colors.activeFilter },
            ]}
          >
            {f.charAt(0).toUpperCase() + f.slice(1)}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    gap: 18,
  },
  filterButton: {
    padding: 4,
  },
  filterText: {
    fontSize: 14,
    fontWeight: '700',
  },
});