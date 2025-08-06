function Skills({ skillsList }) {
  return (
    <section>
      <h3>Skills</h3>
      <ul>
        {skillsList.map((skill, index) => (
          <li key={index}>{skill}</li>
        ))}
      </ul>
    </section>
  );
}
export default Skills;