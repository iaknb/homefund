import './App.css'

type Asset = {
  symbol: string
  name: string
  quantity: number
  currentPrice: number
  averagePurchasePrice: number
}

const assets: Asset[] = [
  {
    symbol: 'XTB',
    name: "XTB S.A.",
    quantity: 9,
    currentPrice: 118.60,
    averagePurchasePrice: 98.18 
  },
  {
    symbol: 'ASB',
    name: "ASBIS",
    quantity: 5,
    currentPrice: 106.10,
    averagePurchasePrice: 93.95
  },
  {
    symbol: 'CDR',
    name: "CD Projekt",
    quantity: 2,
    currentPrice: 233.60,
    averagePurchasePrice: 256.60
  }
]

const totalPortfolioValue = assets.reduce(
  (sum, asset) => sum + asset.quantity * asset.currentPrice,
  0,
)

const totalProfitLoss = assets.reduce(
  (sum, asset) => sum + (asset.currentPrice - asset.averagePurchasePrice) * asset.quantity,
  0,
)

const summaryItems = [
  {
    label: 'Wartość portfela',
    value: `${totalPortfolioValue.toFixed(2)} PLN`
  },
  {
    label: 'Zysk/strata',
    value: `${totalProfitLoss.toFixed(2)} PLN`
  },
  {
    label: 'Liczba aktywów',
    value: assets.length.toString()
  }
]

function App() {
  return (
    <main className='app'>
      <header className='app-header'>
        <h1>HomeFund</h1>
        <p>Twój portfel inwestycyjny</p>
      </header>
      <section aria-label='Podsumowanie portfela' className='summary-grid'>
        {summaryItems.map((item)=> (
          <article className='summary-card' key={item.label}>
            <h2>{item.label}</h2>
            <p>{item.value}</p>
          </article>
        ))}
      </section>
      <section className='assets-section'>
        <h2>Moje aktywa</h2>
        <div className='assets-list'>
          {assets.map((asset) => (
            <article className='asset-card' key={asset.symbol}>
              <h3>{asset.symbol}</h3>
              <p>{asset.name}</p>
              <p>Ilość: {asset.quantity}</p>
              <p>Aktualna cena: {asset.currentPrice.toFixed(2)} PLN</p>
              <p>Wartość: {(asset.quantity * asset.currentPrice).toFixed(2)} PLN</p>
              <p>Zysk/strata:{' '}
                {(
                  (asset.currentPrice - asset.averagePurchasePrice) * asset.quantity).toFixed(2)}{' '} PLN
              </p>
            </article>
          ))}
        </div>
      </section>
    </main>
  )
}

export default App
