import React,{useState} from 'react'
import { IoPeople } from "react-icons/io5";
import { CiStar } from "react-icons/ci";
export default function MainPage() {
    const products = [
      {
        name: 'Parsley',
        price: '4.99',
        image: 'https://www.collinsdictionary.com/images/full/parsley_111510950.jpg',
      },
      {
        name: 'Tomatoes',
        price: '3.49',
        image: 'https://upload.wikimedia.org/wikipedia/commons/8/89/Tomato_je.jpg',
      },
      {
        name: 'Banana',
        price: '7.99',
        image: 'https://upload.wikimedia.org/wikipedia/commons/8/8a/Banana-Single.jpg',
      },
      {
        name: 'Bell Papper',
        price: '7.99',
        image: 'https://upload.wikimedia.org/wikipedia/commons/2/2f/Red_bell_pepper.jpg',
      },
    ];
      const offers = [
    {
      title: 'Fresh Apples',
      offer: '20% OFF',
      bgColor: 'bg-green-500',
      bannerColor: 'bg-yellow-400',
      image: 'https://upload.wikimedia.org/wikipedia/commons/1/15/Red_Apple.jpg',
    },
    {
      title: 'Tasty Fruits',
      offer: 'Free delivery',
      bgColor: 'bg-gray-700',
      bannerColor: 'bg-white',
      textColor: 'text-green-600',
      image: 'https://upload.wikimedia.org/wikipedia/commons/2/29/PerfectStrawberry.jpg',
    },
    {
      title: 'Exotic Vegetable',
      offer: 'Discount 30$',
      bgColor: 'bg-green-400',
      bannerColor: 'bg-orange-400',
      image: 'https://upload.wikimedia.org/wikipedia/commons/0/03/Broccoli_and_cross_section_edit.jpg',
    },
  ];
   const testimonials = [
    {
      text: "Lorem Ipsum is simply dummy text of the printing Ipsum has been the industry's standard dummy text ever since the 1500s,",
      name: 'Client Name',
      profession: 'Profession',
      rating: 4,
      image: 'https://randomuser.me/api/portraits/women/44.jpg',
    },
    {
      text: "Lorem Ipsum is simply dummy text of the printing Ipsum has been the industry's standard dummy text ever since the 1500s,",
      name: 'Client Name',
      profession: 'Profession',
      rating: 5,
      image: 'https://randomuser.me/api/portraits/women/45.jpg',
    },
    {
      text: "Lorem Ipsum is simply dummy text of the printing Ipsum has been the industry's standard dummy text ever since the 1500s,",
      name: 'Another Client',
      profession: 'Designer',
      rating: 3,
      image: 'https://randomuser.me/api/portraits/men/46.jpg',
    },
  ];

  const [startIndex, setStartIndex] = useState(0);

  const handleNext = () => {
    setStartIndex((prev) => (prev + 2) % testimonials.length);
  };

  const handlePrev = () => {
    setStartIndex((prev) =>
      (prev - 2 + testimonials.length) % testimonials.length
    );
  };
  return (
   <div className='px-[5%]'>

   <div className="min-h-screen bg-white flex items-center justify-center px-8 py-10 bg-cover bg-center" style={{ backgroundImage: "url('https://themewagon.github.io/fruitables/img/hero-img.jpg')" }}>
      <div className="flex flex-col lg:flex-row items-center justify-between w-full max-w-[1200px]">
        
        {/* Left Section */}
        <div className="lg:w-1/2 text-center lg:text-left">
          <p className="text-orange-500 font-semibold text-lg mb-2">100% Organic Foods</p>
          <h1 className="text-green-600 text-4xl md:text-5xl font-extrabold leading-tight mb-6">
            Organic Veggies &<br />Fruits Foods
          </h1>

          {/* Search Bar */}
          <div className="flex mt-4 items-center justify-center lg:justify-start">
            <input
              type="text"
              placeholder="Search"
              className="rounded-l-full px-5 py-3 text-gray-700 border border-orange-400 w-[250px] outline-none"
            />
            <button className="bg-lime-500 hover:bg-lime-600 text-white px-6 py-3 rounded-r-full border border-l-0 border-orange-400 font-semibold">
              Submit Now
            </button>
          </div>
        </div>

        {/* Right Section */}
        <div className="lg:w-1/2 mt-10 lg:mt-0 relative" >
          <div className="bg-orange-400 p-6 rounded-xl relative shadow-lg">
            <img src="	https://themewagon.github.io/fruitables/img/hero-img-2.jpg" alt="Fruits" className="rounded-lg w-full h-auto object-cover" />
            
            {/* Overlay */}
            <div className="absolute top-3 left-3 bg-white/70 text-black px-3 py-1 rounded shadow">
              Fruites
            </div>

            {/* Arrows (non-functional) */}
            <div className="absolute top-1/2 -translate-y-1/2 left-3 bg-white text-green-600 rounded-full p-2 shadow cursor-pointer">
              &#8592;
            </div>
            <div className="absolute top-1/2 -translate-y-1/2 right-3 bg-white text-green-600 rounded-full p-2 shadow cursor-pointer">
              &#8594;
            </div>
          </div>
        </div>
      </div>
    </div>


   <div className="p-10 font-sans">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {offers.map((item, index) => (
          <div
            key={index}
            className="rounded-lg overflow-hidden border border-gray-300"
          >
            <div className="h-64 flex justify-center items-center p-4">
              <img
                src={item.image}
                alt={item.title}
                className="max-h-full object-contain"
              />
            </div>
            <div className={`${item.bgColor} p-6 relative`}>
              <div
                className={`${item.bannerColor} text-center px-6 py-4 rounded-lg shadow-md absolute -top-10 left-1/2 transform -translate-x-1/2`}
              >
                <p className={`font-semibold text-white text-lg ${item.textColor || ''}`}>{item.title}</p>
                <p className={`text-2xl font-bold text-gray-800 ${item.textColor || ''}`}>{item.offer}</p>
              </div>
              <div className="h-10" /> {/* Spacer for banner */}
            </div>
          </div>
        ))}
      </div>
    </div>

{/* organic content */}
    <div className="p-8 font-sans">
      <h1 className="text-4xl font-bold text-gray-800 mb-10">Fresh Organic Vegetables</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        {products.map((item, index) => (
          <div key={index} className="border border-green-200 rounded-lg p-4 relative hover:shadow-lg transition">
            <div className="relative">
              <img src={item.image} alt={item.name} className="h-40 w-full object-contain" />
              <span className="absolute top-2 right-2 bg-green-500 text-white px-3 py-1 text-sm rounded-full">
                Vegetable
              </span>
            </div>
            <h2 className="text-xl font-semibold mt-4">{item.name}</h2>
            <p className="text-gray-500 text-sm mt-1">
              Lorem ipsum dolor sit amet consectetur adipisicing elit sed do eiusmod te incididunt
            </p>
            <div className="flex items-center justify-between mt-4">
              <span className="text-lg font-bold">${item.price} <span className="text-sm">/ kg</span></span>
              <button className="bg-green-100 text-green-700 font-medium rounded-full px-4 py-2 hover:bg-green-200">
                🛒 Add to cart
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Navigation Arrows */}
      <div className="flex justify-end gap-4 mt-10 pr-4">
        <button className="w-10 h-10 border-2 border-green-400 rounded-full text-xl text-green-600 hover:bg-green-100">
          ←
        </button>
        <button className="w-10 h-10 border-2 border-green-400 rounded-full text-xl text-green-600 hover:bg-green-100">
          →
        </button>
      </div>
    </div>

{/* best exotic  fruits */}
<div className='bg-[#FFB524] flex justify-center px-10 py-10 mb-[100px] mt-[100px]'>
<div>
    <h1 className='text-[4em] font-bold text-white'>Fresh Exotic Fruits</h1>
    <h2 className='text-[4em] text-gray-600 mt-[-10px]'>in Our Store</h2>
    <p className='w-[500px] mt-[30px]'>The generated Lorem Ipsum is therefore always free from repetition injected humour, or non-characteristic words etc.</p>
    <button className='text-[18px] py-2 px-10 border-2 border-white rounded-[50px] mt-[30px]'>Buy</button>
</div>
<div>
    <img src="https://themewagon.github.io/fruitables/img/baner-1.png" alt="" className='w-[500px]'/>
</div>
</div>
{/* best exotic  fruits */}


   <div className='mb-[150px]'>
    <div className='flex flex-col items-center mb-[20px]'>
    <h1 className='text-[4em] font-bold text-[#45595B]'>Bestseller Products</h1>
    <p className='text-[18px] w-[650px] text-center '>Latin words, combined with a handful of model sentence structures, to generate Lorem Ipsum which looks reasonable.</p>
    </div>

    <div className='grid grid-cols-3 gap-5'>
      <div className='flex justify-between bg-[#F4F6F8] rounded-2xl py-3 px-10'>
        <div><img src="https://themewagon.github.io/fruitables/img/best-product-1.jpg" alt="" className='w-[150px] rounded-[50%]'/></div>
        <div>
            <h1>Organic Tomato</h1>
            <div className='flex gap-1 text-[20px]'>
            <CiStar className='text-[#81C408]'/>
            <CiStar className='text-[#81C408]'/>
            <CiStar className='text-[#81C408]'/>
            <CiStar className='text-[#81C408]'/>
            <CiStar/>
            </div>
            <p>3.12$</p>
            <button>Add To cart</button>
        </div>
      </div>
      <div className='flex justify-between bg-[#F4F6F8]  rounded-2xl py-3 px-10'>
        <div><img src="https://themewagon.github.io/fruitables/img/best-product-1.jpg" alt="" className='w-[150px] rounded-[50%]'/></div>
        <div>
            <h1>Organic Tomato</h1>
            <div className='flex gap-1 text-[20px]'>
            <CiStar className='text-[#81C408]'/>
            <CiStar className='text-[#81C408]'/>
            <CiStar className='text-[#81C408]'/>
            <CiStar className='text-[#81C408]'/>
            <CiStar/>
            </div>
            <p>3.12$</p>
            <button>Add To cart</button>
        </div>
      </div>
      <div className='flex justify-between bg-[#F4F6F8] rounded-2xl py-3 px-10'>
        <div><img src="https://themewagon.github.io/fruitables/img/best-product-1.jpg" alt="" className='w-[150px] rounded-[50%]'/></div>
        <div>
            <h1>Organic Tomato</h1>
            <div className='flex gap-1 text-[20px]'>
            <CiStar className='text-[#81C408]'/>
            <CiStar className='text-[#81C408]'/>
            <CiStar className='text-[#81C408]'/>
            <CiStar className='text-[#81C408]'/>
            <CiStar/>
            </div>
            <p>3.12$</p>
            <button>Add To cart</button>
        </div>
      </div>
      <div className='flex justify-between bg-[#F4F6F8] rounded-2xl py-3 px-10'>
        <div><img src="https://themewagon.github.io/fruitables/img/best-product-1.jpg" alt="" className='w-[150px] rounded-[50%]'/></div>
        <div>
            <h1>Organic Tomato</h1>
            <div className='flex gap-1 text-[20px]'>
            <CiStar className='text-[#81C408]'/>
            <CiStar className='text-[#81C408]'/>
            <CiStar className='text-[#81C408]'/>
            <CiStar className='text-[#81C408]'/>
            <CiStar/>
            </div>
            <p>3.12$</p>
            <button>Add To cart</button>
        </div>
      </div>
      <div className='flex justify-between bg-[#F4F6F8] rounded-2xl py-3 px-10'>
        <div><img src="https://themewagon.github.io/fruitables/img/best-product-1.jpg" alt="" className='w-[150px] rounded-[50%]'/></div>
        <div>
            <h1>Organic Tomato</h1>
            <div className='flex gap-1 text-[20px]'>
            <CiStar className='text-[#81C408]'/>
            <CiStar className='text-[#81C408]'/>
            <CiStar className='text-[#81C408]'/>
            <CiStar className='text-[#81C408]'/>
            <CiStar/>
            </div>
            <p>3.12$</p>
            <button>Add To cart</button>
        </div>
      </div>
      <div className='flex justify-between bg-[#F4F6F8] rounded-2xl py-3 px-10'>
        <div><img src="https://themewagon.github.io/fruitables/img/best-product-1.jpg" alt="" className='w-[150px] rounded-[50%]'/></div>
        <div>
            <h1>Organic Tomato</h1>
            <div className='flex gap-1 text-[20px]'>
            <CiStar className='text-[#81C408]'/>
            <CiStar className='text-[#81C408]'/>
            <CiStar className='text-[#81C408]'/>
            <CiStar className='text-[#81C408]'/>
            <CiStar/>
            </div>
            <p>3.12$</p>
            <button>Add To cart</button>
        </div>
      </div>
    </div>
   </div>

    {/* satisfaction */}
     <div className='bg-[#F4F6F8] flex justify-between items-center py-[5%] px-[5%] rounded-2xl mb-[100px]'>
       <div className='shadow-2xl flex flex-col justify-center align-middle items-center w-[282px] h-[250px] rounded-2xl'>
        <IoPeople size={80} className='text-yellow-500'/>
        <h1 className='text-[2em] text-[#81C408]'>satisfied customers</h1>
        <h2 className='text-[30px] '>1963</h2>
       </div>
       <div className='shadow-2xl flex flex-col justify-center align-middle items-center w-[282px] h-[250px] rounded-2xl'>
         <IoPeople size={80} className='text-yellow-500'/>
        <h1 className='text-[2em] text-[#81C408]'>quality of service</h1>
        <h2 className='text-[30px] '>99%</h2>
       </div>
       <div className='shadow-2xl flex flex-col justify-center align-middle items-center w-[282px] h-[250px] rounded-2xl'>
         <IoPeople size={80} className='text-yellow-500'/>
        <h1 className='text-[2em] text-[#81C408]' >quality certificates</h1>
        <h2 className='text-[30px] '>33</h2>
       </div>
       <div className='shadow-2xl flex flex-col justify-center align-middle items-center w-[282px] h-[250px] rounded-2xl'>
         <IoPeople size={80} className='text-yellow-500'/>
        <h1 className='text-[2em] text-[#81C408]'>Available Products</h1>
        <h2 className='text-[30px] '>789</h2>
       </div>
     </div>

    <div className='flex flex-col items-center mb-[50px]'>
     <p className='text-[#81C408] text-[20px] font-bold'>Our Testimonial</p>
     <h1 className='text-[2.5em] text-[#45595B] font-bold'>Our Client Saying!</h1>
      <div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 justify-items-center pt-[50px]">
        {[0, 1].map((offset) => {
          const testimonial =
            testimonials[(startIndex + offset) % testimonials.length];

          return (
            <div
              key={offset}
              className="bg-gray-100 rounded-xl text-left p-6 w-full max-w-xl shadow-md relative"
            >
              <p className="text-gray-600 text-lg mb-4">{testimonial.text}</p>
              <hr className="border-orange-400 mb-4" />
              <div className="flex items-center gap-4">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="h-16 w-16 rounded-lg object-cover"
                />
                <div>
                  <h3 className="text-xl font-semibold text-gray-800">
                    {testimonial.name}
                  </h3>
                  <p className="text-gray-500">{testimonial.profession}</p>
                  <div className="text-green-500 mt-1">
                    {'★'.repeat(testimonial.rating)}
                    {'☆'.repeat(5 - testimonial.rating)}
                  </div>
                </div>
              </div>
              <span className="absolute bottom-4 right-4 text-3xl text-orange-400">
                ❞
              </span>
            </div>
          );
        })}
      </div>

      {/* Buttons */}
      <div className="flex justify-center mt-10 gap-4">
        <button
          onClick={handlePrev}
          className="w-10 h-10 border-2 border-orange-400 rounded-full text-xl text-green-600 hover:bg-orange-100"
        >
          ←
        </button>
        <button
          onClick={handleNext}
          className="w-10 h-10 border-2 border-orange-400 rounded-full text-xl text-green-600 hover:bg-orange-100"
        >
          →
        </button>
      </div>
    </div>


      </div>
    </div>
  )
}
