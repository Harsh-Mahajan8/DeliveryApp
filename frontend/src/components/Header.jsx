function Header() {
  return (
    <div className="container my-4">
        <div className="row text-amber-400">
            <div className="div col-auto me-auto flex align-items-center">
                <img src="logo.jpg" className="w-12 rounded-[50%] border-2 m-2 border-amber-400" alt="" />
                <h2>REACTFOOD</h2>
            </div>
            <span className="col-auto">CART(3)</span>
        </div>
    </div>
  );
}

export default Header;
