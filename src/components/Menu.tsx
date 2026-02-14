import { Coffee, Cookie, Cake } from "lucide-react";

interface MenuItem {
  name: string;
  price: number;
}

interface MenuCategory {
  title: string;
  icon: React.ReactNode;
  items: MenuItem[];
}

const menuData: MenuCategory[] = [
  {
    title: "Coffee",
    icon: <Coffee className="w-5 h-5" />,
    items: [
      { name: "Filter Coffee", price: 40 },
      { name: "Cappuccino", price: 120 },
      { name: "Latte", price: 130 },
      { name: "Cold Coffee", price: 140 },
      { name: "Caramel Coffee", price: 150 },
    ],
  },
  {
    title: "Snacks & Bakes",
    icon: <Cookie className="w-5 h-5" />,
    items: [
      { name: "Veg Sandwich", price: 90 },
      { name: "Cheese Sandwich", price: 110 },
      { name: "French Fries", price: 100 },
      { name: "Garlic Bread", price: 120 },
    ],
  },
  {
    title: "Desserts",
    icon: <Cake className="w-5 h-5" />,
    items: [
      { name: "Brownie", price: 130 },
      { name: "Chocolate Muffin", price: 80 },
      { name: "Cheesecake Slice", price: 160 },
    ],
  },
];

const MenuCard = ({ category, index }: { category: MenuCategory; index: number }) => {
  return (
    <div 
      className="bg-card rounded-lg p-8 animate-fade-up"
      style={{ animationDelay: `${(index + 1) * 100}ms` }}
    >
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-full bg-sage-light flex items-center justify-center text-foreground">
          {category.icon}
        </div>
        <h3 className="text-xl font-serif text-foreground">{category.title}</h3>
      </div>

      <ul className="space-y-4">
        {category.items.map((item) => (
          <li key={item.name} className="flex justify-between items-baseline group">
            <span className="text-foreground/80 group-hover:text-foreground transition-colors">
              {item.name}
            </span>
            <span className="flex-1 mx-4 border-b border-dotted border-border/50" />
            <span className="text-muted-foreground font-medium">₹{item.price}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

const Menu = () => {
  return (
    <section id="menu" className="section-padding bg-cream-dark">
      <div className="container-narrow">
        <div className="text-center mb-16">
          <p className="text-sm tracking-[0.3em] uppercase text-muted-foreground mb-4 animate-fade-up">
            What We Serve
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif text-foreground animate-fade-up animate-delay-100">
            Our Menu
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {menuData.map((category, index) => (
            <MenuCard key={category.title} category={category} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Menu;
