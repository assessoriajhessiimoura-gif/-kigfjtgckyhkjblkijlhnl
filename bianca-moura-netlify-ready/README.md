# Bianca Moura - Lash Designer

Site profissional responsivo para Bianca Moura, especialista em extensão de cílios.

## Descrição

Site moderno e responsivo desenvolvido com HTML5, CSS3 e JavaScript vanilla, otimizado para SEO e pronto para deploy no GitHub Pages. O site apresenta os serviços de extensão de cílios com design elegante e funcionalidades de agendamento via WhatsApp.

## Características

- **Design Responsivo**: Layout mobile-first que se adapta perfeitamente a todos os dispositivos
- **Otimização SEO**: Meta tags apropriadas para melhor indexação pelos mecanismos de busca
- **Animações Suaves**: Efeitos de balanço e transições elegantes
- **Integração WhatsApp**: Agendamento direto via WhatsApp com mensagem pré-formatada
- **Performance**: Carregamento rápido e otimizado

## Estrutura do Projeto

```
project/
├── index.html          # Página principal com estrutura semântica
├── styles.css          # Estilos CSS com paleta de cores personalizada
├── script.js           # Funcionalidades JavaScript
├── public/
│   └── images/         # Imagens do portfólio
└── README.md           # Documentação do projeto
```

## Paleta de Cores

- **Vinho Elegante** (#5A0B3A): Títulos e destaques
- **Roxo Médio** (#8758B5): Botões e CTAs
- **Lilás Suave** (#C9A7EC): Fundos grandes
- **Lavanda Claro** (#E6D5F7): Cards e blocos
- **Grafite** (#2E2E2E): Texto principal
- **Champanhe Metálico** (#C1A061): Detalhes finos

## Seções do Site

1. **Header**: Navegação fixa com link para Instagram
2. **Início**: Apresentação da profissional e serviços
3. **Serviços**: Catálogo de procedimentos com preços
4. **Manutenção**: Informações sobre manutenção dos serviços
5. **Agendamento**: Formulário de seleção com integração WhatsApp
6. **Footer**: Redes sociais e informações de contato

## Deploy no GitHub Pages

### Passo 1: Preparar o Repositório

1. Crie um repositório no GitHub (ex: `bianca-lash-designer`)
2. Clone o repositório localmente:
   ```bash
   git clone https://github.com/seu-usuario/bianca-lash-designer.git
   ```

### Passo 2: Adicionar os Arquivos

1. Copie todos os arquivos do projeto para a pasta do repositório
2. Adicione os arquivos ao Git:
   ```bash
   git add .
   git commit -m "Initial commit - Site Bianca Moura Lash Designer"
   git push origin main
   ```

### Passo 3: Ativar GitHub Pages

1. Acesse as configurações do repositório no GitHub
2. Vá para a seção **Pages** no menu lateral
3. Em **Source**, selecione a branch `main` e a pasta `/root`
4. Clique em **Save**
5. Aguarde alguns minutos para o deploy

### Passo 4: Acessar o Site

Seu site estará disponível em:
```
https://seu-usuario.github.io/bianca-lash-designer/
```

## Configuração Personalizada

### Atualizar Imagens

Substitua as imagens na pasta `public/images/` mantendo os mesmos nomes ou atualize os caminhos no `index.html`.

### Modificar Serviços

Edite o `index.html` na seção de serviços:
```html
<article class="service-card">
  <h3 class="service-name">Nome do Serviço</h3>
  <p class="service-price">R$ XXX,00</p>
  <button data-service="Nome do Serviço">Escolher</button>
</article>
```

### Alterar WhatsApp

No arquivo `script.js`, modifique o número do WhatsApp:
```javascript
const phoneNumber = '5531991028853'; // Altere para seu número
```

### Personalizar Cores

Edite as variáveis CSS em `styles.css`:
```css
:root {
  --wine: #5A0B3A;
  --purple: #8758B5;
  --lilac: #C9A7EC;
  --lavender: #E6D5F7;
  --graphite: #2E2E2E;
  --champagne: #C1A061;
}
```

## Funcionalidades JavaScript

- **Menu Mobile**: Navegação responsiva com toggle animado
- **Animações de Scroll**: Seções aparecem suavemente ao rolar
- **Efeito Swing**: Cards balançam ao hover/click
- **Seleção de Serviço**: Clique em "Escolher" preenche o formulário
- **Integração WhatsApp**: Formulário redireciona com mensagem formatada

## Otimizações SEO

- Meta tags completas (description, keywords, author)
- Open Graph tags para redes sociais
- Twitter Card tags
- Estrutura semântica HTML5
- Atributos alt em todas as imagens
- URLs amigáveis com âncoras

## Suporte aos Navegadores

- Chrome (última versão)
- Firefox (última versão)
- Safari (última versão)
- Edge (última versão)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Performance

- Imagens otimizadas com lazy loading
- CSS e JavaScript minificados (recomendado para produção)
- Fontes do sistema para carregamento rápido
- Animações CSS com hardware acceleration

## Manutenção

Para atualizar o conteúdo do site:

1. Edite os arquivos localmente
2. Teste as mudanças localmente
3. Commit e push para o GitHub:
   ```bash
   git add .
   git commit -m "Descrição das mudanças"
   git push origin main
   ```
4. As mudanças aparecerão no site em alguns minutos

## Contato

- **Instagram**: [@bianca.cilioss](https://www.instagram.com/bianca.cilioss)
- **WhatsApp**: (31) 9 9102-8853

## Licença

© 2025 Bianca Moura - Lash Designer. Todos os direitos reservados.

---

Desenvolvido com atenção aos detalhes para proporcionar a melhor experiência aos clientes.
