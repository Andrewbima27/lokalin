import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { Wallet, Package, ClipboardList, Store, ArrowRight, ShoppingBag, Receipt, Plus } from "lucide-react";
import { useApp } from "../context/useApp";
import { formatCurrency as money } from "../utils/currency";
import StatusBadge from "../components/ui/StatusBadge";
import StatisticCard from "../components/cards/StatisticCard";

const titles = {
  dashboard:"Ringkasan usaha", pesanan:"Pesanan masuk", produk:"Produk dan stok",
  "produk/tambah":"Tambah produk", "produk/:id/edit":"Edit produk",
  kasir:"Kasir digital", transaksi:"Riwayat transaksi", laporan:"Laporan penjualan"
};

function Editor({shop,product}){
  const {saveProduct}=useApp();
  const navigate=useNavigate();
  function submit(e){
    e.preventDefault();
    const values=Object.fromEntries(new FormData(e.currentTarget));
    saveProduct({...product,...values, id:product?.id || crypto.randomUUID(),storeId:shop.id,
      price:Number(values.price),stock:Number(values.stock)});
    navigate("/seller/produk");
  }
  return <form className="panel max-w-xl space-y-4" onSubmit={submit}>
    {Object.entries({name:"Nama produk",category:"Kategori",price:"Harga satuan (Rp)",stock:"Stok",description:"Deskripsi"}).map(([name,label])=>{
      const numeric=["price","stock"].includes(name);
      return <label key={name} className="block font-bold">{label}
        <input name={name} className="field mt-2 font-normal" type={numeric?"number":"text"}
          min={name==="price"?1:0} max={numeric?999999999:undefined} maxLength={name==="description"?240:60}
          pattern={numeric?undefined:".*\\S.*"} required defaultValue={product?.[name] || (name==="category"?shop.categories[0]:"")}/>
      </label>;
    })}
    <div className="row"><Link className="textlink" to="/seller/produk">Batal</Link>
      <button className="action">Simpan produk</button></div>
  </form>;
}

function Register({products,shop}){
  const {record,transactions}=useApp();
  const [counts,setCounts]=useState({});
  const [receipt,setReceipt]=useState("");
  const [method,setMethod]=useState("Tunai");
  const items=products.filter(p=>counts[p.id]>0);
  const total=items.reduce((sum,p)=>sum+p.price*counts[p.id],0);
  const sale=transactions.find(t=>t.id===receipt);
  if(sale) return <section className="panel space-y-4">
    <h2 className="section-title">Transaksi tercatat</h2>
    <p>{shop.name} · {sale.method} · {money(sale.total)}</p>
    <div className="row"><button className="action" onClick={()=>setReceipt("")}>Transaksi baru</button>
      <Link className="textlink" to="/seller/transaksi">Lihat riwayat</Link></div>
  </section>;
  function handlePayment(){
    const id=crypto.randomUUID();
    record({id,storeId:shop.id,method,channel:"Kasir",
      items:items.map(p=>({productId:p.id,quantity:counts[p.id]}))});
    setReceipt(id);
    setCounts({});
  }
  return <div className="grid items-start gap-5 md:grid-cols-[1.6fr_1fr]">
    <div className="panel divide-y divide-line">
      {products.map(p=>{
        const qty=counts[p.id]||0;
        return <div key={p.id} className="row py-4">
          <ProductSummary product={p}/>
          <div className="flex items-center gap-3">
            <button aria-label={"Kurangi "+p.name} className="action quiet" disabled={!qty} onClick={()=>setCounts({...counts,[p.id]:qty-1})}>−</button>
            {qty}
            <button aria-label={"Tambah "+p.name} className="action quiet" disabled={qty>=p.stock || p.isAvailable===false} onClick={()=>setCounts({...counts,[p.id]:qty+1})}>+</button>
          </div>
        </div>;
      })}
    </div>
    <div className="panel space-y-4">
      <h2 className="section-title">Ringkasan kasir</h2>
      {!items.length && <p>Pilih produk dengan tombol +.</p>}
      {items.map(p=><p key={p.id}>{counts[p.id]} × {p.name}</p>)}
      <strong className="block text-2xl">{money(total)}</strong>
      <label className="block">Metode pembayaran<select className="field mt-2" value={method} onChange={e=>setMethod(e.target.value)}>
        <option>Tunai</option><option>QRIS simulasi</option>
      </select></label>
      <button className="action w-full" disabled={!items.length} onClick={handlePayment}>Catat pembayaran demo</button>
    </div>
  </div>;
}

