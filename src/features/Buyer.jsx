import { useState } from "react";
import { Link, useLocation, useNavigate, useParams, useSearchParams, Navigate } from "react-router-dom";
import { CheckCircle, QrCode, Store, ShoppingBag, ArrowLeft, MapPin, Trash2, Check, ArrowRight } from "lucide-react";
import Guide from "../components/navigation/Guide";
import Dialog from "../components/ui/Dialog";
import { useApp } from "../context/useApp";
import { formatCurrency as money } from "../utils/currency";
import ProductCard from "../components/cards/ProductCard";
import StatusBadge from "../components/ui/StatusBadge";

function Empty({title, hint}) {
  return <div className="mx-auto max-w-lg space-y-6 py-16 text-center">
    <div className="mx-auto grid size-20 place-items-center rounded-full bg-soft text-primary"><ShoppingBag size={34}/></div>
    <h1 className="page-title">{title}</h1>
    {hint && <p>{hint}</p>}
    <div className="flex flex-wrap justify-center gap-5"><Link className="action" to="/jelajahi">Jelajahi produk</Link><Guide/></div></div>;
}

function Steps({step}) {
  return <ol aria-label="Tahap belanja" className="purchase-steps">
    {["Keranjang","Periksa","Bayar","Pesanan"].map((title,i) =>
      <li key={title} aria-current={step === i ? "step" : undefined} className={step >= i ? "active" : ""}>
        <span>{i < step ? <Check size={17} aria-label="Selesai"/> : i + 1}</span>{title}
      </li>
    )}
  </ol>;
}

function AddProduct({product, quantity, open, addToCart}) {
  const [count,setCount]=useState(1);
  const remaining=product.stock-quantity;
  const reason=!open?"Toko tutup":product.isAvailable===false?"Tidak tersedia":
    product.stock===0?"Stok habis":!(remaining>0)?"Batas stok tercapai":"";
  return <>
    <div className="row">
      <div><strong>Jumlah</strong><p className="text-sm" role="status">Stok {product.stock} · {quantity} di keranjang</p></div>
      {!reason && <div className="quantity">
        <button aria-label="Kurangi jumlah" disabled={count<=1} onClick={()=>setCount(count-1)}>−</button>
        <output>{count}</output>
        <button aria-label="Tambah jumlah" disabled={count>=remaining} onClick={()=>setCount(count+1)}>+</button>
      </div>}
    </div>
    {!reason && <div className="row"><span>{quantity?"Subtotal tambahan":"Subtotal"}</span><strong>{money(product.price*count)}</strong></div>}
    <div className="product-actions flex flex-wrap gap-3">
      <button className={quantity ? "action quiet" : "action"} disabled={!!reason}
        onClick={()=>{addToCart(product.id,count,{notify:false});setCount(1);}}>
        <ShoppingBag size={18}/>{reason || (quantity?"Tambah lagi":"Tambah ke keranjang")}
      </button>
      {quantity>0 && <Link className="action" to="/keranjang">Lihat keranjang <ArrowRight size={17}/></Link>}
    </div>
  </>;
}

