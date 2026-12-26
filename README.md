# Portfolio Web - Rafael Menezes de Santana

Repositorio contendo o codigo fonte do portfolio profissional de Rafael Menezes de Santana. O projeto foi desenhado para destacar competencias solidas em desenvolvimento Backend (Java e Spring Boot), esteiras de CI/CD com DevSecOps e observabilidade, alem de habilidades na construcao de interfaces modernas no Frontend.

## Tecnologias Utilizadas

Este projeto foi construido utilizando tecnologias modernas voltadas para performance e componentizacao:

* **React** (via Vite) com **React Router** para as paginas de cada projeto
* **TypeScript** nos componentes de UI e nos dados dos projetos
* **Tailwind CSS** para estilizacao e design system (tokens em `tailwind.config.js`)
* **Framer Motion** para controle avancado de animacoes, microinteracoes e efeitos guiados pelo scroll
* **Lucide React** para iconografia vetorial
* **Node.js** como ambiente de execucao e gerenciador de pacotes

## Arquitetura do Projeto

O frontend segue uma estrutura modular, limpa e baseada em componentes focados (convencao do shadcn/ui), aplicando nocoes de Clean Code para facilitar a futura escalabilidade.

* `public/` - Arquivos estaticos expostos diretamente (curriculos em PT e EN, favicon, imagem de perfil e prints dos projetos).
* `src/components/layout/` - Secoes da pagina inicial e estrutura global.
  * `Header.jsx` e `TabBar.jsx`: Navegacao no computador (topo) e no celular (barra inferior).
  * `Hero.jsx`: Apresentacao, com o objeto 3D interativo.
  * `ScrollShowcase.jsx`: Tablet em perspectiva que se endireita conforme a pagina desce.
  * `ProjectShowcase.jsx`: Vitrine de projetos em carrossel animado.
  * `TechDock.jsx`: Dock de tecnologias; ao escolher uma, destaca os projetos em que ela foi usada.
  * `Timeline.jsx`: Resumo de "Por onde passei".
  * `About.jsx`: Resumo profissional e competencias agrupadas.
  * `MultiAgent.jsx`: Bloco sobre desenvolvimento com times de agentes de IA.
  * `Footer.jsx`: Secao de contato e links uteis.
* `src/components/ui/` - Componentes reutilizaveis (`stack-object.jsx` com o objeto 3D em CSS, carrossel de projetos, listas, links de contato, `pixel-trail.tsx` com o rastro do cursor etc.).
* `src/pages/` - Pagina inicial, pagina de detalhes de cada projeto (`/projetos/:slug`) e pagina 404.
* `src/data/projects.ts` - Dados dos projetos, com os textos de cada idioma lado a lado.
* `src/data/technologies.ts` - Tecnologias da dock e os projetos em que cada uma aparece. Ao criar um projeto, inclua-o aqui e adicione a miniatura em `public/assets/projects/thumbs/<slug>.webp`.
* `src/locales/` - Dicionarios de traducao (`pt.js` e `en.js`). Todo texto visivel fica aqui: ao alterar um idioma, altere tambem o outro.

## Executando o Projeto Localmente

Para rodar a aplicacao em ambiente de desenvolvimento, e necessario ter o Node.js instalado na maquina.

1. Clone o repositorio:
```bash
git clone https://github.com/rafelms/portifolio-web.git
```

2. Acesse a pasta do projeto:
```bash
cd "portifolio-web"
```

3. Instale as dependencias:
```bash
npm install
```

4. Inicie o servidor de desenvolvimento:
```bash
npm run dev
```

5. O Vite inicializara o projeto, geralmente disponivel no endereco `http://localhost:5173`.

### Verificacoes de qualidade

```bash
npm run typecheck   # checagem de tipos com TypeScript
npm run lint        # analise estatica com ESLint
```

## Gerando a Versao de Producao

Para compilar a aplicacao visando publicacao em um servidor web, execute:

```bash
npm run build
```

Este comando ira gerar uma pasta chamada `dist/`, contendo o bundle minificado, arquivos CSS processados e recursos estaticos otimizados. O deploy e feito na Vercel (`vercel.json` redireciona as rotas para a SPA).

## Padroes de Design

A interface foi projetada para evadir formatos "genericos", focando em um tom rigorosamente profissional.

* **Tema:** Escuro por padrao, com botao de sol/lua no cabecalho para o tema claro. A escolha fica salva no navegador, e a troca se abre em circulo a partir do botao (`ThemeProvider.jsx`).
* **Paleta de Cores:** Fundo preto (ou branco), texto neutro e um unico acento azul, reservado a botoes, links e selecao. As cores dos dois temas ficam em variaveis no `src/index.css` e sao usadas pelos tokens do Tailwind, com contraste minimo de 4.5:1 para textos.
* **Tipografia:** Inter em todos os textos.
* **Idiomas:** Portugues e Ingles, com troca instantanea e preferencia salva no navegador.
* **Animacoes:** Utilizadas com moderacao, servindo apenas para criar uma experiencia mais imersiva e direcionar a atencao do usuario. Todas respeitam a preferencia de movimento reduzido do sistema (`prefers-reduced-motion`).
* **Responsividade e acessibilidade:** Layout testado em 375, 768, 1024 e 1440 px, com areas de toque de no minimo 44px, foco visivel na navegacao por teclado e textos alternativos nas imagens.

## Licenca e Uso

Projeto desenvolvido de forma autoral para uso como portfolio profissional.
