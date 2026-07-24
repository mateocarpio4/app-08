import { Pressable, Text, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { DrawerNavigationProp } from '@react-navigation/drawer';
import { globalStyles } from '../styles/EstilosGlobales';
import type { RootDrawerParamList } from '../types/navigation';
import type { Hechicero } from '../types/tipos';

export default function CardHechicero({ datos }: { datos: Hechicero }) {
  const navigation = useNavigation<DrawerNavigationProp<RootDrawerParamList>>();

  return (
    <View style={globalStyles.card}>
      <Text style={globalStyles.titulo}>{datos.nombre}</Text>
      <Text style={globalStyles.subtitulo}>Nivel {datos.nivel}</Text>
      <Text style={globalStyles.subtitulo}>Maná {datos.manaActual}/{datos.manaMaximo}</Text>
      <Pressable
        accessibilityRole="button"
        style={globalStyles.botonArena}
        onPress={() => navigation.navigate('Arena', { hechicero: datos })}
      >
        <Text style={globalStyles.textoBotonArena}>Ir a la Arena</Text>
      </Pressable>
    </View>
  );
}
