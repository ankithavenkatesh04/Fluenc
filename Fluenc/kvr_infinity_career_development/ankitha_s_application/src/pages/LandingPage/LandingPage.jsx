// import React, { useState } from "react";
// import { Button } from "./ui/button";
// import { Card, CardContent } from "./ui/card";
// import { Input } from "./ui/input";

// const navigationItems = [
//   { label: "Learn", href: "#learn" },
//   { label: "Practice", href: "#practice" },
//   { label: "Course", href: "#course" },
//   { label: "About Us", href: "#about" },
// ];

// const categoryBadges = [
//   {
//     label: "Skill",
//     icon: "https://c.animaapp.com/mh97d6rh44Guup/img/group-4.png",
//   },
//   {
//     label: "Learn",
//     icon: "https://c.animaapp.com/mh97d6rh44Guup/img/group-4-1.png",
//   },
//   {
//     label: "Write",
//     icon: "https://c.animaapp.com/mh97d6rh44Guup/img/group-4-2.png",
//   },
//   {
//     label: "Read",
//     icon: "https://c.animaapp.com/mh97d6rh44Guup/img/group-4-3.png",
//   },
//   {
//     label: "Fluency",
//     icon: "https://c.animaapp.com/mh97d6rh44Guup/img/group-4-4.png",
//   },
//   {
//     label: "Growth",
//     icon: "https://c.animaapp.com/mh97d6rh44Guup/img/group-4-5.png",
//   },
//   {
//     label: "Focus",
//     icon: "https://c.animaapp.com/mh97d6rh44Guup/img/group-4-6.png",
//   },
//   {
//     label: "Career",
//     icon: "https://c.animaapp.com/mh97d6rh44Guup/img/group-4-7.png",
//   },
// ];

// const footerCategories = [
//   { label: "Learn", href: "#learn" },
//   { label: "Practice", href: "#practice" },
//   { label: "Course", href: "#course" },
//   { label: "About Us", href: "#about" },
// ];

// const FluencLetters = ["F", "L", "U", "E", "N", "C"];

// const phases = [
//   {
//     number: "1",
//     title: "Learn to Listen",
//     description:
//       "Improve your listening through guided audios and real conversations",
//   },
//   {
//     number: "2",
//     title: "Speak with Confidence",
//     description:
//       "Practice speaking and pronunciation to sound fluent and natural.",
//   },
//   {
//     number: "3",
//     title: "Read to Understand",
//     description:
//       "Build vocabulary and comprehension with engaging reading materials.",
//   },
//   {
//     number: "4",
//     title: "Write Like a Pro",
//     description:
//       "Enhance writing skills with focused tips and practice exercises.",
//   },
// ];

// const decorativeBlocks = [
//   { top: "top-0", left: "left-0", bg: "bg-[#2337c6]" },
//   { top: "top-0", left: "left-[108px]", bg: "bg-[#2337c6]" },
//   { top: "top-[51px]", left: "left-[55px]", bg: "bg-[#a0acff]" },
//   {
//     top: "top-0",
//     left: "left-[55px]",
//     bg: "bg-white border border-solid border-[#2337c6]",
//   },
//   { top: "top-[102px]", left: "left-px", bg: "bg-[#2337c6]" },
//   { top: "top-[102px]", left: "left-[109px]", bg: "bg-[#2337c6]" },
//   {
//     top: "top-[102px]",
//     left: "left-[54px]",
//     bg: "bg-white border border-solid border-[#2337c6]",
//   },
//   {
//     top: "top-[51px]",
//     left: "left-px",
//     bg: "bg-white border border-solid border-[#2337c6]",
//   },
//   {
//     top: "top-[51px]",
//     left: "left-[108px]",
//     bg: "bg-white border border-solid border-[#2337c6]",
//   },
// ];

// const decorativeBlocksLarge = [
//   { top: "top-0", left: "left-0", bg: "bg-[#2337c6]" },
//   { top: "top-0", left: "left-[152px]", bg: "bg-[#2337c6]" },
//   { top: "top-[82px]", left: "left-[77px]", bg: "bg-[#2337c6]" },
//   {
//     top: "top-0",
//     left: "left-[77px]",
//     bg: "bg-white border border-solid border-[#2337c6]",
//   },
//   { top: "top-[165px]", left: "left-0", bg: "bg-[#2337c6]" },
//   { top: "top-[165px]", left: "left-[153px]", bg: "bg-[#a0acff]" },
//   {
//     top: "top-[165px]",
//     left: "left-[76px]",
//     bg: "bg-white border border-solid border-[#2337c6]",
//   },
//   {
//     top: "top-[82px]",
//     left: "left-0",
//     bg: "bg-white border border-solid border-[#2337c6]",
//   },
//   {
//     top: "top-[82px]",
//     left: "left-[152px]",
//     bg: "bg-white border border-solid border-[#2337c6]",
//   },
// ];

// const letterTiles = [
//   { letter: "E", row: 0, col: 0, leftOffset: "left-[19px]" },
//   { letter: "N", row: 0, col: 1, leftOffset: "left-[11px]" },
//   { letter: "G", row: 0, col: 2, leftOffset: "left-[7px]" },
//   { letter: "L", row: 1, col: 0, leftOffset: "left-[22px]" },
//   { letter: "I", row: 1, col: 1, leftOffset: "left-[51px]" },
//   { letter: "S", row: 1, col: 2, leftOffset: "left-[18px]" },
//   { letter: "H", row: 2, col: 1, leftOffset: "left-[11px]" },
// ];

// export const LandingPage = () => {
// const [open, setOpen] = useState(false);
//   return (
//     <div className="bg-white w-full relative" data-model-id="2:5">
//       {/* ==================== HERO SECTION ==================== */}
//       <header className="relative w-full overflow-hidden">
//         <div className="w-full h-[734px] bg-[linear-gradient(180deg,rgba(35,55,198,1)_0%,rgba(11,24,119,1)_100%)]">
//           <div className="absolute top-[411px] left-[450px] w-[576px] h-[452px] bg-[#fff6f6] rounded-[288px/226px] blur-[115px]" />

//     <nav className="relative z-10 flex items-center justify-between px-16 py-[26px] translate-y-[-1rem] animate-fade-in [--animation-delay:0ms]">
//       {/* Logo */}
//       <div className="[font-family:'Instrument_Sans',Helvetica] font-bold text-white text-4xl tracking-[0] leading-[normal]">
//         Fluenc
//       </div>

//       {/* Navigation Links */}
//       <div className="flex items-center space-x-14 ml-10">
//         {navigationItems.map((item) => (
//           <a
//             key={item.name}
//             href={item.href}
//             className="relative font-medium text-white text-lg [font-family:'Instrument_Sans',Helvetica]
//                       transition-all duration-300 ease-in-out hover:text-[#a1c4ff]
//                       after:absolute after:left-0 after:bottom-[-6px] after:h-[2px] after:w-0 
//                       after:bg-[#a1c4ff] after:rounded-full after:transition-[width] after:duration-300 
//                       hover:after:w-full"
//           >
//             {item.name}
//           </a>
//         ))}
//       </div>



//             <div className="flex items-center gap-[100px]">
//               {navigationItems.map((item, index) => (
//                 <a
//                   key={index}
//                   href={item.href}
//                   className="[font-family:'Instrument_Sans',Helvetica] font-semibold text-white text-lg tracking-[0] leading-[normal] hover:opacity-80 transition-opacity"
//                 >
//                   {item.label}
//                 </a>
//               ))}
//             </div>

//             <Button className="h-12 px-6 bg-white rounded-[50px] flex items-center justify-center gap-3 
//                               hover:bg-[#f5f5ff] hover:shadow-md transition-all duration-300">
//               <span className="[font-family:'Instrument_Sans',Helvetica] font-semibold text-[#2337c6] text-lg leading-normal">
//                 Enroll Now
//               </span>
//               <div className="w-9 h-9 flex items-center justify-center bg-[#2337c6]/10 rounded-full transition-all duration-300 group-hover:bg-[#2337c6]/20">
//                 <img
//                   className="w-6 h-6"
//                   alt="Arrow"
//                   src="https://c.animaapp.com/mh97d6rh44Guup/img/group-3.png"
//                 />
//               </div>
//             </Button>

//           </nav>

