import js from '../assets/skills/javascript.svg'
import react from '../assets/skills/react.svg'
import node from '../assets/skills/nodedotjs.svg'
import python from '../assets/skills/python.svg'
import css from '../assets/skills/css.svg'
import html from '../assets/skills/html5.svg'
import lc from '../assets/skills/langchain.svg'
import rp from '../assets/skills/raspberrypi.svg'
import tw from '../assets/skills/tailwindcss.svg'
import mdb from '../assets/skills/mongodb.svg'
import sql from '../assets/skills/mysql.svg'

function Skills({ innerRef }) {
  const logos = [js, react, node, python, css, html, lc, rp, tw, mdb, sql]

  return (
    <section ref={innerRef} style={{ marginTop: '80px' }}>
      <h2 style={{ fontSize: '32px', opacity: 0.8 }}>Skills</h2>

      <div className="logo-marquee">
        <div className="logo-track">
          {logos.concat(logos).map((logo, index) => (
            <img key={index} src={logo} alt="skill" />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills
