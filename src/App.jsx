import PersonalBio from './components/PersonalBio';

function App() {
  return (
    <div>
      {/* Passing data as props */}
      <PersonalBio
        name="Kowsalya S"
        age={32}
        bio="I am learning React! I love creating projects and exploring frontend development."
      />
    </div>
  );
}

export default App;
