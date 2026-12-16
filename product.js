const products = {
  'abbey-road': {
    name: 'Abbey Road', artist: 'The Beatles', category: 'ROCK · VINIL CLÁSSICO · 1969', price: 'R$ 199,90', image: 'images/abbey-road.jpg', imageAlt: 'Capa do álbum Abbey Road, dos Beatles', year: '1969', format: 'LP · 33⅓ RPM',
    description: 'O décimo primeiro álbum de estúdio dos Beatles reúne canções que continuam encontrando novos ouvintes. Um daqueles discos feitos para tocar do começo ao fim — e pedir mais uma volta.',
    subtitle: 'The Beatles · Lado A, lado B, para sempre.'
  },
  'kind-of-blue': {
    name: 'Kind of Blue', artist: 'Miles Davis', category: 'JAZZ · VINIL CLÁSSICO · 1959', price: 'R$ 249,90', image: 'images/kind-of-blue.jpg', imageAlt: 'Capa do álbum Kind of Blue, de Miles Davis', year: '1959', format: 'LP · 33⅓ RPM',
    description: 'Um dos títulos essenciais da coleção de jazz da RetroSound. Uma escolha para deixar o disco tocar, acompanhar cada lado e voltar à agulha quando a última faixa terminar.',
    subtitle: 'Miles Davis · Um clássico de jazz para ouvir inteiro.'
  },
  'dark-side': {
    name: 'The Dark Side of the Moon', artist: 'Pink Floyd', category: 'ROCK PROGRESSIVO · 1973', price: 'R$ 229,90', image: 'images/pink-floyd.png', imageAlt: 'Capa do álbum The Dark Side of the Moon, do Pink Floyd', year: '1973', format: 'LP · 33⅓ RPM',
    description: 'Um álbum de rock progressivo que ocupa lugar de destaque no acervo. Escolhido para quem aprecia ouvir um disco como uma experiência completa.',
    subtitle: 'Pink Floyd · Um álbum para ouvir sem pular faixas.'
  },
  'wood-edition': {
    name: 'Wood Edition', artist: 'RetroSound Audio', category: 'AUDIO · EDIÇÃO ESPECIAL', price: 'R$ 1.899,00', image: 'images/vitrola.png', imageAlt: 'Vitrola de madeira RetroSound Wood Edition', year: 'Edição especial', format: 'Vitrola',
    description: 'Um toca-discos de madeira que traz a estética clássica do vinil para o seu espaço. Uma peça em destaque na coleção de áudio RetroSound.',
    subtitle: 'RetroSound Audio · Um lugar à altura dos seus discos.'
  }
};

const item = new URLSearchParams(location.search).get('album') || 'abbey-road';
const product = products[item] || products['abbey-road'];
document.title = `${product.name} — ${product.artist} | RetroSound`;
document.getElementById('breadcrumbProduct').textContent = product.name;
document.getElementById('productImage').src = product.image;
document.getElementById('productImage').alt = product.imageAlt;
document.getElementById('productCategory').innerHTML = `<span></span> ${product.category}`;
document.getElementById('productTitle').textContent = product.name;
document.getElementById('productSubtitle').textContent = product.subtitle;
document.getElementById('productPrice').textContent = product.price;
document.getElementById('productDescription').textContent = product.description;
document.getElementById('productFacts').innerHTML = `<span>FORMATO <b>${product.format}</b></span><span>ARTISTA <b>${product.artist}</b></span><span>ANO <b>${product.year}</b></span>`;
if (item !== 'abbey-road') document.getElementById('trackSection').hidden = true;
