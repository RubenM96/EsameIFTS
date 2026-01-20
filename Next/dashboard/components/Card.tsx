interface CardProps {
  title: string;
  description: string;
  href: string;
  icon: string;
}

export default function Card({ title, description, href, icon }: CardProps) {
  return (
    <a 
      href={href}
      className="block p-8 bg-white border border-gray-200 rounded-lg shadow hover:bg-gray-50 transition-colors"
    >
      <div className="text-3xl mb-4">{icon}</div>
      <h3 className="text-xl font-bold text-gray-900 mb-2">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </a>
  );
}
