import React, { useEffect, useState } from 'react';
import { View, Text, TextInput, Button, FlatList, StyleSheet, Alert } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types/navigation';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

type Props = NativeStackScreenProps<RootStackParamList, 'Professors'>;

type Professor = {
  id: number;
  name: string;
  title?: string;
  experience_years?: number;
};

const ProfessorsScreen: React.FC<Props> = () => {
  const { token } = useAuth();
  const [professors, setProfessors] = useState<Professor[]>([]);
  const [name, setName] = useState('');
  const [title, setTitle] = useState('');
  const [experienceYears, setExperienceYears] = useState('');

  const loadProfessors = async () => {
    try {
      const response = await api.get<Professor[]>('/professors', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setProfessors(response.data);
    } catch (err) {
      console.error(err);
      Alert.alert('Erro', 'Não foi possível carregar os professores.');
    }
  };

  const handleCreate = async () => {
    if (!name) {
      Alert.alert('Erro', 'Nome é obrigatório.');
      return;
    }
    try {
      await api.post(
        '/professors',
        {
          name,
          title,
          experience_years: experienceYears ? Number(experienceYears) : undefined
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setName('');
      setTitle('');
      setExperienceYears('');
      loadProfessors();
    } catch (err: any) {
      console.error(err);
      Alert.alert('Erro', err?.response?.data?.message || 'Falha ao criar professor.');
    }
  };

  useEffect(() => {
    loadProfessors();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Professores</Text>

      <View style={styles.form}>
        {/* Nome */}
        <TextInput
          style={styles.input}
          placeholder="Nome"
          value={name}
          onChangeText={setName}
        />
        <Text style={styles.helper}>Digite o nome completo do professor</Text>

        {/* Titulação */}
        <TextInput
          style={styles.input}
          placeholder="Titulação"
          value={title}
          onChangeText={setTitle}
        />
        <Text style={styles.helper}>Ex: Doutor, Mestre, Especialista…</Text>

        {/* Tempo de docência */}
        <TextInput
          style={styles.input}
          placeholder="Tempo de docência (anos)"
          value={experienceYears}
          onChangeText={setExperienceYears}
          keyboardType="numeric"
        />
        <Text style={styles.helper}>Informe quantos anos de experiência ele possui</Text>

        <Button title="Cadastrar Professor" onPress={handleCreate} />
      </View>

      <FlatList
        data={professors}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <Text style={styles.itemTitle}>{item.name}</Text>
            {item.title ? <Text>Titulação: {item.title}</Text> : null}
            {item.experience_years != null ? (
              <Text>Tempo de docência: {item.experience_years} anos</Text>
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
    color: '#444',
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

export default ProfessorsScreen;
