# Palmares Conecta

**Palmares Conecta** é um projeto acadêmico de demonstração: um catálogo digital para ajudar moradores a encontrar pequenos comércios e prestadores de serviços de Palmares, Pernambuco.

## Problema que o projeto busca abordar

Pequenos negócios podem ter dificuldade para divulgar seus produtos, serviços e formas de contato. A proposta do Palmares Conecta é reunir essas informações em um só lugar, facilitando a descoberta de opções locais.

> Os estabelecimentos exibidos nesta versão são exemplos fictícios, criados apenas para demonstrar a interface. Não representam empresas reais nem são recomendações comerciais.

## Objetivo

Construir uma página simples, acessível e responsiva na qual a pessoa usuária possa:
- visualizar estabelecimentos em formato de catálogo;
- pesquisar pelo nome ou pela categoria;
- filtrar os resultados por categoria;
- consultar uma breve descrição e informações demonstrativas.

## Tecnologias

- HTML5
- CSS3
- JavaScript puro (sem frameworks)

## Como executar

1. Baixe ou clone este repositório.
2. Abra o arquivo `index.html` em um navegador.
3. Para desenvolvimento, você também pode abrir a pasta no Visual Studio Code e usar uma extensão de servidor local, se desejar.

Não é necessário instalar dependências nem configurar banco de dados nesta versão.

## Estrutura do projeto

```text
Palmares-Conecta/
├── index.html
├── style.css
├── script.js
├── README.md
├── CHANGELOG.md
├── LICENSE
└── docs/
    └── CONTRIBUTING.md
```

## Fluxo de trabalho e branches

Este repositório adota uma versão simplificada do **GitHub Flow**:

- `main`: versão principal e estável do projeto.
- `feature/nome-da-melhoria`: desenvolvimento de funcionalidades.
- `fix/nome-do-ajuste`: correções.
- `docs/nome-da-documentacao`: alterações na documentação.
- `hotfix/nome-da-correcao`: correções urgentes na versão principal.

As mudanças devem ser feitas em branches separadas e integradas à `main` por Pull Request, após revisão sempre que houver outra pessoa disponível para revisar.

## Padrão de commits

As mensagens seguem uma versão simples do Conventional Commits:

- `feat:` adiciona funcionalidade.
- `fix:` corrige problema.
- `docs:` altera documentação.
- `style:` altera apresentação/estilo sem mudar comportamento.
- `refactor:` reorganiza código sem adicionar funcionalidade.
- `test:` adiciona ou ajusta testes.

Exemplos:
```bash
git commit -m "feat: adiciona filtro por categoria"
git commit -m "docs: explica como executar o projeto"
git commit -m "fix: corrige mensagem para busca sem resultados"
```

Faça commits pequenos, com uma mudança principal por commit.

## Como contribuir

1. Crie uma branch a partir de `main`.
2. Faça uma alteração pequena e relacionada à tarefa.
3. Teste a página no navegador.
4. Registre a mudança com uma mensagem de commit clara.
5. Envie a branch ao GitHub e abra um Pull Request.
6. Descreva o que mudou e como conferir a alteração.

Consulte [`docs/CONTRIBUTING.md`](docs/CONTRIBUTING.md) para orientações adicionais.

## Escopo desta versão

Esta é uma primeira versão demonstrativa, sem cadastro real, autenticação, banco de dados ou integração com mapas. Os dados são estáticos e fictícios. Funcionalidades futuras podem incluir cadastro moderado de estabelecimentos e atualização das informações.

## Licença

Este projeto está disponibilizado sob a licença MIT. Consulte o arquivo [`LICENSE`](LICENSE).

## Organização do desenvolvimento

O projeto utiliza o GitHub Flow para organizar o desenvolvimento.

- `main`: versão principal e estável do projeto.
- `feature/`: branches para desenvolver novas funcionalidades.
- `hotfix/`: branches para corrigir problemas urgentes.
- `release/`: branches para preparar versões de lançamento.

As alterações devem ser registradas em commits pequenos e objetivos, utilizando o padrão Conventional Commits.

Toda funcionalidade concluída deve ser enviada por meio de um Pull Request para revisão antes de ser integrada à branch principal.

## Projeto de referência e Fork

Para estudar funcionalidades semelhantes, foi utilizado como referência o projeto Js Catalog.

- **Projeto original:** https://github.com/carobarreirov/js-catalog
- **Fork realizado:** https://github.com/lvlm-gif/js-catalog

### Melhorias realizadas no Fork

1. Pesquisa de produtos em tempo real, atualizando os resultados enquanto o usuário digita.
2. Botão para limpar a pesquisa e voltar a exibir todos os produtos.

### Ideia aproveitada no Palmares Conecta

A funcionalidade de limpar a pesquisa também foi incorporada ao Palmares Conecta, permitindo que o usuário apague o termo pesquisado e visualize novamente os estabelecimentos.

As alterações foram organizadas em commits separados utilizando Conventional Commits.