function ProductSummary({product}) {
  return (
    <div className="flex min-w-0 flex-1 items-center gap-4">
      {product.image && <img src={product.image} alt="" className="size-16 rounded-xl object-cover" />}
      <div>
        <strong>{product.name}</strong>
        <p className="mt-1 text-sm text-muted">{money(product.price)} · Stok {product.stock}</p>
      </div>
    </div>
  );
}

function Overview({sales, pending, low, catalog}) {
  return (
    <div className="grid items-start gap-5 lg:grid-cols-[1.25fr_1fr]">
      <section className="panel">
        <div className="row">
          <h2 className="section-title">Pesanan aktif</h2>
          <Link to="/seller/pesanan" className="textlink text-sm">Lihat pesanan <ArrowRight size={16}/></Link>
        </div>
        {pending.length === 0 && <div className="py-10 text-center">
          <ShoppingBag size={32} className="mx-auto mb-3 text-primary" />
          <p>Belum ada pesanan yang perlu diproses.</p>
        </div>}
        {pending.slice(0,3).map(order => (
          <Link className="row mt-4 border-t border-line pt-4 hover:text-primary" key={order.id} to="/seller/pesanan">
            <span><strong>{order.items[0].name}</strong>{order.items.length > 1 && " dan lainnya"}
              <span className="mt-1 block text-sm text-muted">#{order.id.slice(0,6)} · {money(order.total)}</span>
            </span>
            <StatusBadge status={order.status}/>
          </Link>
        ))}
        <h2 className="section-title mt-6">Transaksi terbaru</h2>
        {!sales.length && <p className="mt-4 text-muted">Penjualan di kasir dan marketplace akan muncul di sini.</p>}
        {sales.slice(0,3).map(sale => (
          <Link to="/seller/transaksi" key={sale.id} className="row mt-4 border-t border-line pt-4 hover:text-primary">
            <span className="flex items-center gap-3"><Receipt size={20}/>{sale.channel} · #{sale.id.slice(0,6)}</span>
            <strong>{money(sale.total)}</strong>
          </Link>
        ))}
      </section>
      <section className="panel">
        <div className="row">
          <h2 className="section-title">Stok produk</h2>
          <Link to="/seller/produk" className="textlink text-sm">Kelola <ArrowRight size={16}/></Link>
        </div>
        <p className="mt-2 text-sm text-muted">{low.length ? low.length + " produk tersisa 5 atau kurang" : "Semua produk tersedia lebih dari 5 unit"}</p>
        {[...catalog].sort((a,b)=>a.stock-b.stock).slice(0,4).map(product =>
          <Link key={product.id} to={"/seller/produk/"+product.id+"/edit"} className="mt-5 flex items-center gap-4 hover:text-primary">
            <ProductSummary product={product}/>
            <ArrowRight size={17}/>
          </Link>)}
        <Link to="/seller/produk/tambah" className="action quiet mt-6 w-full"><Plus size={18}/>Tambah produk</Link>
      </section>
    </div>
  );
}

function History({list,orders=false}){
  const {advance}=useApp();
  const next={pending:"Proses pesanan",processing:"Siap diambil",ready:"Selesaikan pesanan"};
  if(!list.length) return <p className="panel">{orders?"Belum ada pesanan dari marketplace.":"Belum ada transaksi untuk toko ini."}</p>;
  return <div className="space-y-4">{list.map(t=>
    <article className="panel space-y-3" key={t.id}>
      <div className="row"><strong>#{t.id.slice(0,6)} · {t.channel}</strong>
        {orders && <StatusBadge status={t.status}/>}</div>
      <p className="text-sm text-muted">{new Date(t.createdAt).toLocaleString("id-ID",{timeZone:"Asia/Jakarta"})} WIB · {t.method}</p>
      {t.items.map(i=><div key={i.productId} className="row"><span>{i.quantity} × {i.name}</span>{money(i.quantity*i.price)}</div>)}
      <div className="row border-t border-line pt-3"><strong>Total {money(t.total)}</strong>
        {orders && next[t.status] && <button className="action" onClick={()=>advance(t)}>{next[t.status]}</button>}
        {orders && <Link className="textlink" to={"/pesanan/"+t.id}>Lihat sebagai pembeli</Link>}
      </div>
    </article>)}</div>;
}