//           {/* Hero Heading */}
//           <div className="relative z-10 flex flex-col items-center mt-[108px]">
//             <h1 className="[font-family:'Instrument_Sans',Helvetica] font-semibold text-white text-7xl tracking-[0] leading-[normal] translate-y-[-5rem] animate-fade-in [--animation-delay:200ms]">
//               Every Word Builds
//             </h1>
//             <h1 className="[font-family:'Instrument_Sans',Helvetica] font-semibold text-white text-7xl tracking-[0] leading-[normal] mt-[88px] translate-y-[-10rem] animate-fade-in [--animation-delay:400ms]">
//               Your Confidence
//             </h1>
//           </div>

//           {/* Hero Image */}
//           <img
//             className="absolute top-[320px] left-56 w-[991px] h-[513px] object-cover translate-y-[-1rem] animate-fade-in [--animation-delay:600ms]"
//             alt="Students learning"
//             src="https://c.animaapp.com/mh97d6rh44Guup/img/rectangle-3.png"
//           />

//           {/* Stats Card - Learners */}
//           <div className="absolute top-[441px] left-[242px] translate-y-[-1rem] animate-fade-in [--animation-delay:800ms]">
//             <img
//               className="w-[136px] h-[126px]"
//               alt="Union"
//               src="https://c.animaapp.com/mh97d6rh44Guup/img/union.svg"
//             />
//             <img
//               className="absolute top-[5px] left-[3px] w-[30px] h-6"
//               alt="Group"
//               src="https://c.animaapp.com/mh97d6rh44Guup/img/group-13.png"
//             />
//             <div className="absolute top-[17px] left-[60px] [font-family:'Instrument_Sans',Helvetica] font-semibold text-white text-4xl tracking-[0] leading-[normal]">
//               5K+
//             </div>
//             <div className="absolute top-[52px] left-[18px] [font-family:'Instrument_Sans',Helvetica] font-medium text-white text-lg tracking-[0] leading-[normal]">
//               &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Enthusiastic
//               <br />
//               Learners
//             </div>
//           </div>

//           {/* Stats Card - Modules */}
//           <div className="absolute top-[375px] left-[1102px] translate-y-[-1rem] animate-fade-in [--animation-delay:1000ms]">
//             <img
//               className="w-[136px] h-[126px]"
//               alt="Union"
//               src="https://c.animaapp.com/mh97d6rh44Guup/img/union-1.svg"
//             />
//             <img
//               className="absolute top-3 left-[101px] w-6 h-6"
//               alt="Group"
//               src="https://c.animaapp.com/mh97d6rh44Guup/img/group-13-1.png"
//             />
//             <div className="absolute top-3 left-5 [font-family:'Instrument_Sans',Helvetica] font-semibold text-white text-4xl tracking-[0] leading-[normal]">
//               20+
//             </div>
//             <div className="absolute top-[66px] left-5 [font-family:'Instrument_Sans',Helvetica] font-medium text-white text-lg tracking-[0] leading-[normal]">
//               Learning <br />
//               Modules
//             </div>
//           </div>

//           {/* Category Badges */}
//           <div className="absolute top-[656px] left-[10px] w-full overflow-hidden">
//             <div className="marquee flex gap-[34px]">
//               {[...categoryBadges, ...categoryBadges].map((badge, index) => (
//                 <div
//                   key={index}
//                   className="w-[135px] h-[49px] bg-white/30 border border-white/60 rounded-[10px]
//                             flex items-center justify-center gap-2 px-3 backdrop-blur-sm 
//                             hover:bg-white/40 transition-all duration-300 shrink-0"
//                 >
//                   <span className="[font-family:'Instrument_Sans',Helvetica] font-medium text-white text-lg leading-none truncate">
//                     {badge.label}
//                   </span>
//                   <img
//                     className="w-5 h-5 object-contain"
//                     alt={badge.label}
//                     src={badge.icon}
//                   />
//                 </div>
//               ))}
//             </div>

//             <style jsx>{`
//               @keyframes smoothMarquee {
//                 0% {
//                   transform: translateX(0);
//                 }
//                 100% {
//                   transform: translateX(-50%);
//                 }
//               }
//               .marquee {
//                 display: flex;
//                 width: max-content;
//                 animation: smoothMarquee 30s linear infinite;
//               }
//             `}</style>


//           </div>
//         </div>
//       </header>

//       {/* ==================== PERFECT FLUENCY SECTION ==================== */}
//       <section id="learn" className="relative w-full h-[740px]">
//         <img
//           className="absolute top-[86px] right-[71px] w-[579px] h-[624px]"
//           alt="Learning illustration"
//           src="https://c.animaapp.com/mh97d6rh44Guup/img/group-17.png"
//         />

//         <div className="absolute top-[116px] left-[110px]">
//           <h2 className="[font-family:'Instrument_Sans',Helvetica] font-medium text-[56px] tracking-[0] leading-[64px] translate-y-[-1rem] animate-fade-in [--animation-delay:200ms]">
//             <span className="text-black">Get </span>
//             <span className="text-[#2337c6]">
//               perfect
//               <br />
//             </span>
//             <span className="text-black">
//               fluency for your
//               <br />
//               communication goals
//             </span>
//           </h2>
//         </div>

//         <div className="absolute top-[325px] left-[110px] [font-family:'Instrument_Sans',Helvetica] font-normal text-[#000000cc] text-xl tracking-[0] leading-[44px]">
//           Thousands of learners have enhanced their speaking, <br />
//           listening, reading, and writing skills with our guided <br />
//           English learning program. Improve your confidence, <br />
//           learn anytime, and communicate with clarity.
//         </div>

//         <Button className="absolute top-[548px] left-[100px] h-10 bg-[#2337c6] rounded-[40px] hover:bg-[#2337c6]/90 transition-colors">
//           <span className="[font-family:'Instrument_Sans',Helvetica] font-semibold text-white text-lg tracking-[0] leading-[normal]">
//             Start Learning
//           </span>
//         </Button>
//       </section>

//       {/* ==================== MASTER ENGLISH IN 4 PHASES SECTION ==================== */}
// <section id="practice" className="relative w-full bg-[#a0acff33] py-10 lg:py-16 mt-20">
//   <div className="container mx-auto px-6 lg:px-16">
//     <div className="flex flex-col lg:flex-row gap-10 lg:gap-[70px] items-start">
//       {/* Phone Mockup */}
//       <div className="w-full lg:w-[340px] flex-shrink-0 translate-y-[-1rem] animate-fade-in [--animation-delay:200ms] translate-x-[100px] relative">
//         <Card className="relative h-[520px] bg-transparent border-none shadow-none">
//           <CardContent className="p-0 relative h-full">
            
//             {/* Decorative Small Blocks */}
//             <div className="absolute top-0 left-0 w-[130px] h-[130px]">
//               {decorativeBlocks.map((block, index) => (
//                 <div
//                   key={`small-block-${index}`}
//                   className={`absolute w-[45px] h-[42px] ${block.top} ${block.left} ${block.bg} rounded-none`}
//                   style={{ borderRadius: "0" }}
//                 />
//               ))}
//             </div>

//             {/* Decorative Large Blocks */}
//             <div className="absolute top-[340px] left-[150px] w-[180px] h-[190px]">
//               {decorativeBlocksLarge.map((block, index) => (
//                 <div
//                   key={`large-block-${index}`}
//                   className={`absolute w-[60px] h-[65px] ${block.top} ${block.left} ${block.bg} rounded-none`}
//                   style={{ borderRadius: "0" }}
//                 />
//               ))}
//             </div>

//             {/* Phone Mockup Image */}
//             <div className="absolute top-9 left-3 w-[340px] h-[470px]">
//               <img
//                 className="absolute top-0 left-0 w-[340px] h-[470px]"
//                 alt="Phone mockup showing learning interface"
//                 src="https://c.animaapp.com/mh97d6rh44Guup/img/rectangle-14.png"
//               />

//               <h3 className="absolute top-[275px] left-[100px] [font-family:'Instrument_Sans',Helvetica] font-semibold text-black text-sm tracking-[0] leading-[normal]">
//                 Practice makes Perfect
//               </h3>

//               <div className="absolute top-[295px] left-[100px] [font-family:'Instrument_Sans',Helvetica] font-normal text-black text-[10px] tracking-[0] leading-[normal]">
//               Tap below to begin learning <br />
//               the smart way
//               </div>

//               <div className="absolute top-[385px] left-[85px]">
//                 <Button className="w-[160px] h-[30px] bg-[#2337c6] rounded-[18px] border border-white hover:bg-[#1a2a9a] transition-colors">
//                   <span className="[font-family:'Instrument_Sans',Helvetica] font-semibold text-white text-sm">
//                     Start Now
//                   </span>
//                 </Button>
//               </div>

