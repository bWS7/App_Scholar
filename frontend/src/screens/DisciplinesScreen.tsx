import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Button,
  FlatList,
  StyleSheet,
  Alert
} from 'react-native';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

interface Discipline {
  id: number;
  name: string;
  workload: number | null;
  professor_name?: string | null;
}

const DisciplinesScreen: React.FC = () => {
  const { user } = useAuth();
  const [name, setName] = useState('');
  const [workload, setWorkload] = useState('');
  const [professorId, setProfessorId] = useState('');
  const [disciplines, setDisciplines] = useState<Discipline[]>([]);

  const loadDisciplines = async () => {
    try {
      const response = await api.get('/disciplines');
      setDisciplines(response.data);
    } catch (err: any) {
      console.error(err);
      Alert.alert(
        'Erro',
        err?.response?.data?.message || 'Falha ao carregar disciplinas'
      );
    }
  };

  useEffect(() => {
    loadDisciplines();
  }, []);

  const handleCreate = async () => {
    if (!name) {
      Alert.alert('Erro', 'Informe o nome da disciplina.');
      return;
    }

    try {
      const payload: any = {
        name,
        workload: workload ? Number(workload) : null
      };

      if (professorId) {
        payload.professor_id = Number(professorId);
      }

      await api.post('/disciplines', payload);
      setName('');
      setWorkload('');
      setProfessorId('');
      loadDisciplines();
    } catch (err: any) {
      console.error(err);
      Alert.alert(
        'Erro',
        err?.response?.data?.message || 'Falha ao cadastrar disciplina'
      );
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Disciplinas</Text>

      <View style={styles.form}>
        <TextInput
          style={styles.input}
          placeholder="Nome"
          value={name}
          onChangeText={setName}
        />
        <Text style={styles.helper}>Disciplina</Text>

        <TextInput
          style={styles.input}
          placeholder="Carga horária"
          value={workload}
          onChangeText={setWorkload}
          keyboardType="numeric"
        />
        <Text style={styles.helper}>Informe a carga horária em horas</Text>

        <TextInput
          style={styles.input}
          placeholder="ID do Professor (opcional)"
          value={professorId}
          onChangeText={setProfessorId}
        />
        <Text style={styles.helper}>ID do professor responsável (se houver)</Text>

        <Button title="Cadastrar Disciplina" onPress={handleCreate} />
      </View>

      <FlatList
        data={disciplines}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <Text style={styles.itemTitle}>{item.name}</Text>
            {item.workload != null ? (
              <Text>Carga horária: {item.workload}h</Text>
            ) : null}
            {item.professor_name ? (
              <Text>Professor: {item.professor_name}</Text>
            ) : null}
          </View>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  title: { fontSize: 20, fontWeight: 'bold', marginBottom: 12 },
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
    color: '#333',
    fontSize: 12,
    marginLeft: 4,
    backgroundColor: '#f0f0f0',
    paddingHorizontal: 4,
    paddingVertical: 2,
    borderRadius: 4
  },
  item: {
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ddd',
    marginBottom: 8
  },
  itemTitle: { fontWeight: 'bold' }
});

export default DisciplinesScreen;
