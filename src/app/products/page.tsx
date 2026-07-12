import ProductCard from "@/components/ProductCard";
import {products} from "@/data/produts";
export default function productsPage(){
    return(
        <div className="p-10">
            <h1 className="text-3xl font-bold mb-5">
                Products
            </h1>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {products.map((product)=>(
                    <ProductCard
                    key={product.id}
                    product={product}
                    />   
                ))}
            </div>
        </div>
    );
}