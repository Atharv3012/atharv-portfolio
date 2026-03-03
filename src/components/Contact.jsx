import emailjs from '@emailjs/browser'
import { useRef, useState } from 'react'
import { sectionStyle } from '../sectionStyles'

function Contact({ innerRef }) {
  const formRef = useRef()
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)

  const sendEmail = (e) => {
  e.preventDefault()

  emailjs.sendForm(
    'service_kyaaczq',
    'template_jlvtr19',
    formRef.current,
    'Cbq4nTfODlrQVz-wz'
  )
  .then(() => {
  formRef.current.reset()
  setSuccess(true)

  setTimeout(() => {
    setSuccess(false)
  }, 4000)
})

  .catch(() => {
    alert("Failed to send message")
  })
  .finally(() => {
    setLoading(false)
  })
}

  const styles = {
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '16px'
  },

  input: {
    background: 'rgba(255,255,255,0.05)',
    border: '1px solid rgba(255,255,255,0.1)',
    padding: '12px 14px',
    borderRadius: '10px',
    color: '#fff',
    outline: 'none'
  },

  textarea: {
    background: 'rgba(255,255,255,0.05)',
    border: '1px solid rgba(255,255,255,0.1)',
    padding: '12px 14px',
    borderRadius: '10px',
    color: '#fff',
    outline: 'none',
    resize: 'none'
  },

  button: {
    marginTop: '8px',
    padding: '12px',
    borderRadius: '10px',
    border: 'none',
    background: 'linear-gradient(90deg, #00f5ff, #007bff)',
    color: '#000',
    fontWeight: 'bold',
    cursor: 'pointer',
    transition: 'all 0.2s ease'
  }
}


  const linkStyle = {
    color: 'rgba(245,245,245,0.9)',
    textDecoration: 'none',
    opacity: 0.75,
    transition: 'opacity 0.2s ease'
  }

  const handleHover = e => (e.currentTarget.style.opacity = 1)
  const handleLeave = e => (e.currentTarget.style.opacity = 0.75)

  return (
      <section
        ref={innerRef}
        style={{
          ...sectionStyle,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          gap: '60px'
        }}
      >
      <div style={{ flex: 1 }}>
      <h2 style={{ fontSize: '32px', opacity: 0.8 }}>Contact</h2>

      <p style={{ marginTop: '20px', opacity: 0.6 }}>

        <a
          href="tel:+919922939520"
          style={linkStyle}
          onMouseEnter={handleHover}
          onMouseLeave={handleLeave}
        >
          +91 9922939520
        </a>
        <br />

        <a
          href="mailto:maliatharv3012@gmail.com"
          style={linkStyle}
          onMouseEnter={handleHover}
          onMouseLeave={handleLeave}
        >
          maliatharv3012@gmail.com
        </a>
        <br />

        <a
          href="https://drive.google.com/file/d/1tcKEX7eOS0v2M7BiSdLQg1kV9Vp8VWk8/view?usp=sharing"
          target="_blank"
          rel="noopener noreferrer"
          style={linkStyle}
          onMouseEnter={handleHover}
          onMouseLeave={handleLeave}
        >
          View Resume
        </a>

      </p>
      <h3 style={{ marginTop: '40px', opacity: 0.7 }}>
      Let’s build something amazing together.
      </h3>
      </div>

      <div style={{ flex: 1 }}>
  <form ref={formRef} onSubmit={sendEmail} style={styles.form}>
    <input
      type="text"
      name="name"
      placeholder="Your name"
      style={styles.input}
    />

    <input
      type="email"
      name="email"
      placeholder="Your email"
      style={styles.input}
    />

    <textarea
      name="message"
      placeholder="Your message"
      rows="5"
      style={styles.textarea}
    />

    <button
      type="submit"
      style={styles.button}
      onMouseEnter={e =>
        (e.currentTarget.style.boxShadow = '0 0 20px #00f7ffac')
      }
      onMouseLeave={e =>
        (e.currentTarget.style.boxShadow = 'none')
      }
      
    >
      {loading ? "Sending..." : "Send Message"}
    </button>
    {success && (
  <p style={{
    marginTop: '10px',
    color: '#00f5ff',
    fontSize: '14px'
  }}>
    Message sent successfully!
  </p>
)}


  </form>
</div>

      
      
    </section>
  )
}

export default Contact
