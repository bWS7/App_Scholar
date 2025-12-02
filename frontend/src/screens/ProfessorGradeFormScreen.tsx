import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Button,
  StyleSheet,
  Alert
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types/navigation';
import api from '../services/api';

type Props = NativeStackScreenProps<
  RootStackParamList,
  'ProfessorGradeForm'
>;

const ProfessorGradeFormScreen: React.FC<Props> = ({ route, navigation }) => {
  const { disciplineId, disciplineName, studentId, studentName } = route.params;

  const [grade1, setGrade1] = useState('');
  const [grade2, setGrade2] = useState('');
  const [status, setStatus] = useState('');

  const handleSave = async () => {
    if (!grade1 || !grade2) {
      Alert.alert('Erro', 'Informe as duas notas.');
      return;
    }

    try {
      await api.post('/grades/professor/grades', {
        student_id: studentId,
        discipline_id: disciplineId,
        grade1: Number(grade1),
        grade2: Number(grade2),
        status: status || undefined
        // average será calculada no back se não mandarmos
      });

      Alert.alert('Sucesso', 'Notas registradas com sucesso!', [
        {
          text: 'OK',
          onPress: () => navigation.goBack()
        }
      ]);
    } catch (err: any) {
      console.error(err);
      Alert.alert(
        'Erro',
        err?.response?.data?.message ||
          'Não foi possível registrar/atualizar as notas.'
      );
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{disciplineName}</Text>
      <Text style={styles.subtitle}>Aluno: {studentName}</Text>

      <View style={styles.form}>
        <TextInput
          style={styles.input}
          placeholder="Nota 1"
          value={grade1}
          onChangeText={setGrade1}
          keyboardType="numeric"
        />
        <Text style={styles.helper}>Digite a primeira avaliação do aluno</Text>

        <TextInput
          style={styles.input}
          placeholder="Nota 2"
          value={grade2}
          onChangeText={setGrade2}
          keyboardType="numeric"
        />
        <Text style={styles.helper}>Digite a segunda avaliação do aluno</Text>

        <TextInput
          style={styles.input}
          placeholder="Status (ex: Aprovado, Reprovado...)"
          value={status}
          onChangeText={setStatus}
        />
        <Text style={styles.helper}>
          Situação final do aluno nesta disciplina
        </Text>

        <Button title="Salvar notas" onPress={handleSave} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  title: { fontSize: 20, fontWeight: 'bold', marginBottom: 4 },
  subtitle: { fontSize: 14, marginBottom: 16, color: '#555' },
  form: { marginBottom: 16 },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 8,
    marginBottom: 4,
    backgroundColor: '#fff'
  },
  helper: {
    marginBottom: 12,
    color: '#444',
    fontSize: 12,
    marginLeft: 4,
    backgroundColor: '#f0f0f0',
    paddingHorizontal: 4,
    paddingVertical: 2,
    borderRadius: 4
  }
});

export default ProfessorGradeFormScreen;
