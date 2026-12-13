import {
  Atom,
  BookOpen,
  Calculator,
  Code2,
  FlaskConical,
  GraduationCap,
} from "lucide-react";

import maths3d from "../../../assets/recentTuitions/maths-3d.jpg";
import physics3d from "../../../assets/recentTuitions/physics-3d.jpg";
import science3d from "../../../assets/recentTuitions/science-3d.jpg";
import english3d from "../../../assets/recentTuitions/english-3d.jpg";
import coding3d from "../../../assets/recentTuitions/coding-3d.jpg";
import general3d from "../../../assets/recentTuitions/general-3d.jpg";

export function getTuitionSubjectVisual(subjects = []) {
  const list = Array.isArray(subjects)
    ? subjects.map((s) => String(s).trim()).filter(Boolean)
    : subjects
    ? [String(subjects).trim()]
    : [];
  const joined = list.join(" ").toLowerCase();

  if (/(math|maths|mathematics|algebra|geometry|calculus|trigonometry|stat)/.test(joined)) {
    return {
      image: maths3d,
      alt: "3D Mathematics tuition illustration with notebook, sphere, pyramid, compass, and ruler",
      icon: Calculator,
      categoryLabel: "Mathematics",
    };
  }
  if (/(physics|mechanics|optics|thermodynamics)/.test(joined)) {
    return {
      image: physics3d,
      alt: "3D Physics tuition illustration with prism, pendulum spheres, and orbital rings",
      icon: Atom,
      categoryLabel: "Physics",
    };
  }
  if (/(science|chemistry|biology|botany|zoology|organic|inorganic)/.test(joined)) {
    return {
      image: science3d,
      alt: "3D Science tuition illustration with laboratory flasks, molecular model, and leaf",
      icon: FlaskConical,
      categoryLabel: "Science",
    };
  }
  if (/(english|hindi|french|spanish|german|language|grammar|literature|writing)/.test(joined)) {
    return {
      image: english3d,
      alt: "3D Language Arts tuition illustration with clothbound book, fountain pen, and index cards",
      icon: BookOpen,
      categoryLabel: "Languages",
    };
  }
  if (/(coding|computer|python|java|mern|programming|web|javascript|c\+\+|software)/.test(joined)) {
    return {
      image: coding3d,
      alt: "3D Computer Science tuition illustration with laptop and modular code blocks",
      icon: Code2,
      categoryLabel: "Computing",
    };
  }

  return {
    image: general3d,
    alt: "3D Academic tuition illustration with graduation cap, stacked books, and desk lamp",
    icon: GraduationCap,
    categoryLabel: "Academic",
  };
}
