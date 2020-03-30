# KontainerHub

## Sobre o projeto

O KontainerHub é uma solução para criação e gerênciamento de aplicações para a núvem, permitindo-as serem altamente escaláveis e robustas. As aplicações são dividias em dois grupos

- Estáticas: São aquelas que não necessitam de um webserver backend, sendo assim única e exclusivamente precisam de um browser para ser executadas (HTML, JavaScript e derivados)
- Dinamicas: Ao contrário das está

## Getting started

Todo o projeto utiliza o Docker-compose para execuções locais. Para continuar com os passos abaixo, certifique-se de que o docker e o docker-compose estão instalados.

### Iniciando o banco de dados

Para iniciar os conteineres da aplicação execute o comando: `docker-compose up`

Crie o banco de dados: `docker exec -it -u postgres core-api_postgres_1 bash` e em seguida `psql -c "create database kontainerhub;"`

Crie as tabelas do banco usando um workbench para postgres (TablePlus) usando o sql
