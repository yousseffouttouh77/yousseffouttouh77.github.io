const Header = () => {
  return (
    <header style={{ textAlign: 'center', padding: '60px 20px', background: 'linear-gradient(180deg, #1a1a1a 0%, #121212 100%)' }}>
      <h1 style={{ fontSize: '2.5rem', marginBottom: '10px' }}>YOUSSEF FOUTTOUH</h1>
      <h3 style={{ color: '#646cff', fontWeight: 'bold', marginBottom: '20px' }}>SIENCE INFO</h3>
      <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', flexWrap: 'wrap', color: '#aaa' }}>
        <span>📍 Marrakesh </span>
        <span>📞 +212 600000000</span>
        <span>📧 youssef@gmail.com</span>
        <a href="https://github.com/yousseffouttouh77" target="_blank" style={{ color: '#646cff' }}>github.com/youssef fouttouh</a>
      </div>
    </header>
  );
};

export default Header;
