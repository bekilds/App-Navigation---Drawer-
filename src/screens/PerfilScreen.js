import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function PerfilScreen() {
    return (
        <View style={styles.container}>
            <Text style={styles.avatar}>👨‍💻</Text>
            <Text style={styles.nome}>Rebeca Alves</Text>
            <Text style={styles.info}>Turma: 3º Ciclo - Noturno</Text>
            <Text style={styles.info}>Curso: Desenvolvimento de Software</Text>
            <Text style={styles.bio}>"Sempre aprendendo uma nova biblioteca."</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#ecf0f1',
    },
    avatar: { fontSize: 80, marginBottom: 10 },
    nome: { fontSize: 24, fontWeight: 'bold' },
    info: { fontSize: 16, color: '#7f8c8d' },
    bio: { marginTop: 20, fontStyle: 'italic', color: '#34495e' },
});
