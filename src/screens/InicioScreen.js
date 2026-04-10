import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function InicioScreen() {
    return (
        <View style={styles.container}>
            <Text style={styles.title}>Portal do Aluno 🎓</Text>
            <Text style={styles.welcome}>Bem-vindo, estudante!</Text>
            <Text style={styles.description}>
                Este aplicativo foi desenvolvido para facilitar seu acesso às notas, tarefas e
                horários. Tudo o que você precisa na palma da sua mão.
            </Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
        backgroundColor: '#f0f4f7',
    },
    title: { fontSize: 28, fontWeight: 'bold', color: '#2c3e50', marginBottom: 10 },
    welcome: { fontSize: 18, color: '#34495e', marginBottom: 20 },
    description: { textAlign: 'center', lineHeight: 22, color: '#7f8c8d' },
});
