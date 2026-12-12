import { useState } from "react";
import { Link, useNavigate, useParams, useSearchParams, Navigate } from "react-router-dom";
import { CheckCircle, QrCode, Store, ShoppingBag, ArrowLeft, MapPin, Trash2, Package } from "lucide-react";
import { useApp } from "../context/useApp";
import { formatCurrency as money } from "../utils/currency";
import ProductCard from "../components/cards/ProductCard";
import StatusBadge from "../components/ui/StatusBadge";

function Empty({title}) {
  return <div className="mx-auto max-w-lg space-y-6 py-16 text-center">
    <div className="mx-auto grid size-20 place-items-center rounded-full bg-soft text-primary"><ShoppingBag size={34}/></div>
    <h1 className="page-title">{title}</h1>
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
  const related=products.filter(p=>p.storeId===shop.id && p.id!==id);
  return <div className="space-y-6">
    <Link to="/jelajahi" className="textlink text-sm"><ArrowLeft size={16}/> Kembali ke katalog</Link>
    <section className="detail-layout">
      {item.image ? <img className="detail-photo" src={item.image} alt={item.name}/> :
        <div className="panel grid aspect-[4/3] place-items-center bg-soft"><Store size={54}/></div>}
      <div className="detail-description space-y-4">
        <p className="text-sm font-bold text-primary">{store?shop.categories.join(", "):product.category}</p>
        <h1 className="page-title">{item.name}</h1>
        {store ? <StatusBadge status={shop.isOpen?"open":"closed"}/> : <>
          <p className="text-2xl font-bold text-primary">{money(product.price)}</p>
        </>}
        <p className="leading-7">{item.description}</p>
        <div className="space-y-2 border-y border-line py-4">
          {!store && <Link className="textlink" to={"/toko/"+shop.id}><Store size={18}/>{shop.name}</Link>}
          <p className="flex items-center gap-2 text-sm"><MapPin size={18}/>Ambil di toko · {shop.location}</p>
        </div>
        {!store && <>
          <p className="flex items-center gap-2 text-sm"><Package size={18}/>Stok {product.stock} · {quantity} di keranjang</p>
          <div className="flex flex-wrap gap-3">
            <button className="action" disabled={!shop.isOpen || product.isAvailable===false || !(product.stock>quantity)}
              onClick={()=>addToCart(id)}><ShoppingBag size={18}/>{!shop.isOpen?"Toko tutup":product.isAvailable===false?"Tidak tersedia":product.stock===0?"Stok habis":quantity>=product.stock?"Batas stok tercapai":"Tambah ke keranjang"}</button>
            <Link className="action quiet" to="/keranjang">Lihat keranjang</Link>
          </div>
        </>}
      </div>
    </section>
    {!!related.length && <><h2 className="section-title pt-6">{store ? "Produk toko" : "Lainnya dari " + shop.name}</h2>
      <div className="product-grid">
        {related.map(p=><ProductCard key={p.id} product={{...p,storeName:shop.name}}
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
  return <div className="mx-auto max-w-4xl space-y-6">
    <h1 className="page-title">{checkout?"Periksa pesanan":"Keranjang belanja"}</h1>
    <p>{checkout?"Ambil pesanan setelah toko mengonfirmasi pesanan siap.":"Setiap toko diproses dan dibayar secara terpisah."}</p>
    {groups.map(g=>{
      const shop=stores.find(s=>s.id===g.storeId);
      const valid=shop?.isOpen && g.items.every(i=>i.stock>=i.quantity && i.isAvailable!==false);
      return <section key={g.storeId} className="panel space-y-5">
        <h2 className="flex items-center gap-3 font-body text-xl font-bold"><Store size={21}/>{g.storeName}</h2>
        {g.items.map(i=><div key={i.id} className="row border-b border-line pb-4">
          <div className="flex items-center gap-3">
            {i.image && <img className="size-20 rounded-xl object-cover" src={i.image} alt=""/>}
            <div><Link className="textlink" to={"/produk/"+i.id}>{i.name}</Link>
              <p className="text-sm">{i.quantity} × {money(i.price)}</p></div>
          </div>
          {!checkout && <div className="flex items-center gap-2">
            <button className="grid size-11 place-items-center rounded-full hover:bg-cream" aria-label={"Hapus "+i.name} onClick={()=>removeFromCart(i.id)}><Trash2 size={18}/></button>
            <button className="action quiet" disabled={i.quantity<=1} aria-label={"Kurangi "+i.name} onClick={()=>updateCartQuantity(i.id,i.quantity-1)}>−</button>
            {i.quantity}
            <button className="action quiet" disabled={i.quantity>=i.stock} aria-label={"Tambah "+i.name} onClick={()=>updateCartQuantity(i.id,i.quantity+1)}>+</button>
          </div>}
          <strong>{money(i.lineTotal)}</strong>
        </div>)}
        {checkout && <div className="rounded-xl bg-soft p-4">Ambil di {g.storeName}, {shop?.location}<br/>QRIS simulasi · Tanpa biaya tambahan</div>}
        <div className="row text-lg font-bold"><span>Total</span><strong className="text-xl text-primary">{money(g.subtotal)}</strong></div>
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
    <div className="mx-auto grid size-36 place-items-center rounded-2xl bg-soft"><QrCode size={96} className="text-primary" aria-hidden="true"/></div>
    <p className="text-3xl font-bold">{money(group.subtotal)}</p>
    <p>Demo saja. Ikon tidak dapat dipindai dan tidak ada uang yang ditagih.</p>
    {failed && <p className="rounded-xl bg-red-50 p-4 text-red-800" role="alert">Simulasi gagal. Pesanan belum dibayar dan stok tetap sama.</p>}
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
      {id && <ol className="order-progress" aria-label="Tahap pesanan">
        {["Menunggu","Diproses","Siap diambil","Selesai"].map((label,index)=>{
          const step=Object.keys(instructions).indexOf(o.status);
          return <li key={label} aria-current={step===index?"step":undefined} className={index<=step?"reached":""}>{label}</li>;
        })}
      </ol>}
      <p>{stores.find(s=>s.id===o.storeId)?.name} · #{o.id.slice(0,6)}</p>
      {o.items.map(i=><p key={i.productId} className="row">{i.quantity} × {i.name}<span>{money(i.price*i.quantity)}</span></p>)}
      <div className="row border-t border-line pt-4"><strong>Total · {money(o.total)}</strong>{o.method}</div>
      {id ? <button className="action quiet" onClick={()=>{setActiveStore(o.storeId);navigate("/seller/pesanan");}}>Demo penjual · Proses pesanan</button> :
        <Link className="textlink" to={"/pesanan/"+o.id}>Lihat status</Link>}
    </section>)}
    <Link to="/" className="textlink">Kembali ke beranda</Link>
  </div>;
}
