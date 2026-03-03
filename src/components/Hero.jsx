import { useEffect, useState } from 'react'
import { TypeAnimation } from 'react-type-animation'
import heroVideo from '../assets/luffy.mp4'
import { sectionStyle } from '../sectionStyles'

const quotes = [
  "Oden Wouldn't Be Oden If It Wasn't Boiled!",
  "People's dreams… have no end.",
  "When do you think a person dies? ...A man dies when he is forgotten!",
  "You can’t take back what you’ve lost, what’s important now is what you still have.",
  "People don’t fear god, fear itself is god.",
  "Scars on the back are a swordsman’s shame.",
  "The only thing humans are equal in, is death."
]

function Hero({ onSkillsClick, onContactClick }) {
    const [quote, setQuote] = useState('')

  useEffect(() => {
    const random = quotes[Math.floor(Math.random() * quotes.length)]
    setQuote(random)
  }, [])
  const [showImage, setShowImage] = useState(false)

  useEffect(() => {
    setShowImage(true)
  }, [])

  const imageStyle = {
    ...styles.image,
    opacity: showImage ? 0.9 : 0
  }

  return (
    <header style={styles.header}>

      <section style={styles.hero}>
        <div style={styles.left}>
          <h1 styles={styles.title}>Hi there,I am</h1>
          <h1 style={styles.title}>Atharv Mali</h1>
          <h2 className="hero-typing">
  <TypeAnimation
    sequence={[
      'Full Stack Developer',
      1500,
      'Java Developer',
      1500,
      'AI & Machine Learning',
      1500,
      'IoT Engineer',
      1500,
      'Backend Systems',
      1500,
      'Cloud Enthusiast',
      1500
    ]}
    speed={50}
    repeat={Infinity}
  />
</h2>
          <p style={styles.subtitle}>Full-stack developer focused on AI, scalable web platforms, and real-world problem solving.</p><br></br>
          <div className="quote-box">
          <p className="quote-title">Here's a random Quote:</p>
          <p className="quote-text" style={styles.quote}>
          “{quote}”
          </p>
          </div>
        </div>

        <div style={styles.videoWrapper}>
        <video
          style={styles.video}
          src={heroVideo}
          autoPlay
          loop
          muted
          playsInline
          />
         </div>

      </section>
    </header>
  )
}

const styles = {
  header: {
    height: '100%'
  },
  hero: {
    display: 'grid',
    gridTemplateColumns: '1.2fr 0.8fr',
    marginTop: '60px',
    gap: '40px'
  },
  left: {},
  image: {
    borderRadius: '20px',
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    filter: 'grayscale(50%)',
    transition: 'opacity 1.2s ease'
  },
  title: {
    fontSize: '64px',
    fontWeight: '500',
    color: 'rgba(245,245,245,0.95)'
  },
  subtitle: {
    marginTop: '20px',
    // opacity: 0.6,
    color: 'rgba(220,220,220,0.7)'
  },
  quote: {
  marginTop: '16px',
  fontSize: '15px',
  fontStyle: 'italic',
  color: 'rgba(200,200,200,0.65)',
  maxWidth: '420px'
},
videoWrapper: {
  borderRadius: '20px',
  overflow: 'hidden',
  height: '260px',
  alignSelf: 'center'
},

video: {
  width: '100%',
  height: '100%',
  objectFit: 'cover',
  filter: 'grayscale(40%)',
  opacity: 0.9,
  animation: 'fadeIn 1.2s ease forwards'
}


}

export default Hero
