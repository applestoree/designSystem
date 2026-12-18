import { useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import {
  ArrowRight, Check, Heart, Home, Moon, Search, ShoppingBag,
  SlidersHorizontal, Sun, UserRound, X,
} from 'lucide-react';

type Page = 'home' | 'shop' | 'profile';

type Product = {
  id: string;
  title: string;
  brand: string;
  category: string;
  price: number;
  salePrice?: number;
  image: string;
  color: string;
};

const products: Product[] = [
  { id: '1', title: 'Essential Tee', brand: 'TRX Basics', category: 'Apparel', price: 189000, salePrice: 149000, image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=720&q=80', color: 'Cloud white' },
  { id: '2', title: 'Everyday Tote', brand: 'TRX Goods', category: 'Accessories', price: 229000, image: 'https://images.unsplash.com/photo-1594223274512-ad4803739b7c?w=720&q=80', color: 'Sand' },
  { id: '3', title: 'Studio Sneakers', brand: 'TRX Move', category: 'Footwear', price: 699000, salePrice: 559000, image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=720&q=80', color: 'Signal red' },
  { id: '4', title: 'Daily Cap', brand: 'TRX Basics', category: 'Accessories', price: 159000, image: 'https://images.unsplash.com/photo-1521369909029-2afed882baee?w=720&q=80', color: 'Ink black' },
];

const formatPrice = (value: number) => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(value);

function App() {
  const [page, setPage] = useState<Page>('home');
  const [dark, setDark] = useState(false);
  const [query, setQuery] = useState('');
  const [liked, setLiked] = useState<string[]>([]);
  const [cartCount, setCartCount] = useState(0);
  const [notice, setNotice] = useState('');

  const filteredProducts = useMemo(() => products.filter((product) =>
    [product.title, product.brand, product.category].join(' ').toLowerCase().includes(query.toLowerCase()),
  ), [query]);

  const addToCart = (product: Product) => {
    setCartCount((count) => count + 1);
    setNotice(product.title + ' ditambahkan ke keranjang');
    window.setTimeout(() => setNotice(''), 2400);
  };

  return (
    <div className={dark ? 'app dark' : 'app'}>
      <header className="app-header">
        <a className="brand" href="#" onClick={(event) => { event.preventDefault(); setPage('home'); }} aria-label="TRX Apps, kembali ke beranda">
          <img src="https://jhpbtooefyzdndstlzva.supabase.co/storage/v1/object/public/apple/logo.png" alt="TRX Apps" />
          <span>TRX Apps</span>
        </a>
        <div className="header-actions">
          <button className="icon-button" onClick={() => setDark((value) => !value)} aria-label={dark ? 'Gunakan tema terang' : 'Gunakan tema gelap'}>
            {dark ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          <button className="cart-button" onClick={() => setNotice('Keranjang berisi ' + cartCount + ' item')} aria-label={`Buka keranjang, ${cartCount} item`}>
            <ShoppingBag size={20} />
            {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
          </button>
        </div>
      </header>

      <main className="main-content">
        {page === 'home' && <HomePage onShop={() => setPage('shop')} onAdd={addToCart} />}
        {page === 'shop' && <ShopPage query={query} setQuery={setQuery} products={filteredProducts} liked={liked} onLike={(id) => setLiked((items) => items.includes(id) ? items.filter((item) => item !== id) : [...items, id])} onAdd={addToCart} />}
        {page === 'profile' && <ProfilePage dark={dark} onTheme={() => setDark((value) => !value)} />}
      </main>

      {notice && <div className="toast" role="status"><Check size={16} />{notice}<button onClick={() => setNotice('')} aria-label="Tutup notifikasi"><X size={16} /></button></div>}

      <nav className="bottom-nav" aria-label="Navigasi utama">
        <NavItem active={page === 'home'} label="Beranda" icon={<Home size={20} />} onClick={() => setPage('home')} />
        <NavItem active={page === 'shop'} label="Shop" icon={<Search size={20} />} onClick={() => setPage('shop')} />
        <NavItem active={page === 'profile'} label="Profil" icon={<UserRound size={20} />} onClick={() => setPage('profile')} />
      </nav>
    </div>
  );
}

function NavItem({ active, label, icon, onClick }: { active: boolean; label: string; icon: ReactNode; onClick: () => void }) {
  return <button className={active ? 'nav-item active' : 'nav-item'} onClick={onClick} aria-label={label} aria-current={active ? 'page' : undefined}>{icon}<span>{label}</span></button>;
}

function HomePage({ onShop, onAdd }: { onShop: () => void; onAdd: (product: Product) => void }) {
  return <section>
    <div className="hero">
      <div>
        <span className="eyebrow">TRX EDIT</span>
        <h1>Hal-hal baik untuk harimu.</h1>
        <p>Temukan essentials yang dirancang untuk bergerak bersamamu.</p>
        <button className="primary-button" onClick={onShop}>Jelajahi koleksi <ArrowRight size={18} /></button>
      </div>
      <div className="hero-mark">TRX</div>
    </div>
    <div className="section-heading"><div><span className="eyebrow">PILIHAN MINGGU INI</span><h2>Favorit untukmu</h2></div><button className="text-button" onClick={onShop}>Lihat semua <ArrowRight size={16} /></button></div>
    <div className="product-grid">{products.slice(0, 3).map((product) => <ProductCard key={product.id} product={product} onAdd={onAdd} />)}</div>
  </section>;
}

function ShopPage({ query, setQuery, products: visibleProducts, liked, onLike, onAdd }: { query: string; setQuery: (value: string) => void; products: Product[]; liked: string[]; onLike: (id: string) => void; onAdd: (product: Product) => void }) {
  return <section>
    <div className="page-heading"><div><span className="eyebrow">KATALOG</span><h1>Shop</h1></div><button className="filter-button" aria-label="Filter produk"><SlidersHorizontal size={18} />Filter</button></div>
    <label className="search-field"><Search size={18} /><span className="sr-only">Cari produk</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Cari produk, brand, atau kategori..." /></label>
    {visibleProducts.length === 0 ? <div className="empty-state"><Search size={32} /><h2>Produk tidak ditemukan</h2><p>Coba kata kunci lain atau hapus filter pencarian.</p><button className="secondary-button" onClick={() => setQuery('')}>Reset pencarian</button></div> : <div className="product-grid">{visibleProducts.map((product) => <ProductCard key={product.id} product={product} liked={liked.includes(product.id)} onLike={onLike} onAdd={onAdd} />)}</div>}
  </section>;
}

function ProfilePage({ dark, onTheme }: { dark: boolean; onTheme: () => void }) {
  return <section>
    <div className="page-heading"><div><span className="eyebrow">AKUN</span><h1>Profil</h1></div><UserRound size={28} /></div>
    <div className="profile-card"><div className="avatar">TA</div><div><h2>Selamat datang di TRX Apps</h2><p>Masuk untuk mengelola profil dan pesananmu.</p></div><button className="secondary-button">Masuk</button></div>
    <div className="settings-card"><div><div className="setting-title">{dark ? <Moon size={18} /> : <Sun size={18} />}Tema tampilan</div><p>Sesuaikan tampilan aplikasi dengan preferensimu.</p></div><button className="switch" role="switch" aria-checked={dark} onClick={onTheme}><span /></button></div>
  </section>;
}

function ProductCard({ product, liked = false, onLike, onAdd }: { product: Product; liked?: boolean; onLike?: (id: string) => void; onAdd: (product: Product) => void }) {
  return <article className="product-card">
    <div className="product-image"><img src={product.image} alt={product.title} />{onLike && <button className={liked ? 'like-button liked' : 'like-button'} onClick={() => onLike(product.id)} aria-label={liked ? `Hapus ${product.title} dari favorit` : `Simpan ${product.title} ke favorit`}><Heart size={18} fill={liked ? 'currentColor' : 'none'} /></button>}</div>
    <div className="product-info"><span className="product-category">{product.category}</span><h3>{product.title}</h3><p>{product.brand} · {product.color}</p><div className="price-row"><div><strong>{formatPrice(product.salePrice ?? product.price)}</strong>{product.salePrice && <del>{formatPrice(product.price)}</del>}</div><button className="add-button" onClick={() => onAdd(product)} aria-label={`Tambah ${product.title} ke keranjang`}>+</button></div></div>
  </article>;
}

export default App;
