


// import { Link } from 'react-router-dom';
// import {
//   BookOpen, Users, GraduationCap, Star,
//   ChevronRight, Clock, Award, Heart
// } from 'lucide-react';
// import { Button } from '@/components/ui/button';
// import { useEffect, useState } from 'react';

// const heroImages = [
//   "public/quran-art.jpg",
//   "https://images.unsplash.com/photo-1609599006353-e629aaabfeae",
//   "public/tasbih-2.jpg",
// ];

// const courses = [
//   { title: 'Quran Recitation (Tilawah)', desc: 'Learn proper recitation with Tajweed rules from certified teachers.', icon: BookOpen, level: 'Beginner – Advanced' },
//   { title: 'Hifz (Memorization)', desc: 'Structured memorization program with daily revision and tracking.', icon: Award, level: 'All Levels' },
//   { title: 'Tajweed Mastery', desc: 'Deep dive into the rules of Tajweed for beautiful and accurate recitation.', icon: Star, level: 'Intermediate' },
//   { title: 'Arabic Language', desc: 'Understand the Quran in its original language with Quranic Arabic lessons.', icon: GraduationCap, level: 'Beginner – Intermediate' },
//   { title: 'Tafseer Studies', desc: 'Explore the meanings and context behind the verses of the Quran.', icon: Heart, level: 'Intermediate – Advanced' },
//   { title: 'Islamic Studies for Kids', desc: 'Fun, engaging lessons designed for young learners.', icon: Users, level: 'Children (5-12)' },
// ];

// const stats = [
//   { value: '500+', label: 'Students Enrolled' },
//   { value: '50+', label: 'Certified Teachers' },
//   { value: '15+', label: 'Courses Available' },
//   { value: '98%', label: 'Satisfaction Rate' },
// ];

// const HomePage = () => {
//   const [index, setIndex] = useState(0);

//   // 🔥 Auto slider
//   useEffect(() => {
//     const interval = setInterval(() => {
//       setIndex((prev) => (prev + 1) % heroImages.length);
//     }, 4000);
//     return () => clearInterval(interval);
//   }, []);

//   return (
//     <div className="min-h-screen bg-background">

//       {/* NAVBAR */}
//       <nav className="sticky top-0 z-50 border-b border-border bg-background/70 backdrop-blur-xl">
//         <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
//           <div className="flex items-center gap-2 cursor-pointer hover:scale-105 transition">
//             <div className="w-10 h-10 rounded-xl gradient-gold flex items-center justify-center shadow-md">
//               <BookOpen className="h-5 w-5 text-primary-foreground" />
//             </div>
//             <span className="text-xl font-display font-bold">Quran Learn</span>
//           </div>

//           <div className="hidden md:flex items-center gap-8 text-sm font-medium text-muted-foreground">
//             <a href="#courses" className="hover:text-primary transition">Courses</a>
//             <a href="#about" className="hover:text-primary transition">About</a>
//             <a href="#stats" className="hover:text-primary transition">Impact</a>
//           </div>

//           <div className="flex items-center gap-3">
//             <Link to="/login">
//               <Button variant="ghost" size="sm" className="hover:scale-105 transition">Sign In</Button>
//             </Link>
//             <Link to="/register">
//               <Button size="sm" className="gradient-teal text-primary-foreground border-0 hover:scale-105 transition">
//                 Get Started
//               </Button>
//             </Link>
//           </div>
//         </div>
//       </nav>

//       {/* HERO WITH SLIDER */}
//       <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">

//         {/* 🔥 Background Image Slider */}
//         {heroImages.map((img, i) => (
//           <img
//             key={i}
//             src={img}
//             className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${
//               i === index ? "opacity-100" : "opacity-0"
//             }`}
//           />
//         ))}

//         {/* Overlay */}
//         <div className="absolute inset-0 bg-black/60 " />

//         {/* Content */}
//         <div className="relative text-center text-white px-6 max-w-3xl">
//           <div className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-1.5 text-sm mb-6">
//             <Star className="h-3.5 w-3.5 text-yellow-400" />
//             Trusted by hundreds of families worldwide
//           </div>

//           <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
//             Learn the <span className="text-yellow-400">Quran</span> with<br />
//             Excellence & Guidance
//           </h1>

//           <p className="text-lg text-gray-200 mb-8">
//             Personalized Quran learning with certified teachers.
//           </p>

//           <div className="flex flex-col sm:flex-row justify-center gap-4">
//             <Link to="/register">
//               <Button size="lg" className="gradient-teal border-0 hover:scale-105 transition">
//                 Start Learning <ChevronRight className="ml-1 h-4 w-4" />
//               </Button>
//             </Link>

