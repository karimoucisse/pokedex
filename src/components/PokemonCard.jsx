import { useEffect, useState } from 'react'
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';

const PokemonCard = ({item}) => {
	const [data, setData] = useState([]);


	useEffect(() =>  {

    const getData = async ()  =>
    {
        const res = await fetch(item.url)
        if(!res.ok)
          throw new Error(`Response status: ${res.status}`)
        const result = await res.json();
        setData(result)

		}
		getData()
	},[item, data]);
  return (
	 <Card sx={{ width: 300, cursor: "pointer" }}>
      <CardMedia
        sx={{ height: 300, objectFit: "contain" }}
        image={data?.sprites?.other["official-artwork"]?.front_default}
        title={data?.name}
      />
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
          {data.name}
        </Typography>
        {/* <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          Lizards are a widespread group of squamate reptiles, with over 6,000
          species, ranging across all continents except Antarctica
        </Typography> */}
      </CardContent>
    </Card>
  )
}

export default PokemonCard
