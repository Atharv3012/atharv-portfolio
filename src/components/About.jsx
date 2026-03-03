import mountain from '../assets/mountain.jpg'
function About() {
  return (
<section
  style={{
    marginTop: '20px',
    maxWidth: '1100px',   // 👈 add this
    margin: '20px auto',  // 👈 center container
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: '80px'
  }}
>
      {/* LEFT SIDE */}
      <div style={styles.left}>
        <h2 style={styles.heading}>About Me</h2>
        <div style={styles.line}></div>
        {/* YOUR IMAGE */}
  <div style={styles.imageWrapper}>
<img
  src={mountain}
  alt="Atharv"
  style={styles.image}
  onMouseEnter={e => (e.currentTarget.style.transform = 'scale(1.05)')}
  onMouseLeave={e => (e.currentTarget.style.transform = 'scale(1)')}
/>
  </div>
      </div>

      {/* RIGHT SIDE */}
<div style={styles.right}>
<p style={styles.text}>
  I’m a software developer passionate about building intelligent and scalable
  systems at the intersection of web technologies, artificial intelligence,
  and real-world problem solving. I enjoy turning complex ideas into practical
  solutions that create measurable impact.
</p>

<p style={styles.textMuted}>
  My interests include backend development, cloud computing, computer vision,
  and machine learning. I have worked on projects involving AI-driven
  applications, IoT systems, and full-stack platforms, focusing on performance,
  clean architecture, and user-centric design. I’m always eager to learn new
  technologies and collaborate on innovative products that solve meaningful
  problems.
</p>

</div>
    </section>
  )
}

const styles = {
  left: {
    flex: 1
  },

  right: {
    flex: 2,
    maxWidth: '640px'
  },

  heading: {
    fontSize: '34px',
    fontWeight: 600,
    color: 'rgba(255,255,255,0.9)'
  },

  line: {
    width: '80px',
    height: '3px',
    background: 'linear-gradient(90deg,#00f5ff,#007bff)',
    marginTop: '12px',
    borderRadius: '4px'
  },

  text: {
    marginTop:'140px',
    fontSize: '18px',
    lineHeight: '1.7',
    color: 'rgba(215,215,215,0.8)'
  },

  textMuted: {
    marginTop: '20px',
    fontSize: '16px',
    lineHeight: '1.7',
    color: 'rgba(200,200,200,0.6)'
  },

  image: {
  marginTop:'60px',
  width: '280px',
  borderRadius: '18px',
  objectFit: 'cover',
  boxShadow: '0 20px 50px rgba(0,0,0,0.5)',
  border: '1px solid rgba(255,255,255,0.08)',
  transition: 'transform 0.3s ease'
}
}

export default About