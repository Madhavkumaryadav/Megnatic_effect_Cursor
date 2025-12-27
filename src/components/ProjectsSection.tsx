import { useInView } from '@/hooks/useInView';
import { Badge } from '@/components/ui/badge';

const projects = [
  {
    title: 'Advanced Data Analysis Dashboard',
    description: 'Interactive dashboard for exploratory data analysis using Python, Pandas, and advanced statistical modeling techniques for predictive insights.',
    icon: '📊',
    tech: ['Python', 'Pandas', 'Matplotlib', 'Seaborn'],
    status: 'in-progress',
    link: null,
  },
  {
    title: 'FWI Predictor',
    description: 'A smart Fire Weather Index (FWI) prediction system that uses Machine Learning to forecast fire danger levels accurately based on environmental and weather data.',
    icon: '🔥',
    tech: ['Python', 'NumPy', 'Scikit-learn', 'ML Models'],
    status: 'completed',
    link: 'https://fwi-predictor1.onrender.com/',
  },
  {
    title: 'Database Optimization System',
    description: 'High-performance database system with advanced query optimization, indexing strategies, and data warehousing for analytical processing.',
    icon: '🗄️',
    tech: ['MySQL', 'Database Design', 'Query Optimization', 'Indexing'],
    status: 'in-progress',
    link: null,
  },
];

const ProjectCard = ({ project, index }: { project: typeof projects[0]; index: number }) => {
  const { ref, isInView } = useInView({ threshold: 0.2 });

  const content = (
    <>
      <div className="relative">
        <Badge
          className={`absolute top-3 right-3 z-10 ${
            project.status === 'completed' 
              ? 'bg-secondary text-secondary-foreground' 
              : 'bg-orange-500 text-white'
          }`}
        >
          {project.status === 'completed' ? 'Completed' : 'In Progress'}
        </Badge>
        <div className="h-40 flex items-center justify-center text-5xl bg-gradient-to-br from-primary/30 to-secondary/30">
          {project.icon}
        </div>
      </div>
      <div className="p-6 flex-1 flex flex-col">
        <h3 className="text-xl font-bold mb-3 text-secondary">{project.title}</h3>
        <p className="text-muted-foreground mb-4 flex-1 leading-relaxed">
          {project.description}
        </p>
        <div className="flex flex-wrap gap-2">
          {project.tech.map((tech) => (
            <span
              key={tech}
              className="px-3 py-1 text-xs rounded-full border border-primary/30 bg-primary/10 text-primary"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </>
  );

  const baseClasses = `glass-card overflow-hidden flex flex-col transition-all duration-700 hover:scale-[1.02] hover:shadow-lg ${
    isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
  }`;

  if (project.link) {
    return (
      <a
        href={project.link}
        target="_blank"
        rel="noopener noreferrer"
        className={`${baseClasses} cursor-pointer`}
        style={{ transitionDelay: `${index * 150}ms` }}
      >
        <div ref={ref} className="flex flex-col h-full">
          {content}
        </div>
      </a>
    );
  }

  return (
    <div
      ref={ref}
      className={baseClasses}
      style={{ transitionDelay: `${index * 150}ms` }}
    >
      {content}
    </div>
  );
};

const ProjectsSection = () => {
  const { ref, isInView } = useInView({ threshold: 0.1 });

  return (
    <section id="projects" className="min-h-screen flex items-center py-24 px-4 bg-foreground/5">
      <div className="container max-w-6xl mx-auto">
        <h2
          ref={ref}
          className={`text-3xl md:text-4xl font-bold text-center mb-12 text-secondary transition-all duration-700 ${
            isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          Data-Driven Projects
        </h2>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
