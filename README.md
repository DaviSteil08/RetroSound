# RetroSound

Uma vitrine conceitual de discos e toca-discos, desenhada como uma loja clássica: tons de creme, vinho e madeira, capas em destaque e um vinil que gira lentamente na sala de escuta.

## Demonstração

https://davisteil08.github.io/RetroSound/

## O que você encontra

- Página inicial com seleção de quatro itens e navegação por coleção.
- Páginas de detalhe carregadas a partir do identificador do álbum na URL.
- Layout adaptável a telas grandes e pequenas, com movimento reduzido quando essa preferência está ativa.

Este é um projeto de interface para portfólio. Os preços e produtos são conteúdo demonstrativo; não há carrinho, checkout ou processamento de pedidos.

## Tecnologias

- HTML5, CSS3 e JavaScript.
- Bootstrap 5 para estrutura responsiva e navegação.
- Google Fonts e Font Awesome para tipografia e ícones.

## Executar localmente

Clone o repositório e inicie um servidor estático na pasta do projeto:

```bash
git clone https://github.com/DaviSteil08/RetroSound.git
cd RetroSound
python -m http.server 8000
```

Abra http://localhost:8000. Também é possível abrir `index.html` diretamente, mas o servidor local representa melhor o ambiente publicado.

## Estrutura

- `index.html`: página inicial e acervo.
- `detalhe.html`: página de produto; `product.js` escolhe o álbum pela URL.
- `style.css`: estilos e comportamento responsivo.
- `images/`: capas e imagens do projeto.

## Autor

Davi Steil · [GitHub](https://github.com/DaviSteil08) · [LinkedIn](https://www.linkedin.com/in/davi-steil-8a3026309)
