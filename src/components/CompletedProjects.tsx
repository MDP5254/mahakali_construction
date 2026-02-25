import { useState } from 'react';
import { MapPin, X } from 'lucide-react';

import projectmidas1 from '@/assets/midas/midas1.png';
import projectmidas2 from '@/assets/midas/midas2.png';
import projectmidas3 from '@/assets/midas/midas3.png';
import projectmidas4 from '@/assets/midas/midas4.png';
import projectmidas5 from '@/assets/midas/midas5.png';
import projectmidas6 from '@/assets/midas/midas6.png';
import projectmidas7 from '@/assets/midas/midas7.png';

import projectCommercial from '@/assets/project-commercial.jpg';
import projectIndustrial from '@/assets/project-industrial.jpg';
import projectInfrastructure from '@/assets/project-infrastructure.jpg';

const projects = [
  {
    images: [projectmidas1,projectmidas2,projectmidas3,projectmidas4,projectmidas5,projectmidas6,projectmidas7],
    title: 'The Midas',
    location: 'Kudasan',
    category: 'Residential',
    description:
      "3 & 4 BHK: LUXURIOUS LIFESTYLE & SHOWROOMS   EVERY ASPECT OF THIS LIVING HAS BEEN METICULOUSLY CURATED TO CREATE A HOME THAT'S AS BREATHTAKING AS IT IS LUXURIOUS."
  },
  {
    images: [projectCommercial, projectCommercial],
    title: 'Corporate Headquarters',
    location: 'Gandhinagar',
    category: 'Commercial',
    description:
      'A state-of-the-art corporate headquarters designed for productivity and sustainability.'
  },
  {
    images: [projectIndustrial, projectIndustrial],
    title: 'Manufacturing Facility',
    location: 'Vadodara',
    category: 'Commercial',
    description:
      'An industrial manufacturing facility with optimized workflow and heavy-load infrastructure.'
  },
  {
    images: [projectInfrastructure, projectInfrastructure],
    title: 'Highway Overpass',
    location: 'Surat',
    category: 'Infrastructure',
    description:
      'A large-scale highway overpass project ensuring smooth traffic flow and long-term durability.'
  },
];

export const CompletedProjects = () => {
  const [selectedProject, setSelectedProject] = useState<any>(null);
  const [fullscreenImage, setFullscreenImage] = useState<string | null>(null);

  return (
    <section id="completed-projects" className="bg-secondary/30 section-padding">
      <div className="container-custom">

        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">
            Our Portfolio
          </span>
          <h2 className="font-heading font-bold text-3xl md:text-4xl lg:text-5xl text-foreground mt-3 mb-6">
            Completed <span className="text-gradient">Projects</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Explore our portfolio of successfully delivered projects across various sectors.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={`${project.title}-${index}`}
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
            {/* Close */}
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
                {selectedProject.category}
              </span>

              <p className="text-gray-500">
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