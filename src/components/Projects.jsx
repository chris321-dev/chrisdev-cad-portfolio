
import { useState } from "react";

import styles from "./Projects.module.css";
import DrawingViewer from "./DrawingViewer";

// Import drawing images
import beaImage from "../assets/drawings/bea101-property-plan.png";
import crxImage from "../assets/drawings/crx342-plan-profile.png";
import foundationImage from "../assets/drawings/crx342-assignment5-foundation-plan.png";

// Import original PDF files as URLs
import beaPdf from "../assets/drawings/bea101-property-plan.pdf?url";
import crxPdf from "../assets/drawings/crx342-plan-profile.pdf?url";
import foundationPdf from "../assets/drawings/crx342-assignment5-foundation-plan.pdf?url";

const Projects = () => {
  const [selectedDrawing, setSelectedDrawing] = useState(null);
  const [expandedProjects, setExpandedProjects] = useState({});

  const projects = [
    {
      id: 1,
      title: "Existing Property & Site Plan",
      image: beaImage,
      pdf: beaPdf,
      alt: "Existing Property and Site Plan",
      description:
        "A property plan illustrating the existing site layout, including building locations, parking spaces, access areas, property boundaries, fences, and other surveyed features, with measurements and survey information.",
      lessons: [
        "Gained experience interpreting existing property information and representing site features, including building locations, parking spaces, access areas, property boundaries, and fences in an AutoCAD drawing.",
        "Improved my understanding of property dimensions, measurements, and survey information, and how they are used to accurately represent existing site conditions.",
        "Developed my AutoCAD drafting skills through the use of drawing commands, layers, dimensions, and annotations to produce a clear and well-organized property plan.",
      ],
    },
    {
      id: 2,
      title: "Red Earth Meadows – Subdivision Plan & Profile",
      image: crxImage,
      pdf: crxPdf,
      alt: "Red Earth Meadows Subdivision Plan and Profile",
      description:
        "This drawing presents the plan and profile views of a proposed subdivision. It illustrates the road layout, property divisions, manhole locations, storm and sanitary sewer networks, and the relationship between existing and proposed ground elevations.",
      lessons: [
        "Learned how to interpret engineering drawings and apply municipal drafting standards when developing a subdivision road layout.",
        "Gained practical experience creating road centre lines, edge of pavement, back of curb, sidewalks, and station labels using AutoCAD.",
        "Developed an understanding of how storm and sanitary sewer networks are arranged within a subdivision, including pipe connections through manholes.",
        "Learned how to use stations to identify specific locations along a road alignment and locate important points such as the Beginning of Curve (BC) and End of Curve (EC).",
        "Learned how to represent existing and proposed ground profiles using elevations and stations.",
        "Improved my understanding of plan and profile views and how they communicate different aspects of a civil engineering project.",
        "Improved my AutoCAD drafting skills, particularly with layers, offsets, blocks, annotations, viewports, and drawing presentation.",
        "Developed a better understanding of how road design, ground elevations, and underground services must work together to support a functional subdivision.",
      ],
    },
    {
      id: 3,
      title: "Red Earth Meadows – Foundation Plan",
      image: foundationImage,
      pdf: foundationPdf,
      alt: "Red Earth Meadows structural foundation plan",
      description:
        "A structural foundation plan showing the building's foundation layout, structural gridlines, foundation walls, and column spread footings. The drawing identifies different footing types and their locations within the building.",
      lessons: [
        "Learned how to develop a structural foundation plan by working from existing architectural and structural plan views.",
        "Gained experience copying and aligning structural gridlines with the architectural floor plan using appropriate AutoCAD object snaps.",
        "Improved my understanding of how foundation walls, wall strip footings, and column spread footings are arranged within a building.",
        "Learned how to trace the interior edge of the building foundation, including the pilasters that support perimeter columns.",
        "Developed a better understanding of footing schedules and how different footing sizes, such as F1, F2, and F3, are identified and positioned according to the structural grid.",
        "Improved my AutoCAD editing skills by trimming overlapping linework while maintaining the accuracy of gridlines and foundation details.",
        "Gained more experience organizing structural drawings using appropriate layers, including S-FOOTING, S-FOUNDATION, and S-ANNOTATIONS.",
        "Improved my ability to prepare structural drawings in paper space, including setting up drawing layouts and presenting them at a scale of 1:100.",
      ],
    },
  ];

  const toggleLessons = (projectId) => {
    setExpandedProjects((previous) => ({
      ...previous,
      [projectId]: !previous[projectId],
    }));
  };

  return (
    <section id="projects" className={styles.projects}>
      <h2>Projects & Drawings</h2>

      <p className={styles.intro}>
        A collection of my civil and structural CAD projects, technical
        drawings, and work developed throughout my Civil Engineering
        Technology journey.
      </p>

      <div className={styles.projectGrid}>
        {projects.map((project) => {
          const isExpanded = expandedProjects[project.id];
          const hasMoreLessons = project.lessons?.length > 3;

          const visibleLessons = hasMoreLessons && !isExpanded
            ? project.lessons.slice(0, 3)
            : project.lessons;

          return (
            <article className={styles.projectCard} key={project.id}>
              <div className={styles.imagePlaceholder}>
                <img src={project.image} alt={project.alt} />
              </div>

              <div className={styles.projectContent}>
                <h3>{project.title}</h3>

                <p>{project.description}</p>

                <button
                  type="button"
                  className={styles.viewButton}
                  onClick={() => setSelectedDrawing(project)}
                >
                  View Drawing
                </button>

                {project.lessons && (
                  <div className={styles.projectLessons}>
                    <h4>What I Learned:</h4>

                    <ul>
                      {visibleLessons.map((lesson, index) => (
                        <li key={index}>{lesson}</li>
                      ))}
                    </ul>

                    {hasMoreLessons && (
                      <button
                        type="button"
                        className={styles.readMoreButton}
                        onClick={() => toggleLessons(project.id)}
                      >
                        {isExpanded ? "See Less ↑" : "Read More ↓"}
                      </button>
                    )}
                  </div>
                )}
              </div>
            </article>
          );
        })}
      </div>

      {selectedDrawing && (
        <DrawingViewer
          title={selectedDrawing.title}
          imageSrc={selectedDrawing.image}
          pdfSrc={selectedDrawing.pdf}
          onClose={() => setSelectedDrawing(null)}
        />
      )}
    </section>
  );
};

export default Projects;