//             <Link to="/login">
//               <Button size="lg" variant="outline" className="hover:bg-white hover:text-black transition">
//                 Sign In
//               </Button>
//             </Link>
//           </div>
//         </div>
//       </section>

//       {/* STATS */}
//       <section id="stats" className="border-y border-border bg-muted/30">
//         <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-2 md:grid-cols-4 gap-8">
//           {stats.map((s) => (
//             <div key={s.label} className="text-center hover:scale-105 transition">
//               <div className="text-3xl font-bold text-primary">{s.value}</div>
//               <div className="text-sm text-muted-foreground">{s.label}</div>
//             </div>
//           ))}
//         </div>
//       </section>

//       {/* COURSES */}
//       <section id="courses" className="bg-muted/30 border-y border-border">
//         <div className="max-w-7xl mx-auto px-6 py-20">
//           <div className="text-center mb-12">
//             <h2 className="text-3xl font-bold mb-3">Our Courses</h2>
//           </div>

//           <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
//             {courses.map((course) => (
//               <div
//                 key={course.title}
//                 className="bg-card rounded-xl border p-6 transition-all duration-300 hover:shadow-xl hover:-translate-y-2 hover:border-primary"
//               >
//                 <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
//                   <course.icon className="h-6 w-6 text-primary" />
//                 </div>

//                 <h3 className="font-semibold text-lg mb-2">{course.title}</h3>
//                 <p className="text-muted-foreground text-sm mb-4">{course.desc}</p>

//                 <span className="text-xs bg-accent/10 text-accent px-3 py-1 rounded-full">
//                   {course.level}
//                 </span>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* CTA */}
//       <section className="text-center py-20">
//         <h2 className="text-3xl font-bold mb-4">
//           Start Your Quran Journey Today
//         </h2>

//         <div className="flex justify-center gap-4">
//           <Link to="/register">
//             <Button className="gradient-teal hover:scale-105 transition">
//               Register Now
//             </Button>
//           </Link>

//           <Link to="/login">
//             <Button variant="outline" className="hover:bg-primary hover:text-white transition">
//               Sign In
//             </Button>
//           </Link>
//         </div>
//       </section>




// {/* ABOUT SECTION */}
// <section id="about" className="max-w-7xl mx-auto px-6 py-20">
//   <div className="grid md:grid-cols-2 gap-12 items-center">

//     {/* LEFT CONTENT */}
//     <div>
//       <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">
//         Why Choose <span className="text-primary">Quran Learn</span>?
//       </h2>

//       <p className="text-muted-foreground mb-8 leading-relaxed">
//         Quran Learn is designed to make Quran education accessible, structured, and engaging.
//         We connect students with certified teachers and provide tools to track progress,
//         ensuring a complete learning experience for students and parents.
//       </p>

//       <div className="space-y-4">
//         {[
//           { text: 'Certified & experienced teachers' },
//           { text: 'Flexible class scheduling' },
//           { text: 'Progress tracking for students & parents' },
//           { text: '1-on-1 personalized learning' },
//         ].map((item) => (
//           <div
//             key={item.text}
//             className="flex items-center gap-3 p-3 rounded-lg hover:bg-muted/50 transition"
//           >
//             <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
//               <BookOpen className="h-4 w-4 text-primary" />
//             </div>
//             <span>{item.text}</span>
//           </div>
//         ))}
//       </div>
//     </div>

//     {/* RIGHT IMAGE */}
//     <div className="relative">
//       <img
//         src="public/quran_1.jpg"
//         alt="About Quran Learn"
//         className="rounded-2xl shadow-xl w-full object-cover hover:scale-105 transition duration-500"
//       />

//       {/* overlay card */}
//       <div className="absolute bottom-4 left-4 bg-background/80 backdrop-blur-md p-4 rounded-xl shadow">
//         <p className="text-sm font-medium">Trusted by Families</p>
//         <p className="text-xs text-muted-foreground">Across the world 🌍</p>
//       </div>
//     </div>

//   </div>
// </section>





// {/* IMPACT / STATS */}
// <section id="stats" className="border-y border-border bg-muted/30">
//   <div className="max-w-7xl mx-auto px-6 py-16">

//     {/* TITLE */}
//     <div className="text-center mb-10">
//       <h2 className="text-3xl md:text-4xl font-display font-bold mb-3">
//         Our Impact
//       </h2>
//       <p className="text-muted-foreground">
//         Making Quran learning accessible worldwide
//       </p>
//     </div>