//               <img
//                 className="absolute top-[90px] left-[75px] w-[185px] h-[160px]"
//                 alt="Learning illustration"
//                 src="https://c.animaapp.com/mh97d6rh44Guup/img/rectangle-25.png"
//               />
//             </div>
//           </CardContent>
//         </Card>
//       </div>




//           {/* 4 Phases Content */}
//           <article className="w-full lg:w-[620px] flex-shrink-0 translate-y-[-1rem] animate-fade-in [--animation-delay:400ms] ml-[290px]">
//             <header className="mb-8">
//               <h2 className="[font-family:'Instrument_Sans',Helvetica] font-medium text-[48px] tracking-[0] leading-[64px] translate-y-[-1rem] animate-fade-in [--animation-delay:200ms]">
//                 <span className="text-black">Master English in </span>
//                 <span className="text-[#2337c6]">
//                   4 Simple <br />
//                   Phases
//                 </span>
//               </h2>
//             </header>

//             {/* Timeline + Phases */}
//             <div className="relative">
//               {/* Vertical Line */}
//               <img
//                 className="absolute top-2 left-0 w-7 h-[420px]"
//                 alt="Timeline connector"
//                 src="https://c.animaapp.com/mh97d6rh44Guup/img/group-231.png"
//               />

//               {/* Blue Dot — moving indicator */}
//               <div
//                 className="absolute left-1.5 w-4 h-4 bg-[#2337c6] rounded-full animate-dotMove"
//                 style={{ animation: "dotMove 16s ease-in-out infinite" }}
//               />

//               {/* Phase Content */}
//               <div className="pl-[70px] flex flex-col gap-10 relative top-1">
//                 {phases.map((phase, index) => (
//                   <div key={`phase-${index}`} className="flex flex-col gap-2">
//                     <h3 className="[font-family:'Instrument_Sans',Helvetica] font-semibold text-black text-xl leading-[32px]">
//                       {phase.number}. {phase.title}
//                     </h3>
//                     <p className="[font-family:'Instrument_Sans',Helvetica] text-black text-lg leading-[28px] max-w-[520px] opacity-90">
//                       {phase.description}
//                     </p>
//                   </div>
//                 ))}
//               </div>
//             </div>
//           </article>
//         </div>
//       </div>

//       {/* Animations */}
//       <style jsx>{`
//         @keyframes fadeInOut {
//           0%, 25% { opacity: 1; }
//           30%, 100% { opacity: 0; }
//         }

//         @keyframes phoneScroll {
//           0%, 100% { transform: translateY(0); }
//           25% { transform: translateY(0); }
//           50% { transform: translateY(0); }
//           75% { transform: translateY(0); }
//         }

//         @keyframes dotMove {
//           0% { top: 2px; }
//           25% { top: 145px; }
//           50% { top: 280px; }
//           75% { top: 410px; }
//           100% { top: 2px; }
//         }
//       `}</style>
//     </section>


//       {/* ==================== WHY LEARN ENGLISH WITH US SECTION ==================== */}
//         <section id="course" className="relative w-full py-20 mt-12">
//         <div className="container mx-auto px-6">
//           <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
//           <div className="flex flex-col gap-8 ml-16 -mt-28">
//           <h2 className="[font-family:'Instrument_Sans',Helvetica] font-medium text-[56px] tracking-[0] leading-[64px] translate-y-[-1rem] animate-fade-in [--animation-delay:200ms]">
//             <span className="text-[#2337c6]">Why </span>
//             <span className="text-black">Learn</span>
//             <span className="text-[#2337c6]">
//               <br />
//             </span>
//             <span className="text-black">English with Us?</span>
//           </h2>


//               <p className="[font-family:'Instrument_Sans',Helvetica] font-normal text-[#000000cc] text-xl leading-[44px] tracking-[0] translate-y-[-1rem] animate-fade-in [--animation-delay:200ms]">
//                 Learning English becomes simple and enjoyable <br />
//                 with our step-by-step approach. You&apos;ll get access to <br />
//                 interactive lessons, personalized feedback, and fun <br />
//                 activities that make improving your communication <br />
//                 skills both easy and engaging.
//               </p>

//               <div className="translate-y-[-1rem] animate-fade-in [--animation-delay:400ms]">
//                 <Button className="bg-[#2337c6] hover:bg-[#1a2a9a] text-white rounded-[40px] px-8 h-10 [font-family:'Instrument_Sans',Helvetica] font-semibold text-lg transition-colors">
//                   Know More
//                 </Button>
//               </div>
//             </div>

//             <div className="flex justify-center lg:justify-end translate-y-[-1rem] animate-fade-in [--animation-delay:600ms]">
//               <img
//                 className="w-full max-w-[640px] h-auto"
//                 alt="Group"
//                 src="https://c.animaapp.com/mh97d6rh44Guup/img/group-26.png"
//               />
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* ==================== BEST EXPERIENCE SECTION ==================== */}
//       <section id="about" className="w-full flex justify-center py-20">
//         <div className="w-full max-w-[1219px] flex flex-col lg:flex-row gap-10 lg:gap-[159px] px-4">
//           {/* ENGLISH Letter Tiles */}
//           <div className="w-full lg:w-[462px] h-[544px] relative translate-y-[-1rem] animate-fade-in [--animation-delay:200ms]">
//             {letterTiles.map((tile, index) => {
//               const topPosition =
//                 tile.row === 0
//                   ? "top-0"
//                   : tile.row === 1
//                     ? "top-[167px]"
//                     : "top-[334px]";
//               const leftPosition =
//                 tile.col === 0
//                   ? "left-0"
//                   : tile.col === 1
//                     ? "left-[158px]"
//                     : "left-[316px]";

//               return (
//                 <div
//                   key={index}
//                   className={`absolute ${topPosition} ${leftPosition} w-[148px] h-[210px]`}
//                 >
//                   <div className="absolute top-[27px] left-0 w-[146px] h-[156px] rounded-lg [background:conic-gradient(from_180deg_at_50%_50%,rgba(217,217,217,1)_0%,rgba(35,55,198,1)_100%)]" />
//                   <div
//                   className={`absolute top-[10px] ${tile.leftOffset} [font-family:'Instrument_Sans',Helvetica] font-semibold text-white text-[172px] tracking-[0] leading-[normal]`}
//                 >
//                   {tile.letter}

//                   </div>
//                 </div>
//               );
//             })}
//           </div>

//           {/* Email Signup Content */}
//           <div className="w-full lg:w-[602px] flex flex-col gap-8 translate-y-[-1rem] animate-fade-in [--animation-delay:400ms]">
//            <h2 className="[font-family:'Instrument_Sans',Helvetica] font-medium text-[56px] tracking-[0] leading-[64px] translate-y-[-1rem] animate-fade-in [--animation-delay:200ms]">
//             <span className="text-black">Creating the</span>
//             <span className="text-[#2337c6]">
//               {" "}
//               Best
//               <br />
//             </span>
//             <span className="text-black">
//               Possible Experience
//               <br />
//               for You
//             </span>
//           </h2>

//             <p className="[font-family:'Instrument_Sans',Helvetica] font-normal text-[#000000cc] text-xl tracking-[0] leading-[40px] max-w-[540px] -mt-5">
//             Share your email with us to get the latest updates, personalized learning tips, and exclusive course offers. Be the first to know about new features, interactive lessons, and opportunities to improve your English communication journey.
//           </p>



//             <div className="flex flex-col sm:flex-row gap-3 items-start">
//               <div className="relative w-full sm:w-[360px]">
//                 <Input
//                   type="email"
//                   placeholder="Enter your Email"
//                   className="h-[60px] bg-white rounded-[10px] border border-solid border-[#2337c6] [font-family:'Instrument_Sans',Helvetica] font-normal text-2xl px-[17px] placeholder:text-[#c5c5c5]"
//                 />
//               </div>

//               <Button className="h-[60px] w-full sm:w-[152px] bg-[#2337c6] rounded-[10px] border border-solid hover:bg-[#1c2a9e] transition-colors">
//                 <span className="[font-family:'Instrument_Sans',Helvetica] font-semibold text-white text-xl tracking-[0] leading-[44px] whitespace-nowrap">
//                   Join Us
//                 </span>
//               </Button>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* ==================== FOOTER SECTION ==================== */}
//       <footer className="relative w-full h-[344px] bg-[linear-gradient(0deg,rgba(179,188,255,1)_0%,rgba(240,240,243,1)_100%)]">
//         {/* Company Info */}
//         <div className="absolute top-[31px] left-[58px]">
//           <div className="[text-shadow:0px_4px_4px_#00000040] [font-family:'Inter',Helvetica] font-semibold text-black text-2xl tracking-[0] leading-[normal]">
//             Fluenc
//           </div>

