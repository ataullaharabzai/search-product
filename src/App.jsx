import { useEffect, useState } from 'react'
import './App.css'

function App() {

  const [searchItem, setSearchItem] = useState('')
  const [items, setItems] = useState([])
  const [boughtItems, setBoughtItems] = useState([])
  const [totalPrice, setTotalPrice] = useState()


  useEffect(() => {
    const products = fetch('https://mocki.io/v1/a7a5a4e9-40ee-4464-b695-c374d6211a48')
    products.then(res => res.json())
      .then((data) => (
        setItems(data.products)
      )).catch((error) => {
        console.log(error)
      })
  }, [])

  const filterProduct = items.filter(item => (
    item.name.toLowerCase().includes(searchItem.toLowerCase()) || item.category.toLowerCase().includes(searchItem.toLowerCase())
  ))

  const handleBuyClick = (item) => {
    setBoughtItems(prev => [...prev, item])
    setSearchItem('')
  }

  const handleTotal = () => {
    const total = boughtItems.reduce((sum, item) => sum + Number(item.price), 0)
    setTotalPrice(total)
  }

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-950 via-[#060a24] to-[#08122f] text-slate-100 px-6 py-8">
      <div className="mx-auto max-w-7xl">
        <header className="mb-10 rounded-3xl border border-slate-700 bg-slate-900/90 p-8 shadow-2xl shadow-slate-950/40 backdrop-blur-xl">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="mb-3 text-sm uppercase tracking-[0.35em] text-cyan-300/90">Product Search</p>
              <h1 className="text-4xl font-semibold text-white sm:text-5xl">Find the perfect item in seconds</h1>
              <p className="mt-3 max-w-2xl text-violet-200/70">Search by product name or category and add the items you want to your purchase list. The interface is designed for shopping apps with clean product cards and a polished summary panel.</p>
            </div>
            <div className="rounded-3xl border border-orange-500/20 bg-orange-500/10 p-5 shadow-xl shadow-orange-500/10">
              <p className="text-sm uppercase tracking-[0.3em] text-orange-200/90">Quick search</p>
              <p className="mt-2 text-3xl font-semibold text-white">{filterProduct.length} items</p>
            </div>
          </div>
        </header>

        <div className="grid gap-8 lg:grid-cols-[1.75fr_1fr]">
          <section className="space-y-6">
            <div className="rounded-4xl border border-slate-700 bg-slate-950/95 p-6 shadow-2xl shadow-slate-950/30">
              <label className="mb-3 block text-sm font-medium text-slate-300">Search Products</label>
              <input
                className="w-full rounded-3xl border border-slate-700 bg-slate-950 px-5 py-4 text-lg text-white outline-none transition focus:border-orange-400 focus:ring-4 focus:ring-orange-400/20"
                type="text"
                placeholder="Search product name or category"
                value={searchItem}
                onChange={(e) => setSearchItem(e.target.value)}
              />
            </div>

            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {filterProduct.length > 0 ? (
                filterProduct.map((item) => (
                  <article key={item.name} className="group rounded-4xl border border-slate-700 bg-slate-950/95 p-6 shadow-lg shadow-slate-950/20 transition duration-300 hover:-translate-y-1 hover:border-orange-400/50 hover:bg-slate-950">
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <p className="text-sm uppercase tracking-[0.35em] text-orange-300/80">{item.category}</p>
                        <h2 className="mt-3 text-xl font-semibold text-white">{item.name}</h2>
                      </div>
                      <span className="rounded-2xl bg-orange-500/15 px-3 py-1 text-sm font-semibold text-orange-200">${item.price}</span>
                    </div>
                    <p className="mt-4 text-slate-300">Warranty: <span className="text-slate-200">{item.warranty}</span></p>
                    <button
                      onClick={() => handleBuyClick(item)}
                      className="mt-6 w-full rounded-3xl bg-linear-to-r from-orange-500 via-amber-400 to-amber-300 px-5 py-3 text-base font-semibold text-slate-950 transition hover:brightness-110 cursor-pointer focus:scale-96"
                    >
                      Buy Now
                    </button>
                  </article>
                ))
              ) : (
                <div className="rounded-4xl border border-dashed border-slate-700 bg-slate-950/70 p-12 text-center text-slate-400 shadow-inner">
                  <p className="text-lg font-medium text-white">No product found</p>
                  <p className="mt-2">Try searching for fruits, meals, or any product category.</p>
                </div>
              )}
            </div>
          </section>

          <aside className="rounded-4xl border border-slate-700 bg-slate-950/95 p-6 shadow-2xl shadow-slate-950/30 lg:sticky lg:top-8">
            <div className="mb-6 flex items-center justify-between gap-4">
              <div>
                <p className="text-sm uppercase tracking-[0.35em] text-orange-200/80">Your cart</p>
                <h2 className="mt-2 text-3xl font-semibold text-white">Purchase summary</h2>
              </div>
              <span className="rounded-3xl bg-slate-800 px-4 py-2 text-sm text-orange-200">{boughtItems.length} items</span>
            </div>

            <div className="space-y-4">
              {boughtItems.length > 0 ? (
                boughtItems.map((item) => (
                  <div key={item.name} className="rounded-3xl border border-slate-700 bg-slate-950/80 p-4">
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <p className="font-medium text-white">{item.name}</p>
                        <p className="text-sm text-slate-400">{item.warranty} warranty</p>
                      </div>
                      <p className="text-lg font-semibold text-cyan-300">${item.price}</p>
                    </div>
                  </div>
                ))
              ) : (
                <div className="rounded-3xl border border-dashed border-slate-700 bg-slate-950/70 p-6 text-center text-slate-400">
                  <p className="text-base text-white">Buy products to calculate here.</p>
                </div>
              )}
            </div>

            <div className="mt-6 rounded-3xl border border-slate-700 bg-slate-950/90 p-5">
              <p className="text-sm uppercase tracking-[0.35em] text-slate-400">Total price</p>
              <div className="mt-3 flex items-end justify-between gap-4">
                <p className="text-4xl font-semibold text-white">${totalPrice ?? 0}</p>
                <button
                  onClick={handleTotal}
                  className="rounded-3xl bg-linear-to-r from-orange-500 to-amber-400 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:from-orange-400 hover:to-amber-300 cursor-pointer"
                >
                  Calculate
                </button>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  )
}

export default App
