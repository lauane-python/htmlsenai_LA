const express = require('express')
const cors = require('cors')
const mysql = require("mysql2/promise")
//Importar o Módulo de conexão com BD
const conexao = require('./db.js')
const porta = 3000
const server = express()
//Módulo Crypto --> serve para gerar hashs
const crypto = require('crypto')


server.use(cors())
//consegue acessar os dados do body
server.use(express.json())

server.listen (porta, () => {
    console.log("Servidor está rodando !")
})


server.post("/cadastro", async (req,res) => {
    try {
        const{nome, email, telefone, assunto, mensagem} = req.body
        //validar as informações(todos - menos o telefone, pois esta null )


        //Tratativas- Se esta tudo certo
        if(mensagem.length <6){
            return res.json({"resposta":"Preencha uma mensagem"})
        }else if(assunto.length <6){
            return res.json({"resposta":"Preencha uma assunto"})
        }else if(email.length <6){
            return res.json({"resposta":"Preencha o seu email"})
        }else if(nome.length <6){
            return res.json({"resposta":"Preencha o seu nome completo"})
        }


        //Verificar se o email já está cadastrado
        let sql = `SELECT * FROM usuarios WHERE email = ?`
        let [resultado] = await conexao.query(sql,[email])
        if (resultado.length != 0){
            return res.json({"resposta":"Email já cadastrado!"})
        }

        
        //Final do post /cadastro
        let [resultado2] = await conexao.query(sql,[nome, email, telefone, assunto, mensagem])
        if(resultado2.affectedRows == 1){
            return res.json({"resposta":"cadastro efetuado com sucesso!"})
        }else{
            return res.json({"resposta":"Erro ao fazer cadastro"})
        }
    } catch (error) {
        console.log(error)
    }
})