export default function Seller({page}){
  const {stores,activeStoreId,setActiveStore,products,transactions,orders}=useApp();
  const {id}=useParams();
  const shop=stores.find(s=>s.id===activeStoreId);
  const own=item=>item.storeId===activeStoreId;
  const catalog=products.filter(own);
  const sales=transactions.filter(own);
  const queue=orders.filter(own);
  const pending=queue.filter(o=>o.status!=="completed");
  const low=catalog.filter(p=>p.stock<=5);
  const day=stamp=>new Date(stamp).toLocaleDateString("id-ID",{timeZone:"Asia/Jakarta"});
  const [today]=useState(()=>day(Date.now()));
  const dashboard=page==="dashboard";
  const period=dashboard?sales.filter(t=>day(t.createdAt)===today):sales;
  const sum=list=>list.reduce((amount,t)=>amount+t.total,0);
  const product=catalog.find(p=>p.id===id);
  return <div className="space-y-6">
    <div className="row">
      <div>
        <label className="mb-3 flex max-w-full items-center gap-2 text-sm font-bold text-primary"><Store size={17}/>
        <select aria-label="Toko demo aktif" className="cursor-pointer py-1 pr-2" value={activeStoreId} onChange={e=>setActiveStore(e.target.value)}>
          {stores.map(s=><option key={s.id} value={s.id}>{s.name}</option>)}
        </select>
        </label>
        <h1 className="page-title">{titles[page]}</h1>
      </div>
      {dashboard && <Link className="action" to="/seller/kasir"><ShoppingBag size={18}/>Buka kasir</Link>}
      {page==="produk" && <Link className="action" to="/seller/produk/tambah"><Plus size={18}/>Tambah produk</Link>}
    </div>
    {(dashboard || page==="laporan") && <>
      <div className="sales-summary">
        <div className="row mb-6 text-sm">
          <p>{dashboard?"Hari ini · "+today+" WIB":"Seluruh transaksi demo"}</p>
          {dashboard && <Link className="flex items-center gap-2 font-bold hover:underline" to="/seller/laporan">Lihat laporan <ArrowRight size={16}/></Link>}
        </div>
        <div className="sales-metrics">
        <StatisticCard icon={Wallet} label="Penjualan" value={money(sum(period))}/>
        <StatisticCard icon={ClipboardList} label="Transaksi" value={period.length}/>
        <StatisticCard icon={Package} label="Produk terjual" value={period.flatMap(t=>t.items).reduce((n,i)=>n+i.quantity,0)}/>
        </div>
      </div>
      {dashboard ? <Overview sales={sales} pending={pending} low={low} catalog={catalog}/> : <section className="panel space-y-5">
        <h2 className="section-title">Penjualan per kanal</h2>
        {["Marketplace","Kasir"].map(channel=>{
          const list=sales.filter(t=>t.channel===channel);
          return <p key={channel} className="row">{channel} · {list.length} transaksi<strong>{money(sum(list))}</strong></p>;
        })}
        <Link className="textlink" to="/seller/transaksi">Periksa transaksi</Link>
      </section>}
    </>}
    {page==="produk" && <>
      <section className="panel divide-y divide-line">{catalog.map(p=>
        <div className="row py-4" key={p.id}>
          <ProductSummary product={p}/>
          <StatusBadge status={!p.stock?"out-of-stock":p.stock<=5?"low-stock":"available"}/>
          <Link className="action quiet" to={"/seller/produk/"+p.id+"/edit"}>Edit produk</Link>
        </div>)}</section>
    </>}
    {page.startsWith("produk/") && (id && !product ? <Link className="textlink" to="/seller/produk">Kembali ke produk toko ini</Link> :
      <Editor key={activeStoreId+id} shop={shop} product={product}/>)}
    {page==="pesanan" && <History list={queue} orders/>}
    {page==="transaksi" && <History list={sales}/>}
    {page==="kasir" && <Register key={activeStoreId} products={catalog} shop={shop}/>}
  </div>;
}
