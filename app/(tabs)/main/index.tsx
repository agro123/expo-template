import { FlashList } from '@shopify/flash-list';
import React, { useMemo, useState } from 'react';
import { Alert, SafeAreaView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

const DATA = Array.from({ length: 50 }, (_, i) => ({
  id: String(i + 1),
  title: `Elemento ${i + 1}`,
  description: `Descripción del elemento ${i + 1}`,
}));

const PAGE_SIZE = 10;

export default function HomeScreen() {
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);

  // Filtrado por búsqueda
  const filteredData = useMemo(() => {
    if (!search) return DATA;
    return DATA.filter(
      item =>
        item.title.toLowerCase().includes(search.toLowerCase()) ||
        item.description.toLowerCase().includes(search.toLowerCase())
    );
  }, [search]);

  // Paginación
  const totalPages = Math.ceil(filteredData.length / PAGE_SIZE);
  const paginatedData = useMemo(() => {
    const start = (page - 1) * PAGE_SIZE;
    return filteredData.slice(start, start + PAGE_SIZE);
  }, [filteredData, page]);

  const handlePress = (item: typeof DATA[0]) => {
    Alert.alert('Acción', `Acción para ${item.title}`);
  };

  const handlePrev = () => setPage(prev => Math.max(prev - 1, 1));
  const handleNext = () => setPage(prev => Math.min(prev + 1, totalPages));

  // Reset page when search changes
  React.useEffect(() => {
    setPage(1);
  }, [search]);

  return (
    <SafeAreaView style={styles.safeArea}>
      <Text style={styles.title}>Lista de elementos</Text>
      <TextInput
        style={styles.search}
        placeholder="Buscar..."
        value={search}
        onChangeText={setSearch}
      />
      <FlashList
        data={paginatedData}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.item} onPress={() => handlePress(item)}>
            <Text style={styles.itemTitle}>{item.title}</Text>
            <Text style={styles.itemDescription}>{item.description}</Text>
          </TouchableOpacity>
        )}
        estimatedItemSize={80}
        contentContainerStyle={styles.listContainer}
        ListEmptyComponent={
          <Text style={styles.emptyText}>No se encontraron elementos.</Text>
        }
      />
      <View style={styles.pagination}>
        <TouchableOpacity
          style={[styles.pageButton, page === 1 && styles.disabledButton]}
          onPress={handlePrev}
          disabled={page === 1}
        >
          <Text style={styles.pageButtonText}>Anterior</Text>
        </TouchableOpacity>
        <Text style={styles.pageInfo}>
          Página {page} de {totalPages}
        </Text>
        <TouchableOpacity
          style={[styles.pageButton, page === totalPages && styles.disabledButton]}
          onPress={handleNext}
          disabled={page === totalPages}
        >
          <Text style={styles.pageButtonText}>Siguiente</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#f7f7f7',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    margin: 16,
  },
  search: {
    backgroundColor: '#fff',
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 10,
    marginHorizontal: 16,
    marginBottom: 12,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  listContainer: {
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  item: {
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 18,
    marginBottom: 12,
    elevation: 1,
  },
  itemTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 4,
  },
  itemDescription: {
    fontSize: 14,
    color: '#666',
  },
  emptyText: {
    textAlign: 'center',
    color: '#888',
    marginTop: 32,
    fontSize: 16,
  },
  pagination: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    backgroundColor: '#f7f7f7',
  },
  pageButton: {
    backgroundColor: '#8652ffff',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 6,
    marginHorizontal: 8,
  },
  disabledButton: {
    backgroundColor: '#ae6fffff',
  },
  pageButtonText: {
    color: '#222',
    fontWeight: 'bold',
    fontSize: 16,
  },
  pageInfo: {
    fontSize: 16,
    color: '#333',
  }
});