# Distribuidora Erick — Gás e Água

Landing page de conversão, responsiva e em português brasileiro, para a
**Distribuidora Erick — Gás e Água** (Triângulo, Chorozinho-CE).

Site estático (HTML, CSS e JavaScript puros) — rápido, simples de hospedar e
fácil de editar. Todo o foco da página é levar o visitante a falar com a
equipe pelo WhatsApp.

## Como visualizar

```bash
# qualquer servidor estático serve, por exemplo:
python3 -m http.server 8000
# depois abra http://localhost:8000
```

## Estrutura

```
index.html          # página completa (todo o conteúdo em pt-BR)
css/styles.css      # estilo, layout responsivo e identidade visual
js/main.js          # menu mobile, mensagens do WhatsApp e formulário de pedido
assets/
  logo-distribuidora-erick.png   # cartaz oficial da marca (usado na seção Sobre)
  logo-marca.png                 # recorte da logo (cabeçalho e rodapé)
  flame.png / favicon-64.png / apple-touch-icon.png
  hero-gas-agua.jpg              # imagem representativa do destaque
  produto-gas.jpg                # imagem representativa da categoria Gás
  produto-agua.jpg               # imagem representativa da categoria Água
  fonts/                         # fontes auto-hospedadas (Inter + Pacifico)
```

## Identidade visual

Cores extraídas da logo oficial:

| Cor      | Hex        | Uso principal                    |
| -------- | ---------- | -------------------------------- |
| Azul     | `#00549C`  | títulos, botões, seção de contato |
| Azul escuro | `#003D73` / `#052F55` | barra superior, CTA, rodapé |
| Laranja  | `#F0A800`  | botões de ação, destaques, slogan |
| Branco   | `#FFFFFF`  | fundos                           |

Slogan oficial da marca: **“Ligou, chegou!!!”** (sem prometer prazo de entrega).

## Como editar

### Números de WhatsApp

Há dois números usados em vários botões. Eles aparecem como
`https://wa.me/5585991258311` e `https://wa.me/5585996122724` em `index.html`
(basta trocar os dígitos, mantendo o formato `55` + DDD + número).

As mensagens pré-preenchidas ficam no atributo `data-msg` de cada link e são
aplicadas pelo `js/main.js`.

### Fotos e vídeos (seção “Conheça a Distribuidora Erick”)

A galeria está preenchida com **fotos ilustrativas** (geradas para demonstrar
a página), porque não foi possível acessar o Instagram desta máquina.
Para publicar o material real:

1. Coloque os arquivos reais em `assets/` (ex.: `assets/galeria/foto-1.jpg`).
2. Troque o `src` da imagem correspondente em `index.html` e atualize o `alt`:

   ```html
   <img src="assets/galeria/foto-1.jpg" alt="Descrição da foto" loading="lazy">
   ```

3. Para Reels/vídeos, cole o embed oficial do Instagram
   (`blockquote.instagram-media`) — ele **não inicia com som** automaticamente.
   O card “Vídeos e Reels” já linka para o perfil oficial.

As instruções também estão comentadas no próprio `index.html`.
Não substitua por imagens de outras empresas.

### Produtos

As categorias confirmadas são **Gás** e **Água**. Não adicione marcas, preços,
descontos ou condições sem confirmação da equipe. Se quiser usar o título
“Produtos mais pedidos”, só depois que essa informação for confirmada.

### Perguntas frequentes

Sempre que não houver informação confirmada, a resposta oficial é:
**“Fale com a equipe pelo WhatsApp para consultar.”**

## Regras de conteúdo

- Não inventar preços, marcas, produtos, disponibilidade, prazos, taxas,
  horários ou áreas atendidas.
- Todo o conteúdo em português brasileiro.
- Botões de WhatsApp visíveis e funcionais em diferentes partes da página.
- Acessibilidade: navegação por teclado, contraste adequado, `alt` nas imagens
  e respeito a `prefers-reduced-motion`.

## Publicação

É um site estático: funciona em qualquer hospedagem (Vercel, Netlify, GitHub
Pages, servidor próprio). Basta publicar a pasta do projeto como está.
