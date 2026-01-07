import Image from "next/image";

const Page = () => {
    return (
        <div className="flex flex-col gap-16 px-4 sm:px-10">
            <div className="flex flex-col lg:flex-row justify-evenly items-center gap-6">
                <Image
                    src="/image.png"
                    alt="hotel"
                    width={640}
                    height={656}
                    className="w-full sm:w-[480px] lg:w-[640px] h-auto"
                />
                <aside className="flex flex-col gap-5 w-full sm:w-[411px]">
                    <p className="text-sm font-normal text-[#24AB70]">
                        London NW8 7JT England
                    </p>
                    <h1 className="font-semibold text-xl sm:text-2xl lg:text-[27.67px]">
                        Danubius Hotel Regents Park
                    </h1>
                    <div className="flex items-center justify-between">
                        <p>$200 Per Night</p>
                        <Image src="/Group 10 (3).png" alt="rating" width={131} height={18} />
                    </div>
                    <p className="text-xs sm:text-sm lg:w-[441px] font-[400]">
                        Как уже неоднократно упомянуто, базовые сценарии поведения пользователей...
                    </p>
                    <button className="w-full sm:w-[205.5px] h-[42px] rounded-[35px] text-white bg-[#24AB70]">
                        To book Now
                    </button>
                </aside>
            </div>

            <div>
                <div className="flex flex-col lg:flex-row justify-between p-6 sm:p-10 gap-4 items-start lg:items-end">
                    <div>
                        <h1 className="text-2xl sm:text-3xl lg:text-[40px] font-[600] lg:w-[479px]">
                            Our most popular Hotels
                        </h1>
                        <p className="text-sm sm:text-base lg:w-[409px] font-[400]">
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
                                <p className="text-sm sm:text-lg font-[400] text-[#24AB70]">
                                    London NW8 7JT England
                                </p>
                                <h3 className="text-lg sm:text-xl lg:text-[30px] font-[600]">
                                    Danubius Hotel Regents Park
                                </h3>
                                <div className="flex items-center justify-between">
                                    <p>$200 Per Night</p>
                                    <Image src="/Group 10 (3).png" alt="rating" width={131} height={18} />
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="dark:bg-[#1a1a1a] bg-[#F4FBF8] flex flex-col lg:flex-row items-center justify-between w-full max-w-[1280px] m-auto p-6 sm:p-10 gap-6">
                <Image
                    src="/image - 2026-01-07T121437.294.png"
                    alt="facilities"
                    width={628}
                    height={520}
                    className="w-full sm:w-[480px] lg:w-[628px] h-auto"
                />
                <aside className="flex flex-col gap-5 w-full sm:w-[411px]">
                    <h1 className="text-2xl sm:text-3xl lg:text-[40px] font-[600] lg:w-[411px]">
                        We do our best facilities provide you
                    </h1>
                    <p className="text-sm sm:text-base lg:w-[386px] font-[400]">
                        Lorem Ipsum is simply dummy text of the printing and typesetting industry.
                    </p>
                    <button className="w-full sm:w-[164px] h-[56px] rounded-[35px] text-white bg-[#24AB70]">
                        Contact Now
                    </button>
                </aside>
            </div>

            <div className="flex flex-col lg:flex-row justify-evenly gap-10">
                <aside className="flex flex-col gap-4 w-full sm:w-[411px]">
                    <h1 className="text-2xl sm:text-3xl lg:text-[48px] font-[600] lg:w-[411px]">
                        Frequently Asked Questions
                    </h1>
                    <p className="text-sm sm:text-base lg:w-[410px] font-[400]">
                        You can book massages 7 days a week from 6 am to 11 pm, including public holidays.
                    </p>
                </aside>
                <div className="flex flex-col gap-5 w-full sm:w-[682px]">
                    <div className="border rounded-md p-4 lg:h-[190px]">
                        <h1 className="font-[600]">How far is nearest bus station?</h1>
                        <p className="text-sm sm:text-base">
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor...
                        </p>
                    </div>
                    <div className="border rounded-md p-4 lg:h-[80px]">
                        <h1 className="font-[600]">Why this project is better than others?</h1>
                    </div>
                    <div className="border rounded-md p-4 lg:h-[80px]">
                        <h1 className="font-[600]">Why this project is better than others?</h1>
                    </div>
                </div>
            </div>

            <div className="dark:bg-[#1a1a1a] bg-[#F4FBF8] flex flex-col lg:flex-row items-center justify-between w-full max-w-[1280px] m-auto p-6 sm:p-10 gap-6">
                <Image
                    src="/Perfect Place 1.png"
                    alt="about us"
                    width={628}
                    height={520}
                    className="w-full sm:w-[480px] lg:w-[628px] h-auto"
                />
                <aside className="flex flex-col gap-5 w-full sm:w-[411px]">
                    <h1 className="text-2xl sm:text-3xl lg:text-[40px] font-[600] lg:w-[411px]">
                        About Us
                    </h1>
                    <p className="text-sm sm:text-base lg:w-[386px] font-[400]">
                        Lorem Ipsum is simply dummy text of the printing and typesetting industry.
                    </p>
                    <button className="w-full sm:w-[164px] h-[56px] rounded-[35px] text-white bg-[#24AB70]">
                        Read More
                    </button>
                </aside>
            </div>

            <div className="m-auto flex justify-center items-center mt-10">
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