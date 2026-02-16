import Image from "next/image";
import Link from "next/link";
import { Key } from "react";

const HomePage = async () => {
  const data = await fetch(
    "https://api.spicezgold.com/api/products/catName?catName=Fashion&location=All",
    { next: { revalidate: 3600 } }
  );

  let res = await data.json();
  const products = res?.products || [];



  return (
    <section className="w-full bg-neutral-100 py-10">
      <div className="mx-auto max-w-300 px-5">
        <h2 className="mb-8 text-[20px] font-semibold text-neutral-900">
          Popular Right Now
        </h2>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.map(
            (el: {
              _id: Key;
              images: string[];
              name: string;
              price: string | number;
              discount?: string | number;
              colors: string[];
            }) => (
              <Link href={`/${el._id}`} key={el._id} className="group max-w-125 w-full">
                {el.images?.[0] ? (
                  <div className=" relative w-full  rounded-lg ">
                    <div className=" relative w-full h-100 rounded-lg object-center  bg-neutral-200">
                      <Image fill src={`https://api.spicezgold.com/download/${el.images[0]}`} alt={el.name} className="object-center rounded-lg" />
                    </div>
                    <div className="gap-2 flex pt-2">
                      {
                        el?.images?.map((item) => (
                          <div key={item} className="w-8.75 h-10 gap-2 relative rounded-lg">
                            <Image fill src={`https://api.spicezgold.com/download/${item}`} alt={item} className="object-center w-full h-20 rounded-lg" />
                          </div>
                        ))
                      }
                    </div>
                  </div>
                ) : (
                  <div className="aspect-3/4 w-full rounded-lg bg-neutral-200" />
                )}

                <div className="mt-3">
                  <p className="text-[12px] font-medium text-orange-600">
                    Just In
                  </p>

                 

                  <p className="mt-1 text-[14px] font-medium text-neutral-900">
                    ${el.price}
                  </p>

                  {el.discount ? (
                    <p className="mt-1 text-[12px] font-medium text-green-600">
                      Extra {el.discount}% Off
                    </p>
                  ) : null}
                  {el.colors?.length ? (
                    <div className="mt-3 flex items-center gap-2">
                      {el.colors.slice(0, 3).map((color: string, index: Key) => (
                        <div
                          key={index}
                          className="h-8 w-8 rounded"
                          style={{ backgroundColor: color }}
                        />
                      ))}
                      {el.colors.length > 3 ? (
                        <span className="text-[12px] text-neutral-500">
                          +{el.colors.length - 3}
                        </span>
                      ) : null}
                    </div>
                  ) : null}
                </div>
              </Link>
            )
          )}
        </div>
      </div>
    </section>
  );
};

export default HomePage;
