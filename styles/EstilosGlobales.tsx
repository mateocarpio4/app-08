import { StyleSheet } from "react-native";

export const globalStyles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',    
  },
  inputHechicero: {
    borderWidth: 1,
    borderColor: '#777',
    padding: 8,
    margin: 10,
    width: 200,
    backgroundColor: 'white',
  },
  inputHechizo: {
    borderWidth: 1,
    borderColor: '#777',
    padding: 8,
    margin: 10,
    width: 200,
    backgroundColor: 'white',
  },
  card: {
    backgroundColor: 'rgba(255,255,255,0.85)',
    padding: 12,
    marginVertical: 8,
    borderRadius: 8,
    width: 250,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  titulo: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2c2c54',
    marginBottom: 4,
  },
  subtitulo: {
    fontSize: 14,
    color: '#485685',
  },
  botonArena: {
    marginTop: 10,
    backgroundColor: '#485685',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 6,
  },
  textoBotonArena: {
    color: 'white',
    fontWeight: 'bold',
  }
});
