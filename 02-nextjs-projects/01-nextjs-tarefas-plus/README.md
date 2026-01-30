## English

This application allows users to manage a to-do list.

It uses the `next-auth` library to enable Google sign-in, and integrates with
Firebase.

You need to set up both the
[Google Cloud Console](https://console.cloud.google.com) and the
[Firebase Console](https://console.firebase.google.com) to obtain the
environment variables required to run the project.

Data is persisted using Firestore.

## Português

Esta aplicação permite que os usuários gerenciem uma lista de tarefas.

Ela usa a biblioteca `next-auth` para habilitar o login com o Google, e faz
integração com o Firebase.

Você precisa configurar tanto o
[Google Cloud Console](https://console.cloud.google.com) quanto o
[Firebase Console](https://console.firebase.google.com) para obter as
variáveis ​de ambiente necessárias para executar o projeto.

Os dados são persistidos usando o Firestore.

## Environment Variables

```env
PROJECT_URL=http://localhost:3000
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your_nextauth_secret
GOOGLE_ID=your_google_id
GOOGLE_SECRET=your_google_secret
NEXT_PUBLIC_FIREBASE_API_KEY=your_firebase_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_firebase_auth_domain
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_firebase_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_firebase_storage_bucket
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_firebase_messaging_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_firebase_app_id
```

## Firebase Security Rules

```javascript
rules_version = '2';

service cloud.firestore {
  match /databases/{database}/documents {
    match /tarefas/{id} {
      allow read: if resource.data.isPublic == true
                  || resource.data.user == request.auth.token.email;
      allow create: if request.resource.data.keys().hasOnly(['tarefa', 'created', 'user', 'isPublic'])
                    && (request.resource.data.tarefa is string
                        && request.resource.data.tarefa.size() > 0
                        && request.resource.data.tarefa.size() <= 4000)
                    && (request.resource.data.created is timestamp
                        && request.resource.data.created == request.time)
                    && (request.resource.data.user is string
                        && request.resource.data.user == request.auth.token.email)
                    && request.resource.data.isPublic is bool;
      allow update: if false;
      allow delete: if resource.data.user == request.auth.token.email;
    }
    
    match /comments/{id} {
      allow read: if true;
      allow create: if request.resource.data.keys().hasOnly(['comment', 'created', 'user', 'name', 'taskId'])
                    && (request.resource.data.comment is string
                        && request.resource.data.comment.size() > 0
                        && request.resource.data.comment.size() <= 4000)
                    && (request.resource.data.created is timestamp
                        && request.resource.data.created == request.time)
                    && (request.resource.data.user is string
                        && request.resource.data.user == request.auth.token.email)
                    && (request.resource.data.name is string
                        && request.resource.data.name == request.auth.token.name)
                    && (request.resource.data.taskId is string
                        && get(/databases/$(database)/documents/tarefas/$(request.resource.data.taskId)).data.isPublic == true);
      allow update: if false;
      allow delete: if get(/databases/$(database)/documents/tarefas/$(resource.data.taskId)).data.user == request.auth.token.email
                    || resource.data.user == request.auth.token.email;
    }
  }
}
```