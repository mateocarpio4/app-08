import { StyleSheet, Text, View, Button } from 'react-native';
import React, { useState, useEffect } from 'react';
import { Hechicero, Hechizo } from '../types/tipos';
import { RouteProp, useRoute, useNavigation } from '@react-navigation/native';
import { supabase } from '../supabase/config';
import { globalStyles } from '../styles/EstilosGlobales';
import { RootDrawerParamList } from '../types/navigation';
import { DrawerNavigationProp } from '@react-navigation/drawer';

type ArenaRouteProp = RouteProp<RootDrawerParamList, "Arena">;
type NavProp = DrawerNavigationProp<RootDrawerParamList>;

export default function ArenaScreen() {
  const route = useRoute<ArenaRouteProp>();
  const navigation = useNavigation<NavProp>();

  if (!route.params) {
    return (
      <View style={globalStyles.container}>
        <Text style={globalStyles.titulo}>Arena</Text>
        <Text style={globalStyles.subtitulo}>No has elegido un hechicero</Text>
        <Button
          title="Elegir Hechicero"
          onPress={() => navigation.navigate("Lista Hechiceros")}
        />
      </View>
    );
  }

  const { hechicero } = route.params;

  const [dragonHp, setDragonHp] = useState(150);
  const [dragonHpMax] = useState(150);

  const [manaActual, setManaActual] = useState(hechicero.manaActual);
  const [manaMax] = useState(hechicero.manaMaximo);

  const [hechizos, setHechizos] = useState<Hechizo[]>([]);
  const [mensaje, setMensaje] = useState("");

  useEffect(() => {
    async function cargarHechizos() {
      const { data, error } = await supabase
        .from('hechizo')
        .select()
        .eq('idHechicero', hechicero.id);

      if (!error && data) {
        setHechizos(data as Hechizo[]);
      }
    }
    cargarHechizos();
  }, []);

  function lanzarHechizo(hechizo: Hechizo) {
    if (manaActual < hechizo.costoMana) {
      setMensaje("No tienes suficiente maná");
      return;
    }

    const danioReal = hechizo.danioBase + (hechicero.nivel * 1.5);

    setManaActual((prevMana) => {
      const nuevoMana = Math.max(prevMana - hechizo.costoMana, 0);
      if (nuevoMana <= 0) {
        setMensaje("¡Te has quedado sin maná! El dragón te ha derrotado");
      }
      return nuevoMana;
    });

    setDragonHp((prevHp) => {
      const nuevoHp = Math.max(prevHp - danioReal, 0);
      if (nuevoHp <= 0) {
        setMensaje("¡Victoria! El dragón ha caído");
      }
      return nuevoHp;
    });
  }

  // Barra gráfica simple
  const Barra = ({ valor, max, color }: { valor: number; max: number; color: string }) => (
    <View style={styles.barraContenedor}>
      <View style={[styles.barra, { width: `${(valor / max) * 100}%`, backgroundColor: color }]} />
    </View>
  );

  return (
    <View style={globalStyles.container}>
      <Text style={globalStyles.titulo}>ArenaScreen</Text>

      <Text style={globalStyles.subtitulo}>Dragón HP: {dragonHp}/{dragonHpMax}</Text>
      <Barra valor={dragonHp} max={dragonHpMax} color="red" />

      <Text style={globalStyles.subtitulo}>Maná: {manaActual}/{manaMax}</Text>
      <Barra valor={manaActual} max={manaMax} color="blue" />

      <Text style={globalStyles.subtitulo}>
        Hechicero: {hechicero.nombre} (Nivel {hechicero.nivel})
      </Text>

      {mensaje !== "" && <Text style={globalStyles.titulo}>{mensaje}</Text>}

      <Text style={globalStyles.titulo}>Hechizos disponibles:</Text>
      {hechizos.map((h) => (
        <Button
          key={h.id}
          title={`${h.nombre} (Costo: ${h.costoMana})`}
          onPress={() => lanzarHechizo(h)}
          disabled={manaActual < h.costoMana || dragonHp <= 0}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  barraContenedor: {
    height: 20,
    width: '100%',
    backgroundColor: '#ccc',
    borderRadius: 5,
    marginVertical: 5,
  },
  barra: {
    height: '100%',
    borderRadius: 5,
  },
});