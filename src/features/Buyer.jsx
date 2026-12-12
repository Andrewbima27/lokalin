import { useState } from "react";
import { Link, useNavigate, useParams, useSearchParams, Navigate } from "react-router-dom";
import { CheckCircle, QrCode, Store } from "lucide-react";
import { useApp } from "../context/useApp";
import { formatCurrency as money } from "../utils/currency";
import ProductCard from "../components/cards/ProductCard";
import StatusBadge from "../components/ui/StatusBadge";

function Empty({title}) {
  return <div className="panel space-y-5 text-center"><h1 className="section-title">{title}</h1>
    <Link className="action" to="/jelajahi">Jelajahi produk</Link></div>;
}

export function Details({store}) {
  const {id}=useParams();
  const {products,stores,cart,addToCart}=useApp();
  const product=products.find(p=>p.id===id);
  const shop=stores.find(s=>s.id===(store?id:product?.storeId));
  const item=store?shop:product;
  if(!shop || !item) return <Empty title="Data tidak ditemukan"/>;
  const quantity=cart.find(i=>i.productId===id)?.quantity || 0;
  return <div className="space-y-6">
    <Link to="/jelajahi" className="textlink">‹ Kembali ke katalog</Link>
    <section className="grid items-center gap-6 md:grid-cols-2 lg:gap-12">
      {item.image ? <img className="aspect-[4/3] w-full rounded-2xl object-cover" src={item.image} alt={item.name}/> :
        <div className="panel grid aspect-[4/3] place-items-center bg-soft"><Store size={54}/></div>}
      <div className="space-y-4">
        <p className="text-sm font-bold text-primary">{store?shop.categories.join(", "):product.category}</p>
        <h1 className="page-title">{item.name}</h1>
        {store ? <StatusBadge status={shop.isOpen?"open":"closed"}/> : <>
          <p className="text-2xl font-bold text-primary">{money(product.price)}</p>
          <Link className="textlink" to={"/toko/"+shop.id}><Store size={18}/>{shop.name}</Link>
        </>}
        <p>{item.description}</p>
        <p>Ambil di toko · {shop.location}</p>
        {!store && <>
          <p>Stok {product.stock} · {quantity} di keranjang</p>
          <div className="flex flex-wrap gap-3">
            <button className="action" disabled={!shop.isOpen || product.isAvailable===false || !(product.stock>quantity)}
              onClick={()=>addToCart(id)}>{!shop.isOpen?"Toko tutup":product.stock===0?"Stok habis":quantity>=product.stock?"Batas stok tercapai":"Tambah ke keranjang"}</button>
            <Link className="action quiet" to="/keranjang">Lihat keranjang</Link>
          </div>
        </>}
      </div>
    </section>
    {store && <><h2 className="section-title">Produk toko</h2>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
        {products.filter(p=>p.storeId===id).map(p=><ProductCard key={p.id} product={{...p,storeName:shop.name}}
          onAddToCart={shop.isOpen?()=>addToCart(p.id):undefined}/>)}
      </div></>}
  </div>;
}

export function Basket({checkout=false}) {
  const [paymentId]=useState(()=>crypto.randomUUID());
  const {cartGroups,updateCartQuantity,removeFromCart,stores}=useApp();
  const [params]=useSearchParams();
  const groups=cartGroups.filter(g=>!checkout || g.storeId===(params.get("toko") || cartGroups[0]?.storeId));
  if(!groups.length) return <Empty title="Keranjang masih kosong"/>;
  return <div className="mx-auto max-w-3xl space-y-6">
    <h1 className="page-title">{checkout?"Periksa pesanan":"Keranjang belanja"}</h1>
    <p>{checkout?"Ambil pesanan setelah toko mengonfirmasi pesanan siap.":"Setiap toko diproses dan dibayar secara terpisah."}</p>
    {groups.map(g=>{
      const shop=stores.find(s=>s.id===g.storeId);
      const valid=shop?.isOpen && g.items.every(i=>i.stock>=i.quantity && i.isAvailable!==false);
      return <section key={g.storeId} className="panel space-y-5">
        <h2 className="section-title">{g.storeName}</h2>
        {g.items.map(i=><div key={i.id} className="row border-b border-line pb-4">
          <div className="flex items-center gap-3">
            {i.image && <img className="size-16 rounded-xl object-cover" src={i.image} alt=""/>}
            <div><Link className="textlink" to={"/produk/"+i.id}>{i.name}</Link>
              <p className="text-sm">{i.quantity} × {money(i.price)}</p></div>
          </div>
          {!checkout && <div className="flex items-center gap-2">
            <button className="textlink mr-2 min-h-11" onClick={()=>removeFromCart(i.id)}>Hapus</button>
            <button className="action quiet" disabled={i.quantity<=1} aria-label={"Kurangi "+i.name} onClick={()=>updateCartQuantity(i.id,i.quantity-1)}>−</button>
            {i.quantity}
            <button className="action quiet" disabled={i.quantity>=i.stock} aria-label={"Tambah "+i.name} onClick={()=>updateCartQuantity(i.id,i.quantity+1)}>+</button>
          </div>}
          <strong>{money(i.lineTotal)}</strong>
        </div>)}
        {checkout && <div className="rounded-xl bg-soft p-4">Ambil di {g.storeName}, {shop?.location}<br/>QRIS simulasi · Tanpa biaya tambahan</div>}
        <div className="row text-lg font-bold"><span>Total</span>{money(g.subtotal)}</div>
        <div className="row">
          <Link className="textlink" to={checkout?"/keranjang":"/jelajahi"}>{checkout?"Ubah keranjang":"Lanjut belanja"}</Link>
          {valid ? <Link className="action" to={checkout?"/pembayaran/"+paymentId+"?toko="+g.storeId:"/checkout?toko="+g.storeId}>
            {checkout?"Lanjut ke pembayaran":"Checkout"}</Link> : <p role="alert">Toko tutup atau stok berubah. Periksa kembali keranjang.</p>}
        </div>
      </section>;
    })}
  </div>;
}

