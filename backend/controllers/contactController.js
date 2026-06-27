const nodemailer = require('nodemailer')

/* ── POST /api/contact ── */
const sendContact = async (req, res) => {
  try {
    const { name, email, phone, subject, message } = req.body

    if (!name || !email || !message) {
      return res.status(400).json({ success: false, message: 'Name, email, and message are required.' })
    }

    /* Configure transporter from .env */
    const transporter = nodemailer.createTransport({
      host:   process.env.SMTP_HOST   || 'smtp.gmail.com',
      port:   Number(process.env.SMTP_PORT) || 587,
      secure: process.env.SMTP_SECURE === 'true',
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    })

    const mailOptions = {
      from:    `"DriveEasy Contact" <${process.env.SMTP_USER}>`,
      to:      process.env.CONTACT_EMAIL || process.env.SMTP_USER,
      replyTo: email,
      subject: `Contact Form: ${subject || 'New Message'} — from ${name}`,
      html: `
        <div style="font-family:sans-serif;max-width:600px;margin:auto;">
          <h2 style="color:#0ea5e9;">New Contact Message</h2>
          <table style="width:100%;border-collapse:collapse;">
            <tr><td style="padding:8px;font-weight:bold;">Name</td><td>${name}</td></tr>
            <tr><td style="padding:8px;font-weight:bold;">Email</td><td>${email}</td></tr>
            <tr><td style="padding:8px;font-weight:bold;">Phone</td><td>${phone || '—'}</td></tr>
            <tr><td style="padding:8px;font-weight:bold;">Subject</td><td>${subject || '—'}</td></tr>
          </table>
          <h3 style="color:#0ea5e9;margin-top:16px;">Message</h3>
          <p style="background:#f0f9ff;padding:16px;border-radius:8px;">${message.replace(/\n/g, '<br>')}</p>
        </div>
      `,
    }

    /* Only attempt to send if SMTP creds are configured */
    if (process.env.SMTP_USER && process.env.SMTP_PASS) {
      await transporter.sendMail(mailOptions)
    } else {
      console.log('📧  [DEMO] Contact message received from', name, email)
    }

    res.json({ success: true, message: 'Message sent successfully.' })
  } catch (err) {
    console.error('Contact email error:', err.message)
    /* Return success anyway so form UX is not broken */
    res.json({ success: true, message: 'Message received.' })
  }
}

module.exports = { sendContact }
