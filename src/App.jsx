import { Box, Grid, Typography } from '@mui/material'
import React, { useEffect, useState } from 'react'
import PokemonCard from './components/PokemonCard';

const App = () => {
  const [datas, setDatas] = useState([]);
  const getData = async () => {
    const url = "https://pokeapi.co/api/v2/pokemon/";
    try {
      const res = await fetch(url);
      if(!res.ok)
        throw new Error(`Response status: ${res.status}`);
      const result = await res.json();
      setDatas(result.results);
    } catch (error) {
      console.log(error);

    }
  }
  useEffect( ()  => {
    getData();
  }, [])

  return (
    <>
      <Typography variant="h5" sx= {{textAlign: 'center', marginY: 4}}>Welcome to my Pokedex</Typography>
      <Grid container spacing={5} sx={{
        width: "100vw",
        justifyContent: "center",
        alignItems: "center"
      }}>
        {datas.map((item) => (
          <PokemonCard item = {item} key={item.name} />
        ))}
      </Grid>
    </>
  )
}

export default App
