import React, { useEffect, useRef } from 'react';
import { Outlet } from 'react-router-dom';
import Header from '../../UI/Header';
import Footer from '../../UI/Footer';
import LocomotiveScroll from 'locomotive-scroll';
import 'locomotive-scroll/dist/locomotive-scroll.css';

const Applayout = () => {
  const scrollRef = useRef(null);

  useEffect(() => {
    const scroll = new LocomotiveScroll({
      el: scrollRef.current,
      smooth: true,
      lerp: 0.1,
    });

    return () => {
      scroll.destroy();
    };
  }, []);

  return (
    <div data-scroll-container ref={scrollRef}>
      <Header />
      <Outlet />
      <Footer />
    </div>
  );
};

export default Applayout;
