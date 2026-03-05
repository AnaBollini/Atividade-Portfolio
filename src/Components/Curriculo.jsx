import React from 'react'
import './Curriculo.css'

const Curriculo = ({ skills }) => {
  return (
    <div className='Curriculo' id='curriculo'>
      <h3>Currículo Profissional</h3>

      <div className="Curriculo-texto">
        <p className="Curriculo-intro">
          Desenvolvedora Front-end com foco na criação de interfaces modernas,
          responsivas e centradas na experiência do usuário. Possuo conhecimento
          prático em {skills.length} tecnologias fundamentais para o
          desenvolvimento web.
        </p>

        <p>
          Principais competências técnicas:
        </p>

        <ul>
          {skills.map((skill) => (
            <li key={skill}>{skill}</li>
          ))}
        </ul>

        <p>
          Busco constantemente aprimorar minhas habilidades e aplicar boas práticas
          de desenvolvimento, incluindo organização de código, componentização e
          performance de aplicações.
        </p>
      </div>
    </div>
  )
}

export default Curriculo