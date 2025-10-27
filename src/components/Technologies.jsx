import TechTitle from "./TechTitle";

function Technologies() {

  const ulStyles = {
    backgroundColor: "lightgreen",
    color: "black",
    borderRadius: "10px",
    padding: "5px",
  };

  return (
    <section id="technlogies">
      
      <TechTitle />

      <ul style={ulStyles}>
        <li>HTML</li>
        <li>CSS</li>
        <li>Javascript</li>
        <li>DOM Manipulation</li>
        <li>Testing</li>
      </ul>
    </section>
  );
}

export default Technologies