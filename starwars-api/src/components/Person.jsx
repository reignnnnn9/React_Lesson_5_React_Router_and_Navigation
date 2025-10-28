import React from 'react'
import { useEffect } from 'react'
import { useState } from 'react'
import { useParams } from 'react-router-dom'

const Person = () => {
    const [person, setPerson] = useState({});
    const { id } = useParams();
    console.log(id)

    useEffect(() => {
        const getPerson = async () => {
            const response = await fetch(`https://swapi.dev/api/people/${id}`)
            const data = await response.json();
            setPerson(data);
        }
        getPerson()
    }, [id]);

  return (
    <div className='container'>
        <div className='row'>
            <div className='col-4'></div>
            <div className='col-4'>
                <div className='row'><h1>{person.name}</h1></div>
                <div className='row'><h4>Height: {person.height}</h4></div>
                <div className='row'><h4>Mass: {person.mass}</h4></div>
                <div className='row'><h4>Hair Color: {person.hair_color}</h4></div>
                <div className='row'><h4>Skim Color: {person.skin_color}</h4></div>
            </div>
        </div>
    </div>
  )
}

export default Person