//     {/* STATS */}
//     <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
//       {[
//         { value: "500+", label: "Students Enrolled" },
//         { value: "50+", label: "Certified Teachers" },
//         { value: "15+", label: "Courses Available" },
//         { value: "98%", label: "Satisfaction Rate" },
//       ].map((s) => (
//         <div
//           key={s.label}
//           className="text-center p-6 rounded-xl bg-card shadow-card hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
//         >
//           <div className="text-3xl md:text-4xl font-bold text-primary mb-2">
//             {s.value}
//           </div>
//           <div className="text-sm text-muted-foreground">
//             {s.label}
//           </div>
//         </div>
//       ))}
//     </div>

//   </div>
// </section>




// {/* FOOTER */}
// <footer className="border-t border-border bg-muted/30">
//   <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-4 gap-10">

//     {/* BRAND */}
//     <div>
//       <div className="flex items-center gap-2 mb-4">
//         <div className="w-9 h-9 rounded-xl gradient-gold flex items-center justify-center">
//           <BookOpen className="h-4 w-4 text-primary-foreground" />
//         </div>
//         <span className="font-display font-bold text-lg">Quran Learn</span>
//       </div>
//       <p className="text-sm text-muted-foreground leading-relaxed">
//         A modern platform connecting students with certified Quran teachers worldwide.
//       </p>
//     </div>

//     {/* LINKS */}
//     <div>
//       <h4 className="font-semibold mb-3">Quick Links</h4>
//       <ul className="space-y-2 text-sm text-muted-foreground">
//         <li><a href="#courses" className="hover:text-primary transition">Courses</a></li>
//         <li><a href="#about" className="hover:text-primary transition">About</a></li>
//         <li><a href="#stats" className="hover:text-primary transition">Impact</a></li>
//       </ul>
//     </div>

//     {/* SUPPORT */}
//     <div>
//       <h4 className="font-semibold mb-3">Support</h4>
//       <ul className="space-y-2 text-sm text-muted-foreground">
//         <li className="hover:text-primary transition cursor-pointer">Help Center</li>
//         <li className="hover:text-primary transition cursor-pointer">Privacy Policy</li>
//         <li className="hover:text-primary transition cursor-pointer">Terms & Conditions</li>
//       </ul>
//     </div>

//     {/* CONTACT */}
//     <div>
//       <h4 className="font-semibold mb-3">Contact</h4>
//       <ul className="space-y-2 text-sm text-muted-foreground">
//         <li>Email: support@quranlearn.com</li>
//         <li>Phone: +92 300 1234567</li>
//         <li>Pakistan</li>
//       </ul>
//     </div>

//   </div>

//   {/* BOTTOM BAR */}
//   <div className="border-t border-border py-4 text-center text-sm text-muted-foreground">
//     © {new Date().getFullYear()} Quran Learn. All rights reserved.
//   </div>
// </footer>


//     </div>
//   );
// };

// export default HomePage;






import { Link } from 'react-router-dom';
import {
  BookOpen, Users, GraduationCap, Star,
  ChevronRight, Award, Heart
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useEffect, useState } from 'react';

const heroImages = [
  "/quran-art.jpg",
  "https://images.unsplash.com/photo-1609599006353-e629aaabfeae",
  "/tasbih-2.jpg",
];

const courses = [
  { title: 'Quran Recitation (Tilawah)', desc: 'Learn proper recitation with Tajweed rules from certified teachers.', icon: BookOpen, level: 'Beginner – Advanced' },
  { title: 'Hifz (Memorization)', desc: 'Structured memorization program with daily revision and tracking.', icon: Award, level: 'All Levels' },
  { title: 'Tajweed Mastery', desc: 'Deep dive into the rules of Tajweed for beautiful recitation.', icon: Star, level: 'Intermediate' },
  { title: 'Arabic Language', desc: 'Understand the Quran in its original language.', icon: GraduationCap, level: 'Beginner – Intermediate' },
  { title: 'Tafseer Studies', desc: 'Explore meanings and context of Quranic verses.', icon: Heart, level: 'Advanced' },
  { title: 'Islamic Studies for Kids', desc: 'Fun and engaging lessons for young learners.', icon: Users, level: 'Children (5-12)' },
];

const stats = [
  { value: '500+', label: 'Students Enrolled' },
  { value: '50+', label: 'Certified Teachers' },
  { value: '15+', label: 'Courses Available' },
  { value: '98%', label: 'Satisfaction Rate' },
];

