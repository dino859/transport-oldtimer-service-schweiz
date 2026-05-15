export default function Home() {
  return (
    <main style={{background:'#f5f5f3', color:'#000'}}>
      <header style={{
        background:'#000',
        color:'#fff',
        padding:'20px 40px',
        display:'flex',
        justifyContent:'space-between',
        alignItems:'center',
        borderBottom:'2px solid #c89b3c'
      }}>
        <div>
          <h1 style={{fontSize:'34px',fontWeight:'900'}}>TRANSPORT &</h1>
          <div style={{fontSize:'28px',fontWeight:'900',color:'#d4a53d'}}>
            OLDTIMER SERVICE
          </div>
        </div>

        <a href="tel:+41791720269" style={{
          border:'1px solid #d4a53d',
          padding:'12px 20px',
          borderRadius:'10px',
          color:'#d4a53d',
          fontWeight:'bold'
        }}>
          +41 79 172 02 69
        </a>
      </header>

      <section style={{
        display:'grid',
        gridTemplateColumns:'1fr 1fr'
      }}>
        <div style={{position:'relative',minHeight:'700px'}}>
          <img
            src="/cherokee-transport.png"
            alt="Transport"
            style={{
              width:'100%',
              height:'100%',
              objectFit:'cover',
              position:'absolute'
            }}
          />

          <div style={{
            position:'absolute',
            inset:0,
            background:'rgba(0,0,0,0.55)'
          }}></div>

          <div style={{
            position:'relative',
            zIndex:2,
            color:'#fff',
            padding:'60px',
            display:'flex',
            flexDirection:'column',
            justifyContent:'space-between',
            height:'100%'
          }}>
            <div>
              <h2 style={{fontSize:'72px',fontWeight:'900'}}>TRANSPORTE</h2>
              <p style={{fontSize:'28px',marginTop:'20px'}}>
                ZUVERLÄSSIG. SCHNELL. FLEXIBEL.
              </p>
            </div>

            <div>
              <ul style={{
                fontSize:'26px',
                lineHeight:'2'
              }}>
                <li>✔ Alle Arten von Transporten</li>
                <li>✔ Möbel & Materialien</li>
                <li>✔ Privat- und Firmenkunden</li>
                <li>✔ Sorgfältig & termingerecht</li>
              </ul>

              <div style={{
                marginTop:'30px',
                display:'inline-block',
                background:'#d4a53d',
                color:'#000',
                padding:'20px 40px',
                borderRadius:'16px',
                fontWeight:'900',
                fontSize:'24px'
              }}>
                JETZT ANFRAGEN
              </div>
            </div>
          </div>
        </div>

        <div style={{position:'relative',minHeight:'700px'}}>
          <img
            src="/barracuda-oldtimer.png"
            alt="Oldtimer"
            style={{
              width:'100%',
              height:'100%',
              objectFit:'cover',
              position:'absolute'
            }}
          />

          <div style={{
            position:'absolute',
            inset:0,
            background:'rgba(0,0,0,0.55)'
          }}></div>

          <div style={{
            position:'relative',
            zIndex:2,
            color:'#fff',
            padding:'60px',
            display:'flex',
            flexDirection:'column',
            justifyContent:'space-between',
            height:'100%'
          }}>
            <div>
              <h2 style={{fontSize:'60px',fontWeight:'900'}}>
                OLDTIMER FAHRTEN
              </h2>

              <p style={{fontSize:'28px',marginTop:'20px'}}>
                FÜR HOCHZEITEN & EVENTS
              </p>
            </div>

            <div>
              <ul style={{
                fontSize:'26px',
                lineHeight:'2'
              }}>
                <li>✔ Hochzeiten & Jubiläen</li>
                <li>✔ Stilvoll mit Klassiker</li>
                <li>✔ Unvergessliche Momente</li>
                <li>✔ Ganze Schweiz</li>
              </ul>

              <div style={{
                marginTop:'30px',
                display:'inline-block',
                background:'#d4a53d',
                color:'#000',
                padding:'20px 40px',
                borderRadius:'16px',
                fontWeight:'900',
                fontSize:'24px'
              }}>
                JETZT ANFRAGEN
              </div>
            </div>
          </div>
        </div>
      </section>

      <section style={{padding:'80px 40px'}}>
        <div style={{
          background:'#fff',
          borderRadius:'30px',
          padding:'50px',
          border:'1px solid #ddd'
        }}>
          <h2 style={{
            fontSize:'56px',
            marginBottom:'30px',
            fontWeight:'900'
          }}>
            CHF 50.– / Stunde
          </h2>

          <p style={{fontSize:'28px',lineHeight:'1.7'}}>
            Gleicher Tarif für Transporte und Oldtimerfahrten.
            <br />
            Bis 40 km inklusive.
            <br />
            Ab 40 km: +CHF 10.– pro weiteren 5 km.
          </p>
        </div>
      </section>

      <section style={{
        background:'#000',
        color:'#fff',
        padding:'80px 40px'
      }}>
        <h2 style={{
          fontSize:'60px',
          fontWeight:'900',
          marginBottom:'30px'
        }}>
          KONTAKT
        </h2>

        <div style={{fontSize:'28px',lineHeight:'2'}}>
          <p>📞 +41 79 172 02 69</p>
          <p>📧 valentin.schwager@bluewin.ch</p>
          <p>📍 Frauenfeld, Schweiz</p>
        </div>
      </section>
    </main>
  )
}