//           <div className="mt-[27px] flex flex-col gap-4">
//             <div className="flex items-start gap-[25px]">
//               <img
//                 className="w-[14px] h-5 mt-0.5"
//                 alt="Location"
//                 src="https://c.animaapp.com/mh97d6rh44Guup/img/vector.svg"
//               />
//               <div className="[font-family:'Instrument_Sans',Helvetica] font-medium text-black text-sm tracking-[0] leading-[normal]">
//                 Second Floor, KH-Connects,
//                 <br />
//                 Opp Arco Lab, JP Nagar 4th phase, Bengaluru, <br />
//                 India - 560078.
//               </div>
//             </div>

//             <div className="flex items-center gap-[11.8px]">
//               <img
//                 className="w-[20.06px] h-4"
//                 alt="Email"
//                 src="https://c.animaapp.com/mh97d6rh44Guup/img/group-223.png"
//               />
//               <a
//                 className="[font-family:'Instrument_Sans',Helvetica] font-medium text-black text-sm tracking-[0] leading-[normal] underline hover:opacity-80 transition-opacity"
//                 href="mailto:care@kvrinfinity.in"
//                 rel="noopener noreferrer"
//                 target="_blank"
//               >
//                 care@kvrinfinity.in
//               </a>
//             </div>

//             <div className="flex items-center gap-[13.8px]">
//               <img
//                 className="w-[18.05px] h-[17px]"
//                 alt="Phone"
//                 src="https://c.animaapp.com/mh97d6rh44Guup/img/group-222.png"
//               />
//               <div className="[font-family:'Instrument_Sans',Helvetica] font-medium text-black text-sm tracking-[0] leading-[normal]">
//                 +91 8106 147 247
//               </div>
//             </div>

//             <div className="[font-family:'Instrument_Sans',Helvetica] font-medium text-black text-sm tracking-[0] leading-6 whitespace-nowrap">
//               CIN : U72900AP2019PTC113696
//             </div>
//           </div>
//         </div>

//         {/* Footer Categories */}
//         <div className="absolute top-[62px] left-[427px]">
//           <div className="[font-family:'Instrument_Sans',Helvetica] font-medium text-black text-lg tracking-[0] leading-[normal] whitespace-nowrap mb-[23px]">
//             Categories
//           </div>

//           <div className="flex flex-col gap-[9px]">
//             {footerCategories.map((category, index) => (
//               <a
//                 key={index}
//                 href={category.href}
//                 className="[font-family:'Instrument_Sans',Helvetica] font-medium text-black text-sm tracking-[0] leading-[normal] hover:opacity-80 transition-opacity"
//               >
//                 {category.label}
//               </a>
//             ))}
//           </div>
//         </div>

//         {/* Social Media */}
//         <div className="absolute top-[64px] left-[779px]">
//           <div className="[font-family:'Instrument_Sans',Helvetica] font-medium text-black text-lg tracking-[0] leading-[normal] mb-6">
//             Get in touch
//           </div>

//           <img
//             className="w-[210px] h-[30px]"
//             alt="Social media"
//             src="https://c.animaapp.com/mh97d6rh44Guup/img/group-245.png"
//           />
//         </div>

//           {/* Fluenc Vertical Letters */}
//           <div className="absolute top-12 right-2 flex flex-col gap-[0px] leading-[1.2]">
//             {FluencLetters.map((letter, index) => (
//               <div
//                 key={index}
//                 className="bg-[linear-gradient(180deg,rgba(255,255,255,1)_0%,rgba(35,55,198,1)_100%)]
//                           [-webkit-background-clip:text] bg-clip-text
//                           [-webkit-text-fill-color:transparent] [text-fill-color:transparent]
//                           font-normal text-2xl
//                           whitespace-nowrap"
//               >
//                 {letter}
//               </div>
//             ))}
//           </div>


//         {/* Footer Bottom */}
//         <div className="absolute bottom-[11px] left-[58px] flex items-center gap-[101px]">
//         {/* KVR Infinity */}
//          {/* KVR Infinity */}
//           <a
//             href="https://kvrinfinity.in"
//             target="_blank"
//             rel="noopener noreferrer"
//             className="[font-family:'Instrument_Sans',Helvetica] font-medium text-black text-base tracking-[0] leading-[normal] whitespace-nowrap hover:text-[rgba(35,55,198,1)] transition-colors duration-200"
//           >
//             2019-25 © KVR Infinity - www.kvrinfinity.in
//           </a>

//           {/* Crafted by Ankitha */}
//           <a
//             href="https://www.behance.net/ankithavenkate"
//             target="_blank"
//             rel="noopener noreferrer"
//             className="[font-family:'Instrument_Sans',Helvetica] font-medium text-black text-base tracking-[0] leading-[normal] whitespace-nowrap hover:text-[rgba(35,55,198,1)] transition-colors duration-200"
//           >
//             Crafted with Care by - Ankitha Venkatesh
//           </a>

//           <div className="[font-family:'Instrument_Sans',Helvetica] font-medium text-black text-base tracking-[0] leading-[normal] whitespace-nowrap">
//             We respect your Privacy
//           </div>
//         </div>
//       </footer>
//     </div>
//   );
// };

// export default LandingPage;






import React, { useState } from "react";
import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import { Input } from "./ui/input";
import { Menu, X } from "lucide-react"; 
import { motion } from "framer-motion";


const navigationItems = [
  { label: "Learn", href: "#learn" },
  { label: "Practice", href: "#practice" },
  { label: "Course", href: "#course" },
  { label: "About Us", href: "#about" },
];

const categoryBadges = [
  {
    label: "Skill",
    icon: "https://c.animaapp.com/mh97d6rh44Guup/img/group-4.png",
  },
  {
    label: "Learn",
    icon: "https://c.animaapp.com/mh97d6rh44Guup/img/group-4-1.png",
  },
  {
    label: "Write",
    icon: "https://c.animaapp.com/mh97d6rh44Guup/img/group-4-2.png",
  },
  {
    label: "Read",
    icon: "https://c.animaapp.com/mh97d6rh44Guup/img/group-4-3.png",
  },
  {
    label: "Fluency",
    icon: "https://c.animaapp.com/mh97d6rh44Guup/img/group-4-4.png",
  },
  {
    label: "Growth",
    icon: "https://c.animaapp.com/mh97d6rh44Guup/img/group-4-5.png",
  },
  {
    label: "Focus",
    icon: "https://c.animaapp.com/mh97d6rh44Guup/img/group-4-6.png",
  },
  {
    label: "Career",
    icon: "https://c.animaapp.com/mh97d6rh44Guup/img/group-4-7.png",
  },
];

const footerCategories = [
  { label: "Learn", href: "#learn" },
  { label: "Practice", href: "#practice" },
  { label: "Course", href: "#course" },
  { label: "About Us", href: "#about" },
];

const FluencLetters = ["F", "L", "U", "E", "N", "C"];

const phases = [
  {
    number: "1",
    title: "Learn to Listen",
    description:
      "Improve your listening through guided audios and real conversations",
  },
  {
    number: "2",
    title: "Speak with Confidence",
    description:
      "Practice speaking and pronunciation to sound fluent and natural.",
  },
  {
    number: "3",
    title: "Read to Understand",
    description:
      "Build vocabulary and comprehension with engaging reading materials.",
  },
  {
    number: "4",
    title: "Write Like a Pro",
    description:
      "Enhance writing skills with focused tips and practice exercises.",
  },
];

const decorativeBlocks = [
  { top: "top-0", left: "left-0", bg: "bg-[#2337c6]" },
  { top: "top-0", left: "left-[108px]", bg: "bg-[#2337c6]" },
  { top: "top-[51px]", left: "left-[55px]", bg: "bg-[#a0acff]" },
  {
    top: "top-0",
    left: "left-[55px]",
    bg: "bg-white border border-solid border-[#2337c6]",
  },
  { top: "top-[102px]", left: "left-px", bg: "bg-[#2337c6]" },
  { top: "top-[102px]", left: "left-[109px]", bg: "bg-[#2337c6]" },
  {
    top: "top-[102px]",
    left: "left-[54px]",
    bg: "bg-white border border-solid border-[#2337c6]",
  },
  {
    top: "top-[51px]",
    left: "left-px",
    bg: "bg-white border border-solid border-[#2337c6]",
  },
  {
    top: "top-[51px]",
    left: "left-[108px]",
    bg: "bg-white border border-solid border-[#2337c6]",
  },
];

