
import styles from "./About.module.css";

const About = () => {
  return (
    <section className={styles.about}>
      <div className={styles.container}>
        <h1>About Me</h1>

        <h3>Hi, I'm Christian Izunna Okafor.</h3>

        <p>
          I'm currently a first-year Civil Engineering Technology student
          at Seneca Polytechnic, with an interest in civil engineering
          design, technical drafting, and infrastructure development.
        </p>

        <p>
          Throughout my studies, I've been developing my skills in
          AutoCAD and gaining a better understanding of how engineering
          drawings are created and interpreted. My coursework has
          introduced me to different areas of civil and structural
          drafting, including property plans, subdivision layouts, road
          profiles, and technical drawings.
        </p>

        <p>
          I created this portfolio to showcase my academic projects,
          the skills I'm developing, and my progress throughout the
          Civil Engineering Technology program. As I continue my
          studies, I look forward to gaining more practical experience
          and expanding my knowledge of the civil engineering field.
        </p>
      </div>
    </section>
  );
};

export default About;
