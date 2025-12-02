import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types/navigation';
import { useAuth } from '../context/AuthContext';

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;

const HomeScreen: React.FC<Props> = ({ navigation }) => {
  const { user, signOut } = useAuth();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Olá, {user?.name}</Text>
      <Text style={styles.subtitle}>Perfil: {user?.role}</Text>

      {user?.role === 'student' ? (
  // ALUNO
  <View style={styles.block}>
    <Button
      title="Ver meu boletim"
      onPress={() => navigation.navigate('Boletim')}
    />
  </View>
) : (
  // ADMIN / PROFESSOR
  <>
    {/* Admin e Professor podem ver alunos */}
    <View style={styles.block}>
      <Button
        title="Alunos"
        onPress={() => navigation.navigate('Students')}
      />
    </View>

    {/* 👉 Só ADMIN vê disciplinas */}
    {user?.role === 'admin' && (
      <View style={styles.block}>
        <Button
          title="Disciplinas"
          onPress={() => navigation.navigate('Disciplines')}
        />
      </View>
    )}

    {/* 👉 Só ADMIN vê professores (se quiser manter assim) */}
    {user?.role === 'admin' && (
      <View style={styles.block}>
        <Button
          title="Professores"
          onPress={() => navigation.navigate('Professors')}
        />
      </View>
    )}

    {/* Admin e Professor podem ver boletim por aluno */}
    <View style={styles.block}>
      <Button
        title="Boletim (por aluno)"
        onPress={() => navigation.navigate('Boletim')}
      />
    </View>
  </>
)}

{user?.role === 'professor' && (
  <View style={styles.block}>
    <Button
      title="Lançar notas"
      onPress={() => navigation.navigate('ProfessorDisciplines')}
    />
  </View>
)}

      <View style={styles.footer}>
        <Button title="Sair" color="#c0392b" onPress={signOut} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 4
  },
  subtitle: {
    fontSize: 16,
    marginBottom: 24
  },
  block: {
    marginBottom: 12
  },
  footer: {
    marginTop: 24
  }
});

export default HomeScreen;
