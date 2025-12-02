import React, { useEffect, useState } from 'react';
import { View, Text, TextInput, Button, FlatList, StyleSheet, Alert } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types/navigation';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

type Props = NativeStackScreenProps<RootStackParamList, 'Boletim'>;

type BoletimEntry = {
  discipline_name: string;
  workload?: number;
  grade1?: number;
  grade2?: number;
  average?: number;
  status?: string;
};

type BoletimResponse = {
  student: {
    id: number;
    name: string;
    registration: string;
    course: string;
  };
  boletim: BoletimEntry[];
};

const BoletimScreen: React.FC<Props> = () => {
  const { user, token } = useAuth();
  const [boletimData, setBoletimData] = useState<BoletimResponse | null>(null);
  const [studentId, setStudentId] = useState('');

  const loadBoletim = async () => {
    try {
      const url =
        user?.role === 'student' || !studentId
          ? '/boletim/me'
          : `/boletim/${studentId}`;

      const response = await api.get<BoletimResponse>(url, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setBoletimData(response.data);
    } catch (err: any) {
      console.error(err);
      Alert.alert('Erro', err?.response?.data?.message || 'Não foi possível carregar o boletim.');
    }
  };

  useEffect(() => {
    if (user?.role === 'student') {
      loadBoletim();
    }
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Boletim Acadêmico</Text>

      {user?.role !== 'student' && (
        <View style={styles.form}>
          <TextInput
            style={styles.input}
            placeholder="ID do aluno"
            value={studentId}
            onChangeText={setStudentId}
            keyboardType="numeric"
          />
          <Button title="Buscar boletim" onPress={loadBoletim} />
        </View>
      )}

      {boletimData && (
        <View style={styles.headerBox}>
          <Text style={styles.headerText}>Aluno: {boletimData.student.name}</Text>
          <Text>Matrícula: {boletimData.student.registration}</Text>
          <Text>Curso: {boletimData.student.course}</Text>
        </View>
      )}

      <FlatList
        data={boletimData?.boletim || []}
        keyExtractor={(item, index) => `${item.discipline_name}-${index}`}
        ListEmptyComponent={<Text>Nenhum registro de boletim.</Text>}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <Text style={styles.itemTitle}>{item.discipline_name}</Text>
            {item.workload != null && <Text>Carga horária: {item.workload}h</Text>}
            <Text>Nota 1: {item.grade1 ?? '-'}</Text>
            <Text>Nota 2: {item.grade2 ?? '-'}</Text>
            <Text>Média: {item.average ?? '-'}</Text>
            <Text>Status: {item.status ?? '-'}</Text>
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
    marginBottom: 8,
    backgroundColor: '#fff'
  },
  headerBox: {
    padding: 12,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    marginBottom: 12,
    backgroundColor: '#f9f9f9'
  },
  headerText: { fontWeight: 'bold', marginBottom: 4 },
  item: {
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ddd',
    marginBottom: 8
  },
  itemTitle: { fontWeight: 'bold' }
});

export default BoletimScreen;
