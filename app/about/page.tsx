export default function AboutUs() {
  return (
    <div className="min-h-screen px-6 py-10 flex justify-center">
      <div className="max-w-3xl w-full flex flex-col gap-8">
        <div className="p-6 rounded-2xl bg-zinc-800 border border-zinc-700 shadow-md flex flex-col gap-4">
          <h1 className="text-4xl font-semibold text-white">About Us</h1>
          <p className="text-zinc-400">
            We are passionate about color, creativity, and quality. Our mission
            is to provide premium paint products that inspire both professionals
            and everyday creators.
          </p>
        </div>

        <div className="p-6 rounded-2xl bg-zinc-800 border border-zinc-700 shadow-md flex flex-col gap-4">
          <h2 className="text-2xl font-semibold text-white">Our Story</h2>
          <p className="text-zinc-400">
            Founded in 2010, our company started as a small workshop focused on
            mixing high-quality paints for local artists. Over time, we expanded
            into a full-scale operation, serving customers across the country
            while maintaining the same attention to detail and craftsmanship.
          </p>
          <p className="text-zinc-400">
            What began as a passion project quickly grew into a trusted brand,
            known for consistency, vibrant colors, and reliable performance.
          </p>
        </div>

        <div className="p-6 rounded-2xl bg-zinc-800 border border-zinc-700 shadow-md flex flex-col gap-4">
          <h2 className="text-2xl font-semibold text-white">What We Do</h2>
          <p className="text-zinc-400">
            We offer a wide range of paints designed for different surfaces and
            needs — from interior and exterior coatings to specialty finishes.
            Every product is carefully developed to ensure durability, rich
            pigmentation, and ease of use.
          </p>
        </div>

        <div className="p-6 rounded-2xl bg-zinc-800 border border-zinc-700 shadow-md flex flex-col gap-4">
          <h2 className="text-2xl font-semibold text-white">Our Values</h2>
          <ul className="text-zinc-400 list-disc list-inside flex flex-col gap-2">
            <li>Quality craftsmanship in every product</li>
            <li>Customer satisfaction comes first</li>
            <li>Innovation in color and materials</li>
            <li>Sustainable and responsible production</li>
          </ul>
        </div>
      </div>
      <p>Skrifað af Ai</p>
    </div>
  );
}
