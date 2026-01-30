## English

This is a full-stack project that uses Prisma ORM (with MongoDB) on the backend.

The application allows users to manage clients and tickets.

Authentication is handled with the `next-auth` library, enabling Google sign-in.

To run the project locally, you need to configure environment variables from
both the [Google Cloud Console](https://console.cloud.google.com) and
[MongoDB Atlas](https://cloud.mongodb.com).

After everything is set up, run `npx prisma db push` and `npx prisma generate`
to initialize the Prisma client before starting the project.

## Português

Este é um projeto full-stack que utiliza o Prisma ORM (com MongoDB) no backend.

A aplicação permite que os usuários gerenciem clientes e chamados.

A autenticação é feita com a biblioteca `next-auth`, habilitando o login com o
Google.

Para executar o projeto localmente, você precisa configurar variáveis ​de
ambiente tanto do [Google Cloud Console](https://console.cloud.google.com)
quanto do [MongoDB Atlas](https://cloud.mongodb.com).

Com tudo configurado, execute `npx prisma db push` e `npx prisma generate` para
inicializar o cliente Prisma antes de iniciar o projeto.

## Environment Variables

```env
NODE_ENV=development
HOST_URL=http://localhost:3000
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your_nextauth_secret
GOOGLE_ID=your_google_id
GOOGLE_SECRET=your_google_secret
DATABASE_URL="your_mongodb_connection_string"
```