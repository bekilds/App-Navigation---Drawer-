import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';

const DATA = [
    { id: '1', nome: 'Matemática', sala: 'Lab 02' },
    { id: '2', nome: 'React Native', sala: 'Lab 05 (Favorita ⭐)' },
    { id: '3', nome: 'Banco de Dados', sala: 'Sala 12' },
    { id: '4', nome: 'Português', sala: 'Auditório' },
];

export default function DisciplinasScreen() {
    return (
        <View style={styles.container}>
            <FlatList
                data={DATA}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                    <View style={[styles.card, item.id === '2' && styles.fav]}>
                        <Text style={styles.cardTitle}>{item.nome}</Text>
                        <Text>Local: {item.sala}</Text>
                    </View>
                )}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, padding: 20 },
    card: {
        padding: 20,
        backgroundColor: '#fff',
        marginBottom: 15,
        borderRadius: 10,
        elevation: 3,
    },
    fav: { borderColor: '#f1c40f', borderWidth: 2 },
    cardTitle: { fontSize: 18, fontWeight: 'bold' },
});
