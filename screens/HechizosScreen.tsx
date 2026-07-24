import { Alert, Button, ImageBackground, Text, TextInput } from 'react-native';
import { useState } from 'react';
import { globalStyles } from '../styles/EstilosGlobales';
import { supabase } from '../supabase/config';

export default function HechizosScreen() {
  const [id, setId] = useState('');
  const [nombre, setNombre] = useState('');
  const [danioBase, setDanioBase] = useState('');
  const [costoMana, setCostoMana] = useState('');
  const [idHechicero, setIdHechicero] = useState('');

  async function crearHechizo() {
    if (!id || !nombre.trim() || !idHechicero || +danioBase <= 0 || +costoMana <= 0) {
      Alert.alert('Datos incompletos', 'Completa todos los campos con valores válidos.');
      return;
    }

    const { data: hechicero, error: consultaError } = await supabase
      .from('hechicero')
      .select('id')
      .eq('id', idHechicero)
      .maybeSingle();

    if (consultaError) {
      Alert.alert('Error', consultaError.message);
      return;
    }
    if (!hechicero) {
      Alert.alert('Error', 'El hechicero no existe');
      return;
    }

    const { error } = await supabase.from('hechizo').insert({
      id,
      nombre: nombre.trim(),
      danioBase: +danioBase,
      costoMana: +costoMana,
      idHechicero,
    });

    if (error) {
      Alert.alert('No se pudo guardar', error.message);
      return;
    }

    Alert.alert('Hechizo creado', `${nombre} fue vinculado al hechicero ${idHechicero}.`);
    setId('');
    setNombre('');
    setDanioBase('');
    setCostoMana('');
    setIdHechicero('');
  }

  return (
    <ImageBackground source={require('../assets/images/hechicero2.jpg')} style={globalStyles.container}>
      <Text style={globalStyles.titulo}>Crear hechizo</Text>
      <TextInput placeholder="ID del hechizo" style={globalStyles.inputHechizo} value={id} onChangeText={setId} />
      <TextInput placeholder="Nombre del hechizo" style={globalStyles.inputHechizo} value={nombre} onChangeText={setNombre} />
      <TextInput placeholder="Daño base" keyboardType="numeric" style={globalStyles.inputHechizo} value={danioBase} onChangeText={setDanioBase} />
      <TextInput placeholder="Costo de maná" keyboardType="numeric" style={globalStyles.inputHechizo} value={costoMana} onChangeText={setCostoMana} />
      <TextInput placeholder="ID del hechicero" style={globalStyles.inputHechizo} value={idHechicero} onChangeText={setIdHechicero} />
      <Button title="Guardar hechizo" onPress={crearHechizo} />
    </ImageBackground>
  );
}