const HomePage = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % heroImages.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-background">

      {/* 🔥 PREMIUM NAVBAR */}
      <nav className="sticky top-0 z-50 border-b border-white/10 bg-background/60 backdrop-blur-xl shadow-sm">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">

          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center shadow-lg">
              <BookOpen className="h-5 w-5 text-white" />
            </div>
            <span className="text-xl font-bold">Quran Learn</span>
          </div>

          <div className="hidden md:flex gap-8 text-sm text-muted-foreground">
                        <a href="/" className="hover:text-primary">Home</a>

            <a href="#courses" className="hover:text-primary">Courses</a>
            <a href="#about" className="hover:text-primary">About</a>
            <a href="#stats" className="hover:text-primary">Impact</a>
          </div>

          <div className="flex gap-3">
            <Link to="/login">
              <Button variant="ghost">Sign In</Button>
            </Link>
            <Link to="/register">
              <Button className="bg-gradient-to-r from-teal-500 to-emerald-500 text-white">
                Get Started
              </Button>
            </Link>
          </div>

        </div>
      </nav>

      {/* 🔥 HERO */}
      <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">

        {heroImages.map((img, i) => (
          <img
            key={i}
            src={img}
            className={`absolute inset-0 w-full h-full object-cover transition-all duration-1000 ${
              i === index ? "opacity-100 scale-100" : "opacity-0 scale-110"
            }`}
          />
        ))}

        {/* Premium overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/80 " />

        <div className="relative text-center text-white px-6 max-w-3xl">

          <div className="inline-flex items-center gap-2 px-4 py-2 mb-6 text-sm border border-white/20 rounded-full backdrop-blur-md">
            <Star className="h-3 w-3 text-yellow-400" />
            Trusted by 500+ Students
          </div>

          <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
            Learn Quran with <span className="text-yellow-400">Excellence</span>
          </h1>

          <p className="text-lg text-gray-300 mb-8">
            One-on-one classes with certified teachers worldwide.
          </p>

          <div className="flex justify-center gap-4">
            <Link to="/register">
              <Button size="lg" className="bg-gradient-to-r from-teal-500 to-emerald-500">
                Start Learning <ChevronRight className="ml-1 h-4 w-4" />
              </Button>
            </Link>
            <Link to="/login">
              <Button size="lg" variant="outline" className='text-black'>
                Sign In
              </Button>
            </Link>
          </div>

        </div>
      </section>

      {/* 🔥 IMPACT / STATS (KEPT + IMPROVED) */}
      <section id="stats" className="bg-muted/30 border-y border-border">
        <div className="max-w-7xl mx-auto px-6 py-16">

          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold">Our Impact</h2>
            <p className="text-muted-foreground">Making Quran learning global</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((s) => (
              <div
                key={s.label}
                className="bg-card p-6 rounded-xl text-center shadow hover:shadow-xl transition hover:-translate-y-1"
              >
                <div className="text-3xl font-bold text-primary">{s.value}</div>
                <div className="text-sm text-muted-foreground">{s.label}</div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 🔥 COURSES */}
      <section id="courses" className="py-20">
        <div className="max-w-7xl mx-auto px-6">

          <h2 className="text-3xl font-bold text-center mb-12">Our Courses</h2>

          <div className="grid md:grid-cols-3 gap-6">
            {courses.map((course) => (
              <div
                key={course.title}
                className="bg-card p-6 rounded-xl border hover:shadow-xl hover:-translate-y-2 transition"
              >
                <course.icon className="h-6 w-6 text-primary mb-3" />
                <h3 className="font-semibold text-lg mb-2">{course.title}</h3>
                <p className="text-sm text-muted-foreground mb-3">{course.desc}</p>
                <span className="text-xs bg-primary/10 px-3 py-1 rounded-full">
                  {course.level}
                </span>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 🔥 ABOUT */}
      <section id="about" className="max-w-7xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-10 items-center">

        <div>
          <h2 className="text-3xl font-bold mb-4">
            Why Choose Quran Learn?
          </h2>

          <p className="text-muted-foreground mb-6">
            Personalized Quran learning with modern tools and certified teachers.
          </p>

          <ul className="space-y-3">
            <li>✔ Certified Teachers</li>
            <li>✔ Flexible Timings</li>
            <li>✔ Progress Tracking</li>
            <li>✔ 1-on-1 Learning</li>
          </ul>
        </div>

        <img
          src="/quran_1.jpg"
          className="rounded-xl shadow-lg hover:scale-105 transition"
        />

      </section>

      {/* 🔥 CTA */}
      <section className="text-center py-20 bg-muted/30">
        <h2 className="text-3xl font-bold mb-4">
          Start Your Journey Today
        </h2>

        <Link to="/register">
          <Button size="lg" className="bg-gradient-to-r from-teal-500 to-emerald-500">
            Register Now
          </Button>
        </Link>
      </section>

      {/* 🔥 FOOTER */}
      <footer className="border-t py-10 text-center text-sm text-muted-foreground">
        © {new Date().getFullYear()} Quran Learn. All rights reserved.
      </footer>

    </div>
  );
};

export default HomePage;





