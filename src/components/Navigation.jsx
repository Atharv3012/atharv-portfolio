import { Link } from 'react-router-dom'

function Navigation({ hideNav, onSkillsClick, onContactClick }) {

  const hoverIn = e => {
    e.target.style.opacity = 1
    e.target.style.color = '#00f5ff'
  }

  const hoverOut = e => {
    e.target.style.opacity = 0.7
    e.target.style.color = 'inherit'
  }

  const scrollToTop = () => {
    document.querySelector('.scroll-container')
      ?.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div
      style={{
        ...styles.navWrapper,
        transform: `translateX(-50%) translateY(${hideNav ? '-140%' : '0'})`
      }}
    >
      <nav style={styles.nav}>
        <Link
          to="/"
          className="nav-item"
          style={styles.homeLink}
          onClick={scrollToTop}
        >
          Home
        </Link>

        <ul style={styles.list}>
          <li
            className="nav-item"
            style={styles.item}
            onMouseEnter={hoverIn}
            onMouseLeave={hoverOut}
          >
            <Link to="/projects" style={styles.link}>
              Projects
            </Link>
          </li>

          <li
            className="nav-item"
            style={styles.item}
            onClick={onSkillsClick}
            onMouseEnter={hoverIn}
            onMouseLeave={hoverOut}
          >
            Skills
          </li>

          <li
            className="nav-item"
            style={styles.item}
            onClick={onContactClick}
            onMouseEnter={hoverIn}
            onMouseLeave={hoverOut}
          >
            Contact
          </li>
        </ul>
      </nav>
    </div>
  )
}

const styles = {
  navWrapper: {
    position: 'fixed',
    top: '70px',   // gives little space from top
    left: '50%',
    width: '90%',
    maxWidth: '1200px',
    zIndex: 1000,
    transition: 'transform 0.35s cubic-bezier(0.4,0,0.2,1)'
  },

  nav: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '14px 22px',
    borderRadius: '16px',

    background: 'rgba(255,255,255,0.05)',
    backgroundImage: `
      linear-gradient(
        to right,
        rgba(255,255,255,0.08),
        rgba(255,255,255,0.02)
      )
    `,
    backdropFilter: 'blur(20px)',
    WebkitBackdropFilter: 'blur(20px)',
    border: '1px solid rgba(255,255,255,0.15)',
    boxShadow: `
      0 8px 30px rgba(0,0,0,0.3),
      0 0 25px rgba(0,245,255,0.12)
    `
  },

  list: {
    display: 'flex',
    gap: '24px',
    listStyle: 'none',
    padding: 0,
    margin: 0,
    fontSize: '14px',
    opacity: 0.8
  },

  item: {
    opacity: 0.7,
    cursor: 'pointer',
    transition: 'all 0.25s ease'
  },

  homeLink: {
    fontSize: '14px',
    opacity: 0.8,
    cursor: 'pointer',
    textDecoration: 'none',
    color: 'inherit'
  },

  link: {
    textDecoration: 'none',
    color: 'inherit'
  }
}

export default Navigation