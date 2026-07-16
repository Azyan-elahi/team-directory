// src/App.jsx
import team from "./data/team";
import Section from "./components/Section/Section";
import Card from "./components/Card/Card";
import TeamMember from "./components/TeamMember/TeamMember";
import "./App.css";

function App() {
  const handleFollow = (name) => {
    console.log(`${name} followed!`);
  };

  return (
    <>
      <h1>Team Profile Directory</h1>

      <Section title="Development Team">
        {team.map((member) => (
          <Card key={member.id} title={member.name} onFollow={handleFollow}>
            <TeamMember
              name={member.name}
              role={member.role}
              age={member.age}
              isAdmin={member.isAdmin}
              skills={member.skills}
              address={member.address}
            />
          </Card>
        ))}
      </Section>
    </>
  );
}

export default App;