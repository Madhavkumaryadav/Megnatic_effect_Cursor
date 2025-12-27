import { useInView } from '@/hooks/useInView';

const skillCategories = [
  {
    title: '🐍 Data Science & Analytics',
    skills: [
      { name: 'Python (NumPy, Pandas)', level: 90 },
      { name: 'Data Visualization', level: 85 },
      { name: 'Statistical Analysis', level: 80 },
    ],
  },
  {
    title: '💾 Database & Algorithms',
    skills: [
      { name: 'MySQL & Database Design', level: 90 },
      { name: 'Data Structures & Algorithms', level: 85 },
      { name: 'C++ & Problem Solving', level: 75 },
    ],
  },
  {
    title: '📊 Mathematical Foundations',
    skills: [
      { name: 'Linear Algebra & Statistics', level: 85 },
      { name: 'Probability & Calculus', level: 80 },
      { name: 'Hypothesis Testing', level: 75 },
    ],
  },
];

const SkillBar = ({ name, level, delay }: { name: string; level: number; delay: number }) => {
  const { ref, isInView } = useInView({ threshold: 0.5 });

  return (
    <div ref={ref} className="mb-4">
      <div className="flex justify-between mb-1 text-sm">
        <span className="text-foreground/90">{name}</span>
        <span className="text-muted-foreground">{level}%</span>
      </div>
      <div className="progress-bar">
        <div
          className="progress-fill transition-all duration-1000 ease-out"
          style={{
            width: isInView ? `${level}%` : '0%',
            transitionDelay: `${delay}ms`,
          }}
        />
      </div>
    </div>
  );
};

const SkillsSection = () => {
  const { ref, isInView } = useInView({ threshold: 0.1 });

  return (
    <section id="skills" className="min-h-screen flex items-center py-24 px-4">
      <div className="container max-w-6xl mx-auto">
        <h2
          ref={ref}
          className={`text-3xl md:text-4xl font-bold text-center mb-12 text-secondary transition-all duration-700 ${
            isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          Technical Arsenal
        </h2>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, catIndex) => (
            <div
              key={category.title}
              className={`glass-card p-6 transition-all duration-700 ${
                isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${catIndex * 150}ms` }}
            >
              <h3 className="text-xl font-bold text-center mb-6 text-primary">
                {category.title}
              </h3>
              {category.skills.map((skill, skillIndex) => (
                <SkillBar
                  key={skill.name}
                  name={skill.name}
                  level={skill.level}
                  delay={catIndex * 150 + skillIndex * 100}
                />
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
