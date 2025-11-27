import Hero from '../components/Sections/Hero';
import Categorygrid from '../components/Sections/CategoryGrid';
import Goldpromo from '../components/Sections/GoldPromo';
import ProductSection from "../components/Sections/ProductSection";
import GiftPromo from '../components/Sections/GiftPromo';
import Carousel3D from "../components/Sections/Carousel3D";
import GiftCard from '../components/Sections/giftcard';
import VideoSection from "../components/Sections/videosection";
import BlogSection from "../components/Sections/blogs";
import Testimonials from "../components/Sections/Testimonials";





function Home() {
  return (
    <>
   <Hero />
           <Categorygrid/>
           <Goldpromo/>
            <ProductSection/>
            <GiftPromo/>
            <Carousel3D/>
            <GiftCard/>
            <VideoSection/>
                
            <BlogSection/> 
            <Testimonials/>

      </>

   );
}

export default Home