const decorativeBlocksLarge = [
  { top: "top-0", left: "left-0", bg: "bg-[#2337c6]" },
  { top: "top-0", left: "left-[152px]", bg: "bg-[#2337c6]" },
  { top: "top-[82px]", left: "left-[77px]", bg: "bg-[#2337c6]" },
  {
    top: "top-0",
    left: "left-[77px]",
    bg: "bg-white border border-solid border-[#2337c6]",
  },
  { top: "top-[165px]", left: "left-0", bg: "bg-[#2337c6]" },
  { top: "top-[165px]", left: "left-[153px]", bg: "bg-[#a0acff]" },
  {
    top: "top-[165px]",
    left: "left-[76px]",
    bg: "bg-white border border-solid border-[#2337c6]",
  },
  {
    top: "top-[82px]",
    left: "left-0",
    bg: "bg-white border border-solid border-[#2337c6]",
  },
  {
    top: "top-[82px]",
    left: "left-[152px]",
    bg: "bg-white border border-solid border-[#2337c6]",
  },
];

const letterTiles = [
  { letter: "E", row: 0, col: 0, leftOffset: "left-[19px]" },
  { letter: "N", row: 0, col: 1, leftOffset: "left-[11px]" },
  { letter: "G", row: 0, col: 2, leftOffset: "left-[7px]" },
  { letter: "L", row: 1, col: 0, leftOffset: "left-[22px]" },
  { letter: "I", row: 1, col: 1, leftOffset: "left-[51px]" },
  { letter: "S", row: 1, col: 2, leftOffset: "left-[18px]" },
  { letter: "H", row: 2, col: 1, leftOffset: "left-[11px]" },
];

