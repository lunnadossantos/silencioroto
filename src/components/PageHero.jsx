const PageHero = ({ image, title }) => (
  <section className="relative mb-6">
    <img
      src={image}
      alt=""
      className="w-full h-[220px] md:h-[320px] lg:h-[300px] object-cover"
    />

    <h1 className="font-display absolute -bottom-8 left-0 px-6 text-5xl lg:text-6xl text-beige md:px-8 lg:px-40">
      {title}
    </h1>
  </section>
);

export default PageHero;