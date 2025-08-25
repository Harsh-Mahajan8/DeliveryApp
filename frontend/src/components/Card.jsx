function Card({ data }) {
  return (
    <div className="card bg-stone-900 border-0 rounded-4 m-2" style={{ width: "18rem" }}>
      <img
        src={`http://localhost:3000/${data.image}`}
        className="card-img-top"
        alt={data.name}
      />
      <div className="card-body border-none text-center pb-4 text-white px-4 rounded-b-[.51rem] bg-stone-900">
        <h5 className="card-title fs-5 mb-3">{data.name}</h5>
        <span className="py-2 rounded text-amber-400 px-4 bg-[#2b2811] font-bold">${data.price}</span>
        <p className="card-text mt-3 text-[0.9rem]">{data.description}</p>
        <a href="#" className="text-decoration-none py-2 rounded-2 text-black decoration-amber-400 px-4 bg-amber-400">
          Add to Cart
        </a>
      </div>
    </div>
  );
}

export default Card;
