(function () {
'use strict';
document.documentElement.classList.add('js');
var WA = '559481344055';
var $ = function (s, r) { return (r || document).querySelector(s); };
var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
var money = function (v) { return v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' }); };
var waLink = function (t) { return 'https://wa.me/' + WA + '?text=' + encodeURIComponent(t); };
var PONTO = [
{ label: 'Mal passado', color: '#c0392b' },
{ label: 'Ao ponto', color: '#e08a7a' },
{ label: 'Bem passado', color: '#7a4a2b' }
];
var MOLHO = [
{ label: 'Maionese verde', color: '#4f8a3d' },
{ label: 'Molho especial', color: '#f5a623' },
{ label: 'Ketchup (4 sachês)', color: '#c0392b' },
{ label: 'Nenhum', color: '#c9c9cf' }
];
var ADICIONAIS = [
{ label: 'Bacon', price: 6 },
{ label: 'Carne 160g + muçarela', price: 12 },
{ label: 'Cebola caramelizada', price: 4 },
{ label: 'Muçarela', price: 5 },
{ label: 'Picles de pepino', price: 3 },
{ label: 'Tomate', price: 2 },
{ label: 'Cream cheese', price: 5 },
{ label: 'Frango 160g + muçarela', price: 11 },
{ label: 'Abacaxi grelhado', price: 3 },
{ label: 'Queijo coalho', price: 7 },
{ label: 'Creme de cheddar', price: 5 },
{ label: 'Ovo', price: 3 },
{ label: 'Alface', price: 2 },
{ label: 'Cebola roxa', price: 2 },
{ label: 'Banana grelhada', price: 4 },
{ label: 'Geleia de pimenta', price: 4 },
{ label: 'Anéis de cebola empanada', price: 5 },
{ label: 'Molho extra: maionese verde (30 ml)', price: 3 },
{ label: 'Molho extra: molho especial (30 ml)', price: 3 },
{ label: 'Molho extra: ketchup (4 sachês)', price: 3 },
{ label: 'Molho extra: geleia de pimenta (30 ml)', price: 4 }
];
var TAMANHO_BATATA = [
{ label: 'P · 150 g', color: '#f5a623', price: 12 },
{ label: 'M · 250 g', color: '#e08a24', price: 17.9 },
{ label: 'G · 450 g', color: '#c0392b', price: 27.9 }
];
var TAMANHO_BATATA_CHEEDAR = [
{ label: 'P · 150 g', color: '#f5a623', price: 22.9 },
{ label: 'M · 250 g', color: '#e08a24', price: 27.9 },
{ label: 'G · 450 g', color: '#c0392b', price: 37.9 }
];
var SABOR_SUCO = [
{ label: 'Acerola', color: '#d94b4b' },
{ label: 'Goiaba', color: '#e06a8a' },
{ label: 'Cajá', color: '#f0b429' },
{ label: 'Cupuaçu', color: '#8a6a3d' }
];
var SABOR_REFRI = [
{ label: 'Cola', color: '#3a1f14' },
{ label: 'Guaraná', color: '#e0a800' },
{ label: 'Laranja', color: '#f08a24' }
];
var SABOR_KAPO = [
{ label: 'Uva', color: '#6b3fa0' },
{ label: 'Maracujá', color: '#f0c419' },
{ label: 'Pêssego', color: '#f08a6a' }
];
var AGUA = [
{ label: 'Gelada', color: '#4aa3df' },
{ label: 'Natural', color: '#c9c9cf' }
];
var TAMANHO_ACAI = [
{ label: '300 ml', color: '#6b3fa0' },
{ label: '500 ml', color: '#3d1f5c' }
];
var PRODUCTS = [
{
id: 'combo-agridoce', name: 'Combo Agridoce', cat: 'combos', catLabel: 'Combo', tag: 'Para 2',
price: 99, old: 0, img: 'img/cut/b15.png', badge: '',
desc: '02 burgers (Texas, Cheese ou Caramelo), 01 batata M e 01 refrigerante 1L.',
specs: ['2 burgers', 'Batata M', 'Refri 1L'],
optName: 'Molho', opts: MOLHO
},
{
id: 'combo-bbb', name: 'Combo BBB', cat: 'combos', catLabel: 'Combo', tag: 'Para 2',
price: 92, old: 0, img: 'img/cut/b2.png', badge: '',
desc: '02 Mec Salada, 01 batata M e 01 refrigerante 1L.',
specs: ['2 Mec Salada', 'Batata M', 'Refri 1L'],
optName: 'Molho', opts: MOLHO
},
{
id: 'combo-familia', name: 'Combo Família', cat: 'combos', catLabel: 'Combo', tag: 'Para 4',
price: 149, old: 0, img: 'img/cut/b3.png', badge: 'Mais pedido',
desc: '04 X-Burguer, 01 batata G e 01 refrigerante 2L.',
specs: ['4 X-Burguer', 'Batata G', 'Refri 2L'],
optName: 'Molho', opts: MOLHO
},
{
id: 'combo-pao-carne', name: 'Combo Pão com Carne', cat: 'combos', catLabel: 'Combo', tag: 'Para 3',
price: 129, old: 0, img: 'img/cut/b4.png', badge: '',
desc: '03 PCQ, 01 batata e 01 refrigerante 2L.',
specs: ['3 PCQ', 'Batata', 'Refri 2L'],
optName: 'Molho', opts: MOLHO
},
{
id: 'combo-kids', name: 'Combo Kids Burguer', cat: 'combos', catLabel: 'Combo', tag: 'Kids',
price: 39.9, old: 0, img: 'img/cut/b5.png', badge: '',
desc: 'Pão brioche, blend 90g de carne, muçarela e molho especial, suco Kapó de uva e batata P.',
specs: ['Blend 90 g', 'Suco Kapó de uva', 'Batata P'],
optName: 'Molho', opts: MOLHO
},
{
id: 'combo-individual', name: 'Monte seu combo individual', cat: 'combos', catLabel: 'Combo', tag: 'Individual',
price: 47.8, old: 0, img: 'img/cut/b6.png', badge: '',
desc: 'Escolha seu burguer e adicione refri lata + batata por apenas R$ 15,90.',
specs: ['Burguer à escolha', 'Refri lata', 'Batata'],
optName: 'Molho', opts: MOLHO
},
{
id: 'mec-brabo', name: 'Mec Brabo', cat: 'carne160', catLabel: 'Burger', tag: 'Assinatura',
price: 41.9, old: 0, img: 'img/cut/b2.png', badge: 'Mais pedido',
desc: 'Pão brioche, carne 160g, queijo muçarela, geleia de pimenta, queijo coalho, onion rings e molho especial.',
specs: ['Carne 160 g', 'Queijo coalho e onion rings', 'Geleia de pimenta'],
optName: 'Ponto', opts: PONTO
},
{
id: 'pcq', name: 'PCQ', cat: 'carne160', catLabel: 'Burger', tag: 'Clássico',
price: 32.9, old: 0, img: 'img/cut/b5.png', badge: '',
desc: 'Pão brioche, carne 160g, queijo muçarela e molho especial.',
specs: ['Carne 160 g', 'Muçarela', 'Molho especial'],
optName: 'Ponto', opts: PONTO
},
{
id: 'mec-salada', name: 'Mec Salada', cat: 'carne160', catLabel: 'Burger', tag: 'Leve',
price: 35.9, old: 0, img: 'img/cut/b4.png', badge: '',
desc: 'Pão brioche, carne 160g, queijo muçarela, alface, tomate, cebola e molho especial.',
specs: ['Carne 160 g', 'Alface e tomate', 'Molho especial'],
optName: 'Ponto', opts: PONTO
},
{
id: 'tropical', name: 'Tropical', cat: 'carne160', catLabel: 'Burger', tag: 'Agridoce',
price: 38.9, old: 0, img: 'img/cut/b6.png', badge: '',
desc: 'Pão brioche, carne 160g, queijo muçarela, queijo coalho, abacaxi grelhado e molho especial.',
specs: ['Carne 160 g', 'Queijo coalho', 'Abacaxi grelhado'],
optName: 'Ponto', opts: PONTO
},
{
id: 'big-mec', name: 'Big Mec', cat: 'carne160', catLabel: 'Burger', tag: 'Duplo',
price: 48.9, old: 0, img: 'img/cut/b2.png', badge: 'Mais pedido',
desc: 'Pão brioche, 02 carnes 160g, creme de cheddar, queijo muçarela, bacon, cebola caramelizada e molho especial.',
specs: ['2 carnes de 160 g', 'Cheddar e bacon', 'Cebola caramelizada'],
optName: 'Ponto', opts: PONTO
},
{
id: 'bacon-b', name: 'Bacon B', cat: 'carne160', catLabel: 'Burger', tag: 'Bacon',
price: 35.9, old: 0, img: 'img/cut/b7.png', badge: '',
desc: 'Pão brioche, carne 160g, queijo muçarela, bacon e molho especial.',
specs: ['Carne 160 g', 'Bacon', 'Muçarela'],
optName: 'Ponto', opts: PONTO
},
{
id: 'caramelo', name: 'Caramelo', cat: 'carne160', catLabel: 'Burger', tag: 'Agridoce',
price: 38.9, old: 0, img: 'img/cut/b8.png', badge: '',
desc: 'Pão brioche, carne 160g, queijo muçarela, bacon, cebola caramelizada e molho especial.',
specs: ['Carne 160 g', 'Bacon', 'Cebola caramelizada'],
optName: 'Ponto', opts: PONTO
},
{
id: 'texas', name: 'Texas', cat: 'carne160', catLabel: 'Burger', tag: 'Cheddar',
price: 38.9, old: 0, img: 'img/cut/b9.png', badge: '',
desc: 'Pão brioche, carne 160g, creme de cheddar, bacon, cebola caramelizada e molho especial.',
specs: ['Carne 160 g', 'Creme de cheddar', 'Bacon'],
optName: 'Ponto', opts: PONTO
},
{
id: 'chesse', name: 'Chesse', cat: 'carne160', catLabel: 'Burger', tag: 'Cremoso',
price: 38.9, old: 0, img: 'img/cut/b10.png', badge: '',
desc: 'Pão brioche, carne 160g, cream cheese, bacon, cebola caramelizada e molho especial.',
specs: ['Carne 160 g', 'Cream cheese', 'Bacon'],
optName: 'Ponto', opts: PONTO
},
{
id: 'x-mec', name: 'X-Mec', cat: 'carne160', catLabel: 'Burger', tag: 'Completo',
price: 40.9, old: 0, img: 'img/cut/b11.png', badge: '',
desc: 'Pão brioche, carne 160g, queijo muçarela, bacon, alface, cebola, tomate, picles e molho especial.',
specs: ['Carne 160 g', 'Bacon e picles', 'Alface e tomate'],
optName: 'Ponto', opts: PONTO
},
{
id: 'club', name: 'Club', cat: 'carne90', catLabel: 'Burger', tag: '90 g',
price: 29.9, old: 0, img: 'img/cut/b12.png', badge: '',
desc: 'Pão brioche, carne 90g, queijo muçarela e molho especial.',
specs: ['Carne 90 g', 'Muçarela', 'Molho especial'],
optName: 'Ponto', opts: PONTO
},
{
id: 'x-burguer', name: 'X-Burguer', cat: 'carne90', catLabel: 'Burger', tag: '90 g',
price: 31.9, old: 0, img: 'img/cut/b13.png', badge: '',
desc: 'Pão brioche, carne 90g, queijo muçarela, alface, tomate e molho especial.',
specs: ['Carne 90 g', 'Alface e tomate', 'Molho especial'],
optName: 'Ponto', opts: PONTO
},
{
id: 'mec-frango', name: 'Mec Frango', cat: 'frango', catLabel: 'Frango', tag: '160 g',
price: 34.9, old: 0, img: 'img/cut/b3.png', badge: '',
desc: 'Pão brioche, blend 160g de frango, alface, tomate, cebola roxa e molho especial.',
specs: ['Frango 160 g', 'Cebola roxa', 'Molho especial'],
optName: 'Ponto', opts: PONTO
},
{
id: 'x-frango', name: 'X-Frango', cat: 'frango', catLabel: 'Frango', tag: 'Completo',
price: 38.9, old: 0, img: 'img/cut/b14.png', badge: '',
desc: 'Pão brioche, blend de frango 160g, queijo muçarela, bacon, alface, cebola roxa, tomate, picles e molho especial.',
specs: ['Frango 160 g', 'Bacon e picles', 'Muçarela'],
optName: 'Ponto', opts: PONTO
},
{
id: 'salada-frango', name: 'Salada com Frango', cat: 'saladas', catLabel: 'Salada', tag: 'Leve',
price: 38.9, old: 0, img: 'img/cut/b6.png', badge: '',
desc: 'Blend de frango 160g, muçarela, alface, tomate, cebola roxa, picles e molho billy jack.',
specs: ['Frango 160 g', 'Alface e tomate', 'Molho billy jack'],
optName: 'Molho', opts: MOLHO
},
{
id: 'salada-carne', name: 'Salada com Carne', cat: 'saladas', catLabel: 'Salada', tag: 'Leve',
price: 38.9, old: 0, img: 'img/cut/b4.png', badge: '',
desc: 'Blend de carne 160g, muçarela, alface, tomate, cebola roxa, picles e molho billy jack.',
specs: ['Carne 160 g', 'Alface e tomate', 'Molho billy jack'],
optName: 'Molho', opts: MOLHO
},
{
id: 'batata-simples', name: 'Porção simples', cat: 'fritas', catLabel: 'Fritas', tag: 'P, M ou G',
price: 12, old: 0, img: 'img/cut/f1.png', badge: '',
desc: 'Batata frita leve, sequinha e crocante. Escolha o tamanho e o molho.',
specs: ['P 150 g', 'M 250 g', 'G 450 g'],
groups: [
{ name: 'Tamanho', opts: TAMANHO_BATATA, abs: true },
{ name: 'Molho', opts: MOLHO }
]
},
{
id: 'batata-cheddar', name: 'Batata com bacon e cheddar', cat: 'fritas', catLabel: 'Fritas', tag: 'P, M ou G',
price: 22.9, old: 0, img: 'img/cut/f4.png', badge: 'Mais pedido',
desc: 'Batata frita coberta com cheddar cremoso e bacon em cubos. Escolha o tamanho e o molho.',
specs: ['Cheddar cremoso', 'Bacon em cubos', 'Molho grátis'],
groups: [
{ name: 'Tamanho', opts: TAMANHO_BATATA_CHEEDAR, abs: true },
{ name: 'Molho', opts: MOLHO }
]
},
{
id: 'acai-chocomix', name: 'Açaí ChocoMix', cat: 'acai', catLabel: 'Açaí', tag: 'Doce',
price: 19.9, old: 0, img: 'img/cut/j1.png', badge: '',
desc: 'Açaí com chantilly, disquete de chocolate e leite condensado no topo.',
specs: ['Chantilly', 'Disquete de chocolate', 'Leite condensado'],
optName: 'Tamanho', opts: TAMANHO_ACAI
},
{
id: 'acai-tropical', name: 'Açaí Tropical', cat: 'acai', catLabel: 'Açaí', tag: 'Frutas',
price: 19.9, old: 0, img: 'img/cut/j1.png', badge: '',
desc: 'Açaí com chantilly, frutas e leite condensado no topo.',
specs: ['Chantilly', 'Frutas', 'Leite condensado'],
optName: 'Tamanho', opts: TAMANHO_ACAI
},
{
id: 'suco', name: 'Suco natural', cat: 'bebidas', catLabel: 'Bebida', tag: 'Na hora',
price: 10, old: 0, img: 'img/cut/j1.png', badge: '',
desc: 'Suco natural batido na hora. Escolha o sabor: acerola, goiaba, cajá ou cupuaçu.',
specs: ['300 ml', 'Batido na hora', '4 sabores'],
optName: 'Sabor', opts: SABOR_SUCO
},
{
id: 'refri-lata', name: 'Refrigerante lata', cat: 'bebidas', catLabel: 'Bebida', tag: '350 ml',
price: 7, old: 0, img: 'img/cut/d2.png', badge: '',
desc: 'Lata de 350 ml, bem gelada.',
specs: ['350 ml', 'Gelado'],
optName: 'Sabor', opts: SABOR_REFRI
},
{
id: 'refri-1l', name: 'Refrigerante 1L', cat: 'bebidas', catLabel: 'Bebida', tag: '1 litro',
price: 13, old: 0, img: 'img/cut/d3.png', badge: '',
desc: 'Garrafa de 1 litro, bem gelada.',
specs: ['1 litro', 'Gelado'],
optName: 'Sabor', opts: SABOR_REFRI
},
{
id: 'refri-2l', name: 'Refrigerante 2L', cat: 'bebidas', catLabel: 'Bebida', tag: '2 litros',
price: 17, old: 0, img: 'img/cut/d3.png', badge: '',
desc: 'Garrafa de 2 litros, bem gelada.',
specs: ['2 litros', 'Gelado'],
optName: 'Sabor', opts: SABOR_REFRI
},
{
id: 'suco-kapo', name: 'Suco Kapó', cat: 'bebidas', catLabel: 'Bebida', tag: '200 ml',
price: 4, old: 0, img: 'img/cut/j1.png', badge: '',
desc: 'Suco de caixinha de 200 ml, em vários sabores.',
specs: ['200 ml', 'Vários sabores'],
optName: 'Sabor', opts: SABOR_KAPO
},
{
id: 'agua', name: 'Água mineral', cat: 'bebidas', catLabel: 'Bebida', tag: '500 ml',
price: 4, old: 0, img: 'img/cut/w1.png', badge: '',
desc: 'Garrafa de 500 ml, sem gás.',
specs: ['500 ml', 'Sem gás'],
optName: 'Opção', opts: AGUA
},
{
id: 'agua-gas', name: 'Água com gás', cat: 'bebidas', catLabel: 'Bebida', tag: '500 ml',
price: 5, old: 0, img: 'img/cut/w1.png', badge: '',
desc: 'Garrafa de 500 ml, com gás.',
specs: ['500 ml', 'Com gás'],
optName: 'Opção', opts: AGUA
}
];
var HERO = [
{
id: 'big-mec', l1: 'Big', l2: 'Mec', color: 'Hambúrguer artesanal na brasa',
img: 'img/cut/b2.png', sub: 'Carne 160 g',
desc: 'Duas carnes de 160 g, creme de cheddar, muçarela, bacon e cebola caramelizada no pão brioche. Feito na brasa, na hora.',
sizes: [{ label: '160g', price: 48.9 }],
def: 0, status: 'Ter a Dom · 19h às 23h', stack: 'big-mec'
},
{
id: 'mec-brabo', l1: 'Mec', l2: 'Brabo', color: 'Geleia de pimenta e onion rings',
img: 'img/cut/b2.png', sub: 'Carne 160 g',
desc: 'Carne de 160 g, muçarela, queijo coalho, geleia de pimenta, onion rings e molho especial no pão brioche.',
sizes: [{ label: '160g', price: 41.9 }],
def: 0, status: 'Ter a Dom · 19h às 23h', stack: 'mec-brabo'
},
{
id: 'mec-frango', l1: 'Mec', l2: 'Frango', color: 'Blend de frango na brasa',
img: 'img/cut/b3.png', sub: 'Frango 160 g',
desc: 'Blend de frango de 160 g, alface, tomate, cebola roxa e molho especial no pão brioche.',
sizes: [{ label: '160g', price: 34.9 }],
def: 0, status: 'Ter a Dom · 19h às 23h', stack: 'mec-frango'
},
{
id: 'batata-cheddar', l1: 'Batata', l2: 'Cheddar', color: 'Cheddar cremoso e bacon em cubos',
img: 'img/cut/f4.png', sub: 'P, M ou G',
desc: 'Batata frita coberta com cheddar cremoso e bacon em cubos. Escolha o tamanho e o molho.',
sizes: [{ label: 'P', price: 22.9 }, { label: 'M', price: 27.9 }, { label: 'G', price: 37.9 }],
def: 1, status: 'Ter a Dom · 19h às 23h', stack: 'batata-cheddar'
},
{
id: 'combo-familia', l1: 'Combo', l2: 'Família', color: 'Para 4 pessoas',
img: 'img/cut/b3.png', sub: '4 X-Burguer',
desc: 'Quatro X-Burguer, batata grande e refrigerante de 2 litros. Serve até 4 pessoas.',
sizes: [{ label: '4 pessoas', price: 149 }],
def: 0, status: 'Ter a Dom · 19h às 23h', stack: 'combo-familia'
}
];
var CATS = [
{ id: 'todos', label: 'Todos' },
{ id: 'combos', label: 'Combos' },
{ id: 'carne160', label: 'Burgers 160g' },
{ id: 'carne90', label: 'Burgers 90g' },
{ id: 'frango', label: 'Frango' },
{ id: 'saladas', label: 'Saladas' },
{ id: 'fritas', label: 'Fritas' },
{ id: 'acai', label: 'Açaí' },
{ id: 'bebidas', label: 'Bebidas' }
];
var byId = {};
PRODUCTS.forEach(function (p) {
if (p.cat === 'combos') {
p.groups = [
{ name: 'Ponto', opts: PONTO },
{ name: 'Molho', opts: MOLHO }
];
}
if (!p.groups) {
if (p.cat === 'carne160' || p.cat === 'carne90' || p.cat === 'frango') {
var adds = ADICIONAIS.slice();
if (p.id === 'mec-brabo') adds.push({ label: 'Molho extra: billy jack (30 ml)', price: 4 });
p.groups = [
{ name: 'Ponto', opts: PONTO },
{ name: 'Molho', opts: MOLHO },
{ name: 'Adicionais', opts: adds, multi: true }
];
} else {
p.groups = [{ name: p.optName, opts: p.opts }];
}
}
byId[p.id] = p;
});
var cart = [];
try { cart = JSON.parse(localStorage.getItem('mec-cart') || '[]') || []; } catch (e) { cart = []; }
function saveCart() {
try { localStorage.setItem('mec-cart', JSON.stringify(cart)); } catch (e) {}
}
function cartCount() { return cart.reduce(function (a, i) { return a + i.qty; }, 0); }
function cartTotal() { return cart.reduce(function (a, i) { return a + i.price * i.qty; }, 0); }
var selState = {};
var openAdd = {};
function selOf(p) {
if (!selState[p.id]) {
selState[p.id] = p.groups.map(function (g) { return g.multi ? [] : [0]; });
}
return selState[p.id];
}
function priceFor(p, sel) {
var total = p.price;
p.groups.forEach(function (g, gi) {
var s = sel[gi] || [];
if (g.abs) { total = g.opts[s.length ? s[0] : 0].price; }
else { s.forEach(function (i) { total += (g.opts[i].price || 0); }); }
});
return total;
}
function optLabel(p, sel) {
var parts = [];
p.groups.forEach(function (g, gi) {
var s = sel[gi] || [];
if (!s.length) return;
if (g.multi) parts.push(s.map(function (i) { return g.opts[i].label; }).join(', '));
else parts.push(g.opts[s[0]].label);
});
return parts.join(' · ');
}
function addToCart(id, sel, qty) {
var p = byId[id];
if (!p) return;
sel = sel || selOf(p);
var opt = optLabel(p, sel);
var price = priceFor(p, sel);
var key = id + '|' + opt;
var found = cart.filter(function (i) { return i.key === key; })[0];
if (found) found.qty += (qty || 1);
else cart.push({ key: key, id: id, name: p.name, img: p.img, price: price, opt: opt, qty: qty || 1 });
saveCart();
renderCart();
toast(p.name + ' no carrinho');
bumpCart();
}
function addHeroToCart() {
var s = HERO[hi];
var z = s.sizes[si];
var key = s.id + '|' + z.label;
var found = cart.filter(function (i) { return i.key === key; })[0];
if (found) found.qty += 1;
else cart.push({ key: key, id: s.id, name: s.l1 + ' ' + s.l2, img: s.img, price: z.price, opt: z.label, qty: 1 });
saveCart();
renderCart();
toast(s.l1 + ' ' + s.l2 + ' (' + z.label + ') no carrinho');
bumpCart();
openCart();
}
function setQty(key, delta) {
var it = cart.filter(function (i) { return i.key === key; })[0];
if (!it) return;
it.qty += delta;
if (it.qty <= 0) cart = cart.filter(function (i) { return i.key !== key; });
saveCart();
renderCart();
}
function removeItem(key) {
cart = cart.filter(function (i) { return i.key !== key; });
saveCart();
renderCart();
}
function renderCart() {
var n = cartCount();
$$('.badge-count').forEach(function (b) { b.textContent = n; b.hidden = n === 0; });
var head = $('.cd__head small');
if (head) head.textContent = n;
var lines = $('.cd__lines');
var empty = $('.cd__empty');
var foot = $('.cd__foot');
if (!cart.length) {
if (lines) lines.innerHTML = '';
if (empty) empty.style.display = 'grid';
if (foot) foot.style.display = 'none';
return;
}
if (empty) empty.style.display = 'none';
if (foot) foot.style.display = 'grid';
lines.innerHTML = cart.map(function (it) {
return '<div class="cd__line" data-key="' + it.key + '">' +
'<span class="cd__thumb"><img src="' + it.img + '" alt=""></span>' +
'<div class="cd__info">' +
'<span class="cd__name">' + it.name + '</span>' +
'<span class="cd__var">' + it.opt + '</span>' +
'<div class="cd__row">' +
'<span class="qty">' +
'<button type="button" data-act="minus" aria-label="Diminuir"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M5 12h14"/></svg></button>' +
'<span>' + it.qty + '</span>' +
'<button type="button" data-act="plus" aria-label="Aumentar"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg></button>' +
'</span>' +
'<strong>' + money(it.price * it.qty) + '</strong>' +
'</div>' +
'</div>' +
'<button type="button" class="cd__rm" data-act="rm" aria-label="Remover"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg></button>' +
'</div>';
}).join('');
var totalEl = $('.cd__total strong');
if (totalEl) totalEl.textContent = money(cartTotal());
}
function bumpCart() {
var btn = $('#cartBtn');
if (!btn || !btn.animate) return;
btn.animate(
[{ transform: 'scale(1)' }, { transform: 'scale(1.18)' }, { transform: 'scale(1)' }],
{ duration: 420, easing: 'cubic-bezier(.16,1,.3,1)' }
);
}
var toastTimer = null;
function toast(msg) {
var el = $('.toast');
if (!el) return;
$('.toast span:last-child').textContent = msg;
el.classList.add('is-on');
clearTimeout(toastTimer);
toastTimer = setTimeout(function () { el.classList.remove('is-on'); }, 2400);
}
var STACK = (function () {
var IMG = {
pao: 'img/ing/pao-halves.png',
carne: 'img/ing/carne.png',
queijo: 'img/ing/queijo-fatia.png',
bacon: 'img/ing/bacon-tiras.png',
cebola: 'img/ing/cebola.png',
cebolaRoxa: 'img/ing/cebola-roxa.png',
alface: 'img/ing/alface.png',
tomate: 'img/ing/tomate-fatia.png',
batata: 'img/ing/batata.png',
copo: 'img/ing/copo-3e7bf796.png'
};
var SIZE = {
pao: [980, 980], carne: [980, 980], queijo: [2111, 1200], bacon: [368, 239],
cebola: [500, 500], cebolaRoxa: [2250, 1894], alface: [283, 260],
tomate: [2363, 1477], batata: [776, 441], copo: [940, 845]
};
var CROP = {
paoBase: [505, 468, 420, 182],
paoTopo: [70, 320, 410, 250],
carne: [450, 500, 300, 120],
queijo: [60, 300, 2010, 700],
bacon: [0, 30, 368, 160],
cebola: [80, 180, 340, 150],
cebolaRoxa: [0, 1250, 2250, 640],
alface: [0, 70, 283, 110],
tomate: [0, 300, 2363, 900],
batata: [40, 10, 700, 360],
copo: [0, 0, 940, 845]
};
var SH = 800;
function layer(key, cropKey, x, bottom, w, d, r, filter) {
var c = CROP[cropKey], s = SIZE[key];
var h = w * c[3] / c[2];
var y = bottom - h;
var bs = (s[0] / c[2] * 100).toFixed(1) + '% ' + (s[1] / c[3] * 100).toFixed(1) + '%';
var bx = (s[0] - c[2]) ? (c[0] / (s[0] - c[2]) * 100) : 0;
var by = (s[1] - c[3]) ? (c[1] / (s[1] - c[3]) * 100) : 0;
var st = 'left:' + (x / 4).toFixed(2) + '%;top:' + (y / SH * 100).toFixed(2) + '%;width:' + (w / 4).toFixed(2) + '%;height:' + (h / SH * 100).toFixed(2) + '%;' +
'background-image:url(' + IMG[key] + ');background-size:' + bs + ';background-position:' + bx.toFixed(1) + '% ' + by.toFixed(1) + '%;';
if (filter) st += 'filter:' + filter + ';';
return '<div class="ly" style="--d:' + d.toFixed(2) + 's;--r:' + (r || 0) + 'deg;' + st + '"></div>';
}
var F_CARNE = 'brightness(.62) saturate(.85) contrast(1.12) sepia(.22)';
var F_FRANGO = 'sepia(.55) saturate(1.5) brightness(1.12) hue-rotate(-8deg)';
var F_BACON = 'brightness(.82) saturate(1.25) contrast(1.1) sepia(.3)';
var F_CHEDDAR = 'sepia(1) saturate(5) hue-rotate(-14deg) brightness(1.02)';
var F_COALHO = 'brightness(1.06) saturate(.7)';
var F_CREAM = 'brightness(1.12) saturate(.35)';
var GEO = {
paoBase:    { k: 'pao', c: 'paoBase', w: 250, x: 73, r: -2 },
carne:      { k: 'carne', c: 'carne', w: 240, x: 83, r: 3, f: F_CARNE },
carne90:    { k: 'carne', c: 'carne', w: 210, x: 98, r: 3, f: F_CARNE },
frango:     { k: 'carne', c: 'carne', w: 240, x: 83, r: 3, f: F_FRANGO },
queijo:     { k: 'queijo', c: 'queijo', w: 250, x: 72, r: -3 },
cheddar:    { k: 'queijo', c: 'queijo', w: 250, x: 72, r: -3, f: F_CHEDDAR },
coalho:     { k: 'queijo', c: 'queijo', w: 240, x: 82, r: 2, f: F_COALHO },
cream:      { k: 'queijo', c: 'queijo', w: 240, x: 82, r: 2, f: F_CREAM },
bacon:      { k: 'bacon', c: 'bacon', w: 220, x: 92, r: 2, f: F_BACON },
cebola:     { k: 'cebola', c: 'cebola', w: 220, x: 88, r: -2 },
cebolaRoxa: { k: 'cebolaRoxa', c: 'cebolaRoxa', w: 240, x: 78, r: -2 },
alface:     { k: 'alface', c: 'alface', w: 240, x: 82, r: 2 },
tomate:     { k: 'tomate', c: 'tomate', w: 240, x: 78, r: -2 },
paoTopo:    { k: 'pao', c: 'paoTopo', w: 250, x: 77, r: 2 }
};
var RECIPES = {
'big-mec':      ['paoBase', 'carne', 'carne', 'cheddar', 'queijo', 'bacon', 'cebola', 'paoTopo'],
'mec-brabo':    ['paoBase', 'carne', 'queijo', 'coalho', 'cebolaRoxa', 'paoTopo'],
'pcq':          ['paoBase', 'carne', 'queijo', 'paoTopo'],
'mec-salada':   ['paoBase', 'carne', 'queijo', 'alface', 'tomate', 'cebola', 'paoTopo'],
'tropical':     ['paoBase', 'carne', 'queijo', 'coalho', 'tomate', 'paoTopo'],
'bacon-b':      ['paoBase', 'carne', 'queijo', 'bacon', 'paoTopo'],
'caramelo':     ['paoBase', 'carne', 'queijo', 'bacon', 'cebola', 'paoTopo'],
'texas':        ['paoBase', 'carne', 'cheddar', 'bacon', 'cebola', 'paoTopo'],
'chesse':       ['paoBase', 'carne', 'cream', 'bacon', 'cebola', 'paoTopo'],
'x-mec':        ['paoBase', 'carne', 'queijo', 'bacon', 'alface', 'cebola', 'tomate', 'paoTopo'],
'club':         ['paoBase', 'carne90', 'queijo', 'paoTopo'],
'x-burguer':    ['paoBase', 'carne90', 'queijo', 'alface', 'tomate', 'paoTopo'],
'mec-frango':   ['paoBase', 'frango', 'alface', 'tomate', 'cebolaRoxa', 'paoTopo'],
'x-frango':     ['paoBase', 'frango', 'queijo', 'bacon', 'alface', 'cebolaRoxa', 'tomate', 'paoTopo']
};
function burger(list) {
var out = [], d = 0.05, b = 395;
list.forEach(function (t) {
var g = GEO[t];
if (!g) return;
out.push(layer(g.k, g.c, g.x, b, g.w, d, g.r, g.f));
b -= 30;
d += 0.15;
});
return out.join('');
}
function fries(o) {
o = o || {};
var out = [];
out.push(layer('batata', 'batata', 80, 380, 240, 0.15, -2));
if (o.cheddar) out.push(layer('queijo', 'queijo', 90, 300, 220, 0.35, 2, F_CHEDDAR));
if (o.bacon) out.push(layer('bacon', 'bacon', 110, 270, 180, 0.5, -2, F_BACON));
return out.join('');
}
function cup() {
return layer('copo', 'copo', 250, 380, 120, 0.3, 2);
}
function combo() {
return '<div class="stk" style="transform:scale(.6);transform-origin:20% 70%">' + burger(RECIPES['x-burguer']) + '</div>' +
'<div class="stk" style="transform:scale(.5);transform-origin:75% 85%">' + fries({}) + '</div>' +
'<div class="stk" style="transform:scale(.5);transform-origin:95% 40%">' + cup() + '</div>';
}
var KINDS = {
'batata-cheddar': function () { return fries({ cheddar: true, bacon: true }); },
'batata-simples': function () { return fries({}); },
'combo-familia': function () { return combo(); }
};
function html(id) {
if (KINDS[id]) return KINDS[id]();
if (RECIPES[id]) return burger(RECIPES[id]);
return '';
}
function has(id) { return !!(KINDS[id] || RECIPES[id]); }
function build(id) {
var s = html(id);
return s ? '<div class="stk">' + s + '</div>' : '';
}
function dur(id) {
var s = html(id);
var m = s.match(/--d:([\d.]+)s/g) || [];
var max = 0;
m.forEach(function (x) { var v = parseFloat(x.slice(4)); if (v > max) max = v; });
return Math.round((max + 0.95) * 1000);
}
var EX = {
paoBase:    { k: 'pao', c: 'paoBase', w: 200, x: 100, r: -2 },
paoTopo:    { k: 'pao', c: 'paoTopo', w: 200, x: 100, r: 2 },
carne:      { k: 'carne', c: 'carne', w: 200, x: 100, r: 0 },
carne90:    { k: 'carne', c: 'carne', w: 170, x: 115, r: 0, f: F_CARNE },
frango:     { k: 'carne', c: 'carne', w: 200, x: 100, r: 0, f: F_FRANGO },
queijo:     { k: 'queijo', c: 'queijo', w: 200, x: 100, r: 0 },
cheddar:    { k: 'queijo', c: 'queijo', w: 200, x: 100, r: 0, f: F_CHEDDAR },
coalho:     { k: 'queijo', c: 'queijo', w: 190, x: 105, r: 0, f: F_COALHO },
cream:      { k: 'queijo', c: 'queijo', w: 190, x: 105, r: 0, f: F_CREAM },
bacon:      { k: 'bacon', c: 'bacon', w: 190, x: 105, r: -2, f: F_BACON },
cebola:     { k: 'cebola', c: 'cebola', w: 190, x: 105, r: 0 },
cebolaRoxa: { k: 'cebolaRoxa', c: 'cebolaRoxa', w: 200, x: 100, r: 0 },
alface:     { k: 'alface', c: 'alface', w: 200, x: 100, r: 0 },
tomate:     { k: 'tomate', c: 'tomate', w: 200, x: 100, r: 0 }
};
var NAMES = {
paoBase: 'Pão brioche', paoTopo: 'Pão brioche', carne: 'Carne 160 g', carne90: 'Carne 90 g',
frango: 'Frango 160 g', queijo: 'Muçarela', cheddar: 'Creme de cheddar', coalho: 'Queijo coalho',
cream: 'Cream cheese', bacon: 'Bacon', cebola: 'Cebola caramelizada', cebolaRoxa: 'Cebola roxa',
alface: 'Alface', tomate: 'Tomate'
};
function exploded(list) {
var out = [], b = 790, d = 0.05, gap = 16;
list.forEach(function (t) {
var g = EX[t];
if (!g) return;
out.push(layer(g.k, g.c, g.x, b, g.w, d, g.r, g.f));
var c = CROP[g.c], h = g.w * c[3] / c[2];
b = b - h - gap;
d += 0.12;
});
return out.join('');
}
function labels(list) {
return list.map(function (t) { return NAMES[t] || ''; }).filter(Boolean);
}
return { build: build, dur: dur, has: has, exploded: exploded, labels: labels, recipes: RECIPES };
})();
var TABS = [
{ id: 'big-mec', label: 'Big Mec' },
{ id: 'mec-brabo', label: 'Mec Brabo' },
{ id: 'mec-frango', label: 'Mec Frango' },
{ id: 'x-mec', label: 'X-Mec' },
{ id: 'texas', label: 'Texas' },
{ id: 'chesse', label: 'Chesse' }
];
var heroEl = $('#inicio');
var heroStack = $('.hero__stack');
var heroDashes = $('.hero__dashes');
var heroTabs = $('.hero__tabs');
var heroDesc = $('.hero__desc');
var heroPrice = $('.hero__price strong');
var heroSub = $('.hero__sub');
var hi = 0, raf = null, t0 = 0, DUR = 7000;
function tabData(t) {
var p = byId[t.id] || {};
return {
id: t.id, label: t.label,
desc: p.desc || '',
price: p.price || 0,
recipe: STACK.recipes[t.id] || []
};
}
function playHeroStack() {
if (!heroStack) return;
var d = tabData(TABS[hi]);
heroStack.classList.remove('is-on');
heroStack.innerHTML = STACK.exploded(d.recipe);
void heroStack.offsetWidth;
heroStack.classList.add('is-on');
}
function renderHero() {
var d = tabData(TABS[hi]);
if (heroDesc) heroDesc.textContent = d.desc;
if (heroPrice) heroPrice.textContent = money(d.price);
if (heroSub) heroSub.textContent = d.label + '.';
if (heroDashes) heroDashes.innerHTML = TABS.map(function (_, i) {
return '<span class="' + (i === hi ? 'is-active' : '') + '"></span>';
}).join('');
if (heroTabs) heroTabs.innerHTML = TABS.map(function (t, i) {
return '<button type="button" role="tab" class="hero__tab' + (i === hi ? ' is-active' : '') +
'" aria-selected="' + (i === hi) + '" data-i="' + i + '">' + t.label + '</button>';
}).join('');
playHeroStack();
}
function startLoop() {
cancelAnimationFrame(raf);
t0 = performance.now();
var tick = function (now) {
var p = Math.min(1, (now - t0) / DUR);
if (p >= 1) { goHero(hi + 1); return; }
raf = requestAnimationFrame(tick);
};
raf = requestAnimationFrame(tick);
}
function goHero(i) {
hi = (i + TABS.length) % TABS.length;
renderHero();
startLoop();
}
if (heroEl) {
renderHero();
startLoop();
heroEl.addEventListener('click', function (e) {
var tab = e.target.closest('.hero__tab');
if (tab) { goHero(parseInt(tab.getAttribute('data-i'), 10)); return; }
});
var sx = 0, sy = 0;
heroEl.addEventListener('touchstart', function (e) {
sx = e.touches[0].clientX; sy = e.touches[0].clientY;
}, { passive: true });
heroEl.addEventListener('touchend', function (e) {
var dx = e.changedTouches[0].clientX - sx;
var dy = e.changedTouches[0].clientY - sy;
if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) goHero(hi + (dx < 0 ? 1 : -1));
}, { passive: true });
}
var buildEl = $('#build');
var buildStack = $('.build__stack');
var buildLabels = $('.build__labels');
var bi = 0;
function renderBuild() {
if (!buildStack) return;
var d = tabData(TABS[bi]);
buildStack.classList.remove('is-on');
buildStack.innerHTML = STACK.exploded(d.recipe);
void buildStack.offsetWidth;
buildStack.classList.add('is-on');
if (buildLabels) {
buildLabels.innerHTML = STACK.labels(d.recipe).map(function (n) {
return '<span>' + n + '</span>';
}).join('');
}
}
if (buildEl) {
renderBuild();
buildEl.addEventListener('click', function (e) {
var b = e.target.closest('[data-build]');
if (!b) return;
bi = (bi + (b.getAttribute('data-build') === 'next' ? 1 : -1) + TABS.length) % TABS.length;
renderBuild();
});
}
var featGrid = $('.feat__grid');
if (featGrid) {
var featIds = ['big-mec', 'mec-brabo', 'mec-frango', 'batata-cheddar'];
featGrid.innerHTML = featIds.map(function (id) {
var p = byId[id];
return '<article class="fcard" data-id="' + p.id + '">' +
'<div class="fcard__photo">' +
(p.badge ? '<span class="fcard__badge">' + p.badge + '</span>' : '') +
'<img src="' + p.img + '" alt="' + p.name + '" loading="lazy" decoding="async">' +
'</div>' +
'<div class="fcard__body">' +
'<p class="fcard__brand">MEC BURGER <span>·</span> ' + p.tag + '</p>' +
'<h3 class="fcard__title">' + p.name + '</h3>' +
'<div class="fcard__colors">' +
'<div class="fcard__sw" role="radiogroup" aria-label="' + p.groups[0].name + '">' +
p.groups[0].opts.map(function (o, i) {
return '<button type="button" role="radio" aria-checked="' + (i === 0) + '" style="--sw:' + o.color + '" aria-label="' + o.label + '" data-i="' + i + '"></button>';
}).join('') +
'</div>' +
'<span class="fcard__opt">' + p.groups[0].opts[0].label + '</span>' +
'</div>' +
'<ul class="fcard__specs">' +
p.specs.map(function (s) {
return '<li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>' + s + '</li>';
}).join('') +
'</ul>' +
'<div class="fcard__price">' +
(p.old ? '<s>' + money(p.old) + '</s>' : '') +
'<strong>' + money(p.price) + '</strong>' +
'<span>no Pix ou cartão</span>' +
'</div>' +
'<div class="fcard__actions">' +
'<button type="button" class="fcard__cta" data-act="add">Comprar <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg></button>' +
'<a class="fcard__icon fcard__icon--wa" href="' + waLink('Olá! Quero pedir o ' + p.name + ' na MEC BURGER.') + '" target="_blank" rel="noopener noreferrer" aria-label="Pedir ' + p.name + ' no WhatsApp">' +
'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm0 18.15h-.01a8.23 8.23 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24 2.2 0 4.27.86 5.83 2.42a8.18 8.18 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.24 8.23Zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.25-.64.81-.78.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43s.17-.25.25-.41c.08-.17.04-.31-.02-.43s-.56-1.34-.76-1.84c-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.22.25-.86.85-.86 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.14-1.18-.06-.1-.22-.16-.47-.28Z"/></svg>' +
'</a>' +
'</div>' +
'</div>' +
'</article>';
}).join('');
featGrid.addEventListener('click', function (e) {
var card = e.target.closest('.fcard');
if (!card) return;
var p = byId[card.dataset.id];
var sw = e.target.closest('.fcard__sw button');
if (sw) {
$$('.fcard__sw button', card).forEach(function (b) { b.setAttribute('aria-checked', b === sw); });
$('.fcard__opt', card).textContent = p.groups[0].opts[+sw.dataset.i].label;
var s0 = selOf(p);
s0[0] = [+sw.dataset.i];
var pr = $('.fcard__price strong', card);
if (pr) pr.textContent = money(priceFor(p, s0));
return;
}
if (e.target.closest('[data-act="add"]')) {
var idx = $$('.fcard__sw button', card).findIndex(function (b) { return b.getAttribute('aria-checked') === 'true'; });
var sel = selOf(p);
sel[0] = [idx < 0 ? 0 : idx];
addToCart(p.id, sel, 1);
openCart();
}
});
}
var grid = $('.catx__grid');
var chipsBox = $('.catx__chips');
var searchInput = $('.catx__search input');
var sortSelect = $('.catx__sort select');
var countEl = $('.catx__count b');
var emptyEl = $('.catx__empty');
var filter = 'todos', query = '', sort = 'pop';
function groupHTML(p, g, gi, sel) {
if (g.multi) {
var chosen = sel[gi] || [];
var extra = chosen.reduce(function (a, i) { return a + (g.opts[i].price || 0); }, 0);
var open = !!openAdd[p.id];
return '<div class="pc__grp pc__grp--multi" data-g="' + gi + '">' +
'<button type="button" class="pc__addbtn" data-act="toggle" aria-expanded="' + open + '">' +
'<span>' + g.name + '</span>' +
'<small>' + (chosen.length ? chosen.length + ' selecionado' + (chosen.length > 1 ? 's' : '') + ' · +' + money(extra) : 'opcional') + '</small>' +
'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>' +
'</button>' +
'<div class="pc__addlist"' + (open ? '' : ' hidden') + '>' +
g.opts.map(function (o, i) {
return '<label class="pc__addopt"><input type="checkbox" data-g="' + gi + '" data-i="' + i + '"' + (chosen.indexOf(i) > -1 ? ' checked' : '') + '>' +
'<span>' + o.label + '</span><em>+ ' + money(o.price) + '</em></label>';
}).join('') +
'</div>' +
'</div>';
}
var cur = sel[gi] && sel[gi].length ? sel[gi][0] : 0;
return '<div class="pc__grp" data-g="' + gi + '">' +
'<span class="pc__grplabel">' + g.name + '</span>' +
'<div class="pc__swatches" role="radiogroup" aria-label="' + g.name + '">' +
g.opts.map(function (o, i) {
return '<button type="button" class="pc__sw" role="radio" aria-checked="' + (i === cur) + '" style="--sw:' + (o.color || '#ccc') + '" aria-label="' + o.label + '" data-g="' + gi + '" data-i="' + i + '"></button>';
}).join('') +
'</div>' +
'<span class="pc__optval">' + g.opts[cur].label + '</span>' +
'</div>';
}
function cardHTML(p) {
var sel = selOf(p);
var price = priceFor(p, sel);
return '<article class="pc" data-id="' + p.id + '" data-cat="' + p.cat + '">' +
'<div class="pc__media">' +
'<div class="pc__tilt"><img src="' + p.img + '" alt="' + p.name + '" loading="lazy" decoding="async"></div>' +
'<div class="pc__glare"></div>' +
(p.badge || p.old ? '<div class="pc__badges">' +
(p.badge ? '<span class="pc__badge">' + p.badge + '</span>' : '') +
(p.old ? '<span class="pc__badge pc__badge--off">-' + Math.round((1 - p.price / p.old) * 100) + '%</span>' : '') +
'</div>' : '') +
'<button type="button" class="pc__quick" aria-label="Adicionar ' + p.name + ' ao carrinho">' +
'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M8 7h9v9"/></svg>' +
'</button>' +
'</div>' +
'<div class="pc__body">' +
'<p class="pc__meta">' + p.catLabel + ' <span>·</span> ' + p.tag + '</p>' +
'<h3 class="pc__name">' + p.name + '</h3>' +
'<p class="pc__quickspec">' + p.desc + '</p>' +
'<div class="pc__opts">' +
p.groups.map(function (g, gi) { return groupHTML(p, g, gi, sel); }).join('') +
'</div>' +
'<div class="pc__foot">' +
'<div class="pc__price">' +
(p.old ? '<s>' + money(p.old) + '</s>' : '') +
'<strong>' + money(price) + '</strong>' +
'<small>no Pix ou cartão</small>' +
'</div>' +
'<button type="button" class="pc__add" data-act="add">Adicionar ' +
'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>' +
'</button>' +
'</div>' +
'</div>' +
'</article>';
}
function renderChips() {
if (!chipsBox) return;
chipsBox.innerHTML = CATS.map(function (c) {
var n = c.id === 'todos' ? PRODUCTS.length : PRODUCTS.filter(function (p) { return p.cat === c.id; }).length;
return '<button type="button" class="chip" aria-pressed="' + (filter === c.id) + '" data-cat="' + c.id + '">' +
c.label + ' <small>' + n + '</small></button>';
}).join('');
}
function renderCatalog() {
if (!grid) return;
var list = PRODUCTS.filter(function (p) {
var okCat = filter === 'todos' || p.cat === filter;
var q = query.trim().toLowerCase();
var okQ = !q || (p.name + ' ' + p.desc + ' ' + p.catLabel + ' ' + p.tag).toLowerCase().indexOf(q) > -1;
return okCat && okQ;
});
if (sort === 'menor') list.sort(function (a, b) { return a.price - b.price; });
if (sort === 'maior') list.sort(function (a, b) { return b.price - a.price; });
if (sort === 'nome') list.sort(function (a, b) { return a.name.localeCompare(b.name, 'pt-BR'); });
grid.innerHTML = list.map(cardHTML).join('');
if (countEl) countEl.textContent = list.length;
if (emptyEl) emptyEl.style.display = list.length ? 'none' : 'grid';
}
if (grid) {
renderChips();
renderCatalog();
chipsBox.addEventListener('click', function (e) {
var c = e.target.closest('.chip');
if (!c) return;
filter = c.dataset.cat;
renderChips();
renderCatalog();
});
if (searchInput) {
searchInput.addEventListener('input', function () {
query = searchInput.value;
renderCatalog();
});
}
if (sortSelect) {
sortSelect.addEventListener('change', function () {
sort = sortSelect.value;
renderCatalog();
});
}
grid.addEventListener('click', function (e) {
var card = e.target.closest('.pc');
if (!card) return;
var p = byId[card.dataset.id];
var sel = selOf(p);
var sw = e.target.closest('.pc__sw');
if (sw) {
sel[+sw.dataset.g] = [+sw.dataset.i];
card.outerHTML = cardHTML(p);
return;
}
if (e.target.closest('[data-act="toggle"]')) {
openAdd[p.id] = !openAdd[p.id];
card.outerHTML = cardHTML(p);
return;
}
if (e.target.closest('[data-act="add"]') || e.target.closest('.pc__quick')) {
addToCart(p.id, sel, 1);
}
});
grid.addEventListener('change', function (e) {
var cb = e.target.closest('.pc__addopt input');
if (!cb) return;
var card = e.target.closest('.pc');
var p = byId[card.dataset.id];
var sel = selOf(p);
var gi = +cb.dataset.g, i = +cb.dataset.i;
var arr = sel[gi];
var at = arr.indexOf(i);
if (cb.checked && at < 0) arr.push(i);
if (!cb.checked && at > -1) arr.splice(at, 1);
arr.sort(function (a, b) { return a - b; });
card.outerHTML = cardHTML(p);
});
if (window.matchMedia('(hover:hover) and (pointer:fine)').matches) {
grid.addEventListener('pointermove', function (e) {
var m = e.target.closest('.pc__media');
if (!m) return;
var r = m.getBoundingClientRect();
var x = (e.clientX - r.left) / r.width;
var y = (e.clientY - r.top) / r.height;
m.style.setProperty('--gx', (x * 100) + '%');
m.style.setProperty('--gy', (y * 100) + '%');
var t = $('.pc__tilt', m);
if (t) t.style.transform = 'rotateY(' + ((x - 0.5) * 9).toFixed(2) + 'deg) rotateX(' + ((0.5 - y) * 9).toFixed(2) + 'deg)';
});
grid.addEventListener('pointerout', function (e) {
var m = e.target.closest('.pc__media');
if (!m) return;
var t = $('.pc__tilt', m);
if (t) t.style.transform = '';
});
}
}
$$('.cat-tile').forEach(function (tile) {
tile.addEventListener('pointermove', function (e) {
var r = tile.getBoundingClientRect();
tile.style.setProperty('--mx', ((e.clientX - r.left) / r.width * 100) + '%');
tile.style.setProperty('--my', ((e.clientY - r.top) / r.height * 100) + '%');
});
tile.addEventListener('click', function (e) {
var cat = tile.dataset.cat;
if (!cat) return;
e.preventDefault();
filter = cat;
renderChips();
renderCatalog();
var target = document.getElementById('catalogo');
if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
});
});
var cd = $('.cd');
var scrim = $('.cd-scrim');
function openCart() {
if (!cd) return;
cd.classList.add('is-open');
cd.setAttribute('aria-hidden', 'false');
if (scrim) scrim.classList.add('is-open');
document.documentElement.classList.add('is-locked');
if (window.lenis) window.lenis.stop();
}
function closeCart() {
if (!cd) return;
cd.classList.remove('is-open');
cd.setAttribute('aria-hidden', 'true');
if (scrim) scrim.classList.remove('is-open');
document.documentElement.classList.remove('is-locked');
if (window.lenis) window.lenis.start();
}
var cartBtn = $('#cartBtn');
if (cartBtn) cartBtn.addEventListener('click', openCart);
$$('[data-open-cart]').forEach(function (b) { b.addEventListener('click', openCart); });
if (scrim) scrim.addEventListener('click', closeCart);
$$('[data-close-cart]').forEach(function (b) { b.addEventListener('click', closeCart); });
if (cd) {
cd.addEventListener('click', function (e) {
var line = e.target.closest('.cd__line');
if (!line) return;
var key = line.dataset.key;
var act = e.target.closest('[data-act]');
if (!act) return;
if (act.dataset.act === 'plus') setQty(key, 1);
if (act.dataset.act === 'minus') setQty(key, -1);
if (act.dataset.act === 'rm') removeItem(key);
});
}
var checkoutBtn = $('#checkout');
if (checkoutBtn) {
checkoutBtn.addEventListener('click', function () {
if (!cart.length) return;
var name = ($('#fName') || {}).value || '';
var phone = ($('#fPhone') || {}).value || '';
var addr = ($('#fAddr') || {}).value || '';
var pay = ($('#fPay') || {}).value || 'Pix';
var note = ($('#fNote') || {}).value || '';
var msg = 'Olá! Quero fazer um pedido na MEC BURGER:\n\n';
cart.forEach(function (it) {
msg += '• ' + it.qty + 'x ' + it.name + ' (' + it.opt + ') — ' + money(it.price * it.qty) + '\n';
});
msg += '\nTotal: ' + money(cartTotal()) + '\n';
if (name.trim()) msg += '\nNome: ' + name.trim();
if (phone.trim()) msg += '\nTelefone: ' + phone.trim();
if (addr.trim()) msg += '\nEntrega: ' + addr.trim();
msg += '\nPagamento: ' + pay;
if (note.trim()) msg += '\nObs.: ' + note.trim();
window.open(waLink(msg), '_blank');
});
}
var menu = $('#menu');
var menuBtn = $('#menuBtn');
function toggleMenu(force) {
if (!menu) return;
var open = typeof force === 'boolean' ? force : !menu.classList.contains('is-open');
menu.classList.toggle('is-open', open);
if (menuBtn) menuBtn.textContent = open ? 'Fechar' : 'Menu';
var hdr = $('#hdr');
if (hdr) hdr.classList.toggle('is-menu', open);
document.documentElement.classList.toggle('is-locked', open);
if (window.lenis) { open ? window.lenis.stop() : window.lenis.start(); }
}
if (menuBtn) menuBtn.addEventListener('click', function () { toggleMenu(); });
if (menu) {
menu.addEventListener('click', function (e) {
if (e.target.closest('a')) toggleMenu(false);
});
}
var hdr = $('#hdr');
var darkSections = $$('[data-tone="dark"]');
var lastY = window.scrollY;
function updateHeader() {
var y = window.scrollY;
if (!menu || !menu.classList.contains('is-open')) {
if (y > 140 && y > lastY + 4) document.documentElement.classList.add('hdr-hidden');
else if (y < lastY - 4 || y < 140) document.documentElement.classList.remove('hdr-hidden');
}
lastY = y;
if (hdr) {
var probe = hdr.offsetHeight * 0.5;
var dark = false;
darkSections.forEach(function (sec) {
var r = sec.getBoundingClientRect();
if (r.top <= probe && r.bottom >= probe) dark = true;
});
hdr.classList.toggle('is-dark', dark);
}
}
window.addEventListener('scroll', updateHeader, { passive: true });
updateHeader();
if ('IntersectionObserver' in window) {
var io = new IntersectionObserver(function (entries) {
entries.forEach(function (en) {
if (en.isIntersecting) {
en.target.classList.add('is-in');
io.unobserve(en.target);
}
});
}, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
$$('[data-reveal]').forEach(function (el) { io.observe(el); });
var steps = $('.how__steps');
if (steps) io.observe(steps);
} else {
$$('[data-reveal]').forEach(function (el) { el.classList.add('is-in'); });
}
if (window.Lenis && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
var lenis = new window.Lenis({ duration: 1.1, smoothWheel: true });
window.lenis = lenis;
function rafLoop(time) { lenis.raf(time); requestAnimationFrame(rafLoop); }
requestAnimationFrame(rafLoop);
$$('a[href^="#"]').forEach(function (a) {
a.addEventListener('click', function (e) {
var id = a.getAttribute('href');
if (!id || id === '#') return;
var t = document.querySelector(id);
if (!t) return;
e.preventDefault();
lenis.scrollTo(t, { offset: -70 });
});
});
}
$$('.hdr__nav a[data-cat]').forEach(function (a) {
a.addEventListener('click', function () {
var c = a.getAttribute('data-cat');
if (!grid || !c) return;
filter = c;
renderChips();
renderCatalog();
});
});
var hdrSearch = $('.hdr__search');
if (hdrSearch) {
hdrSearch.addEventListener('click', function () {
var sec = $('#catalogo');
if (sec) sec.scrollIntoView({ behavior: 'smooth' });
if (searchInput) setTimeout(function () { searchInput.focus(); }, 500);
});
}
renderCart();
})();
