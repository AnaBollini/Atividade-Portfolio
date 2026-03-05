import React from 'react'
import './Bio.css'

const Bio = ({ dados }) => {
  return (
    <div className="Biografia" id="bio">
      <h3>Sobre mim</h3>

      <div className="conteudo">
        <img
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRG-e2m2zAJtimY_7PWsNIMNn37BCQSZdOcsA&s"
          alt="Foto de Ana Clara"
        />

        <div className="texto">
          <p className="Resumo">
            Meu nome é {dados.nome}, tenho {dados.idade} anos e sou {dados.profissao}, com foco na criação de
            interfaces modernas, responsivas e intuitivas. Tenho experiência com
            HTML, CSS, JavaScript e React, desenvolvendo aplicações com código
            organizado, componentização e boas práticas de desenvolvimento.
          </p>

          <p>
            Busco constantemente aprimorar minhas habilidades técnicas e criar
            soluções que entreguem performance, usabilidade e boa experiência
            para o usuário. Estou em busca de oportunidades para evoluir
            profissionalmente e contribuir com projetos desafiadores.
          </p>
        </div>
      </div>
    </div>
  )
}

export default Bio