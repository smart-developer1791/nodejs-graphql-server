# Node.js GraphQL Server

![Node.js](https://img.shields.io/badge/node-%3E%3D22-green)
![GraphQL](https://img.shields.io/badge/graphql-16.x-blue)
![HTTP](https://img.shields.io/badge/http-native-lightgrey)
![GraphiQL](https://img.shields.io/badge/graphiql-embedded-yellow)
![Pure](https://img.shields.io/badge/pure-No%20Apollo%2C%20No%20Express-brightgreen)
![Render](https://img.shields.io/badge/render-deployed-brightgreen)

A minimal **pure Node.js GraphQL server** using only:

- Native **http** module  
- Official **graphql** package  
- Embedded **GraphiQL UI**  
- No Apollo, no Express, no frameworks

---

## Run Locally

1. Install dependencies:

```
npm install
```

2. Run the server:

```
npm run dev
```

3. Open GraphiQL:

[http://localhost:8080/](http://localhost:8080/)

---

## Endpoints

| Path       | Method | Description                     |
|------------|--------|---------------------------------|
| `/graphql` | POST   | Main GraphQL endpoint           |
| `/`        | GET    | GraphiQL UI for interactive use |

---

## GraphQL Queries (Examples)

### 1. Hello query

```
{
  hello
}
```

### 2. Get all users

```
{
  users {
    id
    name
    email
  }
}
```

### 3. Get a single user by ID

```
{
  user(id: "2") {
    id
    name
    email
  }
}
```

---

## GraphQL Mutation

### Send a message

```
mutation {
  sendMessage(message: "Hello world!") {
    message
    timestamp
  }
}
```

---

## Curl Examples

### Query Hello

``` 
curl -X POST http://localhost:8080/graphql \
  -H "Content-Type: application/json" \
  -d "{\"query\":\"{ hello }\"}"
```

### Query All Users

``` 
curl -X POST http://localhost:8080/graphql \
  -H "Content-Type: application/json" \
  -d "{\"query\":\"{ users { id name email } }\"}"
```

### Query Single User

``` 
curl -X POST http://localhost:8080/graphql \
  -H "Content-Type: application/json" \
  -d "{\"query\":\"{ user(id: \\\"2\\\") { id name email } }\"}"
```

### Mutation: Send Message

``` 
curl -X POST http://localhost:8080/graphql \
  -H "Content-Type: application/json" \
  -d "{\"query\":\"mutation { sendMessage(message: \\\"Hello from curl\\\") { message timestamp } }\"}"
```

---

## Features

- **GraphQL Queries**: `hello`, `users`, `user(id: ID)`  
- **GraphQL Mutation**: `sendMessage(message: String)`  
- **Interactive GraphiQL UI** at `/`  
- Runs on **native http module**  
- Fully deployable on **Render.com**

---

## Technology Stack

- **Node.js >=22** – JavaScript runtime  
- **graphql 16.x** – Official GraphQL implementation for Node.js  
- **http** – Native HTTP server  
- **GraphiQL** – Embedded interactive IDE  
- **TypeScript** – Strict type-checking and compiler options  
- **Render.com** – Zero-config deployment

---

## Deploy in 10 seconds

[![Deploy to Render](https://render.com/images/deploy-to-render-button.svg)](https://render.com/deploy)
