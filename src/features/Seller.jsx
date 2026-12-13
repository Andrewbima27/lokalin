import { useEffect, useRef, useState } from "react";
import { Link, useNavigate, useParams, useSearchParams } from "react-router-dom";
import { ImagePlus, Upload, Wallet, Package, ClipboardList, Store, ArrowRight, ShoppingBag, Receipt, Plus, CheckCircle, ArrowLeft, Maximize2 } from "lucide-react";
import OrderQr from "../components/ui/OrderQr";
import { useApp } from "../context/useApp";
import { products as initialProducts } from "../data/products";
import { formatCurrency as money } from "../utils/currency";
import StatusBadge from "../components/ui/StatusBadge";
import StatisticCard from "../components/cards/StatisticCard";
import Dialog from "../components/ui/Dialog";
import Guide from "../components/navigation/Guide";

const titles = {
  dashboard:"Ringkasan usaha", pesanan:"Pesanan masuk", produk:"Produk dan stok",
  "produk/tambah":"Tambah produk", "produk/:id/edit":"Edit produk",
  kasir:"Kasir digital", transaksi:"Riwayat transaksi", laporan:"Laporan penjualan"
};

async function preparePhoto(file){
  const bitmap=await createImageBitmap(file);
  try {
    const scale=Math.min(1,960/Math.max(bitmap.width,bitmap.height));
    const canvas=document.createElement("canvas");
    canvas.width=Math.max(1,Math.round(bitmap.width*scale));
    canvas.height=Math.max(1,Math.round(bitmap.height*scale));
    const ctx=canvas.getContext("2d");
    ctx.drawImage(bitmap,0,0,canvas.width,canvas.height);
    return canvas.toDataURL("image/webp",0.82);
  } finally {
    bitmap.close();
  }
}