export function Details({store}) {
  const {id}=useParams();
  const {state}=useLocation();
  const {products,stores,cart,addToCart}=useApp();
  const product=products.find(p=>p.id===id);
  const shop=stores.find(s=>s.id===(store?id:product?.storeId));
  const item=store?shop:product;
  if(!shop || !item) return <Empty title="Data tidak ditemukan"/>;
  const quantity=cart.find(i=>i.productId===id)?.quantity || 0;
  const related=products.filter(p=>p.storeId===shop.id && p.id!==id);
  return <div className="space-y-6">
    <Link to={state?.from || "/jelajahi"} className="textlink min-h-11"><ArrowLeft size={16}/> {state?.from ? "Kembali" : "Kembali ke katalog"}</Link>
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
        {!store && <AddProduct key={id} product={product} quantity={quantity} open={shop.isOpen} addToCart={addToCart}/>}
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
  const [removing,setRemoving]=useState(null);
  const [paymentId]=useState(()=>crypto.randomUUID());
  const {cartGroups,updateCartQuantity,removeFromCart,stores}=useApp();
  const [params]=useSearchParams();
  const groups=cartGroups.filter(g=>!checkout || g.storeId===(params.get("toko") || cartGroups[0]?.storeId));
  if(checkout && !groups.length) return <Navigate replace to="/keranjang"/>;
  if(!groups.length) return <Empty title="Keranjang masih kosong" hint="Tekan Tambah pada produk yang kamu suka. Barang akan muncul di sini sebelum dibayar."/>;
  return <div className="mx-auto max-w-4xl space-y-6">
    <Steps step={checkout?1:0}/>
    {removing && <Dialog title="Hapus dari keranjang?" onDismiss={()=>setRemoving(null)}>
      <p>{removing.quantity} × {removing.name}</p>
      <div className="row mt-6">
        <button className="action quiet" onClick={()=>setRemoving(null)}>Batal</button>
        <button className="action bg-red-700 hover:bg-red-800" onClick={()=>{removeFromCart(removing.id);setRemoving(null);}}>Ya, hapus</button>
      </div>
    </Dialog>}
    <h1 className="page-title">{checkout?"Periksa pesanan":"Keranjang belanja"}</h1>
    <p>{checkout?"Periksa jumlah dan total sebelum membayar. Pesanan diambil sendiri setelah toko menandainya siap.":
      groups.length>1?"Bayar satu toko dulu. Barang dari toko lain tetap ada di keranjang.":"Atur jumlah barang, lalu periksa pesanan sebelum membayar."}</p>
    {groups.map(g=>{
      const shop=stores.find(s=>s.id===g.storeId);
      const valid=shop?.isOpen && g.items.every(i=>i.stock>=i.quantity && i.isAvailable!==false);
      return <section key={g.storeId} className="panel space-y-5">
        <h2 className="flex items-center gap-3 font-body text-xl font-bold"><Store size={21}/>{g.storeName}</h2>
        {g.items.map(i=><div key={i.id} className="row border-b border-line pb-4">
          <div className="flex items-center gap-3">
            {i.image && <img className="size-20 rounded-xl object-cover" src={i.image} alt=""/>}
            <div><Link className="textlink" state={{from:"/keranjang"}} to={"/produk/"+i.id}>{i.name}</Link>
              <p className="text-sm">{i.quantity} × {money(i.price)}</p></div>
          </div>
          {!checkout && <div className="flex flex-wrap items-center gap-3">
            <button className="flex min-h-11 items-center gap-1 text-sm hover:underline" aria-label={"Hapus "+i.name} onClick={()=>setRemoving(i)}><Trash2 size={16}/>Hapus</button>
            <div className="quantity">
              <button disabled={i.quantity<=1 || !i.stock} aria-label={"Kurangi "+i.name} onClick={()=>updateCartQuantity(i.id,i.quantity-1)}>−</button>
              <output>{i.quantity}</output>
              <button disabled={i.quantity>=i.stock} aria-label={"Tambah "+i.name} onClick={()=>updateCartQuantity(i.id,i.quantity+1)}>+</button>
            </div>
          </div>}
          <strong>{money(i.lineTotal)}</strong>
          {i.quantity>=i.stock && <p className="w-full text-sm font-bold">{!i.stock?"Stok habis. Hapus produk ini untuk melanjutkan.":i.stock<i.quantity?"Stok tersisa "+i.stock+". Kurangi jumlah barang.":"Semua stok tersedia sudah dipilih."}</p>}
        </div>)}
        {checkout && <div className="rounded-xl bg-soft p-4">Ambil di {g.storeName}, {shop?.location}<br/>QRIS simulasi · Tanpa biaya tambahan</div>}
        <div className="row text-lg font-bold"><span>Total</span><strong aria-live="polite" className="text-xl text-primary">{money(g.subtotal)}</strong></div>
        <div className="row">
          <Link className="textlink" to={checkout?"/keranjang":"/jelajahi"}>{checkout?"Ubah keranjang":"Lanjut belanja"}</Link>
          {valid ? <Link className="action" to={checkout?"/pembayaran/"+paymentId+"?toko="+g.storeId:"/checkout?toko="+g.storeId}>
            {checkout?"Lanjut ke pembayaran":"Periksa pesanan"}<ArrowRight size={18}/></Link> : <p role="alert">Toko tutup atau stok berubah. Periksa kembali keranjang.</p>}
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
  if(orders.some(o=>o.id===id)) return <Navigate replace state={{paid:true}} to={"/pesanan/"+id}/>;
  const group=cartGroups.find(g=>g.storeId===params.get("toko"));
  if(!group || !stores.find(s=>s.id===group.storeId)?.isOpen ||
     group.items.some(i=>i.quantity>i.stock || i.isAvailable===false)) return <div className="space-y-5 py-10 text-center">
       <h1 className="page-title">Pesanan berubah</h1>
       <p>Periksa kembali isi keranjang dan stok barang sebelum membayar.</p>
       <Link className="action" to="/keranjang">Periksa keranjang</Link>
     </div>;
  return <div className="mx-auto max-w-4xl space-y-6"><Steps step={2}/><section className="panel mx-auto max-w-lg space-y-5 text-center">
    <h1 className="page-title">Simulasi QRIS</h1>
    <p>{group.storeName}</p>
    <div className="mx-auto grid size-36 place-items-center rounded-2xl bg-soft"><QrCode size={96} className="text-primary" aria-hidden="true"/></div>
    <p className="text-3xl font-bold">{money(group.subtotal)}</p>
    <p className="demo-note">Pembayaran ini hanya simulasi. Tidak perlu memindai kode atau mengirim uang.</p>
    {failed && <p className="rounded-xl bg-red-50 p-4 text-red-800" role="alert">Pembayaran gagal. Barang tetap di keranjang. Coba bayar lagi.</p>}
    <button className="action w-full" onClick={()=>record({id,storeId:group.storeId,channel:"Marketplace",method:"QRIS simulasi",
      items:group.items.map(i=>({productId:i.id,quantity:i.quantity}))})}>{failed?"Coba bayar lagi":"Bayar sekarang (simulasi)"}</button>
    <div className="row"><Link className="textlink min-h-11" to={"/checkout?toko="+group.storeId}>Periksa kembali</Link>
      {!failed && <button className="textlink min-h-11" onClick={()=>setFailed(true)}>Uji pembayaran gagal</button>}</div>
  </section></div>;
}

export function Orders(){
  const {id}=useParams();
  const {state}=useLocation();
  const {orders,stores,setActiveStore,cartCount}=useApp();
  const navigate=useNavigate();
  const list=orders.filter(o=>!id || o.id===id);
  if(!list.length) return <Empty title={id?"Pesanan tidak ditemukan":"Belum ada pesanan"} hint="Setelah membayar, kamu bisa melihat kapan barang siap diambil di sini."/>;
  const instructions={pending:"Menunggu konfirmasi toko",processing:"Pesanan sedang disiapkan",ready:"Pesanan sudah bisa diambil",completed:"Pesanan sudah diambil"};
  return <div className="mx-auto max-w-2xl space-y-5">
    {id && state?.paid && <Steps step={3}/>}
    <h1 className="page-title">{id?"Status pesanan":"Pesanan saya"}</h1>
    {list.map(o=><section className="panel space-y-4" key={o.id}>
      <div className="row"><span className="flex gap-2 text-primary"><CheckCircle/> Pembayaran berhasil</span>{!id && <StatusBadge status={o.status}/>}</div>
      <h2 className="section-title">{instructions[o.status]}</h2>
      {id && <ol className="order-progress" aria-label="Tahap pesanan">
        {["Menunggu","Diproses","Siap diambil","Selesai"].map((label,index)=>{
          const step=Object.keys(instructions).indexOf(o.status);
          return <li key={label} aria-current={step===index?"step":undefined} className={index<=step?"reached":""}>{label}</li>;
        })}
      </ol>}
      {id && <p className="demo-note">{{
        pending:"Tunggu penjual menerima pesanan. Kamu bisa kembali lewat menu Pesanan.",
        processing:"Penjual sedang menyiapkan barang. Tunggu sampai statusnya berubah menjadi Siap diambil.",
        ready:"Tunjukkan nomor pesanan di bawah ini saat mengambil barang di toko.",
        completed:"Pesanan selesai. Rincian pembelian tetap tersedia di menu Pesanan."
      }[o.status]}</p>}
      <p className="row"><strong>{stores.find(s=>s.id===o.storeId)?.name}</strong>
        <strong className={o.status==="ready"?"rounded-xl bg-soft px-3 py-1 text-2xl text-primary":""}>#{o.id.slice(0,6)}</strong>
      </p>
      {id && <p className="flex items-center gap-2"><MapPin size={18}/>Ambil di toko · {stores.find(s=>s.id===o.storeId)?.location}</p>}
      {o.items.map(i=><p key={i.productId} className="row">{i.quantity} × {i.name}<span>{money(i.price*i.quantity)}</span></p>)}
      <div className="row border-t border-line pt-4"><strong>Total · {money(o.total)}</strong>{o.method}</div>
      {id ? <button className="textlink min-h-11" onClick={()=>{setActiveStore(o.storeId);navigate("/seller/pesanan?order="+o.id);}}><Store size={18}/>Lihat sebagai penjual</button> :
        <Link className="textlink" to={"/pesanan/"+o.id}>Lihat status</Link>}
    </section>)}
    <div className="row"><Link to="/" className="textlink min-h-11">Kembali ke beranda</Link>
      {cartCount>0 && <Link className="action" to="/keranjang">Lanjut ke keranjang ({cartCount})</Link>}
    </div>
  </div>;
}
