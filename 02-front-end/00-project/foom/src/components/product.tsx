type ProductProps = {
  x: ProductType
};
export type ProductType = {
  name: string;
  image: string;
  price: string;
  real_price: string;
  objectId: string;
}
export default function Product({x}:ProductProps){
    return (
    <div id="card"  className=" h-120 w-70 bg-white rounded-md overflow-hidden shadow-xl hover:-translate-y-2 transition-all">
            <img src={x.image} className="w-full"/>
            <div className="px-5"><p className="font-medium text-xl">{x.name}</p></div>
            <div className="px-5 flex gap-5 justify-center items-center my-3"><p className="text-lg text-red-600 font-normal">{x.price}</p><p className="text-md font-normal text-black/50 line-through">{x.real_price}</p></div>
            <div className="flex flex-row h-1/8 px-5 items-center gap-5">
           
            <button className="border-1 border-black w-full h-fit rounded-sm py-2 hover:border-2">
              <p>KERANJANG</p>
            </button>
        </div>
     </div>
    )
  }