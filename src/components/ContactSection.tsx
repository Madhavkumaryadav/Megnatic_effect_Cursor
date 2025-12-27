import { useInView } from '@/hooks/useInView';

const contacts = [
  {
    icon: '📧',
    title: 'Email',
    value: 'ymadhav081@gmail.com',
    href: 'mailto:ymadhav081@gmail.com',
  },
  {
    icon: '📱',
    title: 'Phone',
    value: '+91-7282832809',
    href: 'tel:+917282832809',
  },
  {
    icon: '💼',
    title: 'LinkedIn',
    value: 'Connect with me',
    href: 'https://www.linkedin.com/in/madhav-yadav-35940624a/',
  },
  {
    icon: '👨‍💻',
    title: 'GitHub',
    value: 'View my code',
    href: 'https://github.com/Madhavkumaryadav',
  },
  {
    icon: '🧩',
    title: 'LeetCode',
    value: 'Problem solving',
    href: 'https://leetcode.com/u/Madhav550/',
  },
  {
    icon: '📍',
    title: 'Location',
    value: 'Bihar, India',
    href: 'https://www.google.com/maps/@26.554447,75.9579244,6335m/data=!3m1!1e3',
  },
];

const ContactSection = () => {
  const { ref, isInView } = useInView({ threshold: 0.1 });

  return (
    <section id="contact" className="min-h-screen flex items-center py-24 px-4">
      <div className="container max-w-6xl mx-auto">
        <h2
          ref={ref}
          className={`text-3xl md:text-4xl font-bold text-center mb-12 text-secondary transition-all duration-700 ${
            isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          Let's Connect & Collaborate
        </h2>
        
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {contacts.map((contact, index) => (
            <a
              key={contact.title}
              href={contact.href}
              target={contact.href.startsWith('http') ? '_blank' : undefined}
              rel={contact.href.startsWith('http') ? 'noopener noreferrer' : undefined}
              className={`glass-card p-6 text-center transition-all duration-700 hover:scale-105 hover:bg-foreground/10 ${
                isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="text-4xl mb-3">{contact.icon}</div>
              <h3 className="text-lg font-bold text-primary mb-1">{contact.title}</h3>
              <p className="text-muted-foreground text-sm break-words">{contact.value}</p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
