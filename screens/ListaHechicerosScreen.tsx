import { StyleSheet, Text, View, ImageBackground, FlatList } from 'react-native'
import React, { useEffect, useState } from 'react'
import { globalStyles } from '../styles/EstilosGlobales'
import { supabase } from '../supabase/config'
import CardHechicero from '../components/CardHechicero'
import { Hechicero } from '../types/tipos'

export default function ListaHechicerosScreen() {

  const [hechiceros, sethechicheros] = useState<Hechicero[]>([])

  useEffect(() => {
    leerHechichero()
  }, [])


  async function leerHechichero() {
    const { data, error } = await supabase
      .from('hechicero')
      .select()

    sethechicheros(data as Hechicero[]);

    //console.log(hechiceros);

  }



  return (
    <ImageBackground source={require('../assets/images/hechicero3.jpg')} style={globalStyles.container}>
      <Text>ListaHechicerosScreen</Text>
      <FlatList
        data={hechiceros}
        renderItem={({ item }) => 
          <CardHechicero datos = {item}/>
        } />
    </ImageBackground>
  )
}

const styles = StyleSheet.create({})