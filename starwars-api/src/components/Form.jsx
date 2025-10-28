import React from 'react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const Form = () => {
    const [typeInput, setTypeInput] = useState('');
    const [idInput, setIdInput] = useState('');
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        setIdInput('');
        setTypeInput('');
        navigate(`/${typeInput}/${idInput}`);
    }

    const handleTypeChange = (e) => {
        setTypeInput(e.target.value);
    }

    const handleIdChange = (e) => {
        setIdInput(e.target.value);
    }

  return (
    <div className='container'>
        <form action="" className='row mt-5' onSubmit={handleSubmit}>
            <label htmlFor="Selection">Search For: </label>
            <select className='form-control' onChange={handleTypeChange} value={typeInput}>
                <option value="">Select Type</option>
                <option value="people">People</option>
                <option value="planets">Planets</option>
            </select>
            <div className='form-group'>
                <label htmlFor="person">ID: </label>
                <input 
                    type="text"
                    className='form-control'
                    onChange={handleIdChange}
                    value={idInput}
                />
            </div>
            <div className='form-group'>
                <button className='btn btn-danger'>Submit</button>
            </div>
        </form>
    </div>
  )
}

export default Form