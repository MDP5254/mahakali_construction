import { useState } from 'react';
import { MapPin, X } from 'lucide-react';

// Starlight
import projectResidential from '@/assets/Starlight/Starlight1.jpg';
import projectResidential2 from '@/assets/Starlight/Starlight2.jpg';
import projectResidential3 from '@/assets/Starlight/Starlight3.jpg';
import projectResidential4 from '@/assets/Starlight/Starlight4.jpg';
import projectResidential5 from '@/assets/Starlight/Starlight5.jpg';

// Shyam 1
import projectSyam1 from '@/assets/Shyam1/Shyam1.jpg';
import projectSyam2 from '@/assets/Shyam1/Shyam2.jpg';
import projectSyam3 from '@/assets/Shyam1/Shyam3.jpg';
import projectSyam4 from '@/assets/Shyam1/Shyam4.jpg';
import projectSyam5 from '@/assets/Shyam1/Shyam5.jpg';
import projectSyam6 from '@/assets/Shyam1/Shyam6.jpg';
import projectSyam7 from '@/assets/Shyam1/Shyam7.jpg';

import projectSankalp1 from '@/assets/Sankalp/Sankalp1.png';
import projectSankalp2 from '@/assets/Sankalp/Sankalp2.png';
import projectSankalp3 from '@/assets/Sankalp/Sankalp3.png';
import projectSankalp4 from '@/assets/Sankalp/Sankalp4.png';
import projectSankalp5 from '@/assets/Sankalp/Sankalp5.png';
import projectSankalp6 from '@/assets/Sankalp/Sankalp6.png';



const projects = [
  {
    images: [
      projectResidential,
      projectResidential2,
      projectResidential3,
      projectResidential4,
      projectResidential5,
    ],
    title: 'Star Light',
    location: 'Motera',
    status: 'In Progress',
    description:
      'Two majestic towers, 19 floors of excellence, set amidst 4,00,000 sq. ft. of lush greenery—where every night feels starlit.',
  },
  {
    images: [
      projectSyam1,
      projectSyam2,
      projectSyam3,
      projectSyam4,
      projectSyam5,
      projectSyam6,
      projectSyam7,
    ],
    title: 'Shyam 1',
    location: 'Kudasan',
    status: 'Foundation',
    description:
      'Shyam 1 — A signature single-tower development by Shyam Group, rising gracefully over 2,50,000 sq. ft. of thoughtfully designed space.',
  },
  {
    images: [projectSankalp1,projectSankalp2,projectSankalp3,
             projectSankalp4,projectSankalp5,projectSankalp6
      



      , ],
    title: 'Sankalp Anantam ',
    location: 'Koba-Adalaj Road',
    status: 'Structural Work',
    description:
      'Sankalp Aatman presents a collection of 4 & 5 BHK apartments + Panthouses designed for a sophisticated lifestyle.These residences offer a blend of modern design and spaciousness, aiming to provide a comfortable and luxurious living experience. ',
  },
];

export const OngoingProjects = () => {
  const [selectedProject, setSelectedProject] = useState<any>(null);
  const [fullscreenImage, setFullscreenImage] = useState<string | null>(null);

  return (
    <section id="ongoing-projects" className="bg-secondary/30 section-padding">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">
            Current Work
          </span>
          <h2 className="font-heading font-bold text-3xl md:text-4xl lg:text-5xl text-foreground mt-3 mb-6">
            Ongoing <span className="text-gradient">Projects</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Take a glimpse at what we're currently building across the region.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={project.title}
              onClick={() => setSelectedProject(project)}
              className="group bg-card rounded-2xl overflow-hidden shadow-card card-hover border border-border/50 cursor-pointer"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Image */}
              <div className="relative h-56 overflow-hidden">
                <img
                  src={project.images[0]}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 to-transparent" />
                <div className="absolute top-4 right-4 bg-primary text-primary-foreground text-xs font-semibold px-3 py-1 rounded-full">
                  {project.status}
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="font-heading font-bold text-xl text-foreground mb-2">
                  {project.title}
                </h3>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <MapPin className="w-4 h-4" />
                  <span>{project.location}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* PROJECT POPUP */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-40 bg-black/70 flex items-center justify-center p-4"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-4xl w-full relative overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Project Popup */}
            <button
              className="absolute top-4 right-4 text-gray-600 hover:text-black z-10"
              onClick={() => setSelectedProject(null)}
            >
              <X className="w-6 h-6" />
            </button>

            {/* Horizontal Scroll Images */}
            <div className="flex gap-4 overflow-x-auto p-4">
              {selectedProject.images.map((img: string, i: number) => (
                <img
                  key={i}
                  src={img}
                  alt="Project"
                  onClick={() => setFullscreenImage(img)}
                  className="h-64 min-w-[300px] object-cover rounded-xl cursor-pointer hover:opacity-90"
                />
              ))}
            </div>

            {/* Details */}
            <div className="p-6 border-t">
              <h3 className="text-2xl font-bold mb-2">
                {selectedProject.title}
              </h3>

              <div className="flex items-center gap-2 text-gray-600 mb-3">
                <MapPin className="w-4 h-4" />
                <span>{selectedProject.location}</span>
              </div>

              <span className="inline-block bg-primary text-white text-sm px-3 py-1 rounded-full mb-4">
                {selectedProject.status}
              </span>

              <p className="text-gray-700">
                {selectedProject.description}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* FULLSCREEN IMAGE POPUP */}
      {fullscreenImage && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={() => setFullscreenImage(null)}
        >
          <button
            className="absolute top-6 right-6 text-white hover:text-primary"
            onClick={() => setFullscreenImage(null)}
          >
            <X className="w-8 h-8" />
          </button>

          <img
            src={fullscreenImage}
            alt="Full View"
            className="max-w-full max-h-[90vh] object-contain rounded-lg"
          />
        </div>
      )}
    </section>
  );
};
