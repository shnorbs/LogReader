const NavBar = () => {
  return (
    <>
      <nav
        className="navbar navbar-expand-lg bg-danger bg-gradient"
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100%",
          zIndex: 1000,
        }}
      >
        <div className="container-fluid">
          <a className="navbar-brand d-flex align-items-center" href="/">
            <img
              src="/Vodafone-Symbol.png"
              alt="Logo"
              width="100"
              className="me-2"
            />
            <span className=" brand-text fs-2 fw-bold text-white mt-n10">
              System Log Analyzer
            </span>
          </a>
        </div>
      </nav>
    </>
  );
};

export default NavBar;