function Editor({shop,product}){
  const {saveProduct,products}=useApp();
  const categories=[...new Set([...initialProducts,...products].map(p=>p.category).filter(Boolean))];
  const navigate=useNavigate();
  const picker=useRef(null);
  const [image,setImage]=useState(product?.image ?? "");
  const [processing,setProcessing]=useState(false);
  const [photoError,setPhotoError]=useState("");
  const [saveError,setSaveError]=useState("");
  async function choosePhoto(e){
    const file=e.target.files[0];
    if(!file) return;
    e.target.value="";
    setSaveError("");
    if(!["image/jpeg","image/png","image/webp"].includes(file.type) || file.size>5*1024*1024){
      setPhotoError("Pilih foto JPG, PNG, atau WebP hingga 5 MB.");
      return;
    }
    setProcessing(true);
    setPhotoError("");
    try {
      setImage(await preparePhoto(file));
    } catch {
      setPhotoError("Foto tidak bisa dibuka. Coba pilih foto lain.");
    } finally {
      setProcessing(false);
    }
  }
  function submit(e){
    e.preventDefault();
    const values=Object.fromEntries(new FormData(e.currentTarget));
    if(processing) return;
    const saved=saveProduct({...product,...values,image,id:product?.id || crypto.randomUUID(),storeId:shop.id,
      price:Number(values.price),stock:Number(values.stock)});
    if(!saved) return setSaveError("Produk belum tersimpan. Periksa ruang penyimpanan browser atau coba foto yang lebih kecil.");
    navigate("/seller/produk");
  }
  return <form className="panel grid gap-4 md:grid-cols-2 md:gap-6 lg:p-8" onSubmit={submit}
    onInput={e=>e.target.setCustomValidity("")}
    onInvalid={e=>{
      const field=e.target;
      if(field.name==="category"){
        field.setCustomValidity("Pilih kategori produk sebelum menyimpan.");
        return;
      }
      field.setCustomValidity(field.type==="number"
        ? "Masukkan angka bulat dari "+field.min+" sampai 999999999 tanpa titik atau koma."
        : "Isi bagian ini sebelum menyimpan produk.");
    }}>
    <div className="col-span-full flex flex-wrap items-center gap-4 border-b border-line pb-5">
      {image ? <img className="size-24 rounded-xl object-cover" src={image} alt="Pratinjau foto produk"/> :
        <div className="grid size-24 place-items-center rounded-xl border border-dashed border-primary/50 bg-soft text-primary">
          <ImagePlus size={30} aria-hidden="true"/>
        </div>}
      <div className="min-w-0 flex-1 basis-48">
        <p className="font-bold">Foto produk <span className="font-normal text-muted">(opsional)</span></p>
        <p id="photo-help" className="mb-2 text-sm text-muted">JPG, PNG, atau WebP hingga 5 MB.</p>
        <input hidden ref={picker} type="file" accept="image/jpeg,image/png,image/webp" onChange={choosePhoto}/>
        <div className="flex flex-wrap gap-x-5">
          <button type="button" className="action quiet" disabled={processing} aria-describedby="photo-help"
            onClick={()=>picker.current.click()}>
            <Upload size={17} aria-hidden="true"/>{processing?"Memproses…":image?"Ganti foto":"Pilih foto"}
          </button>
          {image && <button type="button" className="min-h-11 text-sm font-bold text-red-800 hover:underline"
            disabled={processing} onClick={()=>{setImage("");setPhotoError("");setSaveError("");}}>Hapus foto</button>}
        </div>
        {photoError && <p role="alert" className="mt-2 text-sm text-red-800">{photoError}</p>}
      </div>
    </div>
    {Object.entries({name:"Nama produk",category:"Kategori",price:"Harga satuan (Rp)",stock:"Stok",description:"Deskripsi"}).map(([name,label])=>{
      const numeric=["price","stock"].includes(name);
      return <label key={name} className={name==="description" ? "col-span-full font-bold" : "min-w-0 font-bold"}>{label}
        {name==="category" ? (
          <select name="category" className="field mt-2 cursor-pointer font-normal" required defaultValue={product?.category ?? ""}>
            <option value="" disabled>Pilih kategori</option>
            {categories.map(category=><option key={category} value={category}>{category}</option>)}
          </select>
        ) : <input name={name} className="field mt-2 font-normal" type={numeric?"number":"text"} inputMode={numeric?"numeric":undefined}
          min={name==="price"?1:0} max={numeric?999999999:undefined} maxLength={name==="description"?240:60}
          pattern={numeric?undefined:".*\\S.*"} required defaultValue={product?.[name] ?? ""}/>}
        {numeric && <span className="mt-1 block text-sm font-normal text-muted">
          {name==="price"?"Contoh, tulis 18000 untuk Rp 18.000.":"Isi 0 jika produk habis. Pembeli tetap bisa melihat produknya."}
        </span>}
      </label>;
    })}
    {saveError && <p role="alert" className="col-span-full text-red-800">{saveError}</p>}
    <div className="row col-span-full md:justify-end md:gap-6 md:border-t md:border-line md:pt-5"><Link className="textlink" to="/seller/produk">Batal</Link>
      <button className="action" disabled={processing}>Simpan produk</button></div>
  </form>;
}

function CashierQr({shopName,total,onReview}){
  const [expanded,setExpanded]=useState(false);
  const amount=money(total);
  const code=<OrderQr shopName={shopName} total={total}/>;
  return <>
    <button type="button" className="w-full rounded-xl border border-line pb-3 text-primary hover:border-primary"
      aria-haspopup="dialog" aria-label="Perbesar QR untuk pembeli" onClick={()=>setExpanded(true)}>
      <span className="mx-auto block max-w-52">{code}</span>
      <span className="flex items-center justify-center gap-2 text-sm"><Maximize2 size={16}/>Perbesar QR untuk pembeli</span>
    </button>
    {expanded && <Dialog title="QRIS simulasi" onDismiss={()=>setExpanded(false)}>
      <div className="text-center">
        <p className="flex items-center justify-center gap-2 font-bold"><Store size={18}/>{shopName}</p>
        <strong className="mt-2 block text-3xl text-primary">{amount}</strong>
        <div className="mx-auto max-w-[min(340px,42dvh)]">{code}</div>
        <p className="mb-5 text-sm">Pindai dengan kamera untuk melihat total demo. Tidak ada uang yang ditagih.</p>
        <div className="row">
          <button className="action quiet" onClick={()=>setExpanded(false)}>Kembali</button>
          <button className="action" onClick={()=>{setExpanded(false);onReview();}}>Periksa transaksi</button>
        </div>
      </div>
    </Dialog>}
  </>;
}