export const LandingPage = () => {
  const [open, setOpen] = useState(false);

  return (
    <div className="bg-white w-full relative" data-model-id="2:5">
      {/* ==================== HERO SECTION ==================== */}
      <header className="relative w-full overflow-hidden">
        <div className="w-full h-auto md:h-[734px] bg-[linear-gradient(180deg,rgba(35,55,198,1)_0%,rgba(11,24,119,1)_100%)] relative">
          <div className="absolute hidden md:block top-[411px] left-[450px] w-[576px] h-[452px] bg-[#fff6f6] rounded-[288px/226px] blur-[115px]" />

          {/* ==================== NAVBAR ==================== */}
          <nav className="relative z-10 flex items-center justify-between px-6 md:px-16 py-[26px] translate-y-[-1rem] animate-fade-in [--animation-delay:0ms]">
            {/* Logo */}
            <div className="[font-family:'Instrument_Sans',Helvetica] font-bold text-white text-3xl md:text-4xl">
              Fluenc
            </div>

            {/* Desktop Nav Links */}
            <div className="hidden md:flex items-center space-x-14 ml-10">
              {navigationItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="relative font-medium text-white text-lg [font-family:'Instrument_Sans',Helvetica]
                            transition-all duration-300 ease-in-out hover:text-[#a1c4ff]
                            after:absolute after:left-0 after:bottom-[-6px] after:h-[2px] after:w-0 
                            after:bg-[#a1c4ff] after:rounded-full after:transition-[width] after:duration-300 
                            hover:after:w-full"
                >
                  {item.name}
                </a>
              ))}
            </div>

            {/* Desktop Secondary Links */}
            <div className="hidden md:flex items-center gap-[100px]">
              {navigationItems.map((item, index) => (
                <a
                  key={index}
                  href={item.href}
                  className="[font-family:'Instrument_Sans',Helvetica] font-semibold text-white text-lg tracking-[0] leading-[normal] hover:opacity-80 transition-opacity"
                >
                  {item.label}
                </a>
              ))}
            </div>

            {/* Enroll Button */}
            <div className="hidden md:block">
              <Button className="h-12 px-6 bg-white rounded-[50px] flex items-center justify-center gap-3 
                                hover:bg-[#f5f5ff] hover:shadow-md transition-all duration-300">
                <span className="[font-family:'Instrument_Sans',Helvetica] font-semibold text-[#2337c6] text-lg leading-normal">
                  Enroll Now
                </span>
                <div className="w-9 h-9 flex items-center justify-center bg-[#2337c6]/10 rounded-full transition-all duration-300 group-hover:bg-[#2337c6]/20">
                  <img
                    className="w-6 h-6"
                    alt="Arrow"
                    src="https://c.animaapp.com/mh97d6rh44Guup/img/group-3.png"
                  />
                </div>
              </Button>
            </div>

            {/* Hamburger Icon - visible only on mobile */}
            <div className="md:hidden flex items-center">
              {open ? (
                <X
                  className="text-white w-8 h-8 cursor-pointer"
                  onClick={() => setOpen(false)}
                />
              ) : (
                <Menu
                  className="text-white w-8 h-8 cursor-pointer"
                  onClick={() => setOpen(true)}
                />
              )}
            </div>

{/* Mobile Menu */}
{open && (
  <div className="absolute top-[70px] right-3 w-[25%] bg-white shadow-lg rounded-xl py-3 px-5 md:hidden z-50 transition-all duration-300 ease-in-out">
    <div className="flex flex-col items-end gap-2">
      {navigationItems.map((item, index) => (
        <a
          key={index}
          href={item.href}
          className="w-full text-right text-[#0b1877] text-sm font-medium border-b border-gray-200 pb-1 hover:text-[#2337c6] transition-colors duration-200"
          onClick={() => setOpen(false)}
        >
          {item.name || item.label}
        </a>
      ))}

      {/* Enroll link (blue text with underline separation) */}
      <a
        href="#enroll"
        className="w-full text-right text-[#2337c6] text-sm font-semibold border-b border-gray-200 pb-1 hover:underline hover:text-[#2337c6] transition-colors duration-200"
        onClick={() => setOpen(false)}
      >
        Enroll
      </a>
    </div>
  </div>
)}





          </nav>

          {/* ==================== HERO HEADING ==================== */}
          <div className="relative z-10 flex flex-col items-center mt-[20px] md:mt-[50px] text-center px-4">
            <motion.h1
              initial={{ opacity: 0, y: 50, scale: 0.95 }}
              animate={{ opacity: 1, y: -25, scale: 1 }}
              transition={{
                duration: 0.8,
                delay: 0.2,
                ease: [0.25, 0.8, 0.25, 1],
              }}
              className="[font-family:'Instrument_Sans',Helvetica] font-semibold text-white text-3xl sm:text-4xl md:text-7xl leading-tight md:leading-[1.1]"
            >
              Every Word Builds
            </motion.h1>

            <motion.h1
              initial={{ opacity: 0, y: 80, scale: 0.9 }}
              animate={{ opacity: 1, y: -25, scale: 1 }}
              transition={{
                duration: 0.9,
                delay: 0.6,
                ease: [0.25, 0.8, 0.25, 1],
              }}
              className="[font-family:'Instrument_Sans',Helvetica] font-semibold text-white text-3xl sm:text-4xl md:text-7xl leading-tight md:leading-[1.1] mt-[8px] md:mt-[16px]"
            >
              Your Confidence
            </motion.h1>
          </div>




        {/* ==================== HERO IMAGE ==================== */}
        <img
          className="block md:absolute top-auto md:top-[320px] md:left-56 
                    w-[110%] sm:w-[100%] md:w-[991px] 
                    h-[340px] sm:h-[400px] md:h-[513px] 
                    mx-auto md:mx-0 object-cover 
                    translate-y-[-1rem] animate-fade-in [--animation-delay:600ms] 
                    relative left-1/2 -translate-x-1/2 md:translate-x-0"
          alt="Students learning"
          src="https://c.animaapp.com/mh97d6rh44Guup/img/rectangle-3.png"
        />




          {/* ==================== STATS - Learners ==================== */}
          <div className="absolute hidden md:block top-[441px] left-[242px] translate-y-[-1rem] animate-fade-in [--animation-delay:800ms]">
            <img
              className="w-[136px] h-[126px]"
              alt="Union"
              src="https://c.animaapp.com/mh97d6rh44Guup/img/union.svg"
            />
            <img
              className="absolute top-[5px] left-[3px] w-[30px] h-6"
              alt="Group"
              src="https://c.animaapp.com/mh97d6rh44Guup/img/group-13.png"
            />
            <div className="absolute top-[17px] left-[60px] font-semibold text-white text-4xl">
              5K+
            </div>
            <div className="absolute top-[52px] left-[18px] font-medium text-white text-lg">
              Enthusiastic <br /> Learners
            </div>
          </div>

          {/* ==================== STATS - Modules ==================== */}
          <div className="absolute hidden md:block top-[375px] left-[1102px] translate-y-[-1rem] animate-fade-in [--animation-delay:1000ms]">
            <img
              className="w-[136px] h-[126px]"
              alt="Union"
              src="https://c.animaapp.com/mh97d6rh44Guup/img/union-1.svg"
            />
            <img
              className="absolute top-3 left-[101px] w-6 h-6"
              alt="Group"
              src="https://c.animaapp.com/mh97d6rh44Guup/img/group-13-1.png"
            />
            <div className="absolute top-3 left-5 font-semibold text-white text-4xl">
              20+
            </div>
            <div className="absolute top-[66px] left-5 font-medium text-white text-lg">
              Learning <br /> Modules
            </div>
          </div>

          {/* ==================== CATEGORY BADGES ==================== */}
          <div className="absolute bottom-4 md:top-[656px] left-0 w-full overflow-hidden">
            <div className="marquee flex gap-[20px] md:gap-[34px] px-4 md:px-0">
              {[...categoryBadges, ...categoryBadges].map((badge, index) => (
                <div
                  key={index}
                  className="w-[110px] md:w-[135px] h-[42px] md:h-[49px] bg-white/30 border border-white/60 rounded-[10px]
                            flex items-center justify-center gap-2 px-3 backdrop-blur-sm 
                            hover:bg-white/40 transition-all duration-300 shrink-0"
                >
                  <span className="[font-family:'Instrument_Sans',Helvetica] font-medium text-white text-sm md:text-lg leading-none truncate">
                    {badge.label}
                  </span>
                  <img
                    className="w-4 h-4 md:w-5 md:h-5 object-contain"
                    alt={badge.label}
                    src={badge.icon}
                  />
                </div>
              ))}
            </div>

            <style jsx>{`
              @keyframes smoothMarquee {
                0% {
                  transform: translateX(0);
                }
                100% {
                  transform: translateX(-50%);
                }
              }
              .marquee {
                display: flex;
                width: max-content;
                animation: smoothMarquee 30s linear infinite;
              }
            `}</style>
          </div>
        </div>
      </header>

      {/* ==================== PERFECT FLUENCY SECTION ==================== */}
<section
  id="learn"
  className="relative w-full h-auto sm:h-[740px] flex flex-col sm:block items-center sm:items-start justify-center px-6 sm:px-0 py-12 sm:py-0"
>
  {/* Image - visible right on desktop, below text on mobile */}
  <img
    className="w-[90%] max-w-[400px] sm:max-w-none sm:w-[579px] sm:h-[624px] sm:absolute sm:top-[86px] sm:right-[71px] object-contain mt-10 sm:mt-0 order-2 sm:order-none"
    alt="Learning illustration"
    src="https://c.animaapp.com/mh97d6rh44Guup/img/group-17.png"
  />

    {/* Text content */}
    <div className="flex flex-col items-center sm:items-start sm:absolute sm:top-[116px] sm:left-[110px] text-center sm:text-left">
      <h2
        className="[font-family:'Instrument_Sans',Helvetica] font-medium text-[32px] sm:text-[56px] leading-[44px] sm:leading-[64px] translate-y-[-1rem] animate-fade-in [--animation-delay:200ms] tracking-[0.02em] sm:tracking-normal"
      >
        <span className="text-black">
          Get <span className="text-[#2337c6]">perfect</span>
        </span>
        <br />
        <span className="text-black">
          fluency for your
        </span>
        <br />
        <span className="text-black">communication goals</span>
      </h2>

    <p className="[font-family:'Instrument_Sans',Helvetica] font-normal text-[#000000cc] text-base sm:text-xl leading-[28px] sm:leading-[44px] mt-4 sm:mt-[20px]">
      Thousands of learners have enhanced their speaking,
      <br className="hidden sm:block" />
      listening, reading, and writing skills with our guided
      <br className="hidden sm:block" />
      English learning program. Improve your confidence,
      <br className="hidden sm:block" />
      learn anytime, and communicate with clarity.
    </p>

    <Button className="mt-8 sm:mt-0 sm:absolute sm:top-[438px] sm:left-[1px] h-10 bg-[#2337c6] rounded-[40px] hover:bg-[#2337c6]/90 transition-colors">
      <span className="[font-family:'Instrument_Sans',Helvetica] font-semibold text-white text-lg tracking-[0] leading-[normal]">
        Start Learning
      </span>
    </Button>
  </div>
</section>


{/* ==================== MASTER ENGLISH IN 4 PHASES SECTION ==================== */}
<section id="practice" className="relative w-full bg-[#a0acff33] py-10 lg:py-16 mt-20">
  <div className="container mx-auto px-6 lg:px-16">
    <div className="flex flex-col lg:flex-row gap-10 lg:gap-[70px] items-center lg:items-start">
      
      {/* ✅ PHONE MOCKUP — stays first on desktop */}
      <div className="w-[260px] sm:w-[300px] lg:w-[340px] flex-shrink-0 translate-y-[-1rem] animate-fade-in [--animation-delay:200ms] lg:translate-x-[100px] relative order-1 lg:order-none">
        <Card className="relative h-[460px] sm:h-[520px] bg-transparent border-none shadow-none mx-auto lg:mx-0">
          <CardContent className="p-0 relative h-full">
            
            {/* Decorative Blocks (Desktop Only) */}
            <div className="absolute top-0 left-0 w-[130px] h-[130px] hidden lg:block">
              {decorativeBlocks.map((block, index) => (
                <div
                  key={`small-block-${index}`}
                  className={`absolute w-[45px] h-[42px] ${block.top} ${block.left} ${block.bg} rounded-none`}
                />
              ))}
            </div>

            <div className="absolute top-[340px] left-[150px] w-[180px] h-[190px] hidden lg:block">
              {decorativeBlocksLarge.map((block, index) => (
                <div
                  key={`large-block-${index}`}
                  className={`absolute w-[60px] h-[65px] ${block.top} ${block.left} ${block.bg} rounded-none`}
                />
              ))}
            </div>

            {/* Phone Mockup Image */}
            <div className="absolute top-9 left-1 sm:left-3 w-[260px] sm:w-[300px] lg:w-[340px] h-[440px] sm:h-[470px]">
              <img
                className="absolute top-0 left-0 w-full h-full"
                alt="Phone mockup showing learning interface"
                src="https://c.animaapp.com/mh97d6rh44Guup/img/rectangle-14.png"
              />

              <h3 className="absolute top-[260px] sm:top-[275px] left-[50%] -translate-x-1/2 [font-family:'Instrument_Sans',Helvetica] font-semibold text-black text-xs sm:text-sm text-center">
                Practice makes Perfect
              </h3>

              <div className="absolute top-[285px] sm:top-[295px] left-[50%] -translate-x-1/2 [font-family:'Instrument_Sans',Helvetica] font-normal text-black text-[9px] sm:text-[10px] leading-[normal] text-center">
                Tap below to begin learning <br />
                the smart way
              </div>

              <div className="absolute top-[365px] sm:top-[385px] left-[50%] -translate-x-1/2">
                <Button className="w-[130px] sm:w-[160px] h-[28px] sm:h-[30px] bg-[#2337c6] rounded-[18px] border border-white hover:bg-[#1a2a9a] transition-colors">
                  <span className="[font-family:'Instrument_Sans',Helvetica] font-semibold text-white text-xs sm:text-sm">
                    Start Now
                  </span>
                </Button>
              </div>

              <img
                className="absolute top-[70px] sm:top-[90px] left-[50%] -translate-x-1/2 w-[150px] sm:w-[185px] h-[130px] sm:h-[160px]"
                alt="Learning illustration"
                src="https://c.animaapp.com/mh97d6rh44Guup/img/rectangle-25.png"
              />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* ✅ 4 PHASES CONTENT — appears below phone on mobile */}
      <article className="w-full lg:w-[620px] flex-shrink-0 translate-y-[-1rem] animate-fade-in [--animation-delay:400ms] lg:ml-[290px] text-center lg:text-left order-2 lg:order-none">
        <header className="mb-8">
          <h2 className="[font-family:'Instrument_Sans',Helvetica] font-medium text-[36px] sm:text-[44px] lg:text-[48px] tracking-[0] leading-[48px] sm:leading-[56px] lg:leading-[64px]">
            <span className="text-black">Master English in </span>
            <span className="text-[#2337c6]">
              4 Simple <br className="hidden lg:block" />
              Phases
            </span>
          </h2>
        </header>

        {/* Timeline + Phases */}
        <div className="relative flex justify-center lg:justify-start">
          {/* Hide timeline and dot on mobile */}
          <img
            className="absolute top-2 left-[50%] lg:left-0 -translate-x-1/2 lg:translate-x-0 w-6 sm:w-7 h-[400px] sm:h-[420px] hidden sm:hidden lg:block"
            alt="Timeline connector"
            src="https://c.animaapp.com/mh97d6rh44Guup/img/group-231.png"
          />

          <div
            className="absolute left-[calc(50%-0.3rem)] lg:left-1.5 w-4 h-4 bg-[#2337c6] rounded-full animate-dotMove hidden sm:hidden lg:block"
            style={{ animation: "dotMove 16s ease-in-out infinite" }}
          />

          {/* Phases List */}
          <div className="pl-[0px] lg:pl-[70px] flex flex-col gap-8 relative top-1">
            {phases.map((phase, index) => (
              <div key={`phase-${index}`} className="flex flex-col gap-2">
                <h3 className="[font-family:'Instrument_Sans',Helvetica] font-semibold text-black text-lg sm:text-xl leading-[28px] sm:leading-[32px]">
                  {phase.number}. {phase.title}
                </h3>
                <p className="[font-family:'Instrument_Sans',Helvetica] text-black text-base sm:text-lg leading-[24px] sm:leading-[28px] max-w-[520px] opacity-90 mx-auto lg:mx-0">
                  {phase.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </article>
    </div>
  </div>

  {/* Animations */}
  <style jsx>{`
    @keyframes fadeInOut {
      0%, 25% { opacity: 1; }
      30%, 100% { opacity: 0; }
    }
    @keyframes phoneScroll {
      0%, 100% { transform: translateY(0); }
    }
    @keyframes dotMove {
      0% { top: 2px; }
      25% { top: 145px; }
      50% { top: 280px; }
      75% { top: 410px; }
      100% { top: 2px; }
    }
  `}</style>
</section>



      {/* ==================== WHY LEARN ENGLISH WITH US SECTION ==================== */}
<section id="course" className="relative w-full py-20 mt-12">
  <div className="container mx-auto px-6">
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
      
      {/* ✅ TEXT CONTENT */}
      <div className="flex flex-col gap-6 sm:gap-8 ml-0 lg:ml-16 -mt-0 lg:-mt-28 text-center lg:text-left order-1 lg:order-none">
        <h2 className="[font-family:'Instrument_Sans',Helvetica] font-medium text-[36px] sm:text-[44px] lg:text-[56px] leading-[46px] sm:leading-[54px] lg:leading-[64px] tracking-[0] translate-y-[-1rem] animate-fade-in [--animation-delay:200ms]">
          <span className="text-[#2337c6]">Why </span>
          <span className="text-black">Learn</span>
          <span className="text-[#2337c6]">
            <br className="hidden lg:block" />
          </span>
          <span className="text-black">English with Us?</span>
        </h2>

        <p className="[font-family:'Instrument_Sans',Helvetica] font-normal text-[#000000cc] text-base sm:text-lg lg:text-xl leading-[28px] sm:leading-[36px] lg:leading-[44px] tracking-[0] translate-y-[-1rem] animate-fade-in [--animation-delay:200ms]">
          Learning English becomes simple and enjoyable <br className="hidden sm:block" />
          with our step-by-step approach. You&apos;ll get access to <br className="hidden sm:block" />
          interactive lessons, personalized feedback, and fun <br className="hidden sm:block" />
          activities that make improving your communication <br className="hidden sm:block" />
          skills both easy and engaging.
        </p>

        <div className="translate-y-[-1rem] animate-fade-in [--animation-delay:400ms] flex justify-center lg:justify-start">
          <Button className="bg-[#2337c6] hover:bg-[#1a2a9a] text-white rounded-[40px] px-8 h-10 [font-family:'Instrument_Sans',Helvetica] font-semibold text-base sm:text-lg transition-colors">
            Know More
          </Button>
        </div>
      </div>

      {/* ✅ IMAGE CONTENT */}
      <div className="flex justify-center lg:justify-end translate-y-[-1rem] animate-fade-in [--animation-delay:600ms] order-2 lg:order-none mt-10 lg:mt-0">
        <img
          className="w-full max-w-[420px] sm:max-w-[500px] lg:max-w-[640px] h-auto"
          alt="Group"
          src="https://c.animaapp.com/mh97d6rh44Guup/img/group-26.png"
        />
      </div>
    </div>
  </div>
</section>


      {/* ==================== BEST EXPERIENCE SECTION ==================== */}
<section id="about" className="w-full flex justify-center py-20">
  <div className="w-full max-w-[1219px] flex flex-col lg:flex-row gap-10 lg:gap-[159px] px-4 items-center lg:items-start">
    
    {/* ENGLISH Letter Tiles */}
    <div className="w-full lg:w-[462px] h-auto lg:h-[544px] relative flex justify-center lg:block translate-y-[-1rem] animate-fade-in [--animation-delay:200ms]">
      <div className="grid grid-cols-3 gap-3 lg:hidden">
        {/* Simplified tile layout for mobile */}
        {letterTiles.map((tile, index) => (
          <div
            key={index}
            className="w-[100px] h-[140px] bg-[conic-gradient(from_180deg_at_50%_50%,rgba(217,217,217,1)_0%,rgba(35,55,198,1)_100%)] rounded-lg flex items-center justify-center"
          >
            <span className="[font-family:'Instrument_Sans',Helvetica] font-semibold text-white text-[72px]">
              {tile.letter}
            </span>
          </div>
        ))}
      </div>

      {/* Original tile layout for desktop */}
      <div className="hidden lg:block w-full h-[544px]">
        {letterTiles.map((tile, index) => {
          const topPosition =
            tile.row === 0
              ? "top-0"
              : tile.row === 1
              ? "top-[167px]"
              : "top-[334px]";
          const leftPosition =
            tile.col === 0
              ? "left-0"
              : tile.col === 1
              ? "left-[158px]"
              : "left-[316px]";

          return (
            <div
              key={index}
              className={`absolute ${topPosition} ${leftPosition} w-[148px] h-[210px]`}
            >
              <div className="absolute top-[27px] left-0 w-[146px] h-[156px] rounded-lg [background:conic-gradient(from_180deg_at_50%_50%,rgba(217,217,217,1)_0%,rgba(35,55,198,1)_100%)]" />
              <div
              className={`absolute top-[-19px] ${tile.leftOffset} [font-family:'Instrument_Sans',Helvetica] font-semibold text-white text-[172px]`}
            >
              {tile.letter}
              </div>
            </div>
          );
        })}
      </div>
    </div>

    {/* Email Signup Content */}
    <div className="w-full lg:w-[602px] flex flex-col gap-8 text-center lg:text-left translate-y-[-1rem] animate-fade-in [--animation-delay:400ms]">
      <h2 className="[font-family:'Instrument_Sans',Helvetica] font-medium text-[36px] lg:text-[56px] leading-[44px] lg:leading-[64px]">
        <span className="text-black">Creating the</span>
        <span className="text-[#2337c6]"> Best<br /></span>
        <span className="text-black">
          Possible Experience
          <br className="hidden lg:block" />
          for You
        </span>
      </h2>

      <p className="[font-family:'Instrument_Sans',Helvetica] font-normal text-[#000000cc] text-lg lg:text-xl leading-[32px] lg:leading-[40px] max-w-[540px] mx-auto lg:mx-0">
        Share your email with us to get the latest updates, personalized learning tips, and exclusive course offers. Be the first to know about new features, interactive lessons, and opportunities to improve your English communication journey.
      </p>

      <div className="flex flex-col sm:flex-row gap-3 items-center justify-center lg:justify-start">
        <div className="relative w-full sm:w-[360px]">
          <Input
            type="email"
            placeholder="Enter your Email"
            className="h-[60px] bg-white rounded-[10px] border border-solid border-[#2337c6] [font-family:'Instrument_Sans',Helvetica] font-normal text-lg px-[17px] placeholder:text-[#c5c5c5]"
          />
        </div>

        <Button className="h-[60px] w-full sm:w-[152px] bg-[#2337c6] rounded-[10px] hover:bg-[#1c2a9e] transition-colors">
          <span className="[font-family:'Instrument_Sans',Helvetica] font-semibold text-white text-lg leading-[44px] whitespace-nowrap">
            Join Us
          </span>
        </Button>
      </div>
    </div>
  </div>
</section>

{/* ==================== FOOTER SECTION ==================== */}
<footer className="relative w-full h-auto lg:h-[344px] bg-[linear-gradient(0deg,rgba(179,188,255,1)_0%,rgba(240,240,243,1)_100%)] py-10 px-6">
  {/* ===== Desktop Version (unchanged) ===== */}
  <div className="hidden lg:block">
    {/* Company Info */}
    <div className="absolute top-[31px] left-[58px]">
      <div className="[text-shadow:0px_4px_4px_#00000040] [font-family:'Inter',Helvetica] font-semibold text-black text-2xl tracking-[0] leading-[normal]">
        Fluenc
      </div>

      <div className="mt-[27px] flex flex-col gap-4">
        <div className="flex items-start gap-[25px]">
          <img
            className="w-[14px] h-5 mt-0.5"
            alt="Location"
            src="https://c.animaapp.com/mh97d6rh44Guup/img/vector.svg"
          />
          <div className="[font-family:'Instrument_Sans',Helvetica] font-medium text-black text-sm tracking-[0] leading-[normal]">
            Second Floor, KH-Connects,
            <br />
            Opp Arco Lab, JP Nagar 4th phase, Bengaluru, <br />
            India - 560078.
          </div>
        </div>

        <div className="flex items-center gap-[11.8px]">
          <img
            className="w-[20.06px] h-4"
            alt="Email"
            src="https://c.animaapp.com/mh97d6rh44Guup/img/group-223.png"
          />
          <a
            className="[font-family:'Instrument_Sans',Helvetica] font-medium text-black text-sm tracking-[0] leading-[normal] underline hover:opacity-80 transition-opacity"
            href="mailto:care@kvrinfinity.in"
            rel="noopener noreferrer"
            target="_blank"
          >
            care@kvrinfinity.in
          </a>
        </div>

        <div className="flex items-center gap-[13.8px]">
          <img
            className="w-[18.05px] h-[17px]"
            alt="Phone"
            src="https://c.animaapp.com/mh97d6rh44Guup/img/group-222.png"
          />
          <div className="[font-family:'Instrument_Sans',Helvetica] font-medium text-black text-sm tracking-[0] leading-[normal]">
            +91 8106 147 247
          </div>
        </div>

        <div className="[font-family:'Instrument_Sans',Helvetica] font-medium text-black text-sm tracking-[0] leading-6 whitespace-nowrap">
          CIN : U72900AP2019PTC113696
        </div>
      </div>
    </div>

    {/* Footer Categories */}
    <div className="absolute top-[62px] left-[427px]">
      <div className="[font-family:'Instrument_Sans',Helvetica] font-medium text-black text-lg tracking-[0] leading-[normal] whitespace-nowrap mb-[23px]">
        Categories
      </div>

      <div className="flex flex-col gap-[9px]">
        {footerCategories.map((category, index) => (
          <a
            key={index}
            href={category.href}
            className="[font-family:'Instrument_Sans',Helvetica] font-medium text-black text-sm tracking-[0] leading-[normal] hover:opacity-80 transition-opacity"
          >
            {category.label}
          </a>
        ))}
      </div>
    </div>

    {/* Social Media */}
    <div className="absolute top-[64px] left-[779px]">
      <div className="[font-family:'Instrument_Sans',Helvetica] font-medium text-black text-lg tracking-[0] leading-[normal] mb-6">
        Get in touch
      </div>

      <img
        className="w-[210px] h-[30px]"
        alt="Social media"
        src="https://c.animaapp.com/mh97d6rh44Guup/img/group-245.png"
      />
    </div>

    {/* Fluenc Vertical Letters */}
    <div className="absolute top-12 right-2 flex flex-col gap-[0px] leading-[1.2]">
      {FluencLetters.map((letter, index) => (
        <div
          key={index}
          className="bg-[linear-gradient(180deg,rgba(255,255,255,1)_0%,rgba(35,55,198,1)_100%)]
                    [-webkit-background-clip:text] bg-clip-text
                    [-webkit-text-fill-color:transparent] [text-fill-color:transparent]
                    font-normal text-2xl whitespace-nowrap"
        >
          {letter}
        </div>
      ))}
    </div>

    {/* Footer Bottom */}
    <div className="absolute bottom-[11px] left-[58px] flex items-center gap-[101px]">
      <a
        href="https://kvrinfinity.in"
        target="_blank"
        rel="noopener noreferrer"
        className="[font-family:'Instrument_Sans',Helvetica] font-medium text-black text-base tracking-[0] leading-[normal] whitespace-nowrap hover:text-[rgba(35,55,198,1)] transition-colors duration-200"
      >
        2019-25 © KVR Infinity - www.kvrinfinity.in
      </a>

      <a
        href="https://www.behance.net/ankithavenkate"
        target="_blank"
        rel="noopener noreferrer"
        className="[font-family:'Instrument_Sans',Helvetica] font-medium text-black text-base tracking-[0] leading-[normal] whitespace-nowrap hover:text-[rgba(35,55,198,1)] transition-colors duration-200"
      >
        Crafted with Care by - Ankitha Venkatesh
      </a>

      <div className="[font-family:'Instrument_Sans',Helvetica] font-medium text-black text-base tracking-[0] leading-[normal] whitespace-nowrap">
        We respect your Privacy
      </div>
    </div>
  </div>

  {/* ===== Mobile Version ===== */}
  <div className="lg:hidden flex flex-col items-start gap-8">
    {/* Company Info */}
    <div>
      <div className="[text-shadow:0px_4px_4px_#00000040] [font-family:'Inter',Helvetica] font-semibold text-black text-2xl">
        Fluenc
      </div>
      <p className="[font-family:'Instrument_Sans',Helvetica] font-medium text-black text-sm mt-3 leading-6">
        Second Floor, KH-Connects,
        Opp Arco Lab, JP Nagar 4th phase, Bengaluru, India - 560078.
      </p>
      <p className="[font-family:'Instrument_Sans',Helvetica] font-medium text-black text-sm mt-2">
        📧 care@kvrinfinity.in
      </p>
      <p className="[font-family:'Instrument_Sans',Helvetica] font-medium text-black text-sm mt-1">
        📞 +91 8106 147 247
      </p>
      <p className="[font-family:'Instrument_Sans',Helvetica] font-medium text-black text-sm mt-1">
        CIN : U72900AP2019PTC113696
      </p>
    </div>

    {/* Categories */}
    <div>
      <h3 className="[font-family:'Instrument_Sans',Helvetica] font-semibold text-black text-lg mb-2">
        Categories
      </h3>
      <div className="flex flex-col gap-2">
        {footerCategories.map((category, index) => (
          <a
            key={index}
            href={category.href}
            className="[font-family:'Instrument_Sans',Helvetica] font-medium text-black text-sm hover:opacity-80 transition-opacity"
          >
            {category.label}
          </a>
        ))}
      </div>
    </div>

    {/* Social Media */}
    <div>
      <h3 className="[font-family:'Instrument_Sans',Helvetica] font-semibold text-black text-lg mb-3">
        Get in touch
      </h3>
      <img
        className="w-[180px] h-auto"
        alt="Social media"
        src="https://c.animaapp.com/mh97d6rh44Guup/img/group-245.png"
      />
    </div>

    {/* Footer Bottom */}
    <div className="border-t border-[#2337c6]/30 pt-4 w-full flex flex-col items-start gap-2">
      <a
        href="https://kvrinfinity.in"
        target="_blank"
        rel="noopener noreferrer"
        className="[font-family:'Instrument_Sans',Helvetica] font-medium text-black text-sm"
      >
        2019-25 © KVR Infinity - www.kvrinfinity.in
      </a>
      <a
        href="https://www.behance.net/ankithavenkate"
        target="_blank"
        rel="noopener noreferrer"
        className="[font-family:'Instrument_Sans',Helvetica] font-medium text-black text-sm"
      >
        Crafted with Care by - Ankitha Venkatesh
      </a>
      <p className="[font-family:'Instrument_Sans',Helvetica] font-medium text-black text-sm">
        We respect your Privacy
      </p>
    </div>
  </div>
</footer>

    </div>
  );
};

export default LandingPage;