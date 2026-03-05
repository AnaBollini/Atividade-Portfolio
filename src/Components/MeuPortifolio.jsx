import React from 'react'
import './MeuPortifolio.css'
import Projetos from './Projetos'
import Bio from './Bio'
import Curriculo from './Curriculo'
import Contato from './Contato'
import formulario from '../assets/formulario.png'
import curriculo from '../assets/curriculo.png'
import Calculadora_IMC from '../assets/Calculadora_IMC.png'
import Atividade from '../assets/Atividade.png'
import MenuSite from './MenuSite'

const dados = {
    nome: "Ana Clara Bollini",
    idade: 17,
    cidade: "Bariri",
    profissao: "Desenvolvedora Front-end",
    email: "ana.bollini@portalsesisp.org.br",
    telefone: "14 99121-4806"
}
const skills = ["HTML", "CSS", "JavaScript", "React"]

const projetos = [
    {
        nome: "Formulario de Cadastro",
        descricao: "Formulário para cadastro de usuários",
        objetivo: "Criar um formulário funcional para coleta de dados de usuários",
        resultados: "Formulário completo com validações e envio de dados para o servidor",
        img: formulario,
        alt: "Imagem do Formulário de Cadastro"
    },
    {
        nome: "Calculadora IMC",
        descricao: "Calculadora de Índice de Massa Corporal",
        objetivo: "Criar uma calculadora funcional para cálculo de IMC",
        resultados: "Calculadora completa com validações e exibição do resultado",
        img: Calculadora_IMC,
        alt: "Imagem da Calculadora IMC"
    },
    {
        nome: "Currículo Online",
        descricao: "Currículo digital com informações profissionais",
        objetivo: "Criar um currículo online funcional e profissional",
        resultados: "Currículo completo com design responsivo e informações organizadas",
        img: curriculo,
        alt: "Imagem do Currículo Online"
    },
    {
        nome: "Atividade usando useState",
        descricao: "Atividade de estudo sobre o uso do useState no React",
        objetivo: "Compreender e aplicar o useState para gerenciar estados em componentes React",
        resultados: "Componente funcional com estado gerenciado corretamente usando useState",
        img: Atividade,
        alt: "Imagem da Atividade usando useState"
    }
]

const MeuPortforio = () => {
  return (

     <div className='MeuPortifolio'>
      <MenuSite MenuSite={MenuSite} />
      <Bio dados={dados} />
      <Projetos projetos={projetos} />
      <Curriculo skills={skills} />
      <Contato dados={dados} />
    </div>
  )
}

export default MeuPortforio