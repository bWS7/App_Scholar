import React, { useEffect, useState } from 'react';
import { View, Text, TextInput, Button, FlatList, StyleSheet, Alert } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types/navigation';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

type Props = NativeStackScreenProps<RootStackParamList, 'Students'>;

type Student = {
  id: number;
  name: string;
  registration: string;
  course: string;
};

const StudentsScreen: React.FC<Props> = () => {
  const { token } = useAuth();
  const [students, setStudents] = useState<Student[]>([]);
  const [name, setName] = useState('');
  const [registration, setRegistration] = useState('');
  const [course, setCourse] = useState('');

  const loadStudents = async () => {
    try {
      const response = await api.get<Student[]>('/students', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setStudents(response.data);
    } catch (err) {
      console.error(err);
      Alert.alert('Erro', 'Não foi possível carregar os alunos.');
    }
  };

  const handleCreate = async () => {
    if (!name || !registration || !course) {
      Alert.alert('Erro', 'Preencha todos os campos.');
      return;
    }
    try {
      await api.post(
        '/students',
        { name, registration, course },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setName('');
      setRegistration('');
      setCourse('');
      loadStudents();
    } catch (err: any) {
      console.error(err);
      Alert.alert('Erro', err?.response?.data?.message || 'Falha ao criar aluno.');
    }
  };

  useEffect(() => {
    loadStudents();
  }, []);

  return (
  <View style={styles.container}>
    <Text style={styles.title}>Alunos</Text>

    <View style={styles.form}>
      <TextInput
        style={styles.input}
        placeholder="Nome"
        value={name}
        onChangeText={setName}
      />
      <Text style={styles.helper}>Digite o nome completo do aluno</Text>

      <TextInput
        style={styles.input}
        placeholder="Matrícula"
        value={registration}
        onChangeText={setRegistration}
      />
      <Text style={styles.helper}>Informe o número de matrícula</Text>

      <TextInput
        style={styles.input}
        placeholder="Curso"
        value={course}
        onChangeText={setCourse}
      />
      <Text style={styles.helper}>Ex: ADS, GTI, Eng. Software...</Text>

      <Button title="Cadastrar Aluno" onPress={handleCreate} />
    </View>

    <FlatList
      data={students}
      keyExtractor={(item) => String(item.id)}
      renderItem={({ item }) => (
        <View style={styles.item}>
          <Text style={styles.itemTitle}>{item.name}</Text>
          <Text>Matrícula: {item.registration}</Text>
          <Text>Curso: {item.course}</Text>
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
    color: '#666',
    fontSize: 12,
    marginLeft: 4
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

export default StudentsScreen;

