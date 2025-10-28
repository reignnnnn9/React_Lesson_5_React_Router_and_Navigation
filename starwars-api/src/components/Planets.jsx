import React from 'react'
import { useEffect } from 'react'
import { useState } from 'react'
import { useParams } from 'react-router-dom'

const Planets = () => {
    const [planet, setPlanet] = useState({});
    const { id } = useParams();

    useEffect(() => {
        const getPlanet = async () => {
            const response = await fetch(`https://swapi.dev/api/planets/${id}`)
            const data = await response.json();
            setPlanet(data);
        }
        getPlanet()
    }, [id]);

  return (
    <div className='container'>
        <div className='row'>
            <div className='col'></div>
            <div className='col-8'>
                <div className='row'><h1>{planet.name}</h1></div>
                <div className='row'><h4>Climate: {planet.climate}</h4></div>
                <div className='row'><h4>Terrain: {planet.terrain}</h4></div>
                <div className='row'><h4>Surface Water: {planet.surface_water}</h4></div>
                <div className='row'><h4>Population: {planet.population}</h4></div>
            </div>
            <div className='col'></div>
        </div>
    </div>
  )
}

export default Planets