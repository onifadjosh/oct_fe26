const Contact = () => {
  return (
    <div className="shell shell--narrow">
      <header className="page-head">
        <span className="eyebrow">Get in touch</span>
        <h1 className="title">Contact</h1>
      </header>

      <div className="panel">
        <div className="panel__body stack" style={{ gap: "16px" }}>
          <div>
            <div className="eyebrow">Email</div>
            <div style={{ fontWeight: 500 }}>support@usermgr.test</div>
          </div>
          <div>
            <div className="eyebrow">Hours</div>
            <div style={{ fontWeight: 500 }}>Mon – Fri, 09:00 – 17:00</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
