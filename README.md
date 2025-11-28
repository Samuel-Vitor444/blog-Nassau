# TechInsight Blog - Angular

Projeto convertido para Angular 18 com arquitetura de componentes.

## Estrutura do Projeto

O projeto foi convertido do HTML estático para Angular seguindo as melhores práticas:

- **Componentes Standalone**: Todos os componentes são standalone (Angular 18)
- **Separação de Responsabilidades**: Modelos, serviços e componentes separados
- **Roteamento**: Navegação usando Angular Router
- **TypeScript**: Código totalmente tipado
- **CSS Modular**: Estilos separados por componente

## Componentes

- `HeaderComponent`: Cabeçalho com navegação e botão de login
- `FooterComponent`: Rodapé da aplicação
- `HomeComponent`: Página inicial com hero e posts em destaque
- `BlogComponent`: Lista de todos os posts
- `PostDetailComponent`: Detalhes de um post específico
- `PostCardComponent`: Card reutilizável para exibir posts
- `CarouselComponent`: Carrossel para dispositivos móveis
- `LoginModalComponent`: Modal de login

## Serviços

- `PostService`: Gerencia os posts do blog
- `AuthService`: Gerencia autenticação de usuários

## Modelos

- `Post`: Interface para posts do blog
- `User`: Interface para usuários
- `Comment`: Interface para comentários

## Instalação

1. Instale as dependências:
```bash
npm install
```

2. Execute o servidor de desenvolvimento:
```bash
npm start
```

3. Acesse `http://localhost:4200`

## Build para Produção

```bash
npm run build
```

Os arquivos serão gerados na pasta `dist/techinsight-blog`.

## Estrutura de Pastas

```
src/
├── app/
│   ├── components/
│   │   ├── header/
│   │   ├── footer/
│   │   ├── home/
│   │   ├── blog/
│   │   ├── post-detail/
│   │   ├── post-card/
│   │   ├── carousel/
│   │   └── login-modal/
│   ├── models/
│   │   ├── post.model.ts
│   │   └── user.model.ts
│   ├── services/
│   │   ├── post.service.ts
│   │   └── auth.service.ts
│   ├── app.component.ts
│   ├── app.component.html
│   ├── app.component.css
│   ├── app.config.ts
│   └── app.routes.ts
├── styles.css
├── index.html
└── main.ts
```

## Funcionalidades

- ✅ Navegação entre páginas
- ✅ Listagem de posts
- ✅ Detalhes do post
- ✅ Modal de login
- ✅ Carrossel responsivo para mobile
- ✅ Design glassmorphism
- ✅ Animações suaves
- ✅ Responsivo

## Tecnologias

- Angular 18
- TypeScript
- RxJS
- CSS3

