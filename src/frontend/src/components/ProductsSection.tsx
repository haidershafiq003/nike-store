import { useInView } from "@/lib/utils";
import type { Product } from "@/types";

const PRODUCTS: Product[] = [
  {
    id: "airmax",
    name: "Nike Air Max",
    description:
      "The iconic Air Max sole unit delivers superior cushioning for all-day comfort and a sleek silhouette.",
    price: 189.99,
    imageUrl: "/assets/generated/nike-airmax.dim_600x600.jpg",
    category: "Footwear",
    badge: "Bestseller",
  },
  {
    id: "jordan",
    name: "Air Jordan",
    description:
      "Born on the basketball court, the Air Jordan combines legendary performance with streetwear dominance.",
    price: 219.99,
    imageUrl: "/assets/generated/nike-airjordan.dim_600x600.jpg",
    category: "Footwear",
    badge: "Iconic",
  },
  {
    id: "running",
    name: "Running Pro",
    description:
      "Engineered for speed, the Running Pro features a carbon-fiber plate for explosive energy return.",
    price: 159.99,
    imageUrl: "/assets/generated/nike-running.dim_600x600.jpg",
    category: "Performance",
    badge: "New",
  },
  {
    id: "hoodie",
    name: "Sports Hoodie",
    description:
      "Premium fleece-lined hoodie with thermoregulation tech, designed for training and post-game style.",
    price: 89.99,
    imageUrl: "/assets/generated/nike-hoodie.dim_600x600.jpg",
    category: "Apparel",
  },
];

function ProductCard({
  product,
  index,
  inView,
}: { product: Product; index: number; inView: boolean }) {
  return (
    <div
      className={`card-product reveal ${inView ? "visible" : ""}`}
      style={{ transitionDelay: `${index * 0.1}s` }}
      data-ocid={`products.item.${index + 1}`}
    >
      {/* Image */}
      <div className="relative overflow-hidden aspect-square bg-secondary/30">
        <img
          src={product.imageUrl}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        {product.badge && (
          <span
            className="absolute top-3 left-3 bg-accent text-accent-foreground text-xs font-display font-bold tracking-widest uppercase px-3 py-1"
            data-ocid={`products.badge.${index + 1}`}
          >
            {product.badge}
          </span>
        )}
        <div
          className="absolute inset-0 bg-black/0 hover:bg-black/10 transition-colors duration-300"
          aria-hidden="true"
        />
      </div>

      {/* Info */}
      <div className="p-5">
        <p className="text-xs text-muted-foreground font-body tracking-widest uppercase mb-1">
          {product.category}
        </p>
        <h3 className="font-display font-bold text-lg text-foreground mb-2">
          {product.name}
        </h3>
        <p className="font-body text-sm text-muted-foreground mb-4 line-clamp-2 leading-relaxed">
          {product.description}
        </p>
        <div className="flex items-center justify-between">
          <p className="font-display font-bold text-xl text-foreground">
            ${product.price.toFixed(2)}
          </p>
          <button
            type="button"
            className="btn-accent text-xs px-5 py-2.5"
            data-ocid={`products.buy_button.${index + 1}`}
          >
            Buy Now
          </button>
        </div>
      </div>
    </div>
  );
}

export function ProductsSection() {
  const [ref, inView] = useInView(0.05);

  return (
    <section
      id="products"
      className="bg-background section-pad"
      data-ocid="products.section"
    >
      <div className="section-container" ref={ref}>
        <div className={`text-center mb-16 reveal ${inView ? "visible" : ""}`}>
          <p className="text-section-label text-accent mb-3">Our Collection</p>
          <h2 className="text-section-title text-foreground font-display">
            Featured Products
          </h2>
          <div className="divider-accent mx-auto mt-6" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {PRODUCTS.map((product, i) => (
            <ProductCard
              key={product.id}
              product={product}
              index={i}
              inView={inView}
            />
          ))}
        </div>

        <div
          className={`text-center mt-12 reveal ${inView ? "visible" : ""}`}
          style={{ transitionDelay: "0.5s" }}
        >
          <button
            type="button"
            className="btn-outline"
            data-ocid="products.view_all_button"
          >
            View All Products
          </button>
        </div>
      </div>
    </section>
  );
}
