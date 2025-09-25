// App.jsx
import React, { useState } from "react"

const dishes = [
  {
    id: 1,
    name: "Cheese Pizza",
    price: "$12",
    img: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/attachments/gen-images/public/delicious-pizza-uJC9KVWE98aBjwEFmCN2sDvSHu6Xle.png",
  },
  {
    id: 2,
    name: "Pasta Alfredo",
    price: "$15",
    img: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/attachments/gen-images/public/colorful-pasta-arrangement-q5zouaYrUFMBMo9FiJDPRqN8YLASqy.png",
  },
  {
    id: 3,
    name: "Cheeseburger",
    price: "$10",
    img: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/attachments/gen-images/public/classic-beef-burger-XpVgtz6DlJFgIlmKwl4IGQN3ogrtAl.png",
  },
  {
    id: 4,
    name: "Fresh Salad",
    price: "$8",
    img: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/attachments/gen-images/public/vibrant-mixed-salad-oJxLHtjxYWRVnFiHLCuzNwJljT7uGz.png",
  },
]

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <div className="font-sans text-gray-800 bg-gradient-to-b from-orange-50 to-white">
      {/* Navbar */}
      <nav className="flex justify-between items-center px-6 py-4 bg-white shadow-md sticky top-0 z-50">
        <h1 className="text-2xl font-bold text-orange-600">🍴 Foody</h1>

        {/* Desktop Menu */}
        <ul className="hidden md:flex space-x-6 font-medium">
          <li><a href="#hero" className="hover:text-orange-500">Home</a></li>
          <li><a href="#menu" className="hover:text-orange-500">Menu</a></li>
          <li><a href="#about" className="hover:text-orange-500">About</a></li>
          <li><a href="#contact" className="hover:text-orange-500">Contact</a></li>
        </ul>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden bg-orange-500 text-white px-3 py-1 rounded-lg"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? "✖" : "☰"}
        </button>
      </nav>

      {/* Mobile Dropdown */}
      {menuOpen && (
        <div className="md:hidden bg-white shadow-md px-6 py-4 space-y-3 font-medium">
          <a href="#hero" className="block hover:text-orange-500">Home</a>
          <a href="#menu" className="block hover:text-orange-500">Menu</a>
          <a href="#about" className="block hover:text-orange-500">About</a>
          <a href="#contact" className="block hover:text-orange-500">Contact</a>
        </div>
      )}

      {/* Hero Section */}
      <section id="hero" className="flex flex-col md:flex-row items-center justify-between px-8 md:px-20 py-16">
        <div className="md:w-1/2 text-center md:text-left">
          <h2 className="text-4xl md:text-5xl font-bold leading-tight text-orange-700">
            Delicious Food Delivered To You
          </h2>
          <p className="mt-4 text-gray-600">
            Taste the best dishes crafted with love and fresh ingredients. Order now and satisfy your cravings.
          </p>
          <button className="mt-6 px-6 py-3 bg-orange-500 text-white font-semibold rounded-lg shadow-md hover:bg-orange-600 transition-all">
            Order Now
          </button>
        </div>

        <img
          src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/attachments/gen-images/public/diverse-food-spread-c9AqJ5KvHdcady0sXMGfSMsbuShj1u.png"
          alt="food"
          className="mt-10 md:mt-0 md:w-1/2 rounded-2xl shadow-lg"
        />
      </section>

      {/* Popular Dishes */}
      <section id="menu" className="px-8 md:px-20 py-16 bg-orange-50">
        <h2 className="text-3xl font-bold text-center text-orange-700 mb-10">Popular Dishes</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          {dishes.map((dish) => (
            <div
              key={dish.id}
              className="bg-white rounded-xl shadow-lg overflow-hidden hover:scale-105 transition-transform"
            >
              <img src={dish.img} alt={dish.name} className="w-full h-48 object-cover" />
              <div className="p-4">
                <h3 className="text-lg font-semibold">{dish.name}</h3>
                <p className="text-orange-500 font-bold">{dish.price}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="px-8 md:px-20 py-16 flex flex-col md:flex-row items-center">
        <img
          src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/attachments/gen-images/public/cozy-italian-restaurant-01LWOstKcDiqr30qVK892BJBwoyg9u.png"
          alt="restaurant"
          className="rounded-2xl shadow-lg md:w-1/2"
        />
        <div className="mt-8 md:mt-0 md:ml-12 md:w-1/2 text-center md:text-left">
          <h2 className="text-3xl font-bold text-orange-700">About Us</h2>
          <p className="mt-4 text-gray-600">
            At Foody, we believe food is not just about taste—it’s about the experience. Our chefs prepare each dish
            with care to bring joy to your table.
          </p>
          <button className="mt-6 px-6 py-3 bg-orange-500 text-white rounded-lg shadow-md hover:bg-orange-600 transition-all">
            Learn More
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="bg-orange-600 text-white text-center py-6 mt-10">
        <p>© 2025 Foody. All rights reserved.</p>
      </footer>
    </div>
  )
}
