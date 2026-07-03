"use client";

import Image from "next/image";
import {
  ArrowRight, CalendarDays, CarFront, Check, ChevronRight, Clock3,
  Instagram, MapPin, Menu, MessageCircle, Moon, Phone, ShieldCheck,
  Sparkles, Sun, UserRound, X,
} from "lucide-react";
import { FormEvent, useEffect, useState } from "react";

const reviews = [
  { quote: "The best place if you're a beginner. Every step was explained calmly and clearly.", name: "Priya S.", tag: "First-time driver" },
  { quote: "Mr. Chinnam Naidu is very patient and soft spoken. I felt confident within days.", name: "Karthik R.", tag: "Private lessons" },
  { quote: "A perfect place for all beginners without any hesitation. Highly recommended!", name: "Sravani M.", tag: "Adult learner" },
];

const features = [
  { icon: UserRound, title: "One-to-one attention", text: "Personal lessons paced around your comfort, not a crowded batch." },
  { icon: ShieldCheck, title: "Safety comes first", text: "Build calm, responsible habits with patient real-road instruction." },
  { icon: CalendarDays, title: "Flexible timings", text: "Morning and evening slots that fit around work, college, and life." },
];

export default function Home() {
  const [menu, setMenu] = useState(false);
  const [dark, setDark] = useState(false);
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState("");

  useEffect(() => {
    const saved = localStorage.getItem("theme");
    const nextDark = saved === "dark" || (!saved && matchMedia("(prefers-color-scheme: dark)").matches);
    setDark(nextDark);
    document.documentElement.dataset.theme = nextDark ? "dark" : "light";
  }, []);

  const toggleTheme = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.dataset.theme = next ? "dark" : "light";
    localStorage.setItem("theme", next ? "dark" : "light");
  };

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitting(true);
    setFormError("");
    const form = event.currentTarget;
    const fields = new FormData(form);
    try {
      const response = await fetch("/api/book", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(fields)),
      });
      const result = await response.json() as { error?: string };
      if (!response.ok) throw new Error(result.error ?? "Please try again.");
      form.reset();
      setSent(true);
    } catch (error) {
      setFormError(error instanceof Error ? error.message : "Please call us to complete your booking.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main>
      <div className="announcement">
        <span><Sparkles size={14} /> New learner slots available this week</span>
        <a href="#book">Book your trial lesson <ArrowRight size={14} /></a>
      </div>

      <nav className="nav shell">
        <a className="brand" href="#" aria-label="Jaya Shree Driving School home">
          <span className="logo"><CarFront size={25} /></span>
          <span>JAYA SHREE<small>DRIVING SCHOOL</small></span>
        </a>
        <div className={`navLinks ${menu ? "open" : ""}`}>
          <button className="mobileClose" onClick={() => setMenu(false)}><X /></button>
          <a href="#about" onClick={() => setMenu(false)}>About</a>
          <a href="#lessons" onClick={() => setMenu(false)}>Lessons</a>
          <a href="#reviews" onClick={() => setMenu(false)}>Reviews</a>
          <a href="#contact" onClick={() => setMenu(false)}>Contact</a>
          <a className="navBook" href="#book" onClick={() => setMenu(false)}>Book a lesson <ChevronRight size={16} /></a>
        </div>
        <div className="navActions">
          <button className="iconButton" onClick={toggleTheme} aria-label="Toggle dark mode">
            {dark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button className="menuButton" onClick={() => setMenu(true)} aria-label="Open menu"><Menu /></button>
        </div>
      </nav>

      <section className="hero">
        <Image src="/hero-driving-school.png" alt="Driving instructor beside a learner car in Visakhapatnam" fill priority sizes="100vw" />
        <div className="heroShade" />
        <div className="shell heroInner">
          <div className="heroCopy">
            <div className="ratingPill"><span>5.0</span><span className="stars">★★★★★</span><span>250+ happy learners</span></div>
            <p className="eyebrow">VISAKHAPATNAM&apos;S TRUSTED DRIVING SCHOOL</p>
            <h1>Drive with skill.<br /><em>Move with confidence.</em></h1>
            <p className="lede">Friendly, practical lessons for beginners and adults—taught with patience, clarity, and care.</p>
            <div className="heroButtons">
              <a className="primary" href="#book">Book your first lesson <ArrowRight size={18} /></a>
              <a className="secondary" href="tel:+918790048148"><Phone size={17} /> 087900 48148</a>
            </div>
            <div className="microTrust">
              <span><Check /> Private lessons</span><span><Check /> Beginner friendly</span><span><Check /> Flexible slots</span>
            </div>
          </div>
        </div>
      </section>

      <section className="trustStrip">
        <div className="shell trustGrid">
          <div><strong>5.0</strong><span><b className="stars">★★★★★</b> on Google</span></div>
          <div><strong>250+</strong><span>Successful learners</span></div>
          <div><strong>7 days</strong><span>Open every week</span></div>
          <div><strong>1:1</strong><span>Personal instruction</span></div>
        </div>
      </section>

      <section id="about" className="intro section shell">
        <div className="sectionTitle">
          <p className="eyebrow">WHY JAYA SHREE</p>
          <h2>Learning to drive should feel <em>empowering.</em></h2>
        </div>
        <p className="introText">No pressure. No rushing. Just thoughtful instruction that meets you where you are and gets you road-ready—one confident turn at a time.</p>
        <div className="featureGrid">
          {features.map(({ icon: Icon, title, text }, index) => (
            <article className="featureCard" key={title}>
              <span className="number">0{index + 1}</span><Icon />
              <h3>{title}</h3><p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="lessons" className="lessons section">
        <div className="shell">
          <div className="sectionTitle center">
            <p className="eyebrow">LESSONS BUILT AROUND YOU</p>
            <h2>Start where you are. <em>Go further.</em></h2>
            <p>Clear plans, hands-on practice, and the patience to help you truly learn.</p>
          </div>
          <div className="lessonGrid">
            <article className="lessonCard darkCard">
              <div className="cardTop"><span className="serviceIcon"><CarFront /></span><span className="popular">MOST POPULAR</span></div>
              <h3>Beginner&apos;s Course</h3><p>From your first start to confident city driving, we&apos;ll build every essential skill together.</p>
              <ul><li><Check /> Car controls & road basics</li><li><Check /> Traffic and junction practice</li><li><Check /> Parking & reverse driving</li></ul>
              <a href="#book">Choose this course <ArrowRight /></a>
            </article>
            <article className="lessonCard">
              <div className="cardTop"><span className="serviceIcon"><UserRound /></span><span>PRIVATE</span></div>
              <h3>Private Lessons</h3><p>Focused, one-to-one sessions designed around your goals, pace, and confidence.</p>
              <ul><li><Check /> Personal lesson plan</li><li><Check /> Flexible session timings</li><li><Check /> Targeted skill practice</li></ul>
              <a href="#book">Choose this course <ArrowRight /></a>
            </article>
            <article className="lessonCard">
              <div className="cardTop"><span className="serviceIcon"><ShieldCheck /></span><span>REFRESHER</span></div>
              <h3>Adult Refresher</h3><p>Haven&apos;t driven in a while? Rebuild your road awareness and confidence without judgment.</p>
              <ul><li><Check /> Confidence rebuilding</li><li><Check /> Real-road practice</li><li><Check /> Calm, patient guidance</li></ul>
              <a href="#book">Choose this course <ArrowRight /></a>
            </article>
          </div>
        </div>
      </section>

      <section id="reviews" className="reviews section shell">
        <div className="reviewsHead">
          <div className="sectionTitle"><p className="eyebrow">250+ FIVE-STAR STORIES</p><h2>Loved by learners.<br /><em>Trusted by families.</em></h2></div>
          <div className="googleScore"><strong>5.0</strong><span className="stars">★★★★★</span><small>Google reviews</small></div>
        </div>
        <div className="reviewGrid">
          {reviews.map((review) => (
            <article className="reviewCard" key={review.name}>
              <span className="quote">“</span><div className="stars">★★★★★</div><p>{review.quote}</p>
              <footer><span>{review.name[0]}</span><div><strong>{review.name}</strong><small>{review.tag}</small></div></footer>
            </article>
          ))}
        </div>
      </section>

      <section id="book" className="booking section">
        <div className="shell bookingGrid">
          <div className="bookingCopy">
            <p className="eyebrow">READY WHEN YOU ARE</p>
            <h2>Your first confident drive <em>starts here.</em></h2>
            <p>Tell us a little about yourself. We&apos;ll call you back to confirm a convenient lesson time.</p>
            <div className="contactRows">
              <a href="tel:+918790048148"><span><Phone /></span><div><small>CALL US</small><strong>087900 48148</strong></div></a>
              <div><span><Clock3 /></span><div><small>OPEN DAILY</small><strong>Until 9:00 PM</strong></div></div>
              <div><span><MapPin /></span><div><small>FIND US</small><strong>TPT Colony, Seethammadara</strong></div></div>
            </div>
          </div>
          <form className="bookingForm" onSubmit={submit}>
            {sent ? (
              <div className="success"><span><Check /></span><h3>You&apos;re on the road!</h3><p>Thanks for reaching out. We&apos;ll call you shortly to confirm your first lesson.</p><button type="button" onClick={() => setSent(false)}>Make another booking</button></div>
            ) : (
              <>
                <div className="formHead"><h3>Book a trial lesson</h3><p>No payment needed today.</p></div>
                <label>Full name<input required name="name" autoComplete="name" minLength={2} maxLength={80} placeholder="Your name" /></label>
                <label>Phone number<input required name="phone" type="tel" autoComplete="tel" inputMode="tel" pattern="[+()\-\s0-9]{8,20}" placeholder="+91 98765 43210" /></label>
                <label className="websiteField" aria-hidden="true">Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
                <div className="fieldRow">
                  <label>Lesson type<select name="lesson"><option>Beginner&apos;s Course</option><option>Private Lesson</option><option>Adult Refresher</option></select></label>
                  <label>Preferred time<select name="time"><option>Morning</option><option>Afternoon</option><option>Evening</option></select></label>
                </div>
                {formError && <p className="formError" role="alert">{formError}</p>}
                <button className="primary submit" type="submit" disabled={submitting}>
                  {submitting ? "Sending request…" : <>Request my lesson <ArrowRight /></>}
                </button>
                <small className="formNote"><ShieldCheck /> Your details are private and never shared.</small>
              </>
            )}
          </form>
        </div>
      </section>

      <footer id="contact">
        <div className="shell footerGrid">
          <div><a className="brand footerBrand" href="#"><span className="logo"><CarFront /></span><span>JAYA SHREE<small>DRIVING SCHOOL</small></span></a><p>Patient instruction. Safer drivers.<br />Confident journeys.</p><div className="socials"><a href="#" aria-label="Instagram"><Instagram /></a><a href="https://wa.me/918790048148" aria-label="WhatsApp"><MessageCircle /></a></div></div>
          <div><h4>Explore</h4><a href="#about">About us</a><a href="#lessons">Our lessons</a><a href="#reviews">Reviews</a><a href="#book">Book a lesson</a></div>
          <div><h4>Visit us</h4><p>50-96-4/8, NRI Hospital Rd,<br />TPT Colony, Seethammadara,<br />Visakhapatnam, AP 530013</p></div>
          <div><h4>Get in touch</h4><a href="tel:+918790048148">087900 48148</a><p>Open daily<br />Closes at 9:00 PM</p></div>
        </div>
        <div className="shell copyright"><span>© 2026 Jaya Shree Driving School</span><span>Built for safer roads in Visakhapatnam.</span></div>
      </footer>
    </main>
  );
}
