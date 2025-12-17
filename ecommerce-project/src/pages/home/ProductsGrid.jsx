import { Product } from "./Product";

export function ProductGrid({products, loadCart}) {

  return (
    <div className="products-grid">
      {products.map((product) => {

        return (
          < Product wey={product.id} product={product} loadCart={loadCart} />
        );

      })}

    </div>
  );
}