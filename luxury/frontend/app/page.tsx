import Link from 'next/link'
import Image from 'next/image'

export default function Home() {
  return (
    <main style={{fontFamily:'Georgia, serif',minHeight:'100svh',background:'#0b0b0b',color:'#f8f5f0',padding:'3rem'}}>
      <header style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:32}}>
        <div style={{fontSize:28,fontWeight:700}}>The Grand Thaker</div>
        <nav>
          <Link href='#menu' style={{marginRight:16}}>Menu</Link>
          <Link href='#booking' style={{marginRight:16}}>Book</Link>
          <Link href='#contact'>Contact</Link>
        </nav>
      </header>
      <section style={{display:'grid',gridTemplateColumns:'1fr 420px',gap:40,alignItems:'center'}}>
        <div>
          <h1 style={{fontSize:48,margin:0}}>A culinary experience — luxury reimagined</h1>
          <p style={{opacity:0.85,fontSize:18}}>Exquisite tasting menus, impeccable service, unforgettable evenings.</p>
          <div style={{marginTop:20}}>
            <a href='#booking' style={{padding:'12px 20px',borderRadius:8,background:'#b48958',color:'#081214',fontWeight:700,textDecoration:'none'}}>Book Table</a>
            <a href='#menu' style={{marginLeft:12,padding:'12px 20px',borderRadius:8,border:'1px solid rgba(255,255,255,0.08)',color:'#f8f5f0',textDecoration:'none'}}>See Menu</a>
          </div>
        </div>
        <div style={{borderRadius:12,overflow:'hidden',boxShadow:'0 10px 30px rgba(0,0,0,0.6)'}}>
          <Image src='https://images.unsplash.com/photo-1541542684-ecf931b3c3f0' alt='dish' width={420} height={300} />
        </div>
      </section>

      <section id='menu' style={{marginTop:60}}>
        <h2>Menu highlights</h2>
        <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(220px,1fr))',gap:16,marginTop:12}}>
          <article style={{background:'rgba(255,255,255,0.03)',padding:12,borderRadius:8}}>
            <h3>Signature Saffron Risotto</h3>
            <p>₹1,200 · Vegetarian · ⭐ 4.8</p>
          </article>
          <article style={{background:'rgba(255,255,255,0.03)',padding:12,borderRadius:8}}>
            <h3>Truffle Butter Lobster</h3>
            <p>₹2,400 · Non-Veg · ⭐ 4.9</p>
          </article>
        </div>
      </section>

      <footer style={{marginTop:80,borderTop:'1px solid rgba(255,255,255,0.03)',paddingTop:20,display:'flex',justifyContent:'space-between'}}>
        <div>© The Grand Thaker</div>
        <div>Contact: +91 9601613909 · chotaimanav46@gmail.com</div>
      </footer>
    </main>
  )
}
