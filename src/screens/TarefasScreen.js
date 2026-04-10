import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function TarefasScreen() {
    return (
        <View style={styles.container}>
            <View style={styles.item}>
                <Text style={styles.done}>✅ Lógica de Programação</Text>
                <Text style={styles.desc}>Entrega da lista de exercícios.</Text>
            </View>
            <View style={styles.item}>
                <Text style={styles.pending}>⏳ Navegação Drawer</Text>
                <Text style={styles.desc}>Finalizar a estilização do menu lateral.</Text>
            </View>
            <View style={styles.item}>
                <Text style={styles.pending}>⏳ Revisão de BD</Text>
                <Text style={styles.desc}>Estudar para a prova de SQL.</Text>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, padding: 20 },
    item: { marginBottom: 20, borderBottomWidth: 1, borderBottomColor: '#ddd', paddingBottom: 10 },
    done: { fontSize: 16, fontWeight: 'bold', color: 'green' },
    pending: { fontSize: 16, fontWeight: 'bold', color: '#e67e22' },
    desc: { color: '#666' },
});
