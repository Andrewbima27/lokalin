import { useState } from "react";
import { Link, Navigate, useLocation } from "react-router-dom";
import { ArrowLeft, ArrowRight, Eye, EyeOff, Mail, LockKeyhole, Store, CircleHelp } from "lucide-react";
import { useApp } from "../context/useApp";
import { demoAccounts } from "../context/sellerAccounts";
import Brand from "../components/navigation/Brand";
import Dialog from "../components/ui/Dialog";
import "./seller-access.css";

export default function SellerAccess({register=false}) {
  const {activeStoreId, authenticate}=useApp();
  const {state}=useLocation();
  const [visible,setVisible]=useState(false);
  const [help,setHelp]=useState(false);
  const [busy,setBusy]=useState(false);
  const [error,setError]=useState("");
  const [email,setEmail]=useState("");
  const [password,setPassword]=useState("");
  const demo=demoAccounts[0];
  const destination=state?.from || "/seller/dashboard";
  if(activeStoreId) return <Navigate replace to={register?"/seller/produk/tambah":destination}/>;

  async function submit(event){
    event.preventDefault();
    const data=Object.fromEntries(new FormData(event.currentTarget));
    setBusy(true);
    setError("");
    try {
      setError(await authenticate(data) || "");
    } catch {
      setError("Akun belum bisa dibuka. Pastikan penyimpanan browser aktif dan gunakan koneksi HTTPS.");
    } finally {
      setBusy(false);
    }
  }

  return <main id="utama" tabIndex={-1} className="seller-access">
    <div className="access-photo">
      <img src="/demo/perajin.webp" alt="Perajin membentuk vas tanah liat di bengkel keramik" />
      <p>Dari tanganmu,<br/><em>untuk Bekasi.</em></p>
    </div>
    <div className="access-content">
      <div className="access-nav">
        <Brand/>
        <Link className="textlink min-h-11 text-sm" to="/"><ArrowLeft size={16}/>Kembali belanja</Link>
      </div>
      <div className="access-center">
        <form className="access-form" onSubmit={submit} onInput={()=>setError("")}>
          <div className="flex items-center gap-2 font-bold text-primary"><Store size={20}/>Pusat Penjual</div>
          <h1>{register?"Daftarkan toko":"Masuk ke toko"}</h1>
          <p className="access-intro">{register?"Buat toko demo di browser ini. Gunakan email dan kata sandi contoh.":"Kelola pesanan, stok, dan penjualan tokomu."}</p>
          {register && <label>Nama toko
            <span className="access-input"><Store/><input name="shopName" required maxLength={40} placeholder="Nama yang dilihat pembeli"/></span>
          </label>}
          <label>Email
            <span className="access-input"><Mail/><input type="email" name="email" required autoComplete="username"
              value={email} onChange={e=>setEmail(e.target.value)} placeholder="nama@contoh.id"/></span>
          </label>
          <div>
            <div className="row">
              <label htmlFor="password">Kata sandi</label>
              {!register && <button className="textlink text-sm" type="button" onClick={()=>setHelp(true)}>Bantuan masuk</button>}
            </div>
            <span className="access-input"><LockKeyhole/>
              <input id="password" name="password" type={visible?"text":"password"} required
                value={password} onChange={e=>setPassword(e.target.value)}
                minLength={register?8:undefined} autoComplete={register?"new-password":"current-password"}
                placeholder={register?"Minimal 8 karakter":"Masukkan kata sandi"}/>
              <button type="button" className="icon-control" aria-label={visible?"Sembunyikan kata sandi":"Tampilkan kata sandi"}
                onClick={()=>setVisible(!visible)}>{visible?<EyeOff size={20}/>:<Eye size={20}/>}</button>
            </span>
          </div>
          {error && <p role="alert" className="text-red-800">{error}</p>}
          <button className="action w-full" disabled={busy}>{busy?"Memproses…":register?"Buat toko":"Masuk"}<ArrowRight size={19}/></button>
          {!register && <button type="button" className="action quiet w-full" onClick={()=>{
            setEmail(demo.email);setPassword(demo.password);setError("");setVisible(false);
          }}>Isi akun demo</button>}
          <p className="text-center">{register?"Sudah punya toko?":"Belum punya toko?"}{" "}
            <Link className="textlink" state={state} to={register?"/seller/masuk":"/seller/daftar"}>{register?"Masuk":"Daftar sekarang"}</Link>
          </p>
        </form>
      </div>
      <p className="access-caption"><CircleHelp size={16}/>Simulasi lokal · Gunakan data contoh</p>
    </div>
    {help && <Dialog title="Bantuan masuk" onDismiss={()=>setHelp(false)}>
      <p>Untuk mencoba Kedai Rasa Nusa, pilih “Isi akun demo” lalu tekan “Masuk”.</p>
      <p className="mt-3">Toko yang kamu daftarkan hanya tersedia di browser asal. Pemulihan kata sandi melalui email belum tersedia dalam demo.</p>
      <button className="action mt-6" onClick={()=>setHelp(false)}>Kembali ke form</button>
    </Dialog>}
  </main>;
}