function Register({products,shop}){
  const {record,transactions}=useApp();
  const [drafts,setDrafts]=useState({});
  const draft=drafts[shop.id] || {};
  const {counts={},method="Tunai",receipt}=draft;
  const updateDraft=changes=>setDrafts({...drafts,[shop.id]:{...draft,...changes}});
  const setQuantity=(id,value)=>updateDraft({counts:{...counts,[id]:value}});
  const [review,setReview]=useState(false);
  const paymentArea=useRef(null);
  useEffect(()=>{
    if(method==="QRIS simulasi") paymentArea.current?.scrollIntoView({block:"nearest"});
  },[method]);
  const items=products.filter(p=>counts[p.id]>0);
  const total=items.reduce((sum,p)=>sum+p.price*counts[p.id],0);
  const valid=items.length>0 && items.every(p=>counts[p.id]<=p.stock && p.isAvailable!==false);
  const sale=transactions.find(t=>t.id===receipt && t.storeId===shop.id);
  if(sale) return <section className="panel space-y-4">
    <h2 className="section-title flex items-center gap-2 text-primary"><CheckCircle/>Transaksi tercatat</h2>
    <p>{shop.name} · #{sale.id.slice(0,6)} · {sale.method}</p>
    <SaleItems sale={sale}/>
    <p>Stok dan laporan penjualan sudah diperbarui.</p>
    <div className="row"><button className="action" onClick={()=>updateDraft({receipt:null})}>Transaksi baru</button>
      <Link className="textlink" to="/seller/transaksi">Lihat riwayat</Link></div>
  </section>;
  function handlePayment(){
    const id=crypto.randomUUID();
    record({id,storeId:shop.id,method,channel:"Kasir",
      items:items.map(p=>({productId:p.id,quantity:counts[p.id]}))});
    updateDraft({receipt:id,counts:{},method:"Tunai"});
    setReview(false);
  }
  const summary=<>
    {items.map(p=><div className="row" key={p.id}><span>{counts[p.id]} × {p.name}</span><span>{money(counts[p.id]*p.price)}</span></div>)}
    <div className="row border-t border-line pt-3" aria-live="polite">Total<strong className="text-xl">{money(total)}</strong></div>
  </>;
  return <div className="grid items-start gap-5 md:grid-cols-[1.6fr_1fr]">
    {review && valid && <Dialog title="Pembayaran sudah diterima?" onDismiss={()=>setReview(false)}>
      <div className="space-y-4">
        <p>{shop.name} · {method}</p>
        {summary}
        <p className="demo-note">Setelah dicatat, stok langsung berkurang dan penjualan masuk ke laporan demo.</p>
        <div className="row">
          <button className="action quiet" onClick={()=>setReview(false)}>Kembali</button>
          <button className="action" onClick={handlePayment}>Ya, catat transaksi</button>
        </div>
      </div>
    </Dialog>}
    <div className="panel divide-y divide-line">
      {products.map(p=>{
        const qty=counts[p.id]||0;
        return <div key={p.id} className="row py-4">
          <ProductSummary product={p}/>
          <div className="quantity ml-auto">
            <button aria-label={"Kurangi "+p.name} disabled={!qty} onClick={()=>setQuantity(p.id,qty-1)}>−</button>
            <output>{qty}</output>
            <button aria-label={"Tambah "+p.name} disabled={qty>=p.stock || p.isAvailable===false} onClick={()=>setQuantity(p.id,qty+1)}>+</button>
          </div>
        </div>;
      })}
    </div>
    <div className="panel space-y-4">
      <h2 className="section-title">Ringkasan kasir</h2>
      {!items.length && <p>Pilih produk dengan tombol +.</p>}
      {summary}
      <div ref={paymentArea} className="space-y-4">
        <label className="block">Metode pembayaran<select className="field mt-2" value={method} onChange={e=>updateDraft({method:e.target.value})}>
          <option>Tunai</option><option>QRIS simulasi</option>
        </select></label>
        {items.length>0 && !valid && <p role="alert" className="text-red-800">Stok berubah. Kurangi jumlah produk sebelum membayar.</p>}
        {method==="QRIS simulasi" && valid && <CashierQr shopName={shop.name} total={total} onReview={()=>setReview(true)}/>}
        <button className="action w-full" disabled={!valid} onClick={()=>setReview(true)}>Periksa transaksi</button>
      </div>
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

function Overview({sales, pending, low, catalog, shop}) {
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
          <Link className="textlink mt-2 min-h-11" to={"/toko/"+shop.id}>Lihat toko sebagai pembeli <ArrowRight size={16}/></Link>
        </div>}
        {pending.slice(0,3).map(order => (
          <Link className="row mt-4 border-t border-line pt-4 hover:text-primary" key={order.id} to={"/seller/pesanan?order="+order.id}>
            <span><strong>{order.items[0].name}</strong>{order.items.length > 1 && " dan lainnya"}
              <span className="mt-1 block text-sm text-muted">#{order.id.slice(0,6)} · {money(order.total)}</span>
            </span>
            <span className="flex items-center gap-3"><StatusBadge status={order.status}/><ArrowRight size={17}/></span>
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
        <p className="mt-2 text-sm text-muted">{!catalog.length?"Tambahkan produk pertama untuk membuka etalase.":low.length ? low.length + " produk tersisa 5 atau kurang" : "Semua produk tersedia lebih dari 5 unit"}</p>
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

function SaleItems({sale}){
  return <>
    {sale.items.map(i=><div key={i.productId} className="row"><span>{i.quantity} × {i.name}</span>{money(i.quantity*i.price)}</div>)}
    <div className="row border-t border-line pt-3">Total<strong className="text-lg">{money(sale.total)}</strong></div>
  </>;
}

const nextAction={
  pending:["Pembeli sudah membayar. Terima pesanan untuk mulai menyiapkan barang.", "Terima pesanan"],
  processing:["Setelah semua barang siap, beri tahu pembeli agar bisa datang ke toko.", "Tandai siap diambil"],
  ready:["Cocokkan nomor pesanan dengan yang ditunjukkan pembeli sebelum menyerahkan barang.", "Selesaikan pesanan"],
  completed:["Barang sudah diserahkan. Penjualan ini sudah masuk laporan."]
};

function OrderActions({order}){
  const [confirming,setConfirming]=useState(false);
  const {advance}=useApp();
  const [hint,action]=nextAction[order.status] || [];
  return <>
    <p className="demo-note" role="status">{hint}</p>
    <div className="row">
      <Link className="textlink min-h-11" state={{previewFrom:"/seller/pesanan?order="+order.id}} to={"/toko/"+order.storeId}><Store size={17}/>Lihat etalase sebagai pembeli</Link>
      {action && <button className="action" onClick={()=>order.status==="ready" ? setConfirming(true) : advance(order)}>{action}</button>}
    </div>
    {confirming && <Dialog title="Barang sudah diserahkan?" onDismiss={()=>setConfirming(false)}>
      <p className="mb-4">Pesanan #{order.id.slice(0,6)}</p>
      <SaleItems sale={order}/>
      <div className="row mt-6">
        <button className="action quiet" onClick={()=>setConfirming(false)}>Belum</button>
        <button className="action" onClick={()=>{setConfirming(false);advance(order);}}>Ya, sudah diserahkan</button>
      </div>
    </Dialog>}
  </>;
}

function History({list,orders=false}){
  const {activeStoreId}=useApp();
  const [params]=useSearchParams();
  const selected=orders && params.get("order");
  const visible=selected ? list.filter(t=>t.id===selected) : list;
  return <div className="space-y-4">
    {selected && <Link className="textlink min-h-11" to="/seller/pesanan"><ArrowLeft size={17}/>Semua pesanan</Link>}
    {!visible.length && <section className="panel py-12 text-center">
      <p>{selected?"Pesanan ini tidak ditemukan di toko aktif.":orders?"Belum ada pesanan dari pembeli.":"Belum ada transaksi untuk toko ini."}</p>
      <Link className="textlink mt-3 min-h-11" to={orders?"/toko/"+activeStoreId:"/seller/kasir"}>
        {orders?"Lihat toko sebagai pembeli":"Buka kasir"}<ArrowRight size={17}/>
      </Link>
    </section>}
    {visible.map(t=>
      <article className="panel space-y-4" key={t.id}>
        <div className="row"><strong>#{t.id.slice(0,6)} · {t.channel}</strong>
          {orders && <StatusBadge status={t.status}/>}</div>
        <p className="text-sm text-muted">{new Date(t.createdAt).toLocaleString("id-ID",{timeZone:"Asia/Jakarta",dateStyle:"medium",timeStyle:"short"})} WIB · {t.method}</p>
        {orders && t.customer && <p><strong>{t.customer.name}</strong> · WhatsApp {t.customer.phone}</p>}
        <SaleItems sale={t}/>
        {orders && <OrderActions order={t}/>}
      </article>)}
  </div>;
}

export default function Seller({page}){
  const {stores,activeStoreId,products,transactions,orders}=useApp();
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
  const hints={
    kasir:"Untuk pembelian langsung di toko. Pesanan online sudah tercatat otomatis.",
    pesanan:"Proses pesanan yang sudah dibayar. Stok berkurang saat pembayaran berhasil.",
    produk:"Perbarui harga dan jumlah barang yang bisa dipesan pembeli.",
    transaksi:"Riwayat pembayaran dari pesanan online dan kasir, mulai dari yang terbaru."
  };
  return <div className={page.startsWith("produk/") ? "mx-auto max-w-4xl space-y-6" : "space-y-6"}>
    <div className="space-y-3">
      {page.startsWith("produk/") ?
        <Link className="textlink min-h-11" to="/seller/produk"><ArrowLeft size={17}/>Produk {shop.name}</Link> :
        page!=="pesanan" && <Link className="textlink min-h-11" to={"/toko/"+shop.id}><Store size={18}/>Lihat etalase <ArrowRight size={16}/></Link>}
      <div className="row">
        <h1 className="page-title">{titles[page]}</h1>
        {dashboard && <div className="row">
          <Guide seller/>
          <Link className="action" to="/seller/kasir"><ShoppingBag size={18}/>Buka kasir</Link>
        </div>}
        {page==="produk" && <Link className="action" to="/seller/produk/tambah"><Plus size={18}/>Tambah produk</Link>}
      </div>
      {hints[page] && <p>{hints[page]}</p>}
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
      {dashboard ? <Overview sales={sales} pending={pending} low={low} catalog={catalog} shop={shop}/> : <section className="panel space-y-5">
        <h2 className="section-title">Penjualan per kanal</h2>
        {["Marketplace","Kasir"].map(channel=>{
          const list=sales.filter(t=>t.channel===channel);
          return <p key={channel} className="row">{channel} · {list.length} transaksi<strong>{money(sum(list))}</strong></p>;
        })}
        <Link className="textlink" to="/seller/transaksi">Periksa transaksi</Link>
      </section>}
    </>}
    {page==="produk" && <>
      {!catalog.length && <p>Belum ada produk. Pilih Tambah produk untuk mengisi etalasemu.</p>}
      {!!catalog.length && <section className="panel divide-y divide-line">{catalog.map(p=>
        <div className="row py-4" key={p.id}>
          <ProductSummary product={p}/>
          <StatusBadge status={!p.stock?"out-of-stock":p.stock<=5?"low-stock":"available"}/>
          <Link className="action quiet" to={"/seller/produk/"+p.id+"/edit"}>Edit produk</Link>
        </div>)}</section>}
    </>}
    {page.startsWith("produk/") && (id && !product ? <Link className="textlink" to="/seller/produk">Kembali ke produk toko ini</Link> :
      <Editor key={activeStoreId+id} shop={shop} product={product}/>)}
    {page==="pesanan" && <History list={[...pending,...queue.filter(o=>o.status==="completed")]} orders/>}
    {page==="transaksi" && <History list={sales}/>}
    {page==="kasir" && <Register products={catalog} shop={shop}/>}
  </div>;
}
