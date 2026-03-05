import React from 'react'
import './Contato.css'

const Contato = ({ dados }) => {
  return (
    <div className='Contatos' id='contato'>
        <h3>Contatos</h3>
        <p>Email: {dados.email}</p>
        <p>Telefone: {dados.telefone}</p>
    </div>

  )
}

export default Contato