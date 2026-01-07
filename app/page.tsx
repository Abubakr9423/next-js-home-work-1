import { Computer, Database, LocationEdit, PointerOffIcon } from "lucide-react";
import Image from "next/image";
const Page = () => {
  return (
    <div className="flex flex-col gap-16">
      <div className="w-full max-w-[1480px] rounded-tl-[50px] rounded-tr-[50px] h-auto lg:h-[656px] m-auto bg-[#24AB700A] flex flex-col lg:flex-row justify-between items-center p-6 lg:p-10 gap-6">
        <aside className="flex flex-col gap-6">
          <h1 className="max-w-[540px] text-3xl sm:text-5xl lg:text-[64px] font-[600]">
            Find your perfect place to stay
          </h1>
          <p className="max-w-[515px] text-base sm:text-xl lg:text-[32px] font-[400]">
            Lorem Ipsum is simply dummy text of the printing and typesetting industry.
          </p>
          <div className="flex items-center gap-3">
            <button className="w-[56px] h-[56px] rounded-full bg-white flex items-center justify-center">
              <Image src="/arrow-right.png" alt="arrow right" width={40} height={40} />
            </button>
            <p>Watch video</p>
          </div>
        </aside>
        <Image
          src="/image - 2026-01-07T111109.480.png"
          alt="hero"
          width={640}
          height={656}
          className="w-full sm:w-[480px] lg:w-[640px] h-auto"
        />
      </div>

      <div className="w-full max-w-[1000px] h-auto lg:h-[100px] rounded-[280px] dark:bg-[#1a1a1a] bg-[#FFFFFF] shadow-2xl flex flex-col lg:flex-row justify-between items-center m-auto p-4 lg:p-6 gap-4 relative lg:absolute lg:top-[650px] lg:left-[250px]">
        <div className="flex items-center gap-3">
          <LocationEdit className="text-[#24AB70]" />
          <div>
            <h1 className="text-lg lg:text-[24px] font-[400]">Location</h1>
            <p className="text-sm lg:text-[16px] font-[400]">United States</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <LocationEdit className="text-[#24AB70]" />
          <div>
            <h1 className="text-lg lg:text-[24px] font-[400]">Location</h1>
            <p className="text-sm lg:text-[16px] font-[400]">United States</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <LocationEdit className="text-[#24AB70]" />
          <div>
            <h1 className="text-lg lg:text-[24px] font-[400]">Location</h1>
            <p className="text-sm lg:text-[16px] font-[400]">United States</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <LocationEdit className="text-[#24AB70]" />
          <div>
            <h1 className="text-lg lg:text-[24px] font-[400]">Location</h1>
            <p className="text-sm lg:text-[16px] font-[400]">United States</p>
          </div>
        </div>
        <div className="flex w-full lg:w-[200px] h-[56px] lg:h-[100px] rounded-[280px] bg-[#24AB70] text-white items-center px-4">
          <input type="search" className="w-full bg-transparent outline-none" placeholder="Search..." />
        </div>
      </div>

      <div>
        <div className="flex flex-col lg:flex-row justify-between p-6 lg:p-10 gap-4 items-start lg:items-end">
          <div>
            <h1 className="text-2xl sm:text-3xl lg:text-[40px] font-[600] max-w-[479px]">
              Our most popular Hotels
            </h1>
            <p className="text-sm sm:text-base lg:text-[16px] font-[400] max-w-[409px]">
              Lorem Ipsum is simply dummy text of the printing and typesetting industry.
            </p>
          </div>
          <button className="w-full sm:w-[109px] h-[40px] rounded-[280px] bg-[#24AB701A] text-[#24AB70]">
            View All
          </button>
        </div>

        <div className="flex flex-col lg:flex-row justify-evenly gap-6">
          {[1, 2, 3].map((i) => (
            <div key={i} className="flex flex-col gap-3">
              <Image
                src="/image - 2026-01-07T120031.974.png"
                alt="hotel"
                width={411}
                height={320}
                className="w-full sm:w-[320px] lg:w-[411px] h-auto"
              />
              <div className="w-full sm:w-[320px] lg:w-[411px] dark:bg-[#1a1a1a] bg-[#FAFAFA] flex flex-col gap-2 p-3">
                <p className="text-sm sm:text-lg font-[400] text-[#24AB70]">London NW8 7JT England</p>
                <h3 className="text-lg sm:text-xl lg:text-[30px] font-[600]">Danubius Hotel Regents Park</h3>
                <div className="flex items-center justify-between">
                  <p>$200 Per Night</p>
                  <Image src="/Group 10 (3).png" alt="rating" width={131} height={18} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-col lg:flex-row justify-evenly p-6 lg:p-10 items-center gap-10 mt-20">
        <aside className="flex flex-col gap-5 max-w-[411px]">
          <h1 className="text-2xl sm:text-3xl lg:text-[40px] font-[600]">We do our best facilities provide you</h1>
          <p className="text-sm sm:text-base lg:text-[20px] font-[400] max-w-[386px]">
            Lorem Ipsum is simply dummy text of the printing and typesetting industry.
          </p>
          <button className="w-full sm:w-[164px] h-[56px] rounded-[35px] text-white bg-[#24AB70]">Contact Now</button>
        </aside>
        <div className="flex flex-wrap gap-6 justify-center">
          {[...Array(8)].map((_, i) => (
            <div
              key={i}
              className="w-[150px] sm:w-[193px] h-[150px] sm:h-[193px] flex flex-col items-center gap-3 justify-center border border-[#E8E8E8] hover:scale-105 transition duration-500 hover:shadow-2xl"
            >
              <Computer className="w-[40px] h-[40px]" />
              <p>Private Workspace</p>
            </div>
          ))}
        </div>
      </div>

      <div className="dark:bg-[#1a1a1a] bg-[#F4FBF8] flex flex-col lg:flex-row items-center justify-between w-full max-w-[1280px] m-auto mt-20 p-6 lg:p-10 gap-6 rounded-lg">
        <aside className="flex flex-col gap-5">
          <p className="text-sm sm:text-base lg:text-[16px] font-[400] text-[#555555] dark:text-white max-w-[628px]">
            Lorem Ipsum is simply dummy text of the printing and typesetting industry...
          </p>
          <div>
            <h1 className="text-lg sm:text-xl lg:text-[24px] font-[600]">Alexandr Ivchenko</h1>
            <p>Businessman</p>
          </div>
        </aside>
        <Image
          src="/Mask Group (11).png"
          alt="testimonial"
          width={411}
          height={400}
          className="w-full sm:w-[320px] lg:w-[411px] h-auto"
        />
      </div>

      <div className="m-auto flex justify-center items-center mt-20">
        <Image
          src="/Company location & contact.png"
          alt="contact"
          width={1280}
          height={677}
          className="w-full lg:w-[1280px] h-auto"
        />
      </div>
    </div>
  );
};

export default Page;