import projects from '../data/projects'

function Projects() {
  return (
    <section style={styles.section}>
      <h2 style={styles.heading}>Work</h2>

      <div style={styles.grid}>
        {projects.map((project, index) => (
                      <div
              key={index}
              style={styles.card}
              onMouseEnter={e => {
                e.currentTarget.style.transform = 'translateY(-8px)'
                e.currentTarget.style.boxShadow = '0 20px 40px rgba(0,0,0,0.4)'
              }}
              onMouseLeave={e => {
                e.currentTarget.style.transform = 'translateY(0px)'
                e.currentTarget.style.boxShadow = 'none'
              }}
            >
                <div style={styles.imageWrapper}>
                  <img
                    src={project.image}
                    alt={project.title}
                    style={styles.image}
                  />
                </div>
            <h3 style={styles.title}>{project.title}</h3>

            <p style={styles.description}>
              {project.description}
            </p>

            <div style={styles.techContainer}>
              {project.tech.map((tech, i) => (
                <span key={i} style={styles.tech}>
                  {tech}
                </span>
              ))}
            </div>

            <div style={styles.buttons}>
              <a href={'https://github.com/Atharv3012/'} target="_blank" rel="noreferrer">
                <button style={styles.button}>View Project</button>
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

const styles = {
  section: {
    marginTop: '80px'
  },

  heading: {
    fontSize: '36px',
    marginBottom: '40px'
  },

  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: '30px'
  },

  card: {
    background: 'rgba(255,255,255,0.03)',
    padding: '30px',
    borderRadius: '20px',
    border: '1px solid rgba(255,255,255,0.08)',
    transition: 'all 0.3s ease'
  },

  title: {
    fontSize: '20px',
    marginBottom: '12px'
  },

  description: {
    fontSize: '15px',
    color: 'rgba(220,220,220,0.7)',
    marginBottom: '18px'
  },

  techContainer: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '8px',
    marginBottom: '20px'
  },

  tech: {
    fontSize: '12px',
    padding: '6px 10px',
    background: 'rgba(0,245,255,0.1)',
    borderRadius: '8px',
    color: '#00f5ff'
  },

  buttons: {},

  button: {
    padding: '8px 16px',
    borderRadius: '8px',
    border: 'none',
    background: 'linear-gradient(90deg,#00f5ff,#007bff)',
    cursor: 'pointer',
    fontWeight: 'bold'
  },
  imageWrapper: {
  width: '100%',
  height: '160px',
  overflow: 'hidden',
  border:'2px solid white',
  borderRadius: '25px',
  marginBottom: '18px'
},

image: {
  width: '100%',
  height: '100%',
  objectFit: 'cover',
  transition: 'transform 0.4s ease'
}
}

export default Projects