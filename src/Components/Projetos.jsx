import React from 'react'
import './Projetos.css'

const Projetos = ({ projetos }) => {
  return (
    <div className='projetos' id="projetos">
      <h3>Projetos Desenvolvidos</h3>

      <div className='Lista'>
        <ul>
          {projetos.map((projeto, index) => (
            <li key={index}>
              <img src={projeto.img} alt={`Imagem do projeto ${projeto.nome}`} />
              <h4>{projeto.nome}</h4>
              <p><strong>Descrição:</strong> {projeto.descricao}</p>
              <p><strong>Objetivo:</strong> {projeto.objetivo}</p>
              <p><strong>Resultados:</strong> {projeto.resultados}</p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default Projetos