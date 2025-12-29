import React from 'react'

const ClientsSection: React.FC = () => {
  const cexPartners = [
    'Binance.png',
    'Bitfinex.png',
    'Bybit.png',
    'Coinbase New.png',
    'CoinMarketCap.png',
    'Crypto.com.png',
    'Gate Technology.png',
    'Huobi Token (HT).png',
    'Kraken.png',
    'KuCoin Green.png',
    'MEXC Global.png',
    'okx.png',
    'psb.png',
    'Upbit.png',
    'Bitget Black.png',
    'CoinGecko.png',
    'Bithumb.png',
    'Polygon Matic New.png'
  ]

  const auditPartners = ['soken.png', 'Certik Security.png']

  return (
    <section className="clients-section" id="clients-section">
      <h2><span className="section-title">CEX PARTNERS</span></h2>
      <div className="clients-logos">
        {cexPartners.map((logo, index) => (
          <img 
            key={index}
            src={`/images/${logo}`}
            alt={logo.replace('.png', '')}
          />
        ))}
      </div>

      <h2><span className="section-title">Audit Partners</span></h2>
      <div className="featured-logos">
        {auditPartners.map((logo, index) => (
          <img 
            key={index}
            src={`/images/${logo}`}
            alt={logo.replace('.png', '')}
          />
        ))}
      </div>
    </section>
  )
}

export default ClientsSection