import React, {useState, useEffect} from 'react';
import './styles.css';

const PRODUCTS = JSON.parse(localStorage.getItem('jolicare_products_demo') || 'null') || [
  {id:101,title:'Zing Zang Sour Strips',category:'Sour',price:270,desc:'Tangy fruit strips dusted with sour crystals. 500g bag.',img:'https://via.placeholder.com/600x400?text=Zing+Zang'},
  {id:301,title:'Vanille Luxe Chews',category:'Vanilla',price:980,desc:'Butter-soft chews infused with Madagascar vanilla.',img:'https://via.placeholder.com/600x400?text=Vanille+Luxe'},
  {id:501,title:'Cocoa Velvet Truffles',category:'Chocolate',price:1250,desc:'Rich truffles with single-origin cocoa powder.',img:'https://via.placeholder.com/600x400?text=Cocoa+Velvet'}
];

function App(){
  const [cart, setCart] = useState(JSON.parse(localStorage.getItem('jolicare_cart_v1')||'[]'));
  useEffect(()=>{ localStorage.setItem('jolicare_cart_v1', JSON.stringify(cart)); }, [cart]);
  return (
    <div className="app">
      <header className="container top"><div className="brand"><div className="logo">JT</div><div><h1>Jolicare Treats</h1><div className="muted">Demo</div></div></div></header>
      <main className="container">
        <h2>React Starter — Product List</h2>
        <div className="products">{PRODUCTS.map(p=>(
          <article key={p.id} className="card">
            <div className="thumb"><img src={p.img} alt={p.title} /></div>
            <div className="meta"><div><div className="title">{p.title}</div><div className="muted">{p.category}</div></div><div className="price">KES {p.price}</div></div>
            <div style={{display:'flex',justifyContent:'space-between'}}><button onClick={()=>setCart([...cart,{id:p.id,qty:1}])} className="addBtn">Add</button></div>
          </article>
        ))}</div>
      </main>
    </div>
  );
}

export default App;
