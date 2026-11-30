# REVISÃO PARA A PROVA DE C#

## 1. Criando a API em C#
Para criar a API precisamos rodar alguns comandos no terminal:

1. Criando a solução:
    ```shell
    dotnet new sln -o MinhaSolucao
    ```

2. Entrando na pasta da solução:
    ```shell
    cd MinhaSolucao
    ```

3. Criando o projeto:
    ```shell
    dotnet new web -n MeuProjeto.api -f net8.0
    ```

3. Adicionar projeto na solução:
    ```shell
    dotnet sln add MeuProjeto.api
    ```

### PARA RODAR O PROJETO EM C# UTILIZE:
---
```shell
dotnet run --project MeuProjeto.api
# OU:
dotnet run --no-launch-profile --urls http://localhost:5000
# OU:
dotnet watch run --no-launch-profile --urls http://localhost:5000
```

### CLASSE LIVRO:
---

* Adicionar `./Models/Livro.cs`.
* Adicionar atributos que `Livro` terá.

### BANCO DE DADOS:
---

* Adicionar pacotes:
    ```shell
    cd MeuProjeto.api
    dotnet add package Microsoft.EntityFrameworkCore.Sqlite --version 8.0.34
    dotnet add package Microsoft.EntityFrameworkCore.Design --version 8.0.34
    ```

* Criar `./Data/AppDataContext.cs`.

* **Adicionar Migração**.
    > A migração olha para o estado atual do banco e gera uma Migration com tudo que precisa ser modificado.
    ```shell
    dotnet ef migrations add InitialCreate
    ```

* Atualizar o Banco de dados para aplicar alterações.
    ```shell
    dotnet ef database update
    ```
    > Agora o `livros.db` foi criado.

### PROGRAM.CS:
---
> Podemos criar os endpoints e regras de negocio do nosso projeto.

* Adicionar contexto BD:
    ```CSharp
    builder.Services.AddDbContext<AppDataContext>();
    ```

* Adicionar CORS:
    ```CSharp
    builder.Services.AddCors(options => {
        options.AddPolicy("AcessoTotal", policy =>{
            policy
            .AllowAnyOrigin()
            .AllowAnyMethod()
            .AllowAnyHeader();
        });
    });
    
    [...]

    app.UseCors("AcessoTotal");
    app.Run();
    ```

* Criar EndPoints `[ GET | POST | PUT | DELETE ]`.

### TESTS: 
---

* Pedir para o Codex criar o `./Tests/MeuProjeto.http`.

## 2. Criar Front-End em React
Rodamos alguns comandos no terminal:

1. Criar projeto front-end:
    ```shell
    npx create-react-app MeuProjeto.front --template typescript
    ```

2. Apagar arquivos que não vamos utilizar:

* De `./public/`: 
    * `./MeuProjeto.front/public/favicon.ico`
    * `./MeuProjeto.front/public/logo192.png`
    * `./MeuProjeto.front/public/logo512.png`
    * `./MeuProjeto.front/public/manifest.json`
    * `./MeuProjeto.front/public/robost.txt`
* De `./src/`: 
    * `./MeuProjeto.front/src/App.css`
    * `./MeuProjeto.front/src/App.test.tsx`
    * `./MeuProjeto.front/src/index.css`
    * `./MeuProjeto.front/src/logo.svg`
    * `./MeuProjeto.front/src/reportWebVitals.ts`
    * `./MeuProjeto.front/src/setupTexts.ts`

* Como o ambiente deve ficar:
    ```text
    MeuProjeto.front/
    ├── node_modules/
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── App.tsx
    │   ├── index.tsx
    │   └── react-app-env.d.ts
    ├── .gitignore
    ├── packege-lock.json
    ├── packege.json
    ├── README.md
    └── tsconfig.json
    ```

### INDEX.HTML:
---
```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>React App</title>
</head>

<body>
  <div id="root"></div>
</body>
</html>
```

### APP.TSX:
---
```typescript
import React from 'react';

function App() {
  return (
    <div className="App">
      <h1>Revisão C#</h1>
    </div>
  );
}

export default App;
```

### INDEX.TSX:
---
```typescript
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

const root = ReactDOM.createRoot(
  document.getElementById('root') as HTMLElement
);
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
```

### PASTAS:
---
* `./MeuProjeto.front/src/components/`
* `./MeuProjeto.front/src/models/`

### INTERFACE LIVRO:
---
* `./MeuProjeto.front/src/models/Livro.ts`

    ```typescript
    export interface Livro {
        id?: number;
        nome: string;
        autor: string;
        criadoEm?: string;
    }
    ```

### COMPONENTS:
---

> Component modelo:
```typescript
/* Regra criação de um componente
 1. Todo componente deve começar com letra maiúscula
 2. Todo componente deve ser uma função
 3. Todo componente deve retornar apenas um elemento HTML
 4. Todo componente deve ser exportado 
*/

function ModelComponent() {
  return (
    <div>
      <h2>Model Component</h2>
    </div>
  )
}

export default ModelComponent;
```

* `./MeuProjeto.front/src/components/exemplo/ModelComponent.tsx`

### BIBLIOTECAS AUXILIARES:
---
Para realizarmos a navegação precisamos instalar uma biblioteca. E tambem ja aproveitamos para instalar mais uma para facilitar as requisições.

* React DOM e Axios
```shell
cd MeuProjeto.front
npm install react-router-dom @types/react-router-dom axios @types/axios bootstrap
```