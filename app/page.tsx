"use client";

import { useState, useEffect } from "react";

export default function Home() {
  const [open, setOpen] = useState<number | null>(null);
  

  return (
    
    <main>

      <Navbar />

{/* HERO */}
<div className="pt-20 md:pt-24 bg-gradient-to-b from-[#E6F4F1] via-[#F4FBF9] to-[#FDF6EC]">
  <section className="min-h-screen flex items-center">

    <div className="
      max-w-7xl mx-auto w-full
      grid grid-cols-1 lg:grid-cols-2
      gap-12 lg:gap-24
      px-6 md:px-12 lg:px-20
      items-center
    ">

      {/* LEFT IMAGE */}
      <div className="flex justify-center lg:justify-start lg:-ml-20">

        <div className="
          w-full max-w-[600px]
          h-[420px] md:h-[600px] lg:h-[820px]
          overflow-hidden
          rounded-t-[200px] md:rounded-t-[320px]
        ">
          <img
            src="https://images.unsplash.com/photo-1508672019048-805c876b67e2?q=80&w=1600&auto=format&fit=crop"
            className="w-full h-full object-cover"
          />
        </div>

      </div>

      {/* TEXT */}
      <div className="text-center lg:text-left">

        <h1 className="
          text-4xl md:text-5xl lg:text-[68px]
          leading-[1.05]
          font-semibold
          text-[#0F4C5C]
        ">
          Anxiety & Trauma Therapy <br />
          in Santa Monica, CA
        </h1>

        <p className="
          mt-6 md:mt-8
          text-base md:text-lg
          text-[#0F4C5C]/90
          max-w-lg
          mx-auto lg:mx-0
          leading-relaxed
        ">
          Therapy for thoughtful, high-achieving adults who feel
          overwhelmed by anxiety, burnout, or the impact of past
          experiences. Support that is warm, practical, and grounded.
        </p>

        <button className="
          mt-8 md:mt-10
          border border-[#0F4C5C]
          px-8 py-3 md:px-10 md:py-4
          text-sm tracking-wide
          text-[#0F4C5C]

          hover:bg-[#0F4C5C]
          hover:text-white

          transition-all duration-300
        ">
          SCHEDULE A CONSULTATION →
        </button>

      </div>

    </div>

  </section>
</div>


  {/* LIVE A FULFILLING LIFE */}
<section className="grid grid-cols-1 md:grid-cols-2">

  {/* LEFT SIDE */}
  <div className="flex flex-col justify-between bg-gradient-to-b from-[#FDF6EC] to-[#EAF7F6]">

    {/* TEXT */}
    <div className="px-6 md:px-12 lg:px-20 py-16 md:py-24 max-w-xl">

      <h2 className="text-3xl md:text-4xl lg:text-5xl text-[#0F4C5C] mb-8 md:mb-10">
        You don’t have to stay in survival mode.
      </h2>

      <p className="text-base md:text-lg text-[#0F4C5C]/90 mb-6 leading-relaxed">
        Many adults I work with are capable and driven,
        yet internally feel anxious, on edge, or
        emotionally drained from constant pressure.
      </p>

      <p className="text-base md:text-lg text-[#0F4C5C]/90 leading-relaxed">
        Therapy can help you slow down, understand your
        patterns, and feel more regulated in your daily
        life — not just during sessions.
      </p>

    </div>

    {/* HOVER BAR BUTTON */}
    <div className="group border-t border-[#0F4C5C]/30">

      <button className="
        w-full py-5 md:py-6
        text-[#0F4C5C]
        tracking-widest text-sm
        flex justify-center items-center gap-2

        transition-all duration-500
        group-hover:bg-[#0F4C5C]
        group-hover:text-white
      ">
        START THERAPY →
      </button>

    </div>

  </div>

  {/* RIGHT IMAGE */}
  <div className="h-[300px] md:h-[500px] lg:h-[700px]">
    <img
      src="https://images.unsplash.com/photo-1499209974431-9dddcece7f88?q=80&w=1400&auto=format&fit=crop"
      className="w-full h-full object-cover"
    />
  </div>

</section>

   {/* SPECIALTIES */}
<section className="px-6 md:px-12 lg:px-16 py-16 md:py-24 bg-gradient-to-br from-[#A8C3B8] via-[#E8D8C3] to-[#D7C2AD]">

  <h2 className="text-center text-3xl md:text-4xl lg:text-5xl mb-12 md:mb-20 text-[#1F2E2E]">
    How I Support Clients
  </h2>

  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 md:gap-16">

    {[
      {
        title: "Anxiety & Panic Therapy",
        text: "For adults dealing with chronic worry, racing thoughts, body tension, or feeling constantly on edge. Learn tools to calm your nervous system and reduce overthinking.",
        img: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e"
      },
      {
        title: "Trauma Therapy (EMDR & CBT)",
        text: "Gentle, paced trauma work focused on safety and stabilization. For single-incident trauma or long-standing patterns rooted in earlier experiences.",
        img: "https://images.unsplash.com/photo-1492724441997-5dc865305da7"
      },
      {
        title: "Burnout & Perfectionism",
        text: "Support for professionals, entrepreneurs, and creatives facing exhaustion, high pressure, and disconnection after years of pushing through stress.",
        img: "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b"
      }
    ].map((card, i) => (
      <div
        key={i}
        className="
          group
          border border-black/10
          bg-white
          p-6 md:p-8 lg:p-10
          flex flex-col justify-between
          min-h-[460px] md:min-h-[520px]
          rounded-2xl

          transform-gpu
          transition-all duration-500
          hover:-translate-y-6
          hover:shadow-2xl
          hover:shadow-black/20
        "
      >

        <div>
          <h3 className="text-xl md:text-2xl mb-4 text-[#1F2E2E]">
            {card.title}
          </h3>

          <p className="text-sm md:text-[15px] leading-relaxed text-[#1F2E2E]/80">
            {card.text}
          </p>
        </div>

        <img
          src={card.img}
          className="
            w-40 h-40 md:w-56 md:h-56 lg:w-64 lg:h-64
            object-cover
            rounded-full
            mx-auto
            mt-8 md:mt-10
            transition-all duration-500
            group-hover:scale-110
          "
        />

      </div>
    ))}

  </div>

</section>


   {/* SUPPORT SECTION */}
<section className="grid grid-cols-1 md:grid-cols-2 min-h-[500px] md:min-h-[720px]">

  {/* LEFT IMAGE */}
  <div className="h-[320px] md:h-[520px] lg:h-[720px]">
    <img
      src="https://images.unsplash.com/photo-1508672019048-805c876b67e2?q=80&w=1400&auto=format&fit=crop"
      className="w-full h-full object-cover"
    />
  </div>

  {/* RIGHT CONTENT */}
  <div className="
    bg-gradient-to-br from-[#2F4858] via-[#3E6C6F] to-[#7BAA9E]
    flex flex-col
    h-full
  ">

    {/* TEXT AREA */}
    <div className="px-6 md:px-10 lg:px-14 py-12 md:py-16 text-white">

      <h2 className="text-3xl md:text-5xl lg:text-6xl leading-tight mb-6 md:mb-8">
        You don’t have to carry this alone.
      </h2>

      <p className="mb-4 text-base md:text-lg opacity-90">
        Many of my clients come to therapy feeling:
      </p>

      <ul className="list-disc ml-6 space-y-3 md:space-y-4 text-base md:text-lg opacity-90">
        <li>Stuck in constant overthinking or worry</li>
        <li>On edge or unable to fully relax</li>
        <li>Disconnected from themselves</li>
        <li>Emotionally exhausted from high pressure</li>
        <li>Impacted by past experiences that still linger</li>
      </ul>

      <p className="mt-8 md:mt-10 text-base md:text-lg opacity-90 leading-relaxed">
        Therapy can be a space to slow down, feel supported,
        and understand both the emotional and physical
        responses you’re experiencing.
      </p>

    </div>

    {/* HOVER BAR BUTTON */}
    <div className="group border-t border-white/30">

      <button
        className="
          w-full py-5 md:py-6
          text-white
          tracking-widest text-sm
          flex justify-center items-center gap-2

          transition-all duration-500
          group-hover:bg-white
          group-hover:text-[#2F4858]
        "
      >
        WORK WITH DR. MAYA →
      </button>

    </div>

  </div>

</section>


{/* ABOUT / INTRO SECTION */}
<section className="bg-gradient-to-b from-[#FDF6EC] to-[#EAF4F1] px-6 md:px-12 lg:px-16 py-16 md:py-24 lg:py-28">

  <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-12 md:gap-16">

    {/* LEFT TEXT */}
    <div className="max-w-xl text-center md:text-left">

      <h2 className="
        text-3xl md:text-4xl lg:text-[56px]
        leading-tight
        font-medium
        text-[#1F3C3D]
        mb-6 md:mb-8
      ">
        Hi, I’m Dr. Maya Reynolds.
      </h2>

      <p className="
        text-base md:text-lg
        leading-relaxed md:leading-[1.9]
        text-[#1F3C3D]/90
        mb-6
      ">
        I’m a licensed clinical psychologist based in
        Santa Monica, California, specializing in
        anxiety, trauma, and burnout.
      </p>

      <p className="
        text-base md:text-lg
        leading-relaxed md:leading-[1.9]
        text-[#1F3C3D]/90
        mb-10 md:mb-12
      ">
        My approach is warm, collaborative, and grounded.
        I integrate evidence-based methods like CBT,
        EMDR, mindfulness, and body-oriented techniques
        to support both the emotional and physical
        sides of what you’re experiencing.
        My goal is helping you build insight,
        resilience, and a stronger relationship
        with yourself over time.
      </p>

      {/* BUTTON */}
      <div className="md:pl-10">
        <button className="
          border border-[#1F3C3D]
          px-8 py-3 md:px-10 md:py-4
          text-sm tracking-widest
          text-[#1F3C3D]
          transition-all duration-500

          hover:bg-[#1F3C3D]
          hover:text-white
        ">
          LEARN MORE ABOUT MY APPROACH →
        </button>
      </div>

    </div>

    {/* RIGHT IMAGES */}
    <div className="relative flex justify-center mt-10 md:mt-0">

      {/* BIG IMAGE */}
      <img
        src="/images/Dr. Maya Reynolds.png"
        className="
          w-[260px] h-[340px]
          sm:w-[320px] sm:h-[420px]
          md:w-[380px] md:h-[500px]
          lg:w-[420px] lg:h-[540px]
          object-cover
          rounded-[160px] md:rounded-[220px]
          shadow-xl
        "
      />

      {/* SMALL CIRCLE IMAGE */}
<img
  src="https://images.unsplash.com/photo-1616047006789-b7af5afb8c20?q=80&w=800&auto=format&fit=crop"
  className="
    absolute
    w-24 h-24
    sm:w-32 sm:h-32
    md:w-44 md:h-44
    lg:w-52 lg:h-52
    object-cover
    rounded-full
    
    border-4 sm:border-6 md:border-8
    border-[#FDF6EC]

    shadow-lg

    /* MOBILE POSITION (centered overlap) */
    -bottom-8 right-1/2 translate-x-1/2

    /* TABLET+ POSITION */
    md:-bottom-10 md:-right-6 md:translate-x-0
  "
/>


    </div>

  </div>

</section>


{/* OUR OFFICE SECTION */}
<section className="bg-gradient-to-b from-[#F3EDE4] to-[#E8F1EE] px-6 md:px-12 lg:px-16 py-16 md:py-24 lg:py-28">

  <div className="max-w-6xl mx-auto">

    {/* TITLE */}
    <div className="text-center mb-12 md:mb-16">

      <h2 className="
        text-3xl md:text-4xl lg:text-5xl
        text-[#1F3C3D] mb-4 md:mb-6
        animate-[floatUp_1s_ease-out]
      ">
        A Calm Space for Healing
      </h2>

      <p className="
        text-base md:text-lg
        text-[#1F3C3D]/80
        max-w-3xl mx-auto
        leading-relaxed
        animate-[floatUp_1.2s_ease-out]
      ">
        My Santa Monica office is designed to feel quiet,
        private, and grounding. With natural light,
        comfortable seating, and a calm atmosphere,
        many clients share that the space itself helps
        them begin to relax when they arrive.
      </p>

    </div>

    {/* IMAGES GRID */}
    <div className="
      grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3
      gap-6 md:gap-10
      mb-12 md:mb-16
      [perspective:1200px]
    ">

      {/* IMAGE 1 */}
      <img
        src="/images/office1.jpeg"
        className="
          h-[220px] sm:h-[260px] md:h-[320px] lg:h-[340px]
          w-full object-cover
          rounded-3xl shadow-xl
          transition-all duration-500
          hover:scale-105
          hover:-translate-y-4
          hover:rotate-1
        "
      />

      {/* IMAGE 2 */}
      <img
        src="/images/office2.jpeg"
        className="
          h-[220px] sm:h-[260px] md:h-[320px] lg:h-[340px]
          w-full object-cover
          rounded-3xl shadow-xl
          transition-all duration-500
          hover:scale-105
          hover:-translate-y-4
          hover:-rotate-1
        "
      />

      {/* IMAGE 3 */}
      <img
        src="https://images.unsplash.com/photo-1600210492493-0946911123ea?q=80&w=1200&auto=format&fit=crop"
        className="
          h-[220px] sm:h-[260px] md:h-[320px] lg:h-[340px]
          w-full object-cover
          rounded-3xl shadow-xl
          transition-all duration-500
          hover:scale-105
          hover:-translate-y-4
          hover:rotate-1
        "
      />

    </div>

    {/* BOTTOM INFO */}
    <div className="text-center max-w-2xl mx-auto">

      <p className="
        text-base md:text-lg
        text-[#1F3C3D]/85
        leading-relaxed mb-4 md:mb-6
        animate-[floatUp_1.4s_ease-out]
      ">
        I offer both in-person therapy in Santa Monica
        and secure telehealth sessions for clients
        located anywhere in California.
      </p>

      <p className="
        text-base md:text-lg
        text-[#1F3C3D]/85
        leading-relaxed
        animate-[floatUp_1.6s_ease-out]
      ">
        Whether you prefer meeting in a peaceful
        office setting or from the comfort of home,
        therapy is tailored to help you feel safe,
        supported, and understood.
      </p>

    </div>

  </div>

</section>



{/* FAQ SECTION */}
<section className="
  grid grid-cols-1 md:grid-cols-2
  gap-12 md:gap-20
  px-6 md:px-12 lg:px-16
  py-16 md:py-24 lg:py-28
  bg-gradient-to-b from-[#FDF6EC] to-[#EAF4F1]
">

  {/* LEFT IMAGE */}
  <div className="flex justify-center items-center">
    <img
      src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1200&auto=format&fit=crop"
      className="
        w-full max-w-[380px] md:max-w-[460px] lg:max-w-[520px]
        h-[420px] md:h-[540px] lg:h-[640px]
        object-cover
        rounded-t-[180px] md:rounded-t-[220px] lg:rounded-t-[260px]
        shadow-xl
      "
    />
  </div>

  {/* RIGHT CONTENT */}
  <div className="flex flex-col justify-center max-w-xl">

    {/* TITLE */}
    <h2 className="
      text-3xl md:text-4xl lg:text-5xl
      mb-10 md:mb-14
      text-[#1F3C3D]
      font-medium
    ">
      Frequently Asked Questions
    </h2>

    {/* FAQ ITEMS */}
    <div className="space-y-8 md:space-y-10">

      {/* ITEM */}
      <div className="group cursor-pointer">
        <div className="flex items-center gap-4 md:gap-6 text-lg md:text-2xl text-[#1F3C3D]">
          <span className="text-2xl md:text-3xl font-light transition group-hover:rotate-45">
            +
          </span>
          <p>Do you offer online therapy?</p>
        </div>

        <p className="mt-3 md:mt-4 text-sm md:text-base text-[#1F3C3D]/80 leading-relaxed pl-6 md:pl-10">
          Yes. I provide secure telehealth sessions
          for clients anywhere in California.
        </p>

        <div className="border-b border-[#1F3C3D]/20 mt-5 md:mt-6"></div>
      </div>


      {/* ITEM */}
      <div className="group cursor-pointer">
        <div className="flex items-center gap-4 md:gap-6 text-lg md:text-2xl text-[#1F3C3D]">
          <span className="text-2xl md:text-3xl font-light transition group-hover:rotate-45">
            +
          </span>
          <p>What therapy approaches do you use?</p>
        </div>

        <p className="mt-3 md:mt-4 text-sm md:text-base text-[#1F3C3D]/80 leading-relaxed pl-6 md:pl-10">
          I integrate CBT, EMDR, mindfulness,
          and body-based techniques depending
          on your needs and goals.
        </p>

        <div className="border-b border-[#1F3C3D]/20 mt-5 md:mt-6"></div>
      </div>


      {/* ITEM */}
      <div className="group cursor-pointer">
        <div className="flex items-center gap-4 md:gap-6 text-lg md:text-2xl text-[#1F3C3D]">
          <span className="text-2xl md:text-3xl font-light transition group-hover:rotate-45">
            +
          </span>
          <p>Who do you typically work with?</p>
        </div>

        <p className="mt-3 md:mt-4 text-sm md:text-base text-[#1F3C3D]/80 leading-relaxed pl-6 md:pl-10">
          I work with adults experiencing anxiety,
          trauma, burnout, perfectionism,
          and high internal pressure.
        </p>

        <div className="border-b border-[#1F3C3D]/20 mt-5 md:mt-6"></div>
      </div>


      {/* ITEM */}
      <div className="group cursor-pointer">
        <div className="flex items-center gap-4 md:gap-6 text-lg md:text-2xl text-[#1F3C3D]">
          <span className="text-2xl md:text-3xl font-light transition group-hover:rotate-45">
            +
          </span>
          <p>What is your office like?</p>
        </div>

        <p className="mt-3 md:mt-4 text-sm md:text-base text-[#1F3C3D]/80 leading-relaxed pl-6 md:pl-10">
          My Santa Monica office is quiet,
          private, and designed to feel
          calm and grounding with natural light.
        </p>

        <div className="border-b border-[#1F3C3D]/20 mt-5 md:mt-6"></div>
      </div>

    </div>

  </div>

</section>
{/* PROFESSIONAL BACKGROUND */}
<section className="
  bg-gradient-to-b from-[#FDF6EC] to-[#EAF4F1]
  py-16 md:py-24 lg:py-28
  px-6 md:px-12
">

  <div className="max-w-3xl mx-auto">

    {/* TITLE */}
    <h2 className="
      text-3xl md:text-4xl lg:text-5xl
      text-center
      text-[#1F3C3D]
      mb-12 md:mb-16 lg:mb-20
      font-medium
    ">
      Professional Background
    </h2>

    {/* ACCORDION ITEMS */}
    <div className="space-y-8 md:space-y-12">

      {/* ITEM */}
      <div className="group cursor-pointer">

        <div className="flex justify-between items-center text-lg md:text-xl lg:text-2xl text-[#1F3C3D]">
          <p>Education</p>

          <span className="
            text-2xl md:text-3xl font-light
            transition-transform duration-300
            group-hover:rotate-45
          ">
            +
          </span>
        </div>

        <p className="
          mt-3 md:mt-4
          text-sm md:text-base
          text-[#1F3C3D]/80
          leading-relaxed
          max-w-xl
        ">
          Doctor of Psychology (PsyD) in Clinical Psychology.
          Advanced training in evidence-based treatment
          for anxiety, trauma, and stress-related conditions.
        </p>

        <div className="border-b border-[#1F3C3D]/20 mt-6 md:mt-8"></div>

      </div>


      {/* ITEM */}
      <div className="group cursor-pointer">

        <div className="flex justify-between items-center text-lg md:text-xl lg:text-2xl text-[#1F3C3D]">
          <p>Licensure</p>

          <span className="
            text-2xl md:text-3xl font-light
            transition-transform duration-300
            group-hover:rotate-45
          ">
            +
          </span>
        </div>

        <p className="
          mt-3 md:mt-4
          text-sm md:text-base
          text-[#1F3C3D]/80
          leading-relaxed
          max-w-xl
        ">
          Licensed Clinical Psychologist in California,
          providing therapy for adults both in-person
          in Santa Monica and via secure telehealth.
        </p>

        <div className="border-b border-[#1F3C3D]/20 mt-6 md:mt-8"></div>

      </div>


      {/* ITEM */}
      <div className="group cursor-pointer">

        <div className="flex justify-between items-center text-lg md:text-xl lg:text-2xl text-[#1F3C3D]">
          <p>Clinical Focus</p>

          <span className="
            text-2xl md:text-3xl font-light
            transition-transform duration-300
            group-hover:rotate-45
          ">
            +
          </span>
        </div>

        <p className="
          mt-3 md:mt-4
          text-sm md:text-base
          text-[#1F3C3D]/80
          leading-relaxed
          max-w-xl
        ">
          Specialized focus on anxiety, panic,
          trauma, burnout, and perfectionism.
          Integrates CBT, EMDR, mindfulness,
          and body-oriented approaches.
        </p>

        <div className="border-b border-[#1F3C3D]/20 mt-6 md:mt-8"></div>

      </div>

    </div>

  </div>

</section>


 {/* GET STARTED CTA */}
<section className="
  bg-gradient-to-r from-[#2F4858] via-[#3E6C6F] to-[#7BAA9E]
  text-white
  text-center
  px-6 md:px-12
  py-20 md:py-28 lg:py-32
">

  <div className="max-w-3xl mx-auto">

    {/* TITLE */}
    <h2 className="
      text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl
      font-light
      mb-6 md:mb-10
      tracking-tight
    ">
      Begin your healing journey.
    </h2>

    {/* DESCRIPTION */}
    <p className="
      text-base md:text-lg lg:text-xl
      leading-relaxed
      opacity-90
      mb-10 md:mb-16
      max-w-2xl
      mx-auto
    ">
      If you’re feeling overwhelmed, stuck in
      overthinking, or carrying the weight of past
      experiences, therapy can help you find steadiness
      and clarity again.
      <br /><br />
      Reach out to schedule a consultation and
      see if we’re a good fit.
    </p>

    {/* BUTTON */}
    <button className="
      border border-white
      px-8 py-3 md:px-12 md:py-4 lg:px-14 lg:py-5
      text-xs md:text-sm
      tracking-[0.2em] md:tracking-[0.25em]
      uppercase

      hover:bg-white
      hover:text-[#2F4858]

      transition-all duration-500
    ">
      SCHEDULE A CONSULTATION →
    </button>

  </div>

</section>


   {/* CONTACT INFO SECTION */}
<section className="
  bg-gradient-to-b from-[#FDF6EC] to-[#EAF4F1]
  px-6 md:px-12 lg:px-20
  py-16 md:py-24
">

  <div className="
    grid grid-cols-1 md:grid-cols-3
    gap-12 md:gap-16 lg:gap-20
  ">

    {/* LEFT */}
    <div className="text-center md:text-left">
      <h3 className="text-2xl md:text-3xl lg:text-4xl font-medium text-[#1F3C3D] mb-6 md:mb-8">
        Dr. Maya Reynolds, PsyD
      </h3>

      <p className="text-sm md:text-base text-[#1F3C3D]/90 leading-relaxed mb-5 md:mb-6">
        Santa Monica, California <br />
        In-person & Telehealth Therapy
      </p>

      <div className="space-y-3">
        <p className="underline text-sm md:text-base text-[#1F3C3D] hover:opacity-70 cursor-pointer">
          hello@drmayareynolds.com
        </p>
        <p className="underline text-sm md:text-base text-[#1F3C3D] hover:opacity-70 cursor-pointer">
          (310) 555-0147
        </p>
      </div>
    </div>

    {/* CENTER */}
    <div className="text-center md:text-left">
      <h4 className="text-xl md:text-2xl text-[#1F3C3D] mb-5 md:mb-6">
        Availability
      </h4>

      <p className="text-sm md:text-base text-[#1F3C3D]/90 leading-relaxed">
        Monday – Friday <br />
        By appointment only
        <br /><br />
        Secure telehealth sessions
        available across California.
      </p>
    </div>

    {/* RIGHT */}
    <div className="text-center md:text-left">
      <h4 className="text-xl md:text-2xl text-[#1F3C3D] mb-5 md:mb-6">
        Explore
      </h4>

      <div className="space-y-3">
        <p className="underline text-sm md:text-base text-[#1F3C3D] hover:opacity-70 cursor-pointer">
          About
        </p>
        <p className="underline text-sm md:text-base text-[#1F3C3D] hover:opacity-70 cursor-pointer">
          Services
        </p>
        <p className="underline text-sm md:text-base text-[#1F3C3D] hover:opacity-70 cursor-pointer">
          FAQs
        </p>
        <p className="underline text-sm md:text-base text-[#1F3C3D] hover:opacity-70 cursor-pointer">
          Contact
        </p>
      </div>
    </div>

  </div>

</section>

{/* FOOTER */}
<footer className="
  bg-[#2F4858]
  text-center
  px-6 md:px-10
  py-10 md:py-14
">

  {/* LINKS */}
  <div className="
    flex flex-wrap
    justify-center
    gap-4 md:gap-8
    text-xs md:text-sm
    text-white/90
    mb-6 md:mb-8
  ">
    <p className="underline hover:opacity-70 cursor-pointer">
      Privacy Policy
    </p>

    <p className="underline hover:opacity-70 cursor-pointer">
      Good Faith Estimate
    </p>

    <p className="underline hover:opacity-70 cursor-pointer">
      Terms & Conditions
    </p>

    <p className="underline hover:opacity-70 cursor-pointer">
      Disclaimer
    </p>
  </div>

  {/* NOTE */}
  <p className="
    text-xs md:text-sm
    text-white/70
    mb-5 md:mb-6
    max-w-2xl
    mx-auto
    leading-relaxed
    px-2
  ">
    This website is for informational purposes only
    and does not constitute medical or mental health advice.
    Therapy services are provided to California residents.
  </p>

  {/* COPYRIGHT */}
  <p className="text-xs md:text-sm text-white/90">
    © {new Date().getFullYear()} Dr. Maya Reynolds, PsyD
    <br />
    Santa Monica, California
  </p>

</footer>

    </main>
  );
}

function Navbar() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setVisible(y <= 10);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`
        fixed top-0 left-0 w-full z-50
        bg-white/70 backdrop-blur-xl
        border-b border-black/5
        transition-transform duration-500
        ${visible ? "translate-y-0" : "-translate-y-full"}
      `}
    >
      <div className="
        max-w-[1400px] mx-auto
        h-[70px] md:h-[90px]
        flex justify-between items-center
        px-6 md:px-12 lg:px-20
      ">

        {/* LOGO + PHOTO */}
        <div className="flex items-center gap-3 md:gap-4">

          {/* PROFILE PIC */}
          <img
            src="/images/Dr. Maya Reynolds.png"
            className="
              w-9 h-9 md:w-12 md:h-12
              object-cover
              rounded-full
              border-2 border-[#2F4858]/20
            "
          />

          {/* NAME */}
          <h1 className="
            text-lg md:text-xl lg:text-2xl
            font-medium text-[#1F3C3D]
            whitespace-nowrap
          ">
            Dr. Maya Reynolds
          </h1>

        </div>

        {/* LINKS (Hidden on small screens) */}
        <div className="
          hidden md:flex
          items-center
          space-x-6 lg:space-x-12
          text-base lg:text-lg
          text-[#1F3C3D]
        ">

          <a className="hover:opacity-60 transition cursor-pointer">
            About
          </a>

          <a className="hover:opacity-60 transition cursor-pointer">
            Services
          </a>

          <a className="hover:opacity-60 transition cursor-pointer">
            FAQs
          </a>

          {/* CTA BUTTON */}
          <button className="
            border border-[#1F3C3D]
            px-4 py-2 md:px-6
            text-sm tracking-wide
            hover:bg-[#1F3C3D]
            hover:text-white
            transition
          ">
            Contact
          </button>

        </div>

      </div>
    </nav>
  );
}
