import Link from "next/link";
import {Product} from "@/types/product";
interface Props{
    product:Product;
}
export default function ProductCard({product}:Props){
    return(
        <Link href={`/product/${product.id}`}>
        <div className="border rounded-lg p-4 shadow cursor-pointer hover:scale-105 transition">
            <img
            src={product.images}
            alt={product.name}
            className="w-full h-90 w-50 object-cover rounded-lg "
            />
            <h2 className="font-bold mt-2">
                {product.name}
            </h2>
            <p>{product.price}</p>
            <p className="text-gray-400 mt-4">{product.description}</p>
            <div className="mt-4">
            </div>
        </div>
        </Link>
    );
}