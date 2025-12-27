import { useInView } from '@/hooks/useInView';

const stats = [
  { number: '250+', label: 'LeetCode Problems' },
  { number: '7.77', label: 'Current CGPA' },
  { number: '2027', label: 'Graduation Year' },
  { number: '5+', label: 'Tech Stacks' },
];

const AboutSection = () => {
  const { ref, isInView } = useInView({ threshold: 0.2 });

  return (
    <section id="about" className="min-h-screen flex items-center py-24 px-4 bg-foreground/5">
      <div className="container max-w-6xl mx-auto">
        <div
          ref={ref}
          className={`grid lg:grid-cols-2 gap-12 items-center transition-all duration-700 ${
            isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-secondary">
              About Me
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                Passionate Computer Science undergraduate with a deep fascination for{' '}
                <strong className="text-foreground">data science, machine learning, and statistical modeling</strong>.
                I leverage advanced mathematical concepts including linear algebra, calculus, and probability
                theory to extract meaningful patterns from complex datasets.
              </p>
              <p>
                My expertise spans{' '}
                <strong className="text-foreground">predictive analytics, data visualization, and algorithmic optimization</strong>.
                I'm proficient in Python's data science ecosystem (NumPy, Pandas, Matplotlib, Seaborn) and
                skilled in database management with MySQL for large-scale data processing.
              </p>
              <p>
                Currently exploring{' '}
                <strong className="text-foreground">deep learning frameworks, neural networks, and AI-driven solutions</strong>{' '}
                to solve real-world problems through innovative data-driven approaches.
              </p>
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            {stats.map((stat, index) => (
              <div
                key={stat.label}
                className="glass-card p-6 text-center transition-all duration-500 hover:scale-105"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="text-3xl md:text-4xl font-bold text-primary mb-2">
                  {stat.number}
                </div>
                <div className="text-muted-foreground text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
