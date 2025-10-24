const express = require('express');
const { graphqlHTTP } = require('express-graphql');
const { buildSchema } = require('graphql');
const fs = require('fs');
const path = require('path');

// Leer el esquema desde el archivo schema.graphql
const schemaFile = fs.readFileSync(path.join(__dirname, 'schema.graphql'), 'utf8');
const schema = buildSchema(schemaFile);

// Datos de ejemplo
const data = {
  departamentos: [
    { id: '1', nombre: 'TI', gerentes: [{ id: 'g1', nombre: 'Ana', experiencia: 7 }] },
    { id: '2', nombre: 'Ventas', gerentes: [{ id: 'g2', nombre: 'Luis', experiencia: 10 }] }
  ]
};

// Resolvers (funciones que devuelven los datos)
const root = {
  departamentos: () => data.departamentos,
  gerentes: () => data.departamentos.flatMap(d => d.gerentes ?? [])
};

// Crear servidor
const app = express();
app.use('/graphql', graphqlHTTP({
  schema,
  rootValue: root,
  graphiql: true
}));

app.listen(4000, () => console.log('Servidor GraphQL en http://localhost:4000/graphql'));
