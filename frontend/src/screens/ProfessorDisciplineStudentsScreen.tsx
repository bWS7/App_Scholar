import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
  Alert
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types/navigation';
import api from '../services/api';

type Props = NativeStackScreenProps<
  RootStackParamList,
  'ProfessorDisciplineStudents'
>;

type Student = {
  id: number;
  name: string;
  registration: string;
  course: string;
};

const ProfessorDisciplineStudentsScreen: React.FC<Props> = ({
  route,
  navigation
}) => {
  const { disciplineId, disciplineName } = route.params;

  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(true);

  const loadStudents = async () => {
    try {
      setLoading(true);
      const response = await api.get<Student[]>(
        `/grades/professor/disciplines/${disciplineId}/students`
      );
      setStudents(response.data);
    } catch (err: any) {
      console.error(err);
      Alert.alert(
        'Erro',
        err?.response?.data?.message ||
          'Não foi possível carregar os alunos da disciplina.'
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    navigation.setOptions({ title: disciplineName });
    loadStudents();
  }, [disciplineId]);

  const handleOpenGradeForm = (student: Student) => {
    navigation.navigate('ProfessorGradeForm', {
      disciplineId,
      disciplineName,
      studentId: student.id,
      studentName: student.name
    });
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
        <Text style={{ marginTop: 8 }}>Carregando alunos...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.subtitle}>
        Alunos da disciplina: {disciplineName}
      </Text>

      {students.length === 0 ? (
        <Text style={styles.empty}>
          Ainda não há alunos com notas vinculadas a esta disciplina.
        </Text>
      ) : (
        <FlatList
          data={students}
          keyExtractor={(item) => String(item.id)}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.item}
              onPress={() => handleOpenGradeForm(item)}
            >
              <Text style={styles.itemTitle}>{item.name}</Text>
              <Text>Matrícula: {item.registration}</Text>
              <Text>Curso: {item.course}</Text>
              <Text style={styles.link}>Lançar / atualizar notas</Text>
            </TouchableOpacity>
          )}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  subtitle: { fontSize: 16, marginBottom: 12 },
  empty: { marginTop: 16, textAlign: 'center', color: '#666' },
  item: {
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ddd',
    marginBottom: 8
  },
  itemTitle: { fontWeight: 'bold', marginBottom: 4 },
  link: { marginTop: 8, color: '#007AFF', fontSize: 12 }
});

export default ProfessorDisciplineStudentsScreen;
