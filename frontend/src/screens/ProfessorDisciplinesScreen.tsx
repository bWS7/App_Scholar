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
  'ProfessorDisciplines'
>;

type Discipline = {
  id: number;
  name: string;
  workload: number | null;
};

const ProfessorDisciplinesScreen: React.FC<Props> = ({ navigation }) => {
  const [disciplines, setDisciplines] = useState<Discipline[]>([]);
  const [loading, setLoading] = useState(true);

  const loadDisciplines = async () => {
    try {
      setLoading(true);
      const response = await api.get<Discipline[]>('/grades/professor/disciplines');
      setDisciplines(response.data);
    } catch (err: any) {
      console.error(err);
      Alert.alert(
        'Erro',
        err?.response?.data?.message || 'Não foi possível carregar as disciplinas.'
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDisciplines();
  }, []);

  const handleOpenDiscipline = (disc: Discipline) => {
    navigation.navigate('ProfessorDisciplineStudents', {
      disciplineId: disc.id,
      disciplineName: disc.name
    });
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
        <Text style={{ marginTop: 8 }}>Carregando disciplinas...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Minhas disciplinas</Text>

      {disciplines.length === 0 ? (
        <Text style={styles.empty}>
          Nenhuma disciplina vinculada a este professor.
        </Text>
      ) : (
        <FlatList
          data={disciplines}
          keyExtractor={(item) => String(item.id)}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.item}
              onPress={() => handleOpenDiscipline(item)}
            >
              <Text style={styles.itemTitle}>{item.name}</Text>
              {item.workload != null && (
                <Text>Carga horária: {item.workload}h</Text>
              )}
              <Text style={styles.link}>Ver alunos / lançar notas</Text>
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
  title: { fontSize: 20, fontWeight: 'bold', marginBottom: 12 },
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

export default ProfessorDisciplinesScreen;
