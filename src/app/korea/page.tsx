'use client';
import { useState, useEffect } from "react";
import Image from "next/image";
import Navbar from "@/app/navbark/navbar";

export default function Home() {
  const slides = [
    "/kwuwa/kfoto1.jpg",
    "/kwuwa/kfoto2.jpg",
    "/kwuwa/kfoto3.jpg",
    "/kwuwa/kfoto4.jpg",
    "/kwuwa/kfoto5.jpg",
  ];

  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrent((prev) => (prev + 1) % slides.length);
  const prevSlide = () =>
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);

  return (
    <div>

      <section className="relative w-full h-[100vh] overflow-hidden">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute top-0 left-0 w-full h-full object-cover"
        >
          <source src="/wuwa/bg2.mp4" type="video/mp4" />
        </video>
        <div className="relative z-10 top-52 flex justify-center items-center h-full space-x-20">
          <button>
            <a href="https://sdk-prod-cdn-aws.kurogame-service.com/account-service/email-system?follow=register&clientId=7rxmydkibzzsf12om5asjnoo&productId=A1765&projectId=G153&channelId=173&ext=Cj0KCQjw3OjGBhDYARIsADd-uX4pbaggJTMsSFwMB5i2EdsBjsMpKuH-Rt3blnirpz0cQC6LD1WbDAYaAk81EALw_wcB&lang=ko"
            target="blank">
            <Image
              src="/kwuwa/kregis.png"
              alt="button regis"
              width={241}
              height={241}
              className="cursor-pointer hover:scale-120 duration-350 transition"
            />
            </a>
          </button>

          <button>
            <a href="https://engagements.appsflyer.com/v1.0/c2s/click/app/nativepc/com.kurogame.pc.wutheringwaves?af_js_web=true&af_ss_ver=2_7_1&af_media_source=pc_googleadwords_int&af_campaign=search&af_campaign_id=search&af_r=https%3A%2F%2Fmirrors-package-mc.aki-game.net%2Fclient%2Fdownload%2Fpclauncher_ucValwzcms5hdgbHaflgz6qm%2FWutheringWaves_official_setup_gcl91_CjwKCAjwlt7GBhAvEiwAKal0cuMSZ1ACT-YAXNb7XsBFSNq_h6_xVlO5yRaQbt0mXptNKYrYCNi5GhoCIRsQAvD_BwE.exe">
            <Image
              src="/kwuwa/kdownload.png"
              alt="button download"
              width={241}
              height={241}
              className="cursor-pointer hover:scale-120 duration-350 transition"
            />
            </a>
          </button>
        </div>
        <div className="absolute top-145 right-34 z-20">
          <Image
            src="/wuwa/scroll.png"
            alt="scroll"
            width={72}
            height={72}
            className="animate-bounce [animation-duration:4s]"
          />
        </div>
      </section>

    
      <section className="relative w-full">
        <img
          src="/wuwa/bg2.png"
          alt="bg2"
          className="w-full object-cover"
        />
        <img
          src="/enwuwa/entitle.png"
          alt="title"
          className="absolute top-9 w-89 left-1/2 -translate-x-1/2 z-10"
        />
        <img
          src="/wuwa/decor2.png"
          alt="decor 2"
          className="absolute top-44 w-170 left-1/2 -translate-x-1/2 z-10"
        />

    
        <div className="absolute top-57 left-168 right-169 z-20 flex flex-col items-center">
          <div className="relative w-[700px] h-[293px] flex justify-center items-center">
            <Image
              src={slides[current]}
              alt="slide"
              width={595}
              height={300}
            />
            <div
              onClick={prevSlide}
              className="absolute left-[-90px] top-40 -translate-y-1/2 cursor-pointer"
            >
              <Image
                src="/wuwa/swipe.png"
                alt="prev"
                width={80}
                height={50}
                className="opacity-70 hover:opacity-100"
              />
            </div>
            <div
              onClick={nextSlide}
              className="absolute right-[-90px] top-40 -translate-y-1/2 cursor-pointer"
            >
              <Image
                src="/wuwa/swipe.png"
                alt="next"
                width={80}
                height={50}
                className="opacity-70 hover:opacity-100 rotate-180"
              />
            </div>
          </div>
          <div className="flex space-x-6 mt-20">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrent(index)}
                className={`w-3 h-3 rounded-full shadow-2xl ${
                  current === index ? "bg-orange-300" : "bg-white/20"
                }`}
              />
            ))}
          </div>
        </div>
        <div className="absolute top-53 z-20 left-79">
              <img 
                src="/wuwa/decor1.png" 
                alt="decor 1"
                className="w-175"
              />
            </div>
      </section>


      <footer className="bg-white border-t border-gray-200 py-6 text-gray-600 text-xs">
        <div className="max-w-7xl mx-auto flex flex-col items-center space-y-6">
          <div className="text-center space-y-1">
            <p>Copyright ©KURO GAMES. ALL RIGHTS RESERVED.</p>
            <p>
              Contact:{" "}
              <a
                href="mailto:wutheringwaves_ensupport@kurogames.com"
                target="blank"
            
              >
                wutheringwaves_ensupport@kurogames.com
              </a>{" "}
              |{" "}
              <a
                href="https://wutheringwaves.kurogames.com/p/language_en/privacy_policy.html"
                target="blank"
                className="hover:underline"
              >
                Privacy Policy
              </a>{" "}
              |{" "}
              <a
                href="https://wutheringwaves.kurogames.com/p/language_en/terms_of_service.html"
                target="blank"
                className="hover:underline"
              >
                Terms of Service
              </a>
              <p>확률형 아이템 포함  상품 정보 제공</p>
            </p>
          </div>

        
          <div className="flex flex-col md:flex-row items-center justify-center md:space-x-8 space-y-4 md:space-y-0">
            <Image
              src="/wuwa/kurogame.png"
              alt="Kuro Games"
              width={190}
              height={40}
              className="object-contain"
            />
            <div className="flex items-center space-x-4">
              <Image
                src="/kwuwa/footer.png"
                alt="PEGI Rating"
                width={450}
                height={60}
                className="object-contain"
              />
            </div>
          </div>

        
          <p className="text-gray-500 text-center max-w-3xl leading-snug">
            Epic,
            Epic Games, Epic Games Store, the Epic Games Store logo, and Epic
            Online Services are trademarks and/or registered trademarks of Epic
            Games. All other trademarks are the property of their respective
            owners.
          </p>
        </div>
      </footer>

      <Navbar />
    </div>
  );
}
