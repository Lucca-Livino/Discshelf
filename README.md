# Discshelf

Discshelf é uma estante digital de álbuns. Catalogue o que você ouve, escreva reviews, monte listas de álbuns / artistas / faixas, mantenha uma fila de escuta e acompanhe suas estatísticas.

![Visão geral do Discshelf](public/Exibi%C3%A7%C3%A3o%20discshelf.png)

---

## Sumário

- [Primeiros passos](#primeiros-passos)
- [Shelf (sua prateleira)](#shelf-sua-prateleira)
- [Buscar álbuns](#buscar-álbuns)
- [Reviews](#reviews)
- [Listas](#listas)
- [Queue (fila de escuta)](#queue-fila-de-escuta)
- [Perfil e estatísticas](#perfil-e-estatísticas)
- [Rodar o projeto](#rodar-o-projeto)

---

## Primeiros passos

### Criar conta

Na tela de cadastro, informe nome, e-mail e senha, ou use **Cadastrar com o Google**.

![Criar conta](public/criar%20%20conta.png)

### Entrar

Depois é só logar com e-mail e senha, ou com o Google. Sua sessão fica salva no navegador.

Se já existe uma conta com o mesmo e-mail do Google, o login pelo Google entra nela e passa a ser o
jeito de acessar (a senha antiga é descartada).

![Login](public/login.png)

---

## Shelf (sua prateleira)

A **Shelf** é sua coleção de álbuns. Cada capa é um álbum catalogado.

Para adicionar, clique em **Add Album**, busque e adicione à prateleira.

![Adicionar na prateleira](public/adicionar%20na%20prateleira.png)

### Organizar a Shelf

- **Ordenar**: use o menu de ordenação (por adição, título, artista, ano ou **Minha ordem**).
- **Minha ordem**: começa do mais novo → mais antigo. Álbuns adicionados entram no topo.
- **Arrastar**: segure e arraste qualquer capa para reordenar. Ao arrastar, a ordenação vira automaticamente **Minha ordem** e é salva.
- **Remover**: passe o mouse sobre a capa e clique no ícone de lixeira.

> Dica: dá para **esconder a barra lateral** pelo botão no topo dela, ganhando mais espaço para a prateleira. Um botão flutuante reabre a barra.

---

## Buscar álbuns

Na aba **Search**, digite o nome do álbum ou artista. Os resultados vêm do Spotify (com gênero via Deezer).

![Pesquisando álbum](public/pesquisando%20%C3%A1lbum.png)

De cada resultado você pode **adicionar à Shelf** (`+ Shelf`) ou **à Queue** (ícone de relógio).

---

## Reviews

Clique em um álbum da Shelf para abrir o **pop-up de review**. Registre:

- Texto da review
- Mês em que ouviu
- Quem recomendou
- Faixas favoritas

![Pop-up de review](public/pop%20up%20review.png)

Álbuns com review recebem um selo de check na capa.

---

## Listas

Além da Shelf, você cria **listas** de três tipos: **álbuns**, **artistas** ou **faixas**.

### Criar lista

Em **Lists → New List**, escolha o tipo e dê um nome.

![Criando nova lista](public/criando%20nova%20lista.png)

### Dentro de uma lista

Abra a lista para adicionar itens (a busca respeita o tipo da lista), **arrastar para reordenar**, renomear (clique no título) ou remover itens.

![Tela de lista](public/tela%20de%20lista.png)

---

## Queue (fila de escuta)

A **Queue** guarda álbuns que você ainda quer ouvir. Ao adicionar pela busca, você pode informar **quem recomendou**.

![Tela de queue](public/tela%20de%20queue.png)

- **Quem recomendou**: passe o mouse sobre o álbum (desktop) para ver quem indicou. No mobile aparece direto abaixo do álbum.
- **Add to Shelf**: move o álbum da fila para a prateleira.
- **Sortear**: com 2+ álbuns, use o botão **Sortear** para o app escolher um aleatório para você ouvir.

![Sortear álbum na queue](public/sortear%20%C3%A1lbum%20queue.png)

---

## Perfil e estatísticas

A aba **Profile** reúne dados da conta e gráficos da sua coleção.

![Perfil](public/profile.png)

### Álbuns por mês

Quantos álbuns você registrou em cada mês (com base no mês informado nas reviews).

![Álbuns por mês](public/gr%C3%A1fico%20albuns%20por%20%20m%C3%AAs.png)

### Gêneros mais escutados e quem mais recomendou

![Gêneros e recomendações](public/gr%C3%A1ficos%20g%C3%AAneros%20%20mais%20%20escutados%20e%20%20quem%20recomendou.png)

No gráfico de pizza de **gêneros**, clique em uma fatia (ou na legenda) para abrir um pop-up com os **álbuns daquele gênero** na sua Shelf.

![Pop-up de álbuns do gênero](public/pop%20up%20%C3%A1lbuns%20do%20g%C3%AAnero.png)

### Artistas mais escutados

![Artistas mais escutados](public/grafico%20artistas%20mais%20escutados.png)

### Editar conta

Ainda no Profile, você atualiza nome, e-mail e senha, ou deleta a conta.

---

## Rodar o projeto

Precisa da API (`Discshelf_api`) rodando. Copie `.env.example` para `.env.local` e preencha:

| Variável | Descrição |
| --- | --- |
| `NEXT_PUBLIC_API_URL` | URL da API (local: `http://localhost:3333`) |
| `NEXT_PUBLIC_GOOGLE_CLIENT_ID` | OAuth Client ID (tipo Web) do Google, mesmo valor do `GOOGLE_CLIENT_ID` da API. Vazio esconde o botão do Google |

No [Google Cloud Console](https://console.cloud.google.com/apis/credentials), cadastre em
**Authorized JavaScript origins** cada origem do front (`http://localhost:3000` e o domínio de
produção). Variáveis `NEXT_PUBLIC_*` entram no build: mudou, refaça o deploy.

```bash
npm install
npm run dev
```