export function Payment(){
  const {id}=useParams();
  const [params]=useSearchParams();
  const {orders,cartGroups,record,stores}=useApp();
  const [failed,setFailed]=useState(false);
  if(orders.some(o=>o.id===id)) return <Navigate replace to={"/pesanan/"+id}/>;
  const group=cartGroups.find(g=>g.storeId===params.get("toko"));
  if(!group || !stores.find(s=>s.id===group.storeId)?.isOpen ||
     group.items.some(i=>i.quantity>i.stock || i.isAvailable===false)) return <Link className="textlink" to="/keranjang">Pesanan berubah. Periksa keranjang</Link>;
  return <section className="panel mx-auto max-w-lg space-y-5 text-center">
    <h1 className="page-title">Simulasi QRIS</h1>
    <p>{group.storeName}</p>
    <QrCode size={96} className="mx-auto text-primary" aria-hidden="true"/>
    <p className="text-3xl font-bold">{money(group.subtotal)}</p>
    <p>Demo saja. Ikon tidak dapat dipindai dan tidak ada uang yang ditagih.</p>
    {failed && <p role="alert">Simulasi gagal. Pesanan belum dibayar dan stok tetap sama.</p>}
    <button className="action w-full" onClick={()=>record({id,storeId:group.storeId,channel:"Marketplace",method:"QRIS simulasi",
      items:group.items.map(i=>({productId:i.id,quantity:i.quantity}))})}>Simulasikan pembayaran berhasil</button>
    <div className="row"><Link className="textlink" to="/keranjang">Ke keranjang</Link>
      <button className="textlink" onClick={()=>setFailed(true)}>Simulasikan gagal</button></div>
  </section>;
}

export function Orders(){
  const {id}=useParams();
  const {orders,stores,setActiveStore}=useApp();
  const navigate=useNavigate();
  const list=orders.filter(o=>!id || o.id===id);
  if(!list.length) return <Empty title={id?"Pesanan tidak ditemukan":"Belum ada pesanan"}/>;
  const instructions={pending:"Menunggu konfirmasi toko",processing:"Pesanan sedang disiapkan",ready:"Pesanan sudah bisa diambil",completed:"Pesanan sudah diambil"};
  return <div className="mx-auto max-w-2xl space-y-5">
    <h1 className="page-title">{id?"Status pesanan":"Pesanan saya"}</h1>
    {list.map(o=><section className="panel space-y-4" key={o.id}>
      <div className="row"><span className="flex gap-2 text-primary"><CheckCircle/> Pembayaran berhasil</span><StatusBadge status={o.status}/></div>
      <h2 className="section-title">{instructions[o.status]}</h2>
      <p>{stores.find(s=>s.id===o.storeId)?.name} · #{o.id.slice(0,6)}</p>
      {o.items.map(i=><p key={i.productId} className="row">{i.quantity} × {i.name}<span>{money(i.price*i.quantity)}</span></p>)}
      <div className="row border-t border-line pt-4"><strong>Total · {money(o.total)}</strong>{o.method}</div>
      {id ? <button className="action quiet" onClick={()=>{setActiveStore(o.storeId);navigate("/seller/pesanan");}}>Demo penjual · Proses pesanan</button> :
        <Link className="textlink" to={"/pesanan/"+o.id}>Lihat status</Link>}
    </section>)}
    <Link to="/" className="textlink">Kembali ke beranda</Link>
  </div>;
}
