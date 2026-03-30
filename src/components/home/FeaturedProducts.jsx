import Image from "next/image";
import p2 from "../../../public/p2.jpg";
const FeaturedProducts = async () => {
  const res = await fetch("https://picsum.photos/v2/list", {
    // cache: "no-store",
    next: {
      revalidate: 10,
    },
  });
  const data = await res.json();
  console.log("data", data);

  return (
    <section className="">
      <h2 className="text-2xl font-bold text-center mb-4">Featured Products</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2  md:grid-cols-4 lg:grid-cols-5 gap-4">
        {data?.map((item) => (
          <div className="bg-yellow-200" key={item.id}>
            <div className="relative w-full h-50">
              <Image
                src={item?.download_url}
                alt="Product"
                fill
                className="object-cover transition-transform duration-300 hover:scale-105  "
                sizes="(max-width: 768px) 100vw, 25vw"
                loading="lazy"
              />
            </div>
          </div>
        ))}
        <div className="bg-yellow-200 ">
          <div className="relative w-full h-50">
            <Image
              src="/p2.jpg"
              alt="Product"
              fill
              className="object-cover transition-transform duration-300 hover:scale-105"
              sizes="(max-width: 768px) 100vw, 25vw"
            />
          </div>
        </div>
        <div className="bg-yellow-200">
          <div className="relative w-full h-50">
            <Image
              src="/p3.jpg"
              alt="Product"
              fill
              className="object-cover transition-transform duration-300 hover:scale-105"
              sizes="(max-width: 768px) 100vw, 25vw"
            />
          </div>
        </div>
        <div className="bg-yellow-200">
          <div className="relative w-full h-50">
            <Image
              src="/p1.jpg"
              alt="Product"
              fill
              className="object-cover transition-transform duration-300 hover:scale-105"
              sizes="(max-width: 768px) 100vw, 25vw"
            />
          </div>
        </div>
        <div className="bg-yellow-200">
          <div className="relative w-full h-50">
            <Image
              src="/p1.jpg"
              alt="Product"
              fill
              className="object-cover transition-transform duration-300 hover:scale-105"
              sizes="(max-width: 768px) 100vw, 25vw"
            />
          </div>
        </div>
        <div className="bg-yellow-200 ">
          <div className="relative w-full h-50">
            <Image
              src="/p2.jpg"
              alt="Product"
              fill
              className="object-cover transition-transform duration-300 hover:scale-105"
              sizes="(max-width: 768px) 100vw, 25vw"
            />
          </div>
        </div>
        <div className="bg-yellow-200">
          <div className="relative w-full h-50">
            <Image
              src="/p3.jpg"
              alt="Product"
              fill
              className="object-cover transition-transform duration-300 hover:scale-105"
              sizes="(max-width: 768px) 100vw, 25vw"
            />
          </div>
        </div>
        <div className="bg-yellow-200">
          <div className="relative w-full h-50">
            <Image
              src="/p1.jpg"
              alt="Product"
              fill
              className="object-cover transition-transform duration-300 hover:scale-105"
              sizes="(max-width: 768px) 100vw, 25vw"
            />
          </div>
        </div>
        <div className="bg-yellow-200">
          <div className="relative w-full h-50">
            <Image
              src="/p1.jpg"
              alt="Product"
              fill
              className="object-cover transition-transform duration-300 hover:scale-105"
              sizes="(max-width: 768px) 100vw, 25vw"
            />
          </div>
        </div>
        <div className="bg-yellow-200 ">
          <div className="relative w-full h-50">
            <Image
              src="/p2.jpg"
              alt="Product"
              fill
              className="object-cover transition-transform duration-300 hover:scale-105"
              sizes="(max-width: 768px) 100vw, 25vw"
            />
          </div>
        </div>
        <div className="bg-yellow-200">
          <div className="relative w-full h-50">
            <Image
              src="/p3.jpg"
              alt="Product"
              fill
              className="object-cover transition-transform duration-300 hover:scale-105"
              sizes="(max-width: 768px) 100vw, 25vw"
            />
          </div>
        </div>
        <div className="bg-yellow-200">
          <div className="relative w-full h-50">
            <Image
              src="/p1.jpg"
              alt="Product"
              fill
              className="object-cover transition-transform duration-300 hover:scale-105"
              sizes="(max-width: 768px) 100vw, 25vw"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;
