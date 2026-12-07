# Sarah Monteiro | Tattoo Artist

**Portfólio digital autoral · Curadoria de acervo fotográfico · Desenvolvimento web personalizado**

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white) ![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white) ![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black) ![WebP](https://img.shields.io/badge/Imagens-WebP-7148C8?style=flat-square) ![Idiomas](https://img.shields.io/badge/Idiomas-PT%20%7C%20EN%20%7C%20ES-555?style=flat-square)

> Um portfólio que transforma a identidade artística da tatuadora em uma experiência digital, conectando sua arte, sua trajetória e seus futuros clientes.

## Sobre o projeto

Site institucional e portfólio profissional desenvolvido especificamente para **Sarah Monteiro**, tatuadora com foco em tatuagens coloridas e arte autoral.

O projeto nasceu da necessidade de reunir, organizar e apresentar um amplo acervo de trabalhos, facilitar a descoberta de estilos, divulgar a agenda profissional e simplificar o processo de solicitação de orçamentos. A disponibilidade em português, inglês e espanhol amplia o acesso de clientes nacionais e internacionais.

Mais do que a implementação de uma interface, o trabalho envolveu a recuperação de conteúdos, seleção e tratamento de fotografias, classificação de tatuagens, organização da informação e desenvolvimento de funcionalidades alinhadas à rotina da profissional.

**Não é um template genérico:** a solução foi estruturada a partir das necessidades da cliente, de seu acervo e de sua identidade visual.

## Projeto em números

| Indicador | Quantidade |
| --- | ---: |
| Fotografias catalogadas na galeria | 621 |
| Categorias principais de tatuagens | 22 |
| Idiomas | 3 |
| Páginas principais por idioma | 4 |
| Páginas principais no total | 12 |
| Lote de carregamento da galeria | 30 imagens |

## Processo de desenvolvimento

### 1. Levantamento de necessidades

- Identificação dos objetivos profissionais da cliente e das necessidades de comunicação com seu público.
- Definição das páginas, funcionalidades, canais de contato e informações relevantes para solicitar uma tatuagem.
- Planejamento da navegação e da apresentação do portfólio em três idiomas.

### 2. Recuperação e curadoria do acervo

- Resgate e reunião das fotografias dos trabalhos realizados pela profissional.
- Seleção das imagens e organização do material para apresentação no site.
- Tratamento e preparação visual das fotografias para publicação digital.
- Padronização dos nomes dos arquivos e conversão para WebP, buscando reduzir o peso das imagens sem comprometer sua apresentação.
- Preservação das proporções originais das fotografias na galeria.

### 3. Catalogação e arquitetura da informação

Cada fotografia recebeu informações descritivas para permitir uma navegação orientada por interesses, e não apenas uma sequência de imagens.

A catalogação contempla tema, técnica ou estilo, descrição, categorias associadas, palavras-chave e proporção da imagem. Uma tatuagem pode pertencer a múltiplas categorias, tornando a busca mais flexível.

As categorias principais são: Praia, Coloridos, Delicados, Ilustrativos, Flores, Animais, Blackwork, Desenhos animados, Homenagens, Traços e sombras, Textos, Blackwork e cor, Mulher, Místicos, Mar, Mandalas, Traços finos, Cultura, Símbolos, Viagem, Objetos e Conexões.

### 4. Identidade visual e experiência do usuário

A interface foi desenvolvida com fundo escuro, contrastes e detalhes em azul, violeta e rosa, valorizando as cores das tatuagens. A navegação, os cartões, os botões e os componentes foram planejados para manter consistência visual entre as páginas e idiomas.

### 5. Implementação e otimização

Desenvolvimento em HTML semântico, CSS e JavaScript puro, com componentes compartilhados, organização responsiva e carregamento progressivo do acervo. A estrutura estática reduz a complexidade de manutenção e dispensa um backend próprio para as funcionalidades atuais.

## Funcionalidades

| Página ou componente | Recursos |
| --- | --- |
| Home | Apresentação da artista, destaques do portfólio, acesso direto às categorias e chamadas para orçamento. |
| Sobre mim | Apresentação da identidade artística, processo criativo, estilo e convite ao contato. |
| Galeria | 621 fotografias, filtros por categoria, pesquisa textual, layout masonry e carregamento progressivo. |
| Contato | Formulário com dados do cliente, tema, estilo, local do corpo, tamanho, referências e preferências de agendamento. |
| Agenda | Modal com datas e locais de atendimento e acesso à solicitação de orçamento. |
| Internacionalização | Páginas em português, inglês e espanhol, com seletor de idioma. |
| Privacidade | Modais de Política de Privacidade e Termos de Uso, aviso de cookies e gerenciamento de preferências no rodapé. |

### Galeria inteligente

A galeria utiliza atributos `data-*` para armazenar metadados e relacionar cada fotografia a diferentes categorias. A pesquisa consulta o acervo catalogado, inclusive os registros que ainda não foram exibidos.

O carregamento inicial é limitado a 30 imagens, com novos lotes disponibilizados pelo botão **Carregar mais tatuagens**. As imagens utilizam `data-src` para adiar a definição da fonte até que sejam necessárias, além de carregamento nativo tardio (`loading="lazy"`).

O layout masonry acomoda fotografias quadradas e verticais sem impor recortes. A marca-d'água discreta e as restrições de arraste e menu de contexto desestimulam a cópia casual, mas não impedem tecnicamente a reprodução das imagens.

### Solicitação de orçamento via WhatsApp

O formulário organiza as informações necessárias para o atendimento e prepara a solicitação para envio pelo WhatsApp da profissional. O visitante confirma o envio na plataforma externa. Não há pagamento ou confirmação automática de agendamento pelo site.

### Privacidade e preferências

O visitante pode aceitar, rejeitar ou gerenciar cookies opcionais. A escolha é registrada no armazenamento local do navegador, com validade configurada de 180 dias, e pode ser alterada pelo rodapé. O aviso inicial é independente do ícone flutuante, que permanece oculto.

O mecanismo de preferências não bloqueia automaticamente serviços externos: novas ferramentas de análise ou publicidade devem ser integradas ao consentimento antes de sua utilização.

## Tecnologias e arquitetura

| Tecnologia | Aplicação |
| --- | --- |
| HTML5 | Estrutura semântica, conteúdo e formulários. |
| CSS3 | Identidade visual, componentes, Grid, Flexbox, masonry por colunas e responsividade. |
| JavaScript (Vanilla JS) | Menu, filtros, pesquisa, carregamento progressivo, modais e integração com WhatsApp. |
| WebP | Preparação de imagens para publicação web. |
| LocalStorage | Persistência das preferências de privacidade. |
| VS Code | Ambiente de desenvolvimento. |

O projeto não depende de frameworks JavaScript, bibliotecas de interface ou etapas de compilação para sua execução estática.

## Estrutura principal

```text
sarah-tattoo/
├── index.html
├── README.md
├── assets/
│   ├── css/
│   │   ├── styles.css
│   │   └── responsive.css
│   ├── js/
│   │   └── main.js
│   └── images/
├── pages/
│   ├── sobre.html
│   ├── tatuagem.html
│   └── contato.html
├── en/
│   ├── index.html
│   └── pages/
│       ├── about.html
│       ├── tattoos.html
│       └── contact.html
└── es/
    ├── index.html
    └── pages/
        ├── about.html
        ├── tatuage.html
        └── hable.html
```

As três versões compartilham os arquivos de estilo, scripts e imagens, evitando a duplicação do acervo fotográfico. A estrutura acima representa as páginas principais desenvolvidas; arquivos auxiliares podem existir no repositório.

## Execução local

### Pré-requisitos

- Visual Studio Code.
- Navegador moderno.
- Extensão Live Server ou outro servidor HTTP local.

### Com Live Server

1. Abra a pasta raiz do projeto no VS Code.
2. Instale a extensão Live Server, caso necessário.
3. Clique com o botão direito em `index.html` e selecione **Open with Live Server**.
4. Navegue pelas páginas e utilize o seletor de idiomas.

Não é necessário executar `npm install` ou realizar um build.

## Responsividade e acessibilidade

O arquivo `responsive.css` concentra os ajustes para monitores, notebooks, tablets e celulares. A galeria utiliza de duas a seis colunas conforme a largura da tela. O menu mobile, os formulários, os cartões e os modais possuem regras específicas para telas menores.

O projeto adota recursos como HTML semântico, atributos de idioma, textos alternativos, rótulos de formulário, estados ARIA, indicadores de foco e respeito à preferência de movimento reduzido. Esses recursos não substituem uma auditoria de acessibilidade.

## Manutenção e publicação

- Atualizar datas e locais de atendimento na agenda dos três idiomas.
- Catalogar novas fotografias e manter os identificadores de categorias consistentes entre as versões.
- Revisar traduções, textos institucionais e links entre as páginas.
- Configurar domínio, URLs canônicas, `hreflang`, favicon e metadados de compartilhamento definitivos.
- Confirmar a Política de Privacidade conforme o tratamento efetivo de dados e os serviços utilizados.
- Validar HTML e CSS, testar navegação por teclado, contraste, leitores de tela, formulários, filtros e responsividade nas 12 páginas.
- Avaliar desempenho com Lighthouse ou ferramentas equivalentes após a publicação.

A arquitetura permite hospedagem estática. Os testes integrados, a validação final e a confirmação do ambiente de produção devem ser realizados antes da publicação definitiva.

## Direitos autorais e créditos

**Identidade artística e portfólio:** Sarah Monteiro.

As fotografias, tatuagens, desenhos autorais e demais materiais artísticos estão sujeitos aos direitos de seus respectivos titulares. A disponibilização do código do site não implica autorização para reutilizar o acervo fotográfico, a marca ou a identidade visual da profissional.

---

**Sarah Monteiro | Tattoo Artist**

*Seu corpo. Sua história. Minha arte.*
