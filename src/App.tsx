export default function App() {
  return (
    <div className="app">
      {/* Gmail-style header */}
      <header className="gmail-header">
        <div className="gmail-logo">
          <svg viewBox="0 0 24 24" width="32" height="32">
            <path fill="#EA4335" d="M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L5.455 4.64 12 9.548l6.545-4.91 1.528-1.145C21.69 2.28 24 3.434 24 5.457z"/>
          </svg>
          <span>Gmail</span>
        </div>
        <div className="gmail-actions">
          <button className="icon-btn" title="Archive">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
              <path d="M20.54 5.23l-1.39-1.68C18.88 3.21 18.47 3 18 3H6c-.47 0-.88.21-1.16.55L3.46 5.23C3.17 5.57 3 6.02 3 6.5V19c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V6.5c0-.48-.17-.93-.46-1.27zM12 17.5L6.5 12H10v-2h4v2h3.5L12 17.5zM5.12 5l.81-1h12l.94 1H5.12z"/>
            </svg>
          </button>
          <button className="icon-btn" title="Report spam">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/>
            </svg>
          </button>
          <button className="icon-btn" title="Delete">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
              <path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/>
            </svg>
          </button>
        </div>
      </header>

      {/* Email content area */}
      <main className="email-container">
        {/* Email header info */}
        <div className="email-header">
          <div className="email-subject">
            <h1>SUPERHANDS</h1>
            <span className="label external">External</span>
            <span className="label inbox">Inbox ×</span>
          </div>
          <div className="email-actions">
            <button className="icon-btn" title="Print">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                <path d="M19 8H5c-1.66 0-3 1.34-3 3v6h4v4h12v-4h4v-6c0-1.66-1.34-3-3-3zm-3 11H8v-5h8v5zm3-7c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1zm-1-9H6v4h12V3z"/>
              </svg>
            </button>
            <button className="icon-btn" title="Open in new window">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                <path d="M19 19H5V5h7V3H5c-1.11 0-2 .9-2 2v14c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2v-7h-2v7zM14 3v2h3.59l-9.83 9.83 1.41 1.41L19 6.41V10h2V3h-7z"/>
              </svg>
            </button>
          </div>
        </div>

        {/* Sender info */}
        <div className="sender-info">
          <div className="avatar">
            <span>S</span>
          </div>
          <div className="sender-details">
            <div className="sender-name">
              <strong>Supabase Auth</strong>
              <span className="sender-email">&lt;noreply@mail.app.supabase.io&gt;</span>
            </div>
            <div className="recipient">
              to jamie+test123 <span className="dropdown-arrow">▼</span>
            </div>
          </div>
          <div className="email-meta">
            <span className="date">Fri 16 Jan, 11:10 (3 days ago)</span>
            <div className="meta-actions">
              <button className="icon-btn" title="Star">
                <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                  <path d="M22 9.24l-7.19-.62L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21 12 17.27 18.18 21l-1.63-7.03L22 9.24zM12 15.4l-3.76 2.27 1-4.28-3.32-2.88 4.38-.38L12 6.1l1.71 4.04 4.38.38-3.32 2.88 1 4.28L12 15.4z"/>
                </svg>
              </button>
              <button className="icon-btn" title="Reply">
                <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                  <path d="M10 9V5l-7 7 7 7v-4.1c5 0 8.5 1.6 11 5.1-1-5-4-10-11-11z"/>
                </svg>
              </button>
              <button className="icon-btn" title="More">
                <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                  <path d="M12 8c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm0 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z"/>
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Email body - SUPERHANDS branded */}
        <div className="email-body">
          <div className="email-content">
            <div className="brand-header">
              <div className="superhands-logo">
                <span className="logo-icon">S</span>
              </div>
              <span className="brand-name">SUPERHANDS</span>
            </div>

            <h2 className="invite-title">You're invited! 🎉</h2>

            <p className="invite-text">
              Click the button below to set up your<br />
              SuperHands account.
            </p>

            <button className="cta-button">
              Set Up Account
            </button>

            <p className="disclaimer">
              This link expires in 24 hours. If you didn't request this,<br />
              you can safely ignore this email.
            </p>
          </div>
        </div>
      </main>
    </div>
  )
}

}