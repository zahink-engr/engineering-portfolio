import { projects } from './projects.js';
const shinkei = projects[0];
const shinkeiCard = (title, section, category, image, alt, summary) => ({ ...shinkei, title, anchor: `section-${section}`, category: `SHINKEI / ${category}`, image: `shinkei/${image}`, alt, summary });
export const projectCards = [
  shinkeiCard('NERA computer vision', 5, 'ROBOTICS / R&D', 'nera-overview.webp', 'CAD assembly of the NERA visual detection module', 'I redesigned the fish-detection module in Siemens NX, including the wire rack and clamps, then helped assemble, deploy, and test the system.'),
  { ...projects[1], category: 'PERSONAL / ROBOTICS / R&D' },
  shinkeiCard('TPA analyser & Texture Lab', 0, 'TEST ASSAYS / R&D', 'texture-pink-ui-laptop.webp', 'Pink Texture Lab UI running on a laptop', 'I procured a custom texture analyser, got a digital feed from its load cell, and brought it into my wonderfully pink UI.'),
  shinkeiCard('Hyperspectral imaging', 3, 'SENSING / R&D', 'hsi-texture-lab.webp', 'Hyperspectral imaging equipment on a laboratory bench', 'I commissioned the imager, optimized the workflow, and designed a pilot study relating fish spoilage to spectral data.'),
  { ...projects[2], category: 'KEURIG DR PEPPER / TEST ASSAYS / R&D' },
  { ...projects[3], category: 'KEURIG DR PEPPER / TEST ASSAYS / R&D' },
  shinkeiCard('Automated rigor mortis test system', 9, 'ROBOTICS / MECHANICAL DESIGN / COMPUTER VISION / R&D', 'rigor-mechanical-assembly.webp', shinkei.alt, 'I designed and built a new automated, refrigerated robotic system that tracks rigor mortis in 18 fish at a time over 90–200-hour experiments.'),
  { ...projects[5], category: 'OUROBIO / PROCESS R&D' },
  { ...projects[4], category: 'CHE 320 / MACHINE LEARNING' },
].map((project, index) => ({ ...project, number: String(index + 1).padStart(2, '0